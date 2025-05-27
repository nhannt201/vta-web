'use client';

import Script from 'next/script';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

const DatacomFlightSSR: React.FC = () => {
    const pathname = usePathname();

    // Setup script removal when navigating away from flight page
    useEffect(() => {
        if (pathname?.includes('/ve-may-bay')) {
            const originalPushState = window.history.pushState;
            const originalReplaceState = window.history.replaceState;

            // Override history methods to remove script when leaving flight page
            window.history.pushState = function (...args) {
                const result = originalPushState.apply(this, args);
                const url = args[2] as string;
                if (url && !url.includes('/ve-may-bay')) {
                    removeDatacomScript();
                }
                return result;
            };

            window.history.replaceState = function (...args) {
                const result = originalReplaceState.apply(this, args);
                const url = args[2] as string;
                if (url && !url.includes('/ve-may-bay')) {
                    removeDatacomScript();
                }
                return result;
            };

            // Cleanup on back/forward navigation
            const handlePopState = () => {
                if (!window.location.pathname.includes('/ve-may-bay')) {
                    removeDatacomScript();
                }
            };

            window.addEventListener('popstate', handlePopState);

            // Cleanup function
            return () => {
                window.history.pushState = originalPushState;
                window.history.replaceState = originalReplaceState;
                window.removeEventListener('popstate', handlePopState);
            };
        }
    }, [pathname]);

    // Function to remove Datacom script and cleanup elements
    const removeDatacomScript = () => {
        console.log('🧹 Removing Datacom script and cleaning up elements');

        // Remove the script
        const scripts = document.querySelectorAll('script[src*="plg.datacom.vn"]');
        scripts.forEach(script => script.remove());

        // Remove Datacom elements (keep main container)
        const dtcElements = document.querySelectorAll('[id*="dtc"], [class*="dtc"]');
        dtcElements.forEach(el => {
            if (el.id !== 'dtc-plugin') {
                el.remove();
            }
        });

        // Clear window.dtc
        if (window.dtc) {
            delete window.dtc;
        }
    };

    // Handle script load
    const handleScriptLoad = () => {
        console.log('✅ Datacom script loaded');

        // Initialize plugin if element exists
        const pluginElement = document.getElementById('dtc-plugin');
        if (pluginElement && window.dtc) {
            try {
                window.dtc.init(pluginElement);
                console.log('🚀 Datacom plugin initialized');
            } catch (error) {
                console.error('❌ Error initializing Datacom:', error);
            }
        }
    };

    return (
        <Script
            src="https://plg.datacom.vn/js/plugin.js"
            strategy="afterInteractive"
            onLoad={handleScriptLoad}
            onError={() => console.error('❌ Failed to load Datacom script')}
        />
    );
};

// Extend Window interface
declare global {
    interface Window {
        dtc?: {
            init: (element: HTMLElement) => void;
            reload?: () => void;
        };
    }
}

export default DatacomFlightSSR;