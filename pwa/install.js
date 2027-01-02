/* Installation and user-controlled PWA updates. No executable downloads. */
(() => {
  const words={
    ru:["Установить","Проверить обновления","Обновить приложение","Установи приложение через меню Edge или Chrome (Приложения / Установить). После установки оно открывается с ярлыка, без EXE.","Приложение установлено. Данные хранятся на этом устройстве.","Доступна новая версия. Сохрани изменения и нажми «Обновить приложение».","Проверяем…","Новых обновлений пока нет.","Не удалось проверить обновления. Проверь подключение.","Приложение установлено."],
    en:["Install","Check for updates","Update app","Install through Edge or Chrome's Apps / Install menu, then open the desktop shortcut. No EXE is needed.","App installed. Data is stored on this device.","A new version is ready. Save changes and select Update app.","Checking…","No new updates yet.","Could not check for updates. Check your connection.","App installed."],
    de:["Installieren","Updates prüfen","App aktualisieren","Installiere die App über das Apps-/Installationsmenü in Edge oder Chrome. Öffne sie danach über die Desktop-Verknüpfung. Keine EXE nötig.","App installiert. Daten bleiben auf diesem Gerät.","Eine neue Version ist bereit. Speichere Änderungen und aktualisiere die App.","Wird geprüft…","Keine neuen Updates.","Update-Prüfung fehlgeschlagen. Prüfe die Verbindung.","App installiert."],
    ko:["설치","업데이트 확인","앱 업데이트","Edge 또는 Chrome의 앱/설치 메뉴에서 설치한 뒤 바탕 화면 바로 가기로 실행하세요. EXE가 필요 없습니다.","앱이 설치되었습니다. 데이터는 이 기기에 저장됩니다.","새 버전이 준비되었습니다. 변경 사항을 저장하고 앱을 업데이트하세요.","확인 중…","새 업데이트가 없습니다.","업데이트를 확인하지 못했습니다. 연결을 확인하세요.","앱이 설치되었습니다."]
  };
  let prompt=null,reg=null,status=null,reloading=false,installed=matchMedia("(display-mode: standalone)").matches;
  const el=id=>document.getElementById(id);
  const t=()=>words[document.documentElement.lang]||words.en;
  const render=()=>{
    if(!el("pwaPanel"))return;
    const w=t();
    el("pwaInstallHeader").textContent=el("pwaInstall").textContent=w[0];
    el("pwaCheck").textContent=w[1];el("pwaRefresh").textContent=w[2];
    el("pwaInstallInfo").textContent=w[installed?4:3];
    for(const id of ["pwaInstallHeader","pwaInstall"])el(id).classList.toggle("hidden",installed||!prompt);
    el("pwaRefresh").classList.toggle("hidden",!reg?.waiting);
    el("pwaStatus").textContent=reg?.waiting?w[5]:status===null?"":w[status];
  };
  window.addEventListener("beforeinstallprompt",event=>{event.preventDefault();prompt=event;render();});
  window.addEventListener("appinstalled",()=>{installed=true;prompt=null;status=9;render();});
  window.addEventListener("aac-language-changed",render);
  async function install(){
    if(!prompt)return;
    const p=prompt;prompt=null;render();
    try {await p.prompt();await p.userChoice;}catch(_){} 
  }
  async function check(){
    status=6;render();
    try{
      if(!reg||!navigator.onLine)throw Error("Offline");
      await reg.update();status=reg.waiting?5:7;
    }catch(_){status=8;}
    render();
  }
  function watch(){
    if(reg.installing)reg.installing.addEventListener("statechange",render);
    reg.addEventListener("updatefound",()=>{if(reg.installing)reg.installing.addEventListener("statechange",render);render();});
  }
  function init(){
    el("pwaInstallHeader").addEventListener("click",install);
    el("pwaInstall").addEventListener("click",install);
    el("pwaCheck").addEventListener("click",check);
    el("pwaRefresh").addEventListener("click",()=>{if(reg?.waiting){reloading=true;reg.waiting.postMessage("activate-version");}});
    render();
    if("serviceWorker"in navigator){
      navigator.serviceWorker.addEventListener("controllerchange",()=>{if(reloading)location.reload();});
      navigator.serviceWorker.register("./sw.js",{updateViaCache:"none"}).then(r=>{reg=r;watch();render();return r.update();}).catch(error=>{console.warn("PWA registration/update failed",error);status=8;render();});
    }
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();
