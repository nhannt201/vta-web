'use client';

import React, { useEffect, useRef } from 'react';
import { useSearchParams } from 'next/navigation';
import useModalStore from '@/store/useModalStore';

interface DatacomFlightPluginProps {
    flightUrl?: string;
    apiKey?: string;
    className?: string;
}

const DatacomFlightPlugin: React.FC<DatacomFlightPluginProps> = ({
    flightUrl = '/flight',
    apiKey = 'DC120386',
    className = '',
}) => {
    const searchParams = useSearchParams();
    const pluginRef = useRef<HTMLDivElement>(null);
    const scriptLoadedRef = useRef(false);

    const setButtonsPosition = useModalStore(state => state.setButtonsPosition);


    useEffect(() => {
        const checkScreenSize = () => {
            const isMobile = window.innerWidth <= 1024;
            setButtonsPosition(isMobile ? 'top' : 'bottom');
        };

        checkScreenSize();
        window.addEventListener('resize', checkScreenSize);
        return () => window.removeEventListener('resize', checkScreenSize);
    }, [setButtonsPosition]);


    useEffect(() => {
        // Only load script once
        if (scriptLoadedRef.current) {
            return;
        }

        const loadDatacomScript = () => {
            // Check if script already exists
            const existingScript = document.querySelector('script[src*="plg.datacom.vn"]');
            if (existingScript) {
                scriptLoadedRef.current = true;
                return;
            }

            // Create and load the Datacom plugin script
            const dtcScript = document.createElement('script');
            dtcScript.src = 'https://plg.datacom.vn/js/plugin.js';
            dtcScript.setAttribute('asp-append-version', 'true');
            dtcScript.async = true;

            dtcScript.onload = () => {
                scriptLoadedRef.current = true;
                console.log('Datacom plugin script loaded successfully');
            };

            dtcScript.onerror = () => {
                console.error('Failed to load Datacom plugin script');
            };

            document.head.appendChild(dtcScript);
        };

        // Load the script
        loadDatacomScript();

        // Cleanup function
        return () => {
            // Note: We don't remove the script on unmount as it might be used by other components
        };
    }, []);

    // Update plugin attributes when search params change
    useEffect(() => {
        if (pluginRef.current) {
            // Pass search parameters to the plugin
            const params = new URLSearchParams(searchParams.toString());

            // Add search parameters as data attributes if they exist
            if (params.toString()) {
                pluginRef.current.setAttribute('data-search-params', params.toString());
            }
        }
    }, [searchParams]);

    return (
        <div className={`datacom-plugin-container ${className}`}>
            <div
                ref={pluginRef}
                id="dtc-plugin"
                data-flight-url={flightUrl}
                data-key={apiKey}
                className="w-full min-h-screen"
            />
        </div>
    );
};

export default DatacomFlightPlugin;
