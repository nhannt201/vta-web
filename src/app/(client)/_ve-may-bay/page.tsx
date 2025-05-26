export const dynamic = 'force-dynamic';

import React, { Suspense } from 'react';
import FlightSearchTemplate from '@/components/templates/FlightSearchTemplate';
import Loading from '@/app/(client)/loading';
import LayoutWrapper from '@/components/layouts/LayoutWrapper';
import { parseISO } from 'date-fns';
import { parseFlightSearchParams } from '@/utils/flightParamsUtils';
import { Metadata } from 'next';
import { getStaticPages } from '@/actions/staticPageActions';
import truncate from 'lodash/truncate';
import FlightSearchTemplateSkeleton from '@/components/templates/FlightSearchTemplate/FlightSearchTemplateSkeleton';

/**
 * Replace dynamic placeholders in text with actual values
 * @param text The text containing placeholders like [origin], [destination], etc.
 * @param params The parameters to replace placeholders with
 * @returns The text with placeholders replaced
 */
const replaceDynamicText = (
  text: string,
  params: Record<string, string | undefined>
): string => {
  if (!text) return text;

  try {
    // Clean the text first - remove any problematic characters
    const cleanText = text.replace(/[^\p{L}\p{N}\p{P}\p{Z}^$\n]/gu, '');

    // Create a safe template for each placeholder
    let processedText = cleanText;

    // Sanitize all parameters
    const safeParams: Record<string, string> = {};
    for (const [key, value] of Object.entries(params)) {
      if (value) {
        // Only use alphanumeric and standard punctuation for parameter values
        safeParams[key] = value.replace(/[^\p{L}\p{N}\p{P}\p{Z}^$\n]/gu, '');
      } else {
        safeParams[key] = '';
      }
    }

    // Define replacement map with fallbacks
    const replacements = {
      '[origin]': safeParams.origin && safeParams.origin.length === 3 ? safeParams.origin : 'HAN',
      '[destination]': safeParams.destination && safeParams.destination.length === 3 ? safeParams.destination : 'SGN',
      '[departDate]': safeParams.departDate || 'ngày đi',
      '[returnDate]': safeParams.returnDate || 'ngày về',
      '[tripType]': safeParams.returnDate ? 'khứ hồi' : 'một chiều',
      '[adults]': safeParams.adults || '1',
      '[children]': safeParams.children || '0',
      '[infants]': safeParams.infants || '0',
    };

    // Process each replacement carefully
    for (const [placeholder, value] of Object.entries(replacements)) {
      // Use a simple string replacement rather than regex for safety
      processedText = processedText.split(placeholder).join(value);
    }

    // Limit the length to avoid excessively long strings that could cause issues
    return truncate(processedText, { length: 200, omission: '...' });
  } catch (error) {
    console.error('Error replacing dynamic text:', error);
    return 'Vé máy bay Vietnam Tickets'; // Return a safe fallback if there's an error
  }
};

// Generate metadata for the page
export async function generateMetadata({
  searchParams,
}: {
  searchParams?: Promise<{ [key: string]: string | string[] }>;
}): Promise<Metadata> {
  // Get SEO configuration for flight page
  const staticPagesData = await getStaticPages();
  const flightPageConfig = staticPagesData.data?.flightPage || {
    title: 'Vé máy bay - Tìm kiếm và đặt vé máy bay giá rẻ',
    description:
      'Tìm vé máy bay giá rẻ, so sánh giá vé các hãng. Đặt vé nhanh chóng và tiện lợi tại Vietnam Tickets.',
    keywords:
      'vé máy bay, vé máy bay giá rẻ, đặt vé máy bay, mua vé máy bay, vé máy bay khuyến mãi',
    indexFollow: true,
    defaultOrigin: 'HAN',
    defaultDestination: 'SGN',
    routeTitleFormat: 'Vé máy bay [origin] đi [destination]',
    oneWayText: ' - Một chiều',
    roundTripText: ' - Khứ hồi',
  };
  const flightPageThumbnail = staticPagesData.data?.flightPageThumbnail;

  // Parse parameters
  const searchParamsObj = new URLSearchParams();
  const params = (await searchParams) || {};
  Object.entries(params).forEach(([key, value]) => {
    if (typeof value === 'string') {
      searchParamsObj.set(key, value);
    } else if (Array.isArray(value)) {
      searchParamsObj.set(key, value[0] || '');
    }
  });

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || '';
  const canonicalUrl = `${baseUrl}/ve-may-bay`;
  const flightParams = parseFlightSearchParams(searchParamsObj);

  // Validate search parameters
  const hasValidOrigin = flightParams.origin && flightParams.origin.length === 3;
  const hasValidDestination = flightParams.destination && flightParams.destination.length === 3;
  const hasValidRoute = hasValidOrigin && hasValidDestination &&
    flightParams.origin !== flightParams.destination;

  // Get origin and destination with proper validation
  const origin =
    hasValidOrigin ? flightParams.origin : flightPageConfig.defaultOrigin || 'HAN';
  const destination =
    hasValidDestination ? flightParams.destination : flightPageConfig.defaultDestination || 'SGN';

  // Set robots based on configuration
  const robots = flightPageConfig.indexFollow
    ? { index: true, follow: true }
    : { index: false, follow: false };
  // If no valid search parameters, use the exact configuration without placeholder replacement
  if (!hasValidRoute) {
    // Use truncate to ensure safe length limits for metadata
    const safeTitle = truncate(flightPageConfig.title || 'Vé máy bay - Vietnam Tickets', { length: 100, omission: '...' });
    const safeDescription = truncate(flightPageConfig.description || 'Tìm vé máy bay giá rẻ tại Vietnam Tickets', { length: 160, omission: '...' });
    const safeKeywords = truncate(flightPageConfig.keywords || 'vé máy bay, vé máy bay giá rẻ', { length: 160, omission: '...' });

    return {
      title: safeTitle,
      description: safeDescription,
      keywords: safeKeywords,
      alternates: {
        canonical: canonicalUrl,
      },
      robots,
      openGraph: {
        title: safeTitle,
        description: safeDescription,
        url: canonicalUrl,
        siteName: 'Vietnam Tickets',
        images: flightPageThumbnail
          ? [{ url: flightPageThumbnail.url }]
          : undefined,
        type: 'website',
      },
      twitter: {
        card: 'summary_large_image',
        title: safeTitle,
        description: safeDescription,
        images: flightPageThumbnail
          ? [flightPageThumbnail.url]
          : undefined,
      },
    };
  }

  // Create dynamic replacements map with validated data
  const replacements: Record<string, string | undefined> = {
    origin,
    destination,
    departDate: flightParams.departDate,
    returnDate: flightParams.returnDate,
    adults: flightParams.adults?.toString(),
    children: flightParams.children?.toString(),
    infants: flightParams.infants?.toString(),
  };
  // For valid routes, use custom route title format
  let title = '';
  let description = '';
  let keywords = '';

  // Handle route-specific title with safer approach
  try {
    if (hasValidRoute) {
      // Use hardcoded format for maximum safety if needed
      title = `Vé máy bay ${origin} đi ${destination}`;

      // Only attempt to use custom format if it doesn't contain suspicious patterns
      const routeFormat = flightPageConfig.routeTitleFormat || '';
      if (routeFormat &&
        !routeFormat.includes('<') &&
        !routeFormat.includes('>') &&
        !routeFormat.includes('\\')) {
        // Use our safer replacement function
        title = replaceDynamicText(routeFormat, replacements);
      }

      // Add trip type suffix with direct string concatenation for safety
      if (flightParams.returnDate) {
        const roundTripText = flightPageConfig.roundTripText || ' - Khứ hồi';
        title = `${title}${roundTripText}`;
      } else {
        const oneWayText = flightPageConfig.oneWayText || ' - Một chiều';
        title = `${title}${oneWayText}`;
      }

      // Generate description and keywords with direct concatenation
      description = `Tìm vé máy bay giá rẻ từ ${origin} đến ${destination}. So sánh giá vé, đặt vé nhanh chóng và tiện lợi tại Vietnam Tickets.`;
      keywords = `vé máy bay ${origin} đi ${destination}, vé máy bay giá rẻ, đặt vé máy bay, mua vé máy bay`;
    } else {
      // For non-route pages, use the exact configuration
      title = flightPageConfig.title || 'Vé máy bay - Vietnam Tickets';
      description = flightPageConfig.description || 'Tìm vé máy bay giá rẻ tại Vietnam Tickets';
      keywords = flightPageConfig.keywords || 'vé máy bay, vé máy bay giá rẻ';
    }
  } catch (error) {
    console.error('Error generating title:', error);
    // Fallback to safe defaults
    title = 'Vé máy bay - Vietnam Tickets';
    description = 'Tìm vé máy bay giá rẻ tại Vietnam Tickets';
    keywords = 'vé máy bay, vé máy bay giá rẻ';
  }
  return {
    title: truncate(title, { length: 100, omission: '...' }),
    description: truncate(description, { length: 160, omission: '...' }),
    keywords: truncate(keywords, { length: 160, omission: '...' }),
    alternates: {
      canonical: canonicalUrl,
    },
    robots,
    openGraph: {
      title: truncate(title, { length: 100, omission: '...' }),
      description: truncate(description, { length: 160, omission: '...' }),
      url: canonicalUrl,
      siteName: 'Vietnam Tickets',
      images: flightPageThumbnail
        ? [{ url: flightPageThumbnail.url }]
        : undefined,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: truncate(title, { length: 100, omission: '...' }),
      description: truncate(description, { length: 160, omission: '...' }),
      images: flightPageThumbnail
        ? [flightPageThumbnail.url]
        : undefined,
    },
  };
}

