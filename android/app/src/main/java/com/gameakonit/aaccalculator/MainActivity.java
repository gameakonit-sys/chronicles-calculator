package com.gameakonit.aaccalculator;

import android.app.Activity;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.os.Build;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.Toast;
import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.webkit.WebViewAssetLoader;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;

public final class MainActivity extends Activity {
    private static final String HOME = "https://appassets.androidplatform.net/assets/index.html";
    private static final int EXPORT = 40, IMPORT = 41;
    private WebView web;
    private Updater updater;
    private String pendingBackup;
    private ValueCallback<Uri[]> pendingImport;

    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        // The WebView itself must be laid out inside the safe area. Padding the
        // WebView does not reliably inset its rendered HTML and touch targets.
        WindowCompat.setDecorFitsSystemWindows(getWindow(), false);
        if (Build.VERSION.SDK_INT < 35) {
            getWindow().setStatusBarColor(Color.TRANSPARENT);
            getWindow().setNavigationBarColor(Color.TRANSPARENT);
        }
        final FrameLayout root = new FrameLayout(this);
        root.setBackgroundColor(Color.rgb(24,33,42));
        web = new WebView(this);
        web.setBackgroundColor(Color.rgb(17,22,27));
        root.addView(web, new FrameLayout.LayoutParams(
            FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.MATCH_PARENT));
        ViewCompat.setOnApplyWindowInsetsListener(root, (view, insets) -> {
            Insets safe = insets.getInsets(WindowInsetsCompat.Type.systemBars()
                | WindowInsetsCompat.Type.displayCutout() | WindowInsetsCompat.Type.ime());
            view.setPadding(safe.left, safe.top, safe.right, safe.bottom);
            // The resized WebView has a safe viewport; avoid applying insets again in HTML.
            return WindowInsetsCompat.CONSUMED;
        });
        setContentView(root);
        WindowCompat.getInsetsController(getWindow(), root).setAppearanceLightStatusBars(false);
        WindowCompat.getInsetsController(getWindow(), root).setAppearanceLightNavigationBars(false);
        ViewCompat.requestApplyInsets(root);
        WebSettings settings = web.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(true); // Required for user-selected backup files; remote navigation is blocked.
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        settings.setSupportMultipleWindows(false);
        final WebViewAssetLoader loader = new WebViewAssetLoader.Builder().addPathHandler("/assets/",new WebViewAssetLoader.AssetsPathHandler(this)).build();
        web.addJavascriptInterface(new Bridge(),"AndroidBridge");
        web.setWebViewClient(new WebViewClient() {
            @Override public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) { return loader.shouldInterceptRequest(request.getUrl()); }
            @Override public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri uri=request.getUrl();
                if ("https".equals(uri.getScheme()) && "appassets.androidplatform.net".equals(uri.getHost()) && uri.getPath()!=null && uri.getPath().startsWith("/assets/")) return false;
                if (request.isForMainFrame() && "https".equals(uri.getScheme())) {
                    try { startActivity(new Intent(Intent.ACTION_VIEW,uri)); } catch (Exception ex) { toast(t("Не удалось открыть ссылку","Could not open link","링크를 열지 못했습니다","Link konnte nicht geöffnet werden")); }
                }
                return true;
            }
        });
        web.setWebChromeClient(new WebChromeClient() {
            @Override public boolean onShowFileChooser(WebView view,ValueCallback<Uri[]> callback,FileChooserParams params) {
                if(pendingImport!=null)pendingImport.onReceiveValue(null);
                pendingImport=callback;
                try { startActivityForResult(new Intent(Intent.ACTION_OPEN_DOCUMENT).setType("application/json").addCategory(Intent.CATEGORY_OPENABLE),IMPORT); }
                catch(Exception e){pendingImport.onReceiveValue(null);pendingImport=null;}
                return true;
            }
        });
        updater = new Updater(this);
        web.loadUrl(HOME);
    }
    @Override protected void onResume(){super.onResume();if(updater!=null)updater.check(false);}
    @Override protected void onDestroy(){if(updater!=null)updater.close();if(web!=null){web.removeJavascriptInterface("AndroidBridge");web.destroy();}super.onDestroy();}
    @Override protected void onActivityResult(int request,int result,Intent intent) {
        super.onActivityResult(request,result,intent);
        if(request==EXPORT){String value=pendingBackup;pendingBackup=null;if(result==RESULT_OK&&intent!=null&&value!=null){try(OutputStream out=getContentResolver().openOutputStream(intent.getData())){if(out==null)throw new IllegalStateException();out.write(value.getBytes(StandardCharsets.UTF_8));toast(t("Резервная копия сохранена","Backup saved","백업 저장 완료","Sicherung gespeichert"));}catch(Exception e){toast(t("Не удалось сохранить копию","Could not save backup","백업을 저장하지 못했습니다","Sicherung konnte nicht gespeichert werden"));}}}
        else if(request==IMPORT&&pendingImport!=null){Uri uri=result==RESULT_OK&&intent!=null?intent.getData():null;pendingImport.onReceiveValue(uri==null?null:new Uri[]{uri});pendingImport=null;}
    }
    String language(){return getPreferences(MODE_PRIVATE).getString("app_language","ru");}
    String t(String ru,String en,String ko,String de){
        switch(language()){case "en":return en;case "ko":return ko;case "de":return de;default:return ru;}
    }
    void toast(String text){Toast.makeText(this,text,Toast.LENGTH_LONG).show();}
    public final class Bridge {
        @JavascriptInterface public boolean isNativeApp(){return true;}
        @JavascriptInterface public void setLanguage(String value){
            if("ru".equals(value)||"en".equals(value)||"ko".equals(value)||"de".equals(value))
                getPreferences(MODE_PRIVATE).edit().putString("app_language",value).apply();
        }
        @JavascriptInterface public boolean isAdminBuild(){return false;}
        @JavascriptInterface public void saveBackup(String value){if(value==null||value.length()>5*1024*1024)return;runOnUiThread(()->{pendingBackup=value;try{startActivityForResult(new Intent(Intent.ACTION_CREATE_DOCUMENT).setType("application/json").addCategory(Intent.CATEGORY_OPENABLE).putExtra(Intent.EXTRA_TITLE,"archeage-calculator-backup.json"),EXPORT);}catch(Exception e){pendingBackup=null;toast(t("Не удалось открыть сохранение файла","Could not open the save dialog","저장 창을 열지 못했습니다","Speicherdialog konnte nicht geöffnet werden"));}});}
        @JavascriptInterface public void checkForUpdate(){runOnUiThread(()->updater.check(true));}
    }
}
