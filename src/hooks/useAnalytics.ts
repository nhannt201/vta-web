'use client';

import { useEffect } from 'react';
import { trackEvent, trackPageView, trackFlightBooking, trackEngagement, pushToDataLayer } from '@/utils/analyticsUtils';

/**
 * Custom hook để sử dụng Google Analytics tracking
 */
export const useAnalytics = () => {
  // Track page view khi component mount
  useEffect(() => {
    const url = window.location.href;
    const title = document.title;
    trackPageView(url, title);
  }, []);

  return {
    trackEvent,
    trackPageView,
    trackFlightBooking,
    trackEngagement,
    pushToDataLayer,
  };
};

/**
 * Hook để track scroll depth
 */
export const useScrollTracking = (threshold = [25, 50, 75, 90]) => {
  useEffect(() => {
    const trackedPercentages = new Set<number>();
    
    const handleScroll = () => {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = Math.round((scrollTop / docHeight) * 100);

      threshold.forEach((percent) => {
        if (scrollPercent >= percent && !trackedPercentages.has(percent)) {
          trackedPercentages.add(percent);
          trackEngagement.scrollDepth(percent);
        }
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [threshold]);
};

/**
 * Hook để track time on page
 */
export const useTimeTracking = (intervalSeconds = 30) => {
  useEffect(() => {
    const startTime = Date.now();
    
    const trackTime = () => {
      const timeSpent = Math.round((Date.now() - startTime) / 1000);
      trackEngagement.timeOnPage(timeSpent);
    };

    const interval = setInterval(trackTime, intervalSeconds * 1000);
    
    // Track khi user rời trang
    const handleBeforeUnload = () => {
      trackTime();
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    
    return () => {
      clearInterval(interval);
      window.removeEventListener('beforeunload', handleBeforeUnload);
      trackTime(); // Track lần cuối khi component unmount
    };
  }, [intervalSeconds]);
};
