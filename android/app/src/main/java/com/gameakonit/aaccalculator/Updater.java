package com.gameakonit.aaccalculator;

import android.app.AlertDialog;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageInfo;
import android.content.pm.PackageManager;
import android.content.pm.Signature;
import android.net.Uri;
import android.os.Build;
import android.provider.Settings;
import androidx.core.content.FileProvider;
import org.json.JSONArray;
import org.json.JSONObject;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.util.Arrays;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

/** Opt-in sideload updater; HTTPS, checksum, package/version and signer checks are all required. */
final class Updater {
    private static final String MANIFEST = "https://raw.githubusercontent.com/gameakonit-sys/chronicles-calculator/main/update.json";
    private static final String RELEASE_PREFIX = "https://github.com/gameakonit-sys/chronicles-calculator/releases/download/";
    private static final long MAX_APK = 100L*1024*1024, RETRY_DELAY=60_000L, CHECK_DELAY=15*60*1000L;
    private final MainActivity activity;
    private final int requestCode;
    private final SharedPreferences preferences;
    private final ExecutorService worker=Executors.newSingleThreadExecutor();
    private boolean busy, destroyed;
    private long checkedAt, attemptedAt;
    private Release pendingRelease;
    private File pendingFile;
    private static final class Release {long code,size;String name,notes,url,hash;}
    Updater(MainActivity a,int code){activity=a;requestCode=code;preferences=a.getSharedPreferences("aac_updates",0);checkedAt=0;}
    void close(){destroyed=true;worker.shutdownNow();}
    private boolean alive(){return !destroyed&&!activity.isFinishing()&&!activity.isDestroyed();}
    private void ui(Runnable r){activity.runOnUiThread(()->{if(alive())r.run();});}
    @SuppressWarnings("deprecation") private long version(PackageInfo p){return Build.VERSION.SDK_INT>=28?p.getLongVersionCode():p.versionCode;}
    private PackageInfo current() throws Exception {return activity.getPackageManager().getPackageInfo(activity.getPackageName(),signatureFlag());}
    private int signatureFlag(){return Build.VERSION.SDK_INT>=28?PackageManager.GET_SIGNING_CERTIFICATES:PackageManager.GET_SIGNATURES;}
    private Signature[] signatures(PackageInfo p){return Build.VERSION.SDK_INT>=28?p.signingInfo.getApkContentsSigners():p.signatures;}
    private boolean sameSigners(PackageInfo a,PackageInfo b){Signature[] x=signatures(a),y=signatures(b);if(x==null||y==null||x.length==0||x.length!=y.length)return false;for(Signature signer:x){if(!Arrays.asList(y).contains(signer))return false;}return true;}
    void check(boolean manual){
        if(BuildConfig.DEBUG){if(manual)activity.toast("Проверка обновлений доступна в подписанной сборке");return;}
        long now=System.currentTimeMillis();if(busy||(!manual&&((now>=checkedAt&&now-checkedAt<CHECK_DELAY)||(now>=attemptedAt&&now-attemptedAt<RETRY_DELAY))))return;
        busy=true;attemptedAt=now;
        worker.execute(()->{try{
            JSONObject j=new JSONObject(readManifest());
            Release release=null;
            if(j.optBoolean("enabled",false)){
                Release r=new Release();r.code=j.getLong("versionCode");r.name=j.getString("versionName");r.url=j.getString("apkUrl");r.hash=j.getString("sha256").toLowerCase(java.util.Locale.ROOT);r.size=j.optLong("sizeBytes",-1);
                if(!activity.getPackageName().equals(j.getString("packageName"))||!r.url.startsWith(RELEASE_PREFIX)||!r.hash.matches("[0-9a-f]{64}")||r.size>MAX_APK||r.size==0||r.code<=0||r.name.length()>40)throw new SecurityException("Invalid update metadata");
                StringBuilder notes=new StringBuilder();JSONArray a=j.optJSONArray("changes");if(a!=null){for(int i=0;i<Math.min(a.length(),12);i++)notes.append("• ").append(a.getString(i)).append('\n');}else notes.append(j.optString("releaseNotes",""));r.notes=notes.length()>4000?notes.substring(0,4000):notes.toString();
                if(r.code>version(current()))release=r;
            }
            final Release result=release;
            ui(()->{busy=false;checkedAt=System.currentTimeMillis();preferences.edit().putLong("last_success",checkedAt).apply();if(result!=null)offer(result);else if(manual)activity.toast("Установлена актуальная версия");});
        }catch(Exception e){ui(()->{busy=false;if(manual)activity.toast("Не удалось проверить обновления. Попробуй позже.");});}});
    }
    private HttpURLConnection connect(String address,boolean apk) throws Exception {
        String next=address;
        for(int i=0;i<6;i++){
            URL u=new URL(next);String h=u.getHost();boolean hostOk=apk?(h.equals("github.com")||h.equals("release-assets.githubusercontent.com")||h.equals("objects.githubusercontent.com")):h.equals("raw.githubusercontent.com");
            if(!"https".equals(u.getProtocol())||!hostOk||u.getUserInfo()!=null||(u.getPort()!=-1&&u.getPort()!=443))throw new SecurityException("Unexpected update host");
            HttpURLConnection c=(HttpURLConnection)u.openConnection();c.setInstanceFollowRedirects(false);c.setConnectTimeout(15000);c.setReadTimeout(30000);c.setRequestProperty("Accept","application/octet-stream");c.setRequestProperty("User-Agent","AAC-Calculator/"+BuildConfig.VERSION_NAME);c.setUseCaches(false);
            int status=c.getResponseCode();if(status>=300&&status<400){String loc=c.getHeaderField("Location");c.disconnect();if(loc==null)throw new IllegalStateException("Redirect missing");next=new URL(u,loc).toString();continue;}if(status!=200){c.disconnect();throw new IllegalStateException("HTTP "+status);}return c;
        }throw new IllegalStateException("Too many redirects");
    }
    private String readManifest()throws Exception {HttpURLConnection c=connect(MANIFEST,false);try(InputStream in=c.getInputStream();ByteArrayOutputStream out=new ByteArrayOutputStream()){byte[] b=new byte[4096];int n;while((n=in.read(b))!=-1){if(out.size()+n>65536)throw new SecurityException("Manifest too large");out.write(b,0,n);}return out.toString(StandardCharsets.UTF_8.name());}finally{c.disconnect();}}
    private void offer(Release r){if(!alive()||busy)return;busy=true;AlertDialog dialog=new AlertDialog.Builder(activity).setTitle("Доступно обновление "+r.name).setMessage(r.notes.isEmpty()?"Новая версия калькулятора готова к загрузке.":r.notes).setPositiveButton("Скачать",(d,w)->{busy=false;download(r);}).setNegativeButton("Позже",(d,w)->busy=false).setOnCancelListener(d->busy=false).create();dialog.show();}
    private void download(Release r){if(busy)return;busy=true;activity.toast("Скачиваем и проверяем APK…");worker.execute(()->{File file=null;try{
        File dir=new File(activity.getCacheDir(),"updates");if(!dir.exists()&&!dir.mkdirs())throw new IllegalStateException("No update dir");file=new File(dir,"aac-"+r.code+".apk");final File dest=file;MessageDigest digest=MessageDigest.getInstance("SHA-256");long total=0;HttpURLConnection c=connect(r.url,true);
        try(InputStream in=c.getInputStream();FileOutputStream out=new FileOutputStream(file)){byte[] b=new byte[32768];int n;while((n=in.read(b))!=-1){if(Thread.currentThread().isInterrupted())throw new InterruptedException();total+=n;if(total>MAX_APK||(r.size>0&&total>r.size))throw new SecurityException("APK too large");out.write(b,0,n);digest.update(b,0,n);}}finally{c.disconnect();}
        if((r.size>0&&r.size!=total)||!hex(digest.digest()).equals(r.hash))throw new SecurityException("SHA256 mismatch");verifyApk(dest,r);
        ui(()->{busy=false;pendingFile=dest;pendingRelease=r;resumeInstall();});
    }catch(Exception e){if(file!=null)file.delete();ui(()->{busy=false;activity.toast("Обновление не установлено: загрузка или проверка APK не пройдена.");});}});}
    private static String hex(byte[] b){StringBuilder s=new StringBuilder();for(byte v:b)s.append(String.format(java.util.Locale.ROOT,"%02x",v&255));return s.toString();}
    private String fileHash(File f)throws Exception{MessageDigest d=MessageDigest.getInstance("SHA-256");try(FileInputStream in=new FileInputStream(f)){byte[] b=new byte[32768];int n;while((n=in.read(b))!=-1)d.update(b,0,n);}return hex(d.digest());}
    private void verifyApk(File f,Release r)throws Exception{PackageInfo old=current(),apk=activity.getPackageManager().getPackageArchiveInfo(f.getAbsolutePath(),signatureFlag());if(apk==null||!activity.getPackageName().equals(apk.packageName)||version(apk)!=r.code||version(apk)<=version(old)||!sameSigners(old,apk))throw new SecurityException("APK identity or signer mismatch");}
    void onPermissionResult(){if(activity.getPackageManager().canRequestPackageInstalls())resumeInstall();else {pendingFile=null;pendingRelease=null;activity.toast("Установка отложена");}}
    void resumeInstall(){if(!alive()||busy||pendingFile==null||pendingRelease==null)return;if(!activity.getPackageManager().canRequestPackageInstalls()){
        new AlertDialog.Builder(activity).setTitle("Разрешение на установку").setMessage("Android требует разрешить установку приложений из этого источника. Затем вернись к калькулятору, чтобы подтвердить обновление.").setPositiveButton("Настройки",(d,w)->{try{activity.startActivityForResult(new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES,Uri.parse("package:"+activity.getPackageName())),requestCode);}catch(Exception e){activity.toast("Открой разрешение на установку в настройках Android");}}).setNegativeButton("Позже",(d,w)->{pendingFile=null;pendingRelease=null;}).show();return;}
        final File f=pendingFile;final Release r=pendingRelease;pendingFile=null;pendingRelease=null;busy=true;worker.execute(()->{try{if(!fileHash(f).equals(r.hash))throw new SecurityException();verifyApk(f,r);ui(()->{busy=false;try{Uri content=FileProvider.getUriForFile(activity,activity.getPackageName()+".updates",f);activity.startActivity(new Intent(Intent.ACTION_VIEW).setDataAndType(content,"application/vnd.android.package-archive").addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION));}catch(Exception e){activity.toast("Не удалось открыть установщик Android");}});}catch(Exception e){f.delete();ui(()->{busy=false;activity.toast("Проверка APK не пройдена");});}});}
}
