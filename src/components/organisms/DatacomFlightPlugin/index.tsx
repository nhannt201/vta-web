'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import useModalStore from '@/store/useModalStore';
import { simpleCleanupDatacom, setupSimpleCleanup } from '@/utils/simpleDatacomCleanup';

// Extend Window interface to include Datacom plugin
declare global {
    interface Window {
        dtc?: {
            init: (element: HTMLElement) => void;
            reload?: () => void;
        };
    }
}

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
    const [currentHasParams, setCurrentHasParams] = useState(hasParams);

    const setButtonsPosition = useModalStore(state => state.setButtonsPosition);
    const setShowFixedButtons = useModalStore(state => state.setShowFixedButtons);

    // Monitor searchParams changes to update hasParams state
    useEffect(() => {
        const hasSearchParams = searchParams.toString().length > 0;
        const updatedHasParams = hasParams || hasSearchParams;

        setCurrentHasParams(updatedHasParams);
    }, [searchParams, hasParams]);

    // Check screen size and set buttons position
    useEffect(() => {
        const checkScreenSize = () => {
            const currentIsMobile = window.innerWidth <= 1024;
            // If hasParams is false, always set to bottom
            // For mobile: if has params then top, otherwise bottom
            // For desktop: always bottom
            if (!currentHasParams) {
                setButtonsPosition('bottom');
            } else if (currentIsMobile) {
                setButtonsPosition('top');
            } else {
                setButtonsPosition('bottom');
            }

            // Update rendering condition - render if has params OR is mobile
            setShouldRender(currentHasParams || currentIsMobile);
        };

        checkScreenSize();
        window.addEventListener('resize', checkScreenSize);
        return () => window.removeEventListener('resize', checkScreenSize);
    }, [setButtonsPosition, currentHasParams]);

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

    // Setup cleanup when component unmounts
    useEffect(() => {
        return () => {
            simpleCleanupDatacom();
        };
    }, []);

    // Setup navigation cleanup listeners
    useEffect(() => {
        const cleanupListeners = setupSimpleCleanup();

        return () => {
            if (cleanupListeners) {
                cleanupListeners();
            }
        };
    }, []);

    // Load Datacom script and handle re-initialization
    useEffect(() => {
        const loadDatacomScript = () => {
            // Check if script already exists
            const existingScript = document.querySelector('script[src*="plg.datacom.vn"]');

            if (existingScript && scriptLoadedRef.current) {
                // Script already loaded, trigger re-initialization if we have params
                if (currentHasParams && pluginRef.current) {
                    // Clear existing content first
                    pluginRef.current.innerHTML = '';

                    // Wait for next tick to ensure DOM is clean
                    setTimeout(() => {
                        if (pluginRef.current && window.dtc) {
                            // Use Datacom's native re-initialization if available
                            try {
                                window.dtc.init(pluginRef.current);
                            } catch {
                                // Fallback to custom event
                                const event = new CustomEvent('datacom-reinit', {
                                    detail: { element: pluginRef.current }
                                });
                                window.dispatchEvent(event);
                            }
                        }
                    }, 200);
                }
                return;
            }

            // Remove existing script if it failed to load
            if (existingScript && !scriptLoadedRef.current) {
                existingScript.remove();
            }

            // Create and load the Datacom plugin script
            const dtcScript = document.createElement('script');
            dtcScript.src = 'https://plg.datacom.vn/js/plugin.js';
            dtcScript.setAttribute('asp-append-version', 'true');
            dtcScript.async = true;
            dtcScript.onload = () => {
                scriptLoadedRef.current = true;

                // Wait for Datacom plugin to be available
                const waitForDatacom = () => {
                    if (window.dtc && currentHasParams && pluginRef.current) {
                        try {
                            window.dtc.init(pluginRef.current);
                        } catch {
                            // Fallback to custom event
                            setTimeout(() => {
                                const event = new CustomEvent('datacom-init', {
                                    detail: { element: pluginRef.current }
                                });
                                window.dispatchEvent(event);
                            }, 100);
                        }
                    } else if (currentHasParams && pluginRef.current) {
                        // Datacom not ready yet, trigger custom event
                        setTimeout(() => {
                            const event = new CustomEvent('datacom-init', {
                                detail: { element: pluginRef.current }
                            });
                            window.dispatchEvent(event);
                        }, 100);
                    }
                };

                // Wait for next tick to ensure everything is ready
                setTimeout(waitForDatacom, 100);
            };

            dtcScript.onerror = () => {

                scriptLoadedRef.current = false;
            };

            document.head.appendChild(dtcScript);
        };        // Only load script if we should render and have params
        if (shouldRender && currentHasParams) {
            // Add a small delay to ensure the component is fully mounted
            const timeoutId = setTimeout(() => {
                loadDatacomScript();
            }, 100);

            return () => {
                clearTimeout(timeoutId);
            };
        }        // Cleanup function
        return () => {
            // Note: We don't remove the script on unmount as it might be used by other components
        };
    }, [currentHasParams, shouldRender]);    // Additional cleanup for navigation changes
    useEffect(() => {
        const handleVisibilityChange = () => {
            if (document.hidden) {
                // Page is being hidden (e.g., tab switch or navigation)
                simpleCleanupDatacom();
            }
        };

        document.addEventListener('visibilitychange', handleVisibilityChange);

        return () => {
            document.removeEventListener('visibilitychange', handleVisibilityChange);
        };
    }, []);

    // Update plugin attributes when search params change
    useEffect(() => {
        if (pluginRef.current && currentHasParams && scriptLoadedRef.current) {
            // Pass search parameters to the plugin
            const params = new URLSearchParams(searchParams.toString());

            // Add search parameters as data attributes if they exist
            if (params.toString()) {
                pluginRef.current.setAttribute('data-search-params', params.toString());

                // Clear existing content and re-initialize
                pluginRef.current.innerHTML = '';

                const reinitializePlugin = () => {
                    if (window.dtc && pluginRef.current) {
                        try {
                            window.dtc.init(pluginRef.current);
                        } catch {
                            // Fallback to custom event
                            const event = new CustomEvent('datacom-params-updated', {
                                detail: { params: params.toString() }
                            });
                            window.dispatchEvent(event);
                        }
                    } else {
                        // Trigger custom event for fallback
                        const event = new CustomEvent('datacom-params-updated', {
                            detail: { params: params.toString() }
                        });
                        window.dispatchEvent(event);
                    }
                };

                // Wait for DOM to be ready
                setTimeout(reinitializePlugin, 300);
            }
        }
    }, [searchParams, currentHasParams]);    // Don't render anything if conditions aren't met
    if (!shouldRender) {
        return null;
    }

    return (
        <div className={`datacom-plugin-container ${className}`}>            <div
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
