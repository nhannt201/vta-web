/**
 * Datacom Plugin Wrapper
 * Simplified version with core initialization logic and error handling
 */

// Prevent double loading
if (window.datacomPluginWrapperLoaded) {
    // Already loaded, exit early
} else {
    window.datacomPluginWrapperLoaded = true;

    // Load the original plugin first
    const loadOriginalPlugin = () => {
        return new Promise((resolve, reject) => {
            // Apply patches BEFORE loading the plugin
            applyPatches();
            // Remove existing plugin script if it exists
            const existingScript = document.querySelector('script[src="https://plg.datacom.vn/js/plugin.js"]');
            if (existingScript) {
                existingScript.remove();
            }
            
            // Clear existing plugin object
            if (window.dtcPlugin) {
                delete window.dtcPlugin;
            }
            const script = document.createElement('script');
            script.src = 'https://plg.datacom.vn/js/plugin.js'; // Removed cache bust
            script.onload = () => {
                resolve();
            };
            script.onerror = () => {
                window.location.reload();
                reject(new Error('Failed to load original plugin'));
            };
            
            document.head.appendChild(script);
        });
    };

    // Apply all patches before loading the original plugin
    const applyPatches = () => {
        // Store original methods
        if (!window._dtcOriginalQuerySelector) {
            window._dtcOriginalQuerySelector = document.querySelector;
            window._dtcOriginalAddEventListener = document.addEventListener;
            
            // Override querySelector to handle null returns safely
            document.querySelector = function(selector) {
                const result = window._dtcOriginalQuerySelector.call(this, selector);
                
                // If it's the problematic dropdown selectors and returns null
                if ((selector === '.dtc-dropdown-pax' || selector === '.dtc-dropdown-prefer-cabin') && !result) {
                    // Return a mock object that behaves safely
                    return {
                        classList: {
                            contains: () => false,
                            add: () => {},
                            remove: () => {},
                            toggle: () => {},
                            replace: () => {}
                        },
                        style: {
                            top: '',
                            left: '',
                            width: ''
                        },
                        getBoundingClientRect: () => ({ 
                            top: 0, left: 0, width: 100, height: 30 
                        }),
                        closest: () => null,
                        contains: () => false
                    };
                }
                
                return result;
            };
            
            // Override addEventListener to patch click handlers
            document.addEventListener = function(type, listener, options) {
                if (type === 'click') {
                    // Create a safer version of any click listener
                    const saferListener = function(event) {
                        try {
                            listener.call(this, event);
                        } catch (error) {
                            if (error.message.includes("Cannot read properties of null")) {
                                // Silently handle null property errors
                            } else {
                                // Re-throw other errors
                                throw error;
                            }
                        }
                    };
                    
                    window._dtcOriginalAddEventListener.call(this, type, saferListener, options);
                } else {
                    window._dtcOriginalAddEventListener.call(this, type, listener, options);
                }
            };
        }
    };

    // Enhanced initialization logic
    const createEnhancedPlugin = () => {
        let isPluginActive = false;
        let currentUrlParams = '';
        let contentCheckTimer = null;
        
        // Toggle airport list visibility
        const toggleAirportList = (show) => {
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
        
        // Check if plugin should initialize
        const shouldInitialize = () => {
            // Check if urlParams exist
            const urlParams = new URLSearchParams(window.location.search);
            const hasUrlParams = urlParams.toString().length > 0;
            
            // Check if dtc-plugin element exists
            const dtcPluginElement = document.getElementById('dtc-plugin');
            const hasDtcPlugin = dtcPluginElement !== null;
            
            // Check if current page matches data-flight-url
            let isCorrectPage = false;
            if (hasDtcPlugin) {
                const flightUrl = dtcPluginElement.getAttribute('data-flight-url');
                const currentPath = window.location.pathname;
                isCorrectPage = currentPath === flightUrl;
            }
            
            return hasUrlParams && hasDtcPlugin && isCorrectPage;
        };
        
        // Check for empty plugin content and reload if necessary
        const checkEmptyPlugin = () => {
            const pluginElement = document.getElementById('dtc-plugin');
            if (pluginElement && pluginElement.style.display !== 'none') {
                const isEmpty = !pluginElement.innerHTML.trim();
                const urlParams = new URLSearchParams(window.location.search);
                const hasUrlParams = urlParams.toString().length > 0;
                
                if (isEmpty && hasUrlParams) {
                    // Signal to React component that the content is empty (show loading)
                    window.dispatchEvent(new CustomEvent('datacomPluginEmptyContent'));
                    
                    console.log('Plugin element is empty but URL params exist. Reloading page...');
                    // Wait a bit before reloading to allow spinner to show
                    setTimeout(() => {
                        window.location.reload();
                    }, 300);
                    return true;
                }
            }
            return false;
        };
        
        // Start continuous monitoring for empty plugin
        const startContentMonitor = () => {
            // Clear any existing timer
            if (contentCheckTimer) {
                clearInterval(contentCheckTimer);
            }
            
            // Check immediately
            if (checkEmptyPlugin()) return;
            
            // Set up periodic checks
            contentCheckTimer = setInterval(() => {
                checkEmptyPlugin();
            }, 2000); // Check every 2 seconds
            
            // Stop checking after 10 seconds to save resources
            setTimeout(() => {
                if (contentCheckTimer) {
                    clearInterval(contentCheckTimer);
                    contentCheckTimer = null;
                }
            }, 10000);
        };
        
        // Stop content monitoring
        const stopContentMonitor = () => {
            if (contentCheckTimer) {
                clearInterval(contentCheckTimer);
                contentCheckTimer = null;
            }
        };
        
        // Initialize plugin with retry mechanism
        const tryInitialize = (retryCount = 0, maxRetries = 20) => {
            if (shouldInitialize()) {
                // Check if original plugin's dtcPlugin is available
                if (typeof window.dtcPlugin !== 'undefined' && window.dtcPlugin.init) {
                    try {
                        window.dtcPlugin.init();
                        isPluginActive = true;
                        currentUrlParams = new URLSearchParams(window.location.search).toString();
                        
                        // Show airport list when plugin is active
                        toggleAirportList(true);
                        
                        // Start monitoring for empty content
                        startContentMonitor();
                        
                        // Check for content after initialization
                        setTimeout(() => {
                            const pluginElement = document.getElementById('dtc-plugin');
                            const hasContent = pluginElement && pluginElement.innerHTML.trim().length > 0;
                            
                            if (hasContent) {
                                window.dispatchEvent(new CustomEvent('datacomPluginContentReady'));
                            } else {
                                // If plugin element exists but is empty, show loading and reload
                                if (pluginElement) {
                                    // Signal to React component that content is empty
                                    window.dispatchEvent(new CustomEvent('datacomPluginEmptyContent'));
                                    
                                    // Check again after a short delay to be sure
                                    setTimeout(() => {
                                        if (!pluginElement.innerHTML.trim()) {
                                            window.location.reload();
                                            return;
                                        }
                                    }, 1000);
                                }
                            }
                            
                            // Still send the initialized event with content status
                            window.dispatchEvent(new CustomEvent('datacomPluginInitialized', { 
                                detail: { success: true, hasContent }
                            }));
                        }, 500);
                    } catch (error) {
                        toggleAirportList(false); // Hide airport list on error
                        window.location.reload();
                        window.dispatchEvent(new CustomEvent('datacomPluginInitialized', { 
                            detail: { success: false, reason: 'initialization error' }
                        }));
                    }
                } else {
                    if (retryCount < maxRetries) {
                        setTimeout(() => tryInitialize(retryCount + 1, maxRetries), 100);
                    } else {
                        toggleAirportList(false); // Hide airport list when initialization fails
                        window.dispatchEvent(new CustomEvent('datacomPluginInitialized', { 
                            detail: { success: false, reason: 'dtcPlugin not available' }
                        }));
                    }
                }
            } else if (retryCount < maxRetries) {
                setTimeout(() => tryInitialize(retryCount + 1, maxRetries), 100);
            } else {
                toggleAirportList(false); // Hide airport list when initialization conditions not met
                window.dispatchEvent(new CustomEvent('datacomPluginInitialized', { 
                    detail: { success: false, reason: 'initialization conditions not met' }
                }));
            }
        };
        
        // Monitor URL parameter changes
        const monitorUrlChanges = () => {
            // Store original pushState and replaceState
            const originalPushState = history.pushState;
            const originalReplaceState = history.replaceState;
            
            // Override pushState
            history.pushState = function(state, title, url) {
                originalPushState.apply(history, arguments);
                handleUrlChange();
            };
            
            // Override replaceState
            history.replaceState = function(state, title, url) {
                originalReplaceState.apply(history, arguments);
                handleUrlChange();
            };
            
            window.addEventListener('popstate', handleUrlChange);
            window.addEventListener('hashchange', handleUrlChange);
        };
        
        // Handle URL changes
        const handleUrlChange = () => {
            const newUrlParams = new URLSearchParams(window.location.search).toString();
            
            if (newUrlParams !== currentUrlParams) {
                // Stop any existing content monitor
                stopContentMonitor();
                
                // Only hide airport list if there are no URL parameters
                if (!newUrlParams && window.datacomPluginWrapper && window.datacomPluginWrapper.toggleAirportList) {
                    window.datacomPluginWrapper.toggleAirportList(false);
                } else if (newUrlParams && window.datacomPluginWrapper && window.datacomPluginWrapper.toggleAirportList) {
                    // Show airport list if there are URL parameters
                    window.datacomPluginWrapper.toggleAirportList(true);
                }
                
                // Clean up and reinitialize
                cleanup();
                
                // Reset current params
                currentUrlParams = newUrlParams;
                
                // If we have URL params, restart content monitoring
                if (newUrlParams) {
                    setTimeout(() => {
                        tryInitialize();
                        // Additional check in case initialization doesn't trigger content monitoring
                        setTimeout(() => {
                            startContentMonitor();
                        }, 1000);
                    }, 100);
                }
            }
        };
        
        // Simple cleanup function
        const cleanup = () => {
            isPluginActive = false;
            
            // Only hide airport list if there are no URL parameters
            const urlParams = new URLSearchParams(window.location.search);
            if (urlParams.toString().length === 0) {
                toggleAirportList(false);
            }
            
            // Stop content monitoring
            stopContentMonitor();
            
            // Clear plugin element content
            const pluginElement = document.getElementById('dtc-plugin');
            if (pluginElement) {
                pluginElement.innerHTML = '';
                pluginElement.style.display = 'none';
            }
            
            // Clean up original plugin if possible
            if (typeof window.dtcPlugin !== 'undefined' && window.dtcPlugin.cleanup) {
                try {
                    window.dtcPlugin.cleanup();
                } catch (error) {
                    // Silently handle cleanup errors
                }
            }
            
            // Remove plugin-added elements
            document.querySelectorAll('[data-dtc-plugin], .dtc-overlay, .dtc-modal').forEach(el => {
                el.remove();
            });
        };
        
        // Enhanced reinitialize
        const reinitialize = () => {
            // Stop any existing content monitor
            stopContentMonitor();
            
            // Check for URL parameters before hiding airport list
            const urlParams = new URLSearchParams(window.location.search);
            if (urlParams.toString().length === 0) {
                toggleAirportList(false);
            }
            
            cleanup();
            
            setTimeout(async () => {
                try {
                    await loadOriginalPlugin();
                    
                    setTimeout(() => {
                        tryInitialize();
                        // Additional check for content monitoring
                        setTimeout(startContentMonitor, 1000);
                    }, 500);
                } catch (error) {
                    window.location.reload();
                }
            }, 100);
        };
        
        return {
            initialize: tryInitialize,
            reinitialize,
            shouldInitialize,
            cleanup,
            isActive: () => isPluginActive,
            getCurrentParams: () => currentUrlParams,
            monitorUrlChanges,
            checkEmptyPlugin,
            toggleAirportList // Expose airport list toggle function
        };
    };

    // Main initialization function
    const initializeEnhancedPlugin = async () => {
        try {
            await loadOriginalPlugin();
            
            setTimeout(() => {
                const enhancedPlugin = createEnhancedPlugin();
                window.datacomPluginWrapper = enhancedPlugin;
                enhancedPlugin.monitorUrlChanges();
                enhancedPlugin.initialize();
            }, 200);
        } catch (error) {
            window.location.reload();
        }
    };

    // Add global error handler
    const originalErrorHandler = window.onerror;
    window.onerror = function(message, source, lineno, colno, error) {
        if (message && message.includes("Cannot read properties of null (reading 'classList')")) {
            return true; // Prevent default browser error handling
        }
        
        // Reload the page for specific datacom plugin errors
        if (source && source.includes('plg.datacom.vn') && !message.includes('Cannot read properties of null')) {
            window.location.reload();
            return true;
        }
        
        if (originalErrorHandler) {
            return originalErrorHandler.apply(this, arguments);
        }
        
        return false;
    };

    // Handle unhandled promise rejections
    window.addEventListener('unhandledrejection', function(event) {
        if (event.reason && event.reason.message && 
            event.reason.message.includes("Cannot read properties of null")) {
            event.preventDefault();
        }
        
        if (event.reason && event.reason.stack && 
            event.reason.stack.includes('plg.datacom.vn') && 
            !event.reason.message.includes('Cannot read properties of null')) {
            window.location.reload();
        }
    });

    // Execute initialization based on document state
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initializeEnhancedPlugin);
    } else {
        initializeEnhancedPlugin();
    }
    
    // Global utility to manually check for empty plugin - can be called from console
    window.checkEmptyDatacomPlugin = () => {
        if (window.datacomPluginWrapper && window.datacomPluginWrapper.checkEmptyPlugin) {
            return window.datacomPluginWrapper.checkEmptyPlugin();
        }
        return false;
    };
}