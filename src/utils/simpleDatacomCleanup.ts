/**
 * Simple cleanup utility for removing Datacom flight plugin elements
 * Uses only native browser APIs - no external dependencies required!
 */

// Simple cleanup function - removes ALL elements containing 'dtc'
export const simpleCleanupDatacom = () => {
    try {
        // Get all elements with dtc in id or class
        const dtcElements = document.querySelectorAll('[id*="dtc"], [class*="dtc"]');
        let removedCount = 0;
        
        dtcElements.forEach(el => {
            // Keep the main plugin container so it can be reused
            if (el.id === 'dtc-plugin') return;
            
            el.remove();
            removedCount++;
        });
        
        console.log(`🧹 Cleaned up ${removedCount} Datacom elements`);
    } catch (e) {
        console.log('Cleanup error:', e);
    }
};

// Auto cleanup when leaving flight page using native browser APIs
export const setupSimpleCleanup = () => {
    if (typeof window === 'undefined') return;
    
    // Cleanup when navigating away using browser's history API
    const originalPushState = window.history.pushState;
    const originalReplaceState = window.history.replaceState;
    
    window.history.pushState = function(...args) {
        const result = originalPushState.apply(this, args);
        // Check if we're leaving the flight page
        if (!window.location.pathname.includes('/ve-may-bay')) {
            setTimeout(simpleCleanupDatacom, 100);
        }
        return result;
    };
    
    window.history.replaceState = function(...args) {
        const result = originalReplaceState.apply(this, args);
        // Check if we're leaving the flight page
        if (!window.location.pathname.includes('/ve-may-bay')) {
            setTimeout(simpleCleanupDatacom, 100);
        }
        return result;
    };
    
    // Cleanup on back/forward navigation
    const handlePopState = () => {
        if (!window.location.pathname.includes('/ve-may-bay')) {
            setTimeout(simpleCleanupDatacom, 100);
        }
    };
    
    // Cleanup when tab loses focus or page unloads
    const handleVisibilityChange = () => {
        if (document.visibilityState === 'hidden') {
            simpleCleanupDatacom();
        }
    };
    
    const handleBeforeUnload = () => {
        simpleCleanupDatacom();
    };
    
    window.addEventListener('popstate', handlePopState);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('beforeunload', handleBeforeUnload);
    
    // Return cleanup function to restore everything
    return () => {
        window.history.pushState = originalPushState;
        window.history.replaceState = originalReplaceState;
        window.removeEventListener('popstate', handlePopState);
        document.removeEventListener('visibilitychange', handleVisibilityChange);
        window.removeEventListener('beforeunload', handleBeforeUnload);
    };
};
