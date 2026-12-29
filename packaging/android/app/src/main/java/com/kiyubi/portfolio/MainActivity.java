package com.kiyubi.portfolio;
import android.app.Activity;
import android.os.Bundle;
import android.content.Intent;
import android.net.Uri;
import android.webkit.*;
import androidx.webkit.WebViewAssetLoader;
public class MainActivity extends Activity {
  private WebView view;
  @Override public void onCreate(Bundle state) {
    super.onCreate(state);
    view = new WebView(this);
    setContentView(view);
    view.getSettings().setJavaScriptEnabled(true);
    view.getSettings().setDomStorageEnabled(true);
    view.getSettings().setAllowFileAccess(false);
    view.getSettings().setAllowContentAccess(false);
    view.getSettings().setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
    WebViewAssetLoader loader = new WebViewAssetLoader.Builder().addPathHandler("/assets/",new WebViewAssetLoader.AssetsPathHandler(this)).build();
    view.setWebViewClient(new WebViewClient(){
      @Override public WebResourceResponse shouldInterceptRequest(WebView v,WebResourceRequest request){return loader.shouldInterceptRequest(request.getUrl());}
      @Override public boolean shouldOverrideUrlLoading(WebView v,WebResourceRequest request){
        Uri url=request.getUrl();
        if("https".equals(url.getScheme()) && "appassets.androidplatform.net".equals(url.getHost()))return false;
        if(request.isForMainFrame() && ("https".equals(url.getScheme())||"mailto".equals(url.getScheme())||"tel".equals(url.getScheme()))) {
          try { startActivity(new Intent(Intent.ACTION_VIEW,url)); } catch(android.content.ActivityNotFoundException ignored) {}
        }
        return true;
      }
    });
    view.setWebChromeClient(new WebChromeClient());
    if(state==null || view.restoreState(state)==null)view.loadUrl("https://appassets.androidplatform.net/assets/index.html");
  }
  @Override public void onSaveInstanceState(Bundle state){view.saveState(state);super.onSaveInstanceState(state);}
  @Override public void onBackPressed(){if(view.canGoBack())view.goBack();else super.onBackPressed();}
}