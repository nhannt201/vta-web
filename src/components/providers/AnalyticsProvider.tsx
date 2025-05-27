'use client';

import { GoogleTagManager, GoogleAnalytics } from '@next/third-parties/google';
import { AnalyticsConfig } from '@/types/siteConfig';

interface AnalyticsProviderProps {
    analyticsConfig?: AnalyticsConfig;
}

export default function AnalyticsProvider({ analyticsConfig }: AnalyticsProviderProps) {
    // Không load analytics trong development mode trừ khi debug được bật
    const isDevelopment = process.env.NODE_ENV === 'development';

    if (!analyticsConfig) {
        return null;
    }

    const {
        googleTagManagerId,
        googleAnalyticsId,
        enableGoogleTagManager,
        enableGoogleAnalytics,
        enableDebugMode
    } = analyticsConfig;

    // Trong development, chỉ load nếu debug mode được bật
    if (isDevelopment && !enableDebugMode) {
        console.log('Analytics disabled in development mode. Enable debug mode to test.');
        return null;
    }

    return (
        <>
            {/* Google Tag Manager */}
            {enableGoogleTagManager && googleTagManagerId && (
                <GoogleTagManager
                    gtmId={googleTagManagerId}
                    dataLayerName={enableDebugMode ? 'dataLayerDebug' : 'dataLayer'}
                />
            )}

            {/* Google Analytics */}
            {enableGoogleAnalytics && googleAnalyticsId && (
                <GoogleAnalytics
                    gaId={googleAnalyticsId}
                />
            )}

            {/* Debug information */}
            {enableDebugMode && typeof window !== 'undefined' && (
                <script
                    dangerouslySetInnerHTML={{
                        __html: `
              console.log('Analytics Debug Mode Enabled');
              console.log('GTM ID:', '${googleTagManagerId || 'Not configured'}');
              console.log('GA4 ID:', '${googleAnalyticsId || 'Not configured'}');
              console.log('GTM Enabled:', ${enableGoogleTagManager});
              console.log('GA4 Enabled:', ${enableGoogleAnalytics});
            `,
                    }}
                />
            )}
        </>
    );
}
