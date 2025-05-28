'use client';

import React, { useState, useEffect } from 'react';
import Script from 'next/script';
import Button from '@/components/atoms/Button';
import useModalStore from '@/store/useModalStore';

// Type declaration for global wrapper
declare global {
    interface Window {
        datacomPluginWrapper?: {
            initialize: () => void;
            reinitialize: () => void;
            cleanup: () => void;
            isActive: () => boolean;
            getCurrentParams: () => string;
            shouldInitialize: () => boolean;
            toggleAirportList: (show: boolean) => void;
        };
    }
}


export default function DatacomFlightPlugin() {
    const [isLoading, setIsLoading] = useState(true);
    const [loadError, setLoadError] = useState(false);

    // Get modal store functions
    const setButtonsPosition = useModalStore(state => state.setButtonsPosition);
    const setShowFixedButtons = useModalStore(state => state.setShowFixedButtons);

    // Effect to set button position based on device and observe modal elements
    useEffect(() => {
        // Check if mobile and set position to 'top'
        const checkMobile = () => {
            const isMobileDevice = window.innerWidth < 768;
            if (isMobileDevice) {
                setButtonsPosition('top');
            } else {
                setButtonsPosition('bottom');
            }
        };

        // Initial check for mobile
        checkMobile();

        // Add resize listener
        window.addEventListener('resize', checkMobile);

        // Set up mutation observer to watch for modal elements
        const observer = new MutationObserver((mutations) => {
            for (const mutation of mutations) {
                if (mutation.type === 'attributes' || mutation.type === 'childList') {
                    // Check if any element with dtc-modal-show or dtc-show exists
                    const hasModalElements = document.querySelector('.dtc-modal-show, .dtc-show');

                    // Hide buttons when modal is shown, show them otherwise
                    setShowFixedButtons(!hasModalElements);
                }
            }
        });

        // Start observing the entire document for changes
        observer.observe(document.body, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ['class']
        });

        // Cleanup
        return () => {
            window.removeEventListener('resize', checkMobile);
            observer.disconnect();
        };
    }, [setButtonsPosition, setShowFixedButtons]);

    // Function to toggle visibility of dtcListAirport
    const toggleAirportList = (show: boolean) => {
        const airportList = document.getElementById('dtcListAirport');
        if (airportList) {
            // Only hide the airport list if there are no URL parameters
            if (!show) {
                const urlParams = new URLSearchParams(window.location.search);
                const hasUrlParams = urlParams.toString().length > 0;
                // If we have URL parameters, don't hide the airport list
                if (hasUrlParams) {
                    return;
                }
            }
            airportList.style.display = show ? 'block' : 'none';
        }
    };

    // Listen for plugin initialization events from wrapper
    useEffect(() => {
        const handlePluginInitialized = (event: CustomEvent) => {
            const { success, hasContent } = event.detail;

            // Only set loading to false if we have content
            // This ensures loading spinner remains visible if plugin is empty
            if (success && hasContent) {
                setIsLoading(false);
                toggleAirportList(true); // Show airport list when plugin is active

                const pluginElement = document.getElementById('dtc-plugin');
                if (pluginElement) {
                    pluginElement.style.display = 'block';
                }
            } else if (!success) {
                setIsLoading(false);
                // Don't hide airport list if URL parameters exist
                const urlParams = new URLSearchParams(window.location.search);
                if (urlParams.toString().length === 0) {
                    toggleAirportList(false);
                }
            }
        };

        // Handle content ready event - this is when we actually have content
        const handleContentReady = () => {
            setIsLoading(false);
            toggleAirportList(true); // Show airport list when content is ready

            const pluginElement = document.getElementById('dtc-plugin');
            if (pluginElement) {
                pluginElement.style.display = 'block';
            }
        };

        // Handle empty content event - show loading again
        const handleEmptyContent = () => {
            setIsLoading(true);
            // Don't hide airport list if URL parameters exist
            const urlParams = new URLSearchParams(window.location.search);
            if (urlParams.toString().length === 0) {
                toggleAirportList(false);
            }
        };

        // Add event listeners
        window.addEventListener('datacomPluginInitialized', handlePluginInitialized as EventListener);
        window.addEventListener('datacomPluginContentReady', handleContentReady as EventListener);
        window.addEventListener('datacomPluginEmptyContent', handleEmptyContent as EventListener);

        // Fallback timeout to hide loading spinner if no event received
        const fallbackTimeout = setTimeout(() => {
            setIsLoading(false);
            // Don't hide airport list in fallback case if URL parameters exist
            const urlParams = new URLSearchParams(window.location.search);
            if (urlParams.toString().length === 0) {
                toggleAirportList(false);
            }
        }, 3000);

        // Initial check for airport list visibility
        const urlParams = new URLSearchParams(window.location.search);
        if (urlParams.toString().length > 0) {
            toggleAirportList(true); // Show if URL parameters exist
        } else {
            toggleAirportList(false); // Hide by default until plugin is active
        }

        // Cleanup
        return () => {
            window.removeEventListener('datacomPluginInitialized', handlePluginInitialized as EventListener);
            window.removeEventListener('datacomPluginContentReady', handleContentReady as EventListener);
            window.removeEventListener('datacomPluginEmptyContent', handleEmptyContent as EventListener);
            clearTimeout(fallbackTimeout);
            // Don't hide when component unmounts if URL parameters exist
            const urlParams = new URLSearchParams(window.location.search);
            if (urlParams.toString().length === 0) {
                toggleAirportList(false);
            }
        };
    }, []);

    const handleScriptLoad = () => {
        // Let the wrapper handle initialization logic
        setTimeout(() => {
            if (window.datacomPluginWrapper) {
                window.datacomPluginWrapper.initialize();
            }
        }, 100);
    };

    const handleScriptError = () => {
        setIsLoading(false);
        setLoadError(true);
    };

    return (
        <>
            <Script
                src="/js/datacom-plugin-wrapper.js"
                strategy="afterInteractive"
                onLoad={handleScriptLoad}
                onError={handleScriptError}
            />

            {/* Loading spinner - only shown while loading */}
            {isLoading && (
                <div className="flex items-center justify-center min-h-[400px]">
                    <div className="flex flex-col items-center space-y-4">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                        <p className="text-gray-600 text-sm">Đang tìm kiếm chuyến bay...</p>
                    </div>
                </div>
            )}

            {/* Script load error state */}
            {loadError && (
                <div className="flex items-center justify-center min-h-[400px]">
                    <div className="text-center">
                        <div className="text-red-500 text-6xl mb-4">❌</div>
                        <h3 className="text-lg font-medium text-gray-900 mb-2">
                            Không thể tìm kiếm chuyến bay
                        </h3>
                        <p className="text-gray-600 mb-4">
                            Vui lòng thử lại sau hoặc liên hệ hỗ trợ
                        </p>
                        <Button
                            variant="primary"
                            size="md"
                            onClick={() => window.location.reload()}
                        >
                            Tải lại trang
                        </Button>
                    </div>
                </div>
            )}

        </>
    );
}