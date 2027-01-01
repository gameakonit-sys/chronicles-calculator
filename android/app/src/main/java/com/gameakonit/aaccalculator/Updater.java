package com.gameakonit.aaccalculator;

import android.app.AlertDialog;
import android.content.Intent;
import android.net.Uri;
import org.json.JSONArray;
import org.json.JSONObject;
import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

/** Checks release metadata and opens the official release page. Never downloads or installs APKs itself. */
final class Updater {
    private static final String MANIFEST = "https://raw.githubusercontent.com/gameakonit-sys/chronicles-calculator/main/update.json";
    private static final String RELEASE_ROOT = "https://github.com/gameakonit-sys/chronicles-calculator/releases/";
    private static final long RETRY_DELAY=60_000L, CHECK_DELAY=15*60*1000L;
    private final MainActivity activity;
    private final ExecutorService worker=Executors.newSingleThreadExecutor();
    private boolean busy, destroyed;
    private long checkedAt, attemptedAt;
    private static final class Release {long code;String name,notes,page;}
    Updater(MainActivity a){activity=a;}
    void close(){destroyed=true;worker.shutdownNow();}
    private boolean alive(){return !destroyed&&!activity.isFinishing()&&!activity.isDestroyed();}
    private void ui(Runnable r){activity.runOnUiThread(()->{if(alive())r.run();});}
    void check(boolean manual){
        if(BuildConfig.DEBUG){if(manual)activity.toast(activity.t("Проверка обновлений доступна в подписанной сборке","Update checks are available in the signed build","업데이트 확인은 서명된 빌드에서 가능합니다","Update-Prüfung ist in der signierten Version verfügbar"));return;}
        long now=System.currentTimeMillis();
        if(busy||(!manual&&((now>=checkedAt&&now-checkedAt<CHECK_DELAY)||(now>=attemptedAt&&now-attemptedAt<RETRY_DELAY))))return;
        busy=true;attemptedAt=now;
        worker.execute(()->{try{
            JSONObject j=new JSONObject(readManifest());
            Release release=null;
            if(j.optBoolean("enabled",false)){
                Release r=new Release();
                r.code=j.getLong("versionCode");
                r.name=j.getString("versionName");
                String url=j.getString("apkUrl");
                long size=j.getLong("sizeBytes");
                if(!activity.getPackageName().equals(j.getString("packageName"))
                        || !r.name.matches("[0-9]{1,6}\\.[0-9]{1,6}\\.[0-9]{1,6}")
                        || !url.equals(RELEASE_ROOT+"download/v"+r.name+"/AAC-Calculator-v"+r.name+".apk")
                        || !j.getString("sha256").matches("[0-9a-fA-F]{64}")
                        || size<=0 || size>100L*1024*1024 || r.code<=0)
                    throw new SecurityException("Invalid update metadata");
                r.page=RELEASE_ROOT+"tag/v"+r.name;
                StringBuilder notes=new StringBuilder();JSONObject localized=j.optJSONObject("changesByLanguage");JSONArray a=localized==null?null:localized.optJSONArray(activity.language());if(a==null)a=j.optJSONArray("changes");
                if(a!=null){for(int i=0;i<Math.min(a.length(),12);i++)notes.append("• ").append(a.getString(i)).append('\n');}
                else notes.append(j.optString("releaseNotes",""));
                r.notes=notes.length()>4000?notes.substring(0,4000):notes.toString();
                if(r.code>BuildConfig.VERSION_CODE)release=r;
            }
            final Release result=release;
            ui(()->{busy=false;checkedAt=System.currentTimeMillis();if(result!=null)offer(result);else if(manual)activity.toast(activity.t("Установлена актуальная версия","You have the latest version","최신 버전입니다","Die neueste Version ist installiert"));});
        }catch(Exception e){ui(()->{busy=false;if(manual)activity.toast(activity.t("Не удалось проверить обновления. Попробуй позже.","Could not check for updates. Try again later.","업데이트를 확인하지 못했습니다. 나중에 다시 시도하세요.","Update-Prüfung fehlgeschlagen. Später erneut versuchen."));});}});
    }
    private String readManifest()throws Exception{
        HttpURLConnection c=(HttpURLConnection)new URL(MANIFEST).openConnection();
        c.setInstanceFollowRedirects(false);c.setConnectTimeout(15000);c.setReadTimeout(30000);
        c.setRequestProperty("Accept","application/json");c.setUseCaches(false);
        try{
            if(c.getResponseCode()!=200)throw new IllegalStateException("Manifest unavailable");
            try(InputStream in=c.getInputStream();ByteArrayOutputStream out=new ByteArrayOutputStream()){
                byte[] b=new byte[4096];int n;
                while((n=in.read(b))!=-1){if(out.size()+n>65536)throw new SecurityException("Manifest too large");out.write(b,0,n);}
                return out.toString(StandardCharsets.UTF_8.name());
            }
        }finally{c.disconnect();}
    }
    private void offer(Release r){
        if(!alive()||busy)return;busy=true;
        String note=r.notes.isEmpty()?activity.t("Новая версия калькулятора готова.","A new version is ready.","새 버전이 준비되었습니다.","Eine neue Version ist verfügbar."):r.notes;
        String message=note+"\n\n"+activity.t("Скачивание откроется на странице официального репозитория в браузере. Калькулятор не устанавливает другие приложения. Установку новой версии можно подтвердить в Android после проверки файла.","Download opens the official repository release page in your browser. The calculator does not install other apps. Verify the file before confirming the update in Android.","브라우저에서 공식 저장소 릴리스 페이지가 열립니다. 계산기는 다른 앱을 설치하지 않습니다. 파일을 확인한 후 Android에서 업데이트를 승인하세요.","Der Download öffnet die Release-Seite des offiziellen Repositorys im Browser. Der Rechner installiert keine anderen Apps. Datei prüfen und anschließend das Update in Android bestätigen.");
        new AlertDialog.Builder(activity).setTitle(activity.t("Доступно обновление ","Update available ","업데이트 가능 ","Update verfügbar ")+r.name)
            .setMessage(message)
            .setPositiveButton(activity.t("Скачать","Download","다운로드","Herunterladen"),(d,w)->{
                busy=false;
                try{activity.startActivity(new Intent(Intent.ACTION_VIEW,Uri.parse(r.page)).addCategory(Intent.CATEGORY_BROWSABLE));}
                catch(Exception ex){activity.toast(activity.t("Не удалось открыть страницу релиза","Could not open release page","릴리스 페이지를 열지 못했습니다","Release-Seite konnte nicht geöffnet werden"));}
            })
            .setNegativeButton(activity.t("Позже","Later","나중에","Später"),(d,w)->busy=false)
            .setOnCancelListener(d->busy=false).show();
    }
}
