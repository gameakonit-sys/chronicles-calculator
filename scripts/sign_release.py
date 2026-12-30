#!/usr/bin/env python3
"""Sign an unsigned AAC APK on the owner's computer. Do not send the key or its passwords to GitHub."""
import argparse
import pathlib
import shutil
import subprocess
import sys
import tempfile
from release_checks import check_identity, check_signed, tool

p = argparse.ArgumentParser(description=__doc__)
p.add_argument("--apk", type=pathlib.Path, required=True, help="Unsigned release APK from GitHub Actions")
p.add_argument("--keystore", type=pathlib.Path, required=True, help="Original local JKS or PKCS12 key")
p.add_argument("--alias", help="Signing key alias (optional for keystores containing a single key)")
p.add_argument("--build-tools", type=pathlib.Path, help="Existing Android SDK build-tools folder, e.g. 35.0.0")
p.add_argument("--version-code", type=int, required=True)
p.add_argument("--version-name", required=True)
p.add_argument("--output", type=pathlib.Path, required=True)
a = p.parse_args()
try:
    apk, keystore, output = (x.resolve() for x in (a.apk, a.keystore, a.output))
    if not keystore.is_file():
        raise ValueError("Original keystore not found")
    if output.exists():
        raise ValueError("Output already exists; choose a different filename")
    if apk == keystore or output in (apk, keystore):
        raise ValueError("Input and output paths must be different")
    if not output.parent.is_dir():
        raise ValueError("Output directory does not exist")
    check_identity(apk, a.version_code, a.version_name, a.build_tools)
    with tempfile.TemporaryDirectory(prefix="aac-sign-", dir=output.parent) as temp:
        aligned = pathlib.Path(temp) / "aligned.apk"
        signed = pathlib.Path(temp) / "signed.apk"
        subprocess.run([tool("zipalign", a.build_tools), "-f", "4", str(apk), str(aligned)], check=True)
        args = [tool("apksigner", a.build_tools), "sign", "--ks", str(keystore)]
        if a.alias:
            args += ["--ks-key-alias", a.alias]
        # apksigner prompts for passwords directly in the owner's terminal.
        # No password argument, environment variable, log file, or GitHub secret is used.
        print("Enter keystore/key passwords only in the local apksigner prompt.", flush=True)
        subprocess.run(args + ["--out", str(signed), str(aligned)], check=True)
        check_signed(signed, a.version_code, a.version_name, a.build_tools)
        subprocess.run([tool("zipalign", a.build_tools), "-c", "4", str(signed)], check=True)
        with signed.open("rb") as src, output.open("xb") as dst:
            shutil.copyfileobj(src, dst)
    print(f"Verified signed APK: {output}")
except (ValueError, OSError, subprocess.SubprocessError) as exc:
    print(f"Signing stopped: {exc}", file=sys.stderr)
    sys.exit(1)
