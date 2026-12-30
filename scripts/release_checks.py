"""Common local checks for AAC release files. No credentials or network access."""
import pathlib
import re
import subprocess
import sys

PACKAGE_NAME = "com.gameakonit.aaccalculator"
SIGNER_SHA256 = "8936f5a3e56b46c61d5dde2687c069a322c41061b3f99fceb6dfb4b1f9b51447"
MAX_APK_BYTES = 100 * 1024 * 1024


def tool(name, build_tools=None):
    if build_tools is None:
        return name + (".bat" if sys.platform == "win32" and name == "apksigner" else "")
    suffix = (".bat" if name == "apksigner" else ".exe") if sys.platform == "win32" else ""
    target = pathlib.Path(build_tools).resolve() / (name + suffix)
    if not target.is_file():
        raise ValueError(f"Android build-tools: {target} not found")
    return str(target)


def check_size(apk):
    if not apk.is_file() or not 0 < apk.stat().st_size <= MAX_APK_BYTES:
        raise ValueError("APK is missing, empty, or larger than 100 MiB")


def verify_identity(badging, version_code, version_name):
    match = re.search(r"package: name='([^']+)' versionCode='([^']+)' versionName='([^']+)'", badging)
    if not match or match.groups() != (PACKAGE_NAME, str(version_code), version_name):
        raise ValueError("APK package or version does not match the intended release")
    return match.groups()


def verify_certificate(output, expected=SIGNER_SHA256):
    expected = expected.lower().replace(":", "")
    if not re.fullmatch(r"[a-f0-9]{64}", expected):
        raise ValueError("Invalid expected signing certificate fingerprint")
    fingerprints = re.findall(r"^Signer #\d+ certificate SHA-256 digest:\s*([a-fA-F0-9]{64})\s*$",
                              output, re.MULTILINE)
    if [x.lower() for x in fingerprints] != [expected]:
        raise ValueError("APK signing certificate differs from the original AAC signing certificate")


def check_identity(apk, version_code, version_name, build_tools=None):
    check_size(apk)
    return verify_identity(subprocess.check_output(
        [tool("aapt", build_tools), "dump", "badging", str(apk)], text=True, errors="replace"),
        version_code, version_name)


def check_signed(apk, version_code, version_name, build_tools=None, expected=SIGNER_SHA256):
    identity = check_identity(apk, version_code, version_name, build_tools)
    verify_certificate(subprocess.check_output(
        [tool("apksigner", build_tools), "verify", "--print-certs", str(apk)], text=True, errors="replace"),
        expected)
    return identity
