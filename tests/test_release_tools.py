"""Offline unit tests for the owner-only release verification helpers."""
import pathlib
import sys
import unittest

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / "scripts"))
from release_checks import PACKAGE_NAME, SIGNER_SHA256, verify_certificate, verify_identity


class ReleaseChecks(unittest.TestCase):
    def test_correct_cert(self):
        verify_certificate(f"Signer #1 certificate SHA-256 digest: {SIGNER_SHA256}\n")

    def test_wrong_cert(self):
        with self.assertRaises(ValueError):
            verify_certificate("Signer #1 certificate SHA-256 digest: " + "0" * 64)

    def test_multiple_signers(self):
        line = f"Signer #1 certificate SHA-256 digest: {SIGNER_SHA256}"
        with self.assertRaises(ValueError):
            verify_certificate(line + "\n" + line.replace("#1", "#2"))

    def test_expected_package_and_version(self):
        text = f"package: name='{PACKAGE_NAME}' versionCode='1000003' versionName='1.0.3'"
        self.assertEqual(verify_identity(text, 1000003, "1.0.3"), (PACKAGE_NAME, "1000003", "1.0.3"))
        for bad in (text.replace(PACKAGE_NAME, PACKAGE_NAME + ".debug"), text.replace("1000003", "1000002")):
            with self.assertRaises(ValueError):
                verify_identity(bad, 1000003, "1.0.3")


if __name__ == "__main__":
    unittest.main()
