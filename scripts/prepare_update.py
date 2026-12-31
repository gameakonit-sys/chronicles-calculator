#!/usr/bin/env python3
"""Generate the OTA manifest locally after uploading a verified signed release APK."""
import argparse
import hashlib
import json
import pathlib
import re
import sys
import subprocess
import urllib.parse
from release_checks import SIGNER_SHA256, check_signed

p = argparse.ArgumentParser(description=__doc__)
p.add_argument("apk", type=pathlib.Path)
p.add_argument("--url", required=True)
p.add_argument("--version-code", type=int, required=True)
p.add_argument("--version-name", required=True)
p.add_argument("--signer-sha256", default=SIGNER_SHA256)
p.add_argument("--change", action="append", required=True)
p.add_argument("--build-tools", type=pathlib.Path)
p.add_argument("--output", type=pathlib.Path, default=pathlib.Path("update.json"))
a = p.parse_args()
try:
    u = urllib.parse.urlparse(a.url)
    prefix = "/gameakonit-sys/chronicles-calculator/releases/download/"
    expected_path = prefix + "v" + a.version_name + "/AAC-Calculator-v" + a.version_name + ".apk"
    if (u.scheme != "https" or u.netloc != "github.com" or u.path != expected_path
            or u.query or u.fragment or not re.fullmatch(r"[0-9]{1,6}\.[0-9]{1,6}\.[0-9]{1,6}", a.version_name)):
        raise ValueError("Unexpected release URL: use the exact vX.Y.Z tag and AAC-Calculator-vX.Y.Z.apk filename")
    if a.version_code <= 0 or not 1 <= len(a.version_name) <= 40 or len(a.change) > 12:
        raise ValueError("Invalid version or too many change notes")
    if a.signer_sha256.lower().replace(":", "") != SIGNER_SHA256:
        raise ValueError("Expected certificate must match the original AAC signing certificate")
    identity = check_signed(a.apk, a.version_code, a.version_name, a.build_tools)
    manifest = {
        "enabled": True, "packageName": identity[0], "versionCode": a.version_code, "versionName": a.version_name,
        "apkUrl": a.url, "sha256": hashlib.sha256(a.apk.read_bytes()).hexdigest(),
        "sizeBytes": a.apk.stat().st_size, "changes": a.change,
        "releaseNotes": "\n".join("• " + c for c in a.change),
    }
    a.output.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Manifest generated: {a.output} — publish only after installation and download tests.")
except (ValueError, OSError, subprocess.SubprocessError) as exc:
    print(f"Manifest not generated: {exc}", file=sys.stderr)
    sys.exit(1)
