'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import useModalStore from '@/store/useModalStore';

interface DatacomFlightPluginProps {
    flightUrl?: string;
    apiKey?: string;
    className?: string;
    hasParams?: boolean;
}

const DatacomFlightPlugin: React.FC<DatacomFlightPluginProps> = ({
    flightUrl = '/flight',
    apiKey = 'DC120386',
    className = '',
    hasParams = false,
}) => {
    const searchParams = useSearchParams();
    const pluginRef = useRef<HTMLDivElement>(null);
    const scriptLoadedRef = useRef(false);
    const [shouldRender, setShouldRender] = useState(true);

    const setButtonsPosition = useModalStore(state => state.setButtonsPosition);
    const setShowFixedButtons = useModalStore(state => state.setShowFixedButtons);

    // Check screen size and set buttons position
    useEffect(() => {
        const checkScreenSize = () => {
            const currentIsMobile = window.innerWidth <= 1024;
            // If hasParams is false, always set to bottom
            // For mobile: if has params then top, otherwise bottom
            // For desktop: always bottom
            if (!hasParams) {
                setButtonsPosition('bottom');
            } else if (currentIsMobile) {
                setButtonsPosition('top');
            } else {
                setButtonsPosition('bottom');
            }

            // Update rendering condition
            setShouldRender(hasParams || currentIsMobile);
        };

        checkScreenSize();
        window.addEventListener('resize', checkScreenSize);
        return () => window.removeEventListener('resize', checkScreenSize);
    }, [setButtonsPosition, hasParams]);

    // Monitor Datacom elements to control fixed buttons visibility
    useEffect(() => {
        const checkDtcElements = () => {
            const dtcOptionSelect = document.getElementById('dtc-option-select');
            const dtcListAirport = document.getElementById('dtcListAirport');

            const shouldHideButtons =
                (dtcOptionSelect && dtcOptionSelect.classList.contains('dtc-show')) ||
                (dtcListAirport && dtcListAirport.classList.contains('dtc-open'));

            setShowFixedButtons(!shouldHideButtons);
        };

        // Initial check
        checkDtcElements();

        // Set up observer to watch for class changes
        const observer = new MutationObserver(() => {
            checkDtcElements();
        });

        const dtcOptionSelect = document.getElementById('dtc-option-select');
        const dtcListAirport = document.getElementById('dtcListAirport');

        if (dtcOptionSelect) {
            observer.observe(dtcOptionSelect, {
                attributes: true,
                attributeFilter: ['class']
            });
        }

        if (dtcListAirport) {
            observer.observe(dtcListAirport, {
                attributes: true,
                attributeFilter: ['class']
            });
        }

        // Also check periodically in case elements are added later
        const interval = setInterval(checkDtcElements, 1000);

        return () => {
            observer.disconnect();
            clearInterval(interval);
        };
    }, [setShowFixedButtons]);

    // Load Datacom script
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
                // console.log('Datacom plugin script loaded successfully');
            };

            dtcScript.onerror = () => {
                // console.error('Failed to load Datacom plugin script');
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

    // Don't render anything if conditions aren't met
    if (!shouldRender) {
        return null;
    }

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
