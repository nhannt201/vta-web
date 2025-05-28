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

interface DatacomFlightPluginProps {
    flightUrl: string;
}

export default function DatacomFlightPlugin({
    flightUrl,
}: DatacomFlightPluginProps) {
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
                toggleAirportList(false); // Hide airport list when plugin initialization fails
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
            toggleAirportList(false); // Hide airport list when content is empty
        };

        // Add event listeners
        window.addEventListener('datacomPluginInitialized', handlePluginInitialized as EventListener);
        window.addEventListener('datacomPluginContentReady', handleContentReady as EventListener);
        window.addEventListener('datacomPluginEmptyContent', handleEmptyContent as EventListener);

        // Fallback timeout to hide loading spinner if no event received
        const fallbackTimeout = setTimeout(() => {
            setIsLoading(false);
            // Don't change airport list visibility in fallback case
        }, 3000);

        // Initial check for airport list visibility
        toggleAirportList(false); // Hide by default until plugin is active

        // Cleanup
        return () => {
            window.removeEventListener('datacomPluginInitialized', handlePluginInitialized as EventListener);
            window.removeEventListener('datacomPluginContentReady', handleContentReady as EventListener);
            window.removeEventListener('datacomPluginEmptyContent', handleEmptyContent as EventListener);
            clearTimeout(fallbackTimeout);
            toggleAirportList(false); // Hide when component unmounts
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