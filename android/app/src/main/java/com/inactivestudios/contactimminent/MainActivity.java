package com.inactivestudios.contactimminent;

import android.os.Bundle;
import android.util.Log;

import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;

import com.getcapacitor.BridgeActivity;
import com.google.android.gms.ads.MobileAds;
import com.google.android.ump.ConsentInformation;
import com.google.android.ump.ConsentRequestParameters;
import com.google.android.ump.UserMessagingPlatform;

public class MainActivity extends BridgeActivity {

    // Controller compatibility: RG556 integrated gamepad.
    // Preserve BUTTON_B input without Android Back fallback.
    @Override
    public boolean dispatchKeyEvent(android.view.KeyEvent event) {
        android.view.InputDevice device = event.getDevice();

        if (device != null
                && device.getVendorId() == 0x484b
                && device.getProductId() == 0x1101
                && event.getScanCode() == 305
                && event.getKeyCode()
                    == android.view.KeyEvent.KEYCODE_BUTTON_B
                && getBridge() != null
                && getBridge().getWebView() != null) {

            getBridge().getWebView().dispatchKeyEvent(event);
            return true;
        }

        return super.dispatchKeyEvent(event);
    }


    private static final String TAG = "ContactImminentUMP";

    private ConsentInformation consentInformation;
    private static volatile boolean consentInitializationComplete = false;
    private boolean mobileAdsInitialized = false;

    public static boolean isConsentInitializationComplete() {
        return consentInitializationComplete;
    }

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        registerPlugin(PrivacyChoicesPlugin.class);
        registerPlugin(AdsPlugin.class);
        super.onCreate(savedInstanceState);
        enableImmersiveMode();
        initializeConsent();
    }

    @Override
    public void onResume() {
        super.onResume();
        enableImmersiveMode();
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);

        if (hasFocus) {
            enableImmersiveMode();
        }
    }

    private void initializeConsent() {
        consentInitializationComplete = false;

        ConsentRequestParameters params =
                new ConsentRequestParameters.Builder()
                        .build();

        consentInformation =
                UserMessagingPlatform.getConsentInformation(this);

        consentInformation.requestConsentInfoUpdate(
                this,
                params,
                () -> {
                    consentInitializationComplete = true;

                    Log.d(
                            TAG,
                            "Consent info updated. Status="
                                    + consentInformation.getConsentStatus()
                                    + ", canRequestAds="
                                    + consentInformation.canRequestAds()
                                    + ", privacyOptions="
                                    + consentInformation.getPrivacyOptionsRequirementStatus()
                    );

                    if (consentInformation.canRequestAds()) {
                        initializeMobileAds();
                    }

                    UserMessagingPlatform.loadAndShowConsentFormIfRequired(
                            this,
                            formError -> {
                                if (formError != null) {
                                    Log.e(
                                            TAG,
                                            "Consent form error: "
                                                    + formError.getErrorCode()
                                                    + " - "
                                                    + formError.getMessage()
                                    );
                                } else {
                                    Log.d(
                                            TAG,
                                            "Consent flow complete. Status="
                                                    + consentInformation.getConsentStatus()
                                                    + ", canRequestAds="
                                                    + consentInformation.canRequestAds()
                                                    + ", privacyOptions="
                                                    + consentInformation.getPrivacyOptionsRequirementStatus()
                                    );
                                }

                                if (consentInformation.canRequestAds()) {
                                    initializeMobileAds();
                                }

                                enableImmersiveMode();
                            }
                    );
                },
                requestConsentError -> {
                    consentInitializationComplete = true;

                    Log.e(
                            TAG,
                            "Consent info update failed: "
                                    + requestConsentError.getErrorCode()
                                    + " - "
                                    + requestConsentError.getMessage()
                    );

                    if (consentInformation.canRequestAds()) {
                        initializeMobileAds();
                    }
                }
        );
    }

    private synchronized void initializeMobileAds() {
        if (mobileAdsInitialized) {
            return;
        }

        mobileAdsInitialized = true;

        MobileAds.initialize(
                this,
                initializationStatus ->
                        Log.d(TAG, "Google Mobile Ads SDK initialized.")
        );
    }

    private void enableImmersiveMode() {
        WindowCompat.setDecorFitsSystemWindows(getWindow(), false);

        WindowInsetsControllerCompat controller =
                WindowCompat.getInsetsController(
                        getWindow(),
                        getWindow().getDecorView()
                );

        controller.hide(WindowInsetsCompat.Type.systemBars());

        controller.setSystemBarsBehavior(
                WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE
        );
    }
}