export default async function FlightSearchPage({
  searchParams,
}: {
  searchParams?: Promise<{ [key: string]: string | string[] }>;
}) {
  // Xử lý searchParams
  const params = (await searchParams) || {};

  const searchParamsObj = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (typeof value === 'string') {
      searchParamsObj.set(key, value);
    } else if (Array.isArray(value)) {
      searchParamsObj.set(key, value[0] || '');
    }
  });

  // Parse parameters
  const flightParams = parseFlightSearchParams(searchParamsObj);

  // Lấy thông tin tìm kiếm
  const origin = flightParams.origin || 'HAN';
  const destination = flightParams.destination || 'SGN';

  // Parse dates
  let departDate: Date;
  try {
    departDate = flightParams.departDate
      ? parseISO(flightParams.departDate)
      : new Date();
    if (isNaN(departDate.getTime())) {
      departDate = new Date();
    }
  } catch {
    departDate = new Date();
  }

  // Lấy ngày về nếu có
  let returnDate: Date | undefined;
  if (flightParams.returnDate) {
    try {
      returnDate = parseISO(flightParams.returnDate);
      if (isNaN(returnDate.getTime())) {
        returnDate = undefined;
      }
    } catch {
      returnDate = undefined;
    }
  }

  return (
    <Suspense fallback={<FlightSearchTemplateSkeleton />}>
      <LayoutWrapper>
        <FlightSearchTemplate
          initialSearchParams={{
            origin,
            destination,
            departDate,
            returnDate: returnDate,
            adults: flightParams.adults || 1,
            children: flightParams.children || 0,
            infants: flightParams.infants || 0,
            tripType: returnDate ? 'roundTrip' : 'oneWay',
          }}
        />
      </LayoutWrapper>
    </Suspense>
  );
}
