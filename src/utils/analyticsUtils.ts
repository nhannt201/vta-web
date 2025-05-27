/**
 * Utility functions for Google Analytics and Google Tag Manager tracking
 */

// Define types for analytics data
interface GTMDataLayerItem {
  event?: string;
  [key: string]: unknown;
}

interface EventParameters {
  event_category?: string;
  event_label?: string;
  value?: number;
  custom_parameters?: Record<string, string | number | boolean>;
}

/**
 * Send a custom event to Google Analytics
 */
export const trackEvent = (
  eventName: string,
  parameters?: EventParameters
) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', eventName, {
      event_category: parameters?.event_category,
      event_label: parameters?.event_label,
      value: parameters?.value,
      ...parameters?.custom_parameters,
    });
  }
};

/**
 * Track page view
 */
export const trackPageView = (url: string, title?: string) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('config', 'GA_MEASUREMENT_ID', {
      page_location: url,
      page_title: title,
    });
  }
};

/**
 * Track conversion event
 */
export const trackConversion = (
  conversionId: string,
  conversionLabel?: string,
  value?: number,
  currency = 'VND'
) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'conversion', {
      send_to: `${conversionId}/${conversionLabel}`,
      value: value,
      currency: currency,
    });
  }
};

/**
 * Track e-commerce purchase
 */
export const trackPurchase = (
  transactionId: string,
  value: number,
  currency = 'VND',
  items?: Array<{
    item_id: string;
    item_name: string;
    category: string;
    quantity: number;
    price: number;
  }>
) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'purchase', {
      transaction_id: transactionId,
      value: value,
      currency: currency,
      items: items,
    });
  }
};

/**
 * Track flight booking specific events
 */
export const trackFlightBooking = {
  searchFlight: (departure: string, destination: string, passengers: number) => {
    trackEvent('search_flight', {
      event_category: 'Flight',
      event_label: `${departure} to ${destination}`,
      custom_parameters: {
        departure_city: departure,
        destination_city: destination,
        passenger_count: passengers,
      },
    });
  },

  selectFlight: (flightNumber: string, price: number, route: string) => {
    trackEvent('select_flight', {
      event_category: 'Flight',
      event_label: flightNumber,
      value: price,
      custom_parameters: {
        flight_number: flightNumber,
        route: route,
      },
    });
  },

  beginCheckout: (flightNumber: string, totalPrice: number) => {
    trackEvent('begin_checkout', {
      event_category: 'Flight',
      event_label: flightNumber,
      value: totalPrice,
      custom_parameters: {
        flight_number: flightNumber,
      },
    });
  },

  completePurchase: (
    bookingRef: string,
    totalPrice: number,
    flightDetails: {
      flight_number: string;
      departure: string;
      destination: string;
      passenger_count: number;
    }
  ) => {
    trackPurchase(
      bookingRef,
      totalPrice,
      'VND',
      [
        {
          item_id: flightDetails.flight_number,
          item_name: `Flight ${flightDetails.departure} - ${flightDetails.destination}`,
          category: 'Flight Ticket',
          quantity: flightDetails.passenger_count,
          price: totalPrice,
        },
      ]
    );
  },
};

/**
 * Push custom data to GTM dataLayer
 */
export const pushToDataLayer = (data: GTMDataLayerItem) => {
  if (typeof window !== 'undefined' && window.dataLayer) {
    window.dataLayer.push(data as object);
  }
};

/**
 * Track user engagement
 */
export const trackEngagement = {
  scrollDepth: (percentage: number) => {
    trackEvent('scroll', {
      event_category: 'Engagement',
      custom_parameters: {
        scroll_depth: percentage,
      },
    });
  },

  timeOnPage: (seconds: number) => {
    trackEvent('timing_complete', {
      event_category: 'Engagement',
      custom_parameters: {
        time_on_page: seconds,
      },
    });
  },

  fileDownload: (filename: string, fileType: string) => {
    trackEvent('file_download', {
      event_category: 'Downloads',
      event_label: filename,
      custom_parameters: {
        file_extension: fileType,
      },
    });
  },

  externalLinkClick: (url: string) => {
    trackEvent('click', {
      event_category: 'External Link',
      event_label: url,
    });
  },
};
