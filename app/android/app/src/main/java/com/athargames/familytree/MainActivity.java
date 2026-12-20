package com.athargames.familytree;

import android.os.Bundle;
import android.os.SystemClock;
import android.webkit.WebView;
import android.widget.Toast;
import androidx.activity.EdgeToEdge;
import androidx.activity.OnBackPressedCallback;
import com.getcapacitor.BridgeActivity;

/**
 * Native glue around the web app:
 * - serves Google Fonts from bundled copies,
 * - Android back button: closes an open dialog, else goes back inside the app (the page keeps
 *   its own history), else a second press within 2s sends the app to the background.
 */
public class MainActivity extends BridgeActivity {

    private static final long EXIT_WINDOW_MS = 2000;
    private long lastUnhandledBack = 0;

    private static final String CLOSE_DIALOG_JS =
        "(function(){try{var d=document.querySelector('dialog[open]');if(d){d.close();return 'back'}}catch(e){}return 'none'})()";

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);

        bridge.setWebViewClient(new OfflineAssetsWebViewClient(bridge, getAssets()));

        getOnBackPressedDispatcher().addCallback(
            this,
            new OnBackPressedCallback(true) {
                @Override
                public void handleOnBackPressed() {
                    onHardwareBack();
                }
            }
        );
    }

    private void onHardwareBack() {
        WebView webView = bridge != null ? bridge.getWebView() : null;
        if (webView == null) {
            moveTaskToBack(true);
            return;
        }
        webView.evaluateJavascript(CLOSE_DIALOG_JS, result -> {
            if (result != null && result.contains("back")) {
                return;
            }
            if (webView.canGoBack()) {
                webView.goBack();
                return;
            }
            long now = SystemClock.elapsedRealtime();
            if (now - lastUnhandledBack < EXIT_WINDOW_MS) {
                lastUnhandledBack = 0;
                moveTaskToBack(true);
            } else {
                lastUnhandledBack = now;
                Toast.makeText(MainActivity.this, "اضغط رجوع مرة أخرى للخروج", Toast.LENGTH_SHORT).show();
            }
        });
    }
}
