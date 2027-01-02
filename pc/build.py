"""Prepare the reviewed web UI and package a tested native Windows executable.
Python and Go are build-time tools only; players need neither.
"""
from pathlib import Path
import argparse
import hashlib
import shutil
import subprocess
import zipfile

HERE = Path(__file__).resolve().parent
VERSION = "1.0.6"
BUILD = "1.0.6-r1"
WEB = HERE / "web"
DIST = HERE / "dist"


def substitute_once(text, old, new):
    if text.count(old) != 1:
        raise ValueError(f"Expected exactly one occurrence of {old!r}")
    return text.replace(old, new, 1)


def prepare():
    source = HERE.parent / "web"
    if WEB.exists():
        shutil.rmtree(WEB)
    shutil.copytree(source, WEB)
    html_path = WEB / "index.html"
    html = html_path.read_text(encoding="utf-8")
    # Use a unique release URL and versioned JS/JSON to bypass older preview SW caches.
    # This never clears localStorage or changes the origin.
    html = substitute_once(html, '<title>Chronicles Companion</title>',
        '<title>Chronicles Companion</title>\n<meta name="chronicles-pc-build" content="' + BUILD + '">')
    for asset in ("i18n.js", "profile.js"):
        html = substitute_once(html, 'src="' + asset + '"', 'src="' + asset + '?pc=' + BUILD + '"')
    for asset in ("news.json", "catalog.json", "socket-stones.json"):
        html = html.replace('new URL("' + asset + '",document.baseURI)', 'new URL("' + asset + '?pc=' + BUILD + '",document.baseURI)')
    html = substitute_once(html, 'href="manifest.webmanifest"', 'href="manifest.webmanifest?pc=' + BUILD + '"')
    registration = 'if("serviceWorker"in navigator&&!window.AndroidBridge?.isNativeApp?.())window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js",{updateViaCache:"none"}).then(reg=>reg.update()).catch(err=>console.warn("SW update failed",err)));'
    html = substitute_once(html, registration,
        'if("serviceWorker"in navigator)navigator.serviceWorker.getRegistrations().then(regs=>Promise.all(regs.filter(r=>r.scope===location.origin+"/").map(r=>r.unregister()))).catch(err=>console.warn("Old preview cache cleanup failed",err));')
    # The Android update panel stays hidden on PC; provide an explicitly separate PC download link.
    html = substitute_once(html, '<section id="patch" class="view hidden">',
        '<section id="patch" class="view hidden"><div class="panel"><h2>Chronicles Companion PC 1.0.6</h2><p><a class="btn" href="https://github.com/gameakonit-sys/chronicles-calculator/releases" target="_blank" rel="noopener noreferrer">GitHub Releases — Windows PC</a></p></div>')
    html_path.write_text(html, encoding="utf-8")
    # Older preview tabs may ask the server for sw.js. This replacement stops
    # caching local embedded files, without touching saved user settings.
    (WEB / "sw.js").write_text(
        'self.addEventListener("install",()=>self.skipWaiting());\n'
        'self.addEventListener("activate",e=>e.waitUntil(self.registration.unregister()));\n',
        encoding="utf-8")
    print("Prepared", len([p for p in WEB.rglob("*") if p.is_file()]), "PC web assets")


def sha256(data):
    return hashlib.sha256(data).hexdigest()


def package():
    exe = DIST / "Chronicles-Companion.exe"
    data = exe.read_bytes()
    if data[:2] != b"MZ":
        raise ValueError("Expected Windows PE executable")
    pe = int.from_bytes(data[0x3c:0x40], "little")
    if data[pe:pe+4] != b"PE\0\0" or data[pe+4:pe+6] != b"\x64\x86":
        raise ValueError("Expected AMD64 Windows executable")
    goroot = Path(subprocess.check_output(["go", "env", "GOROOT"], text=True).strip())
    files = {
        exe.name: data,
        "README.txt": (HERE / "README.txt").read_bytes(),
        "ICON-CREDITS.md": (WEB / "assets/icons/ATTRIBUTION.md").read_bytes(),
        "GO-LICENSE.txt": (goroot / "LICENSE").read_bytes(),
    }
    files["SHA256SUMS.txt"] = ("\n".join(f"{sha256(b)}  {name}" for name, b in files.items()) + "\n").encode()
    archive = DIST / f"Chronicles-Companion-v{VERSION}-Windows-x64.zip"
    with zipfile.ZipFile(archive, "w", zipfile.ZIP_DEFLATED, compresslevel=9) as z:
        for name, b in files.items():
            z.writestr(name, b)
    with zipfile.ZipFile(archive) as z:
        assert z.testzip() is None
        assert all(z.read(name) == b for name, b in files.items())
    digest = sha256(archive.read_bytes())
    (DIST / (archive.name + ".sha256")).write_text(f"{digest}  {archive.name}\n", encoding="ascii")
    print(archive.name, archive.stat().st_size, "SHA256", digest)


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("action", choices=("prepare", "package"))
    args = parser.parse_args()
    {"prepare": prepare, "package": package}[args.action]()
