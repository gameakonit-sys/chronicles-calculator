"""Build the installable browser edition from the same web source as Android.
Only static public app assets are copied; no Android or signing files are deployed.
"""
from pathlib import Path
import hashlib, json, shutil, sys

HERE = Path(__file__).resolve().parent
SOURCE = HERE.parent / "web"
OUT = Path(sys.argv[1]).resolve() if len(sys.argv)>1 else HERE.parent / "_site"
VERSION = "1.0.6"

def once(text, old, new):
    if text.count(old)!=1:
        raise ValueError(f"Expected one occurrence of {old!r}, got {text.count(old)}")
    return text.replace(old,new,1)

def digest():
    h=hashlib.sha256()
    for path in sorted([p for p in SOURCE.rglob("*") if p.is_file()]+[p for p in HERE.iterdir() if p.is_file() and p.suffix in {".py",".js",".png"}]):
        h.update(str(path.relative_to(HERE.parent)).encode()+b"\0"+path.read_bytes()+b"\0")
    return h.hexdigest()[:16]

def main():
    if OUT in {HERE, SOURCE, HERE.parent} or OUT in SOURCE.parents or SOURCE in OUT.parents:
        raise ValueError("Choose a separate output directory")
    if OUT.exists():
        shutil.rmtree(OUT)
    shutil.copytree(SOURCE,OUT)
    revision=digest()
    for size in (192,512):
        shutil.copyfile(HERE/f"icon-{size}.png",OUT/f"pwa-icon-{size}.png")
    shutil.copyfile(HERE/"install.js",OUT/"pwa-install.js")
    manifest = {
        "id":"./","name":"Chronicles Companion","short_name":"Companion",
        "description":"Independent fan companion for ArcheAge Chronicles.",
        "start_url":"./index.html","scope":"./","display":"standalone",
        "background_color":"#11161b","theme_color":"#171b20",
        "icons":[{"src":f"pwa-icon-{size}.png","sizes":f"{size}x{size}","type":"image/png","purpose":"any"} for size in (192,512)]
    }
    (OUT/"manifest.webmanifest").write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
    page=OUT/"index.html"; html=page.read_text(encoding="utf-8")
    html=once(html,'<title>Chronicles Companion</title>',
        f'<title>Chronicles Companion</title>\n<meta name="chronicles-pwa-build" content="{revision}">\n<link rel="icon" type="image/png" href="pwa-icon-192.png">\n<script src="pwa-install.js?v={revision}" defer></script>')
    html=once(html,'<div class="header-section" id="currentSection">Главная</div></div></header>',
        '<div class="header-section" id="currentSection">Главная</div></div><button id="pwaInstallHeader" class="hidden" data-i18n-ignore type="button">Установить</button></header>')
    html=once(html,'</style>','''#pwaInstallHeader{flex:none;padding:8px 12px;color:var(--gold2);border-color:#a6895d}
@media(max-width:899px){#pwaInstallHeader{display:none!important}}
</style>''')
    html=once(html,'<section id="patch" class="view hidden">','''<section id="patch" class="view hidden"><div class="panel" id="pwaPanel" data-i18n-ignore>
<h2>Chronicles Companion · Web / PC '''+VERSION+'''</h2>
<p id="pwaInstallInfo" class="muted"></p><div class="actions"><button id="pwaInstall" class="hidden" type="button"></button><button id="pwaCheck" type="button"></button><button id="pwaRefresh" class="hidden" type="button"></button></div><p id="pwaStatus" class="muted" role="status" aria-live="polite"></p></div>''')
    old='if("serviceWorker"in navigator&&!window.AndroidBridge?.isNativeApp?.())window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js",{updateViaCache:"none"}).then(reg=>reg.update()).catch(err=>console.warn("SW update failed",err)));'
    html=once(html,old,'// PWA registration and updates are managed by pwa-install.js.')
    for asset in ("i18n.js","profile.js"):
        html=once(html,f'src="{asset}"',f'src="{asset}?v={revision}"')
    page.write_text(html,encoding="utf-8")
    precache=["./","./index.html"]
    for path in sorted(OUT.rglob("*")):
        if path.is_file() and path.name not in {"index.html","sw.js"}:
            rel=path.relative_to(OUT).as_posix()
            precache.append("./"+rel+("?v="+revision if rel in ("i18n.js","profile.js","pwa-install.js") else ""))
    worker=(HERE/"worker.js").read_text(encoding="utf-8").replace("__REVISION__",revision).replace("__PRECACHE__",json.dumps(precache,ensure_ascii=False))
    (OUT/"sw.js").write_text(worker,encoding="utf-8")
    (OUT/".nojekyll").touch()
    print("PWA",VERSION,revision,len(precache),"precache paths", OUT)
if __name__=="__main__":
    main()
