if (window.datacomPluginWrapperLoaded) {
} else {
    window.datacomPluginWrapperLoaded = true;
    const loadOriginalPlugin = () => {
        return new Promise((resolve, reject) => {
            applyPatches();
            const existingScript = document.querySelector('script[src="https://plg.datacom.vn/js/plugin.js"]');
            if (existingScript) {
                existingScript.remove();
            }
            if (window.dtcPlugin) {
                delete window.dtcPlugin;
            }
            const script = document.createElement('script');
            script.src = 'https://plg.datacom.vn/js/plugin.js';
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

    const applyPatches = () => {
        if (!window._dtcOriginalQuerySelector) {
            window._dtcOriginalQuerySelector = document.querySelector;
            window._dtcOriginalAddEventListener = document.addEventListener;
            document.querySelector = function(selector) {
                const result = window._dtcOriginalQuerySelector.call(this, selector);
                if ((selector === '.dtc-dropdown-pax' || selector === '.dtc-dropdown-prefer-cabin') && !result) {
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
            document.addEventListener = function(type, listener, options) {
                if (type === 'click') {
                    const saferListener = function(event) {
                        try {
                            listener.call(this, event);
                        } catch (error) {
                            if (!error.message.includes("Cannot read properties of null")) {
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

    const createEnhancedPlugin = () => {
        let isPluginActive = false;
        let currentUrlParams = '';
        let contentCheckTimer = null;

        const toggleAirportList = (show) => {
            const airportList = document.getElementById('dtcListAirport');
            if (airportList) {
                if (!show) {
                    const urlParams = new URLSearchParams(window.location.search);
                    if (urlParams.toString().length > 0) {
                        return;
                    }
                }
                airportList.style.display = show ? 'block' : 'none';
            }
        };

        const shouldInitialize = () => {
            const urlParams = new URLSearchParams(window.location.search);
            const hasUrlParams = urlParams.toString().length > 0;
            const dtcPluginElement = document.getElementById('dtc-plugin');
            const hasDtcPlugin = dtcPluginElement !== null;
            let isCorrectPage = false;
            if (hasDtcPlugin) {
                const flightUrl = dtcPluginElement.getAttribute('data-flight-url');
                const currentPath = window.location.pathname;
                isCorrectPage = currentPath === flightUrl;
            }
            return hasUrlParams && hasDtcPlugin && isCorrectPage;
        };

        const checkEmptyPlugin = () => {
            const pluginElement = document.getElementById('dtc-plugin');
            if (pluginElement && pluginElement.style.display !== 'none') {
                const isEmpty = !pluginElement.innerHTML.trim();
                const urlParams = new URLSearchParams(window.location.search);
                const hasUrlParams = urlParams.toString().length > 0;
                if (isEmpty && hasUrlParams) {
                    window.dispatchEvent(new CustomEvent('datacomPluginEmptyContent'));
                    setTimeout(() => {
                        window.location.reload();
                    }, 300);
                    return true;
                }
            }
            return false;
        };

        const startContentMonitor = () => {
            if (contentCheckTimer) {
                clearInterval(contentCheckTimer);
            }
            if (checkEmptyPlugin()) return;
            contentCheckTimer = setInterval(() => {
                checkEmptyPlugin();
            }, 2000);
            setTimeout(() => {
                if (contentCheckTimer) {
                    clearInterval(contentCheckTimer);
                    contentCheckTimer = null;
                }
            }, 10000);
        };

        const stopContentMonitor = () => {
            if (contentCheckTimer) {
                clearInterval(contentCheckTimer);
                contentCheckTimer = null;
            }
        };

        const tryInitialize = (retryCount = 0, maxRetries = 20) => {
            if (shouldInitialize()) {
                if (typeof window.dtcPlugin !== 'undefined' && window.dtcPlugin.init) {
                    try {
                        window.dtcPlugin.init();
                        isPluginActive = true;
                        currentUrlParams = new URLSearchParams(window.location.search).toString();
                        toggleAirportList(true);
                        startContentMonitor();
                        setTimeout(() => {
                            const pluginElement = document.getElementById('dtc-plugin');
                            const hasContent = pluginElement && pluginElement.innerHTML.trim().length > 0;
                            if (hasContent) {
                                window.dispatchEvent(new CustomEvent('datacomPluginContentReady'));
                            } else {
                                if (pluginElement) {
                                    window.dispatchEvent(new CustomEvent('datacomPluginEmptyContent'));
                                    setTimeout(() => {
                                        if (!pluginElement.innerHTML.trim()) {
                                            window.location.reload();
                                            return;
                                        }
                                    }, 1000);
                                }
                            }
                            window.dispatchEvent(new CustomEvent('datacomPluginInitialized', { 
                                detail: { success: true, hasContent }
                            }));
                        }, 500);
                    } catch (error) {
                        toggleAirportList(false);
                        window.location.reload();
                        window.dispatchEvent(new CustomEvent('datacomPluginInitialized', { 
                            detail: { success: false, reason: 'initialization error' }
                        }));
                    }
                } else {
                    if (retryCount < maxRetries) {
                        setTimeout(() => tryInitialize(retryCount + 1, maxRetries), 100);
                    } else {
                        toggleAirportList(false);
                        window.dispatchEvent(new CustomEvent('datacomPluginInitialized', { 
                            detail: { success: false, reason: 'dtcPlugin not available' }
                        }));
                    }
                }
            } else if (retryCount < maxRetries) {
                setTimeout(() => tryInitialize(retryCount + 1, maxRetries), 100);
            } else {
                toggleAirportList(false);
                window.dispatchEvent(new CustomEvent('datacomPluginInitialized', { 
                    detail: { success: false, reason: 'initialization conditions not met' }
                }));
            }
        };

        const monitorUrlChanges = () => {
            const originalPushState = history.pushState;
            const originalReplaceState = history.replaceState;
            history.pushState = function(state, title, url) {
                originalPushState.apply(history, arguments);
                handleUrlChange();
            };
            history.replaceState = function(state, title, url) {
                originalReplaceState.apply(history, arguments);
                handleUrlChange();
            };
            window.addEventListener('popstate', handleUrlChange);
            window.addEventListener('hashchange', handleUrlChange);
        };

        const handleUrlChange = () => {
            const newUrlParams = new URLSearchParams(window.location.search).toString();
            if (newUrlParams !== currentUrlParams) {
                stopContentMonitor();
                if (!newUrlParams && window.datacomPluginWrapper && window.datacomPluginWrapper.toggleAirportList) {
                    window.datacomPluginWrapper.toggleAirportList(false);
                } else if (newUrlParams && window.datacomPluginWrapper && window.datacomPluginWrapper.toggleAirportList) {
                    window.datacomPluginWrapper.toggleAirportList(true);
                }
                cleanup();
                currentUrlParams = newUrlParams;
                if (newUrlParams) {
                    setTimeout(() => {
                        tryInitialize();
                        setTimeout(() => {
                            startContentMonitor();
                        }, 1000);
                    }, 100);
                }
            }
        };

        const cleanup = () => {
            isPluginActive = false;
            const urlParams = new URLSearchParams(window.location.search);
            if (urlParams.toString().length === 0) {
                toggleAirportList(false);
            }
            stopContentMonitor();
            const pluginElement = document.getElementById('dtc-plugin');
            if (pluginElement) {
                pluginElement.innerHTML = '';
                pluginElement.style.display = 'none';
            }
            if (typeof window.dtcPlugin !== 'undefined' && window.dtcPlugin.cleanup) {
                try {
                    window.dtcPlugin.cleanup();
                } catch (error) {
                }
            }
            document.querySelectorAll('[data-dtc-plugin], .dtc-overlay, .dtc-modal').forEach(el => {
                el.remove();
            });
        };

        const reinitialize = () => {
            stopContentMonitor();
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
            toggleAirportList
        };
    };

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

    const originalErrorHandler = window.onerror;
    window.onerror = function(message, source, lineno, colno, error) {
        if (message && message.includes("Cannot read properties of null (reading 'classList')")) {
            return true;
        }
        if (source && source.includes('plg.datacom.vn') && !message.includes('Cannot read properties of null')) {
            window.location.reload();
            return true;
        }
        if (originalErrorHandler) {
            return originalErrorHandler.apply(this, arguments);
        }
        return false;
    };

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

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initializeEnhancedPlugin);
    } else {
        initializeEnhancedPlugin();
    }

    window.checkEmptyDatacomPlugin = () => {
        if (window.datacomPluginWrapper && window.datacomPluginWrapper.checkEmptyPlugin) {
            return window.datacomPluginWrapper.checkEmptyPlugin();
        }
        return false;
    };
}