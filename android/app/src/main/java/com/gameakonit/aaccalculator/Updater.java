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
        if(BuildConfig.DEBUG){if(manual)activity.toast("Проверка обновлений доступна в подписанной сборке");return;}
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
                StringBuilder notes=new StringBuilder();JSONArray a=j.optJSONArray("changes");
                if(a!=null){for(int i=0;i<Math.min(a.length(),12);i++)notes.append("• ").append(a.getString(i)).append('\n');}
                else notes.append(j.optString("releaseNotes",""));
                r.notes=notes.length()>4000?notes.substring(0,4000):notes.toString();
                if(r.code>BuildConfig.VERSION_CODE)release=r;
            }
            final Release result=release;
            ui(()->{busy=false;checkedAt=System.currentTimeMillis();if(result!=null)offer(result);else if(manual)activity.toast("Установлена актуальная версия");});
        }catch(Exception e){ui(()->{busy=false;if(manual)activity.toast("Не удалось проверить обновления. Попробуй позже.");});}});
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
        String note=r.notes.isEmpty()?"Новая версия калькулятора готова.":r.notes;
        String message=note+"\n\nСкачивание откроется на странице официального репозитория в браузере. Калькулятор не устанавливает другие приложения. Установку новой версии можно подтвердить в Android после проверки файла.";
        new AlertDialog.Builder(activity).setTitle("Доступно обновление "+r.name)
            .setMessage(message)
            .setPositiveButton("Скачать",(d,w)->{
                busy=false;
                try{activity.startActivity(new Intent(Intent.ACTION_VIEW,Uri.parse(r.page)).addCategory(Intent.CATEGORY_BROWSABLE));}
                catch(Exception ex){activity.toast("Не удалось открыть страницу релиза");}
            })
            .setNegativeButton("Позже",(d,w)->busy=false)
            .setOnCancelListener(d->busy=false).show();
    }
}
