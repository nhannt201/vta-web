'use client';

import { useEffect } from 'react';
import { AnalyticsConfig } from '@/types/siteConfig';

interface AnalyticsHeadProps {
    analyticsConfig?: AnalyticsConfig;
}

export default function AnalyticsHead({ analyticsConfig }: AnalyticsHeadProps) {
    useEffect(() => {
        if (!analyticsConfig) return; const {
            googleTagManagerId,
            googleAnalyticsId,
            googleSiteVerification,
            enableGoogleTagManager,
            enableGoogleAnalytics,
            enableDebugMode
        } = analyticsConfig;

        // Kiểm tra environment
        const isDevelopment = process.env.NODE_ENV === 'development';
        if (isDevelopment && !enableDebugMode) {
            return;
        }

        // Inject GTM script if enabled
        if (enableGoogleTagManager && googleTagManagerId) {
            // GTM script injection
            const gtmScript = document.createElement('script');
            gtmScript.innerHTML = `
        (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
        new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
        j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
        'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
        })(window,document,'script','${enableDebugMode ? 'dataLayerDebug' : 'dataLayer'}','${googleTagManagerId}');
      `;
            document.head.appendChild(gtmScript);

            // GTM noscript fallback
            const gtmNoscript = document.createElement('noscript');
            gtmNoscript.innerHTML = `<iframe src="https://www.googletagmanager.com/ns.html?id=${googleTagManagerId}" height="0" width="0" style="display:none;visibility:hidden"></iframe>`;
            document.body.insertBefore(gtmNoscript, document.body.firstChild);
        }

        // Inject GA4 script if enabled
        if (enableGoogleAnalytics && googleAnalyticsId) {
            // GA4 global site tag (gtag.js)
            const gtagScript = document.createElement('script');
            gtagScript.async = true;
            gtagScript.src = `https://www.googletagmanager.com/gtag/js?id=${googleAnalyticsId}`;
            document.head.appendChild(gtagScript);

            // GA4 configuration script
            const gtagConfigScript = document.createElement('script');
            gtagConfigScript.innerHTML = `
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', '${googleAnalyticsId}', {
          ${enableDebugMode ? 'debug_mode: true,' : ''}
          page_title: document.title,
          page_location: window.location.href
        });
      `; document.head.appendChild(gtagConfigScript);
        }        // Debug logging
        if (enableDebugMode) {
            console.log('🔍 Analytics Debug Mode');
            console.log('GTM ID:', googleTagManagerId || 'Not configured');
            console.log('GA4 ID:', googleAnalyticsId || 'Not configured');
            console.log('Site Verification:', googleSiteVerification || 'Not configured');
            console.log('GTM Enabled:', enableGoogleTagManager);
            console.log('GA4 Enabled:', enableGoogleAnalytics);
        }        // Cleanup function
        return () => {
            // Remove injected scripts when component unmounts
            const scripts = document.querySelectorAll('script[src*="googletagmanager"], script[src*="gtag"]');
            scripts.forEach(script => script.remove());
        };
    }, [analyticsConfig]);

    return null; // This component doesn't render anything
}
