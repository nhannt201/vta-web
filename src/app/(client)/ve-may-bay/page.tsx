export const dynamic = 'force-dynamic';

import React from 'react';
import LayoutWrapper from '@/components/layouts/LayoutWrapper';
import { Metadata } from 'next';
import DatacomFlightSSR from '@/components/organisms/DatacomFlightPlugin/DatacomFlightSSR';
import DefaultFlightSearch from '@/components/organisms/DefaultFlightSearch';
import { DatacomFlightSearchParams, parseDatacomFlightParams, parseDateFromDatacom } from '@/utils/datacomFlightParamsUtils';
import { getStaticPages } from '@/actions/staticPageActions';
import { getSiteConfig } from '@/actions/siteConfigActions';
import { getCityNameFromCode } from '@/utils/geocodeUtils';
import truncate from 'lodash/truncate';
import _isEmpty from 'lodash/isEmpty';
import FlightPageStructuredData from '@/components/seo/FlightPageStructuredData';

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
        }        // Define replacement map - params already contain city names
        const replacements = {
            '[origin]': safeParams.origin || 'điểm đi',
            '[destination]': safeParams.destination || 'điểm đến',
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
    const flightPageThumbnail = staticPagesData.data?.flightPageThumbnail;    // Parse Datacom parameters
    const params = (await searchParams) || {};
    const dtcr = typeof params.dtcr === 'string' ? params.dtcr : undefined;
    const dtcp = typeof params.dtcp === 'string' ? params.dtcp : '100';

    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || '';

    // Build canonical URL with current params
    let canonicalUrl = `${baseUrl}/ve-may-bay`;
    const urlParams = new URLSearchParams();

    // Add all existing params to canonical URL
    Object.entries(params).forEach(([key, value]) => {
        if (value && typeof value === 'string') {
            urlParams.append(key, value);
        } else if (Array.isArray(value) && value.length > 0) {
            // For array values, use the first value
            urlParams.append(key, value[0]);
        }
    });

    if (urlParams.toString()) {
        canonicalUrl = `${canonicalUrl}?${urlParams.toString()}`;
    }

    // Set robots based on configuration
    const robots = flightPageConfig.indexFollow
        ? { index: true, follow: true }
        : { index: false, follow: false };

    // Try to parse Datacom parameters
    let flightParams: DatacomFlightSearchParams | null = null;
    let hasValidRoute = false;

    if (dtcr && dtcp) {
        try {
            flightParams = parseDatacomFlightParams(dtcr, dtcp);

            // Validate if we have a valid route
            hasValidRoute = Boolean(
                flightParams?.origin &&
                flightParams?.destination &&
                flightParams.origin.length === 3 &&
                flightParams.destination.length === 3 &&
                flightParams.origin !== flightParams.destination
            );
        } catch (error) {
            console.error('Error parsing Datacom parameters:', error);
            flightParams = null;
            hasValidRoute = false;
        }
    }

    // If no valid parameters, use default configuration
    if (!hasValidRoute || !flightParams) {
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
    }    // Format dates for display
    let departDateDisplay = 'ngày đi';
    let returnDateDisplay = 'ngày về';

    try {
        if (flightParams.departDate && flightParams.departDate.length === 8) {
            const departDate = parseDateFromDatacom(flightParams.departDate);
            departDateDisplay = departDate.toLocaleDateString('vi-VN');
        }

        if (flightParams.returnDate && flightParams.returnDate.length === 8) {
            const returnDate = parseDateFromDatacom(flightParams.returnDate);
            returnDateDisplay = returnDate.toLocaleDateString('vi-VN');
        }
    } catch (error) {
        console.error('Error parsing dates:', error);
    }    // Create dynamic replacements map with validated data - use city names
    const replacements: Record<string, string | undefined> = {
        origin: getCityNameFromCode(flightParams.origin),
        destination: getCityNameFromCode(flightParams.destination),
        departDate: departDateDisplay,
        returnDate: returnDateDisplay,
        adults: flightParams.adults?.toString(),
        children: flightParams.children?.toString(),
        infants: flightParams.infants?.toString(),
    };

    // For valid routes, use custom route title format
    let title = '';
    let description = '';
    let keywords = '';    // Handle route-specific title with safer approach
    try {
        // Convert airport codes to city names for display
        const originCityName = getCityNameFromCode(flightParams.origin);
        const destinationCityName = getCityNameFromCode(flightParams.destination);

        // Use city names instead of airport codes for better SEO
        title = `Vé máy bay ${originCityName} đi ${destinationCityName}`;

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
        if (flightParams.tripType === 'roundTrip') {
            const roundTripText = flightPageConfig.roundTripText || ' - Khứ hồi';
            title = `${title}${roundTripText}`;
        } else {
            const oneWayText = flightPageConfig.oneWayText || ' - Một chiều';
            title = `${title}${oneWayText}`;
        }        // Generate description and keywords with city names for better SEO
        description = `Tìm vé máy bay giá rẻ từ ${originCityName} đến ${destinationCityName}. So sánh giá vé, đặt vé nhanh chóng và tiện lợi tại Vietnam Tickets.`;
        keywords = `vé máy bay ${originCityName} đi ${destinationCityName}, vé máy bay giá rẻ, đặt vé máy bay, mua vé máy bay`;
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

export default async function FlightPage({
    searchParams,
}: {
    searchParams?: Promise<{ [key: string]: string | string[] }>;
}) {
    const params = await searchParams;
    const hasParams = !_isEmpty(params);

    // Get site configuration for structured data
    const siteConfigResponse = await getSiteConfig();
    const siteConfig = siteConfigResponse.data;

    // Get flight page config - same as generateMetadata
    const staticPagesData = await getStaticPages();
    const flightPageConfig = staticPagesData.data?.flightPage;

    // Parse flight parameters for structured data
    let originCity = '';
    let destinationCity = '';
    let flightRoute = '';
    const breadcrumbs = [
        { name: 'Trang chủ', url: '/', position: 1 },
        { name: 'Vé máy bay', url: '/ve-may-bay', position: 2 }
    ];

    if (hasParams) {
        try {
            // Check if using new datacom format or old format
            if (params.dtcr && params.dtcp) {
                // New datacom format
                const flightParams = parseDatacomFlightParams(params.dtcr as string, params.dtcp as string);
                if (flightParams.origin) {
                    originCity = getCityNameFromCode(flightParams.origin);
                }
                if (flightParams.destination) {
                    destinationCity = getCityNameFromCode(flightParams.destination);
                }
            } else {
                // Old format - check for direct params
                if (params.origin) {
                    originCity = getCityNameFromCode(params.origin as string);
                }
                if (params.destination) {
                    destinationCity = getCityNameFromCode(params.destination as string);
                }
            }

            // Create flight route description
            if (originCity && destinationCity) {
                flightRoute = `Vé máy bay ${originCity} đi ${destinationCity}`;

                // Add route-specific breadcrumb with proper title
                breadcrumbs.push({
                    name: flightRoute,
                    url: `/ve-may-bay?${new URLSearchParams(params as Record<string, string>).toString()}`,
                    position: 3
                });
            }
        } catch (error) {
            console.error('Error parsing flight params for structured data:', error);
        }
    }

    // If no params, show the default search page
    if (!hasParams) {
        // Get static page configuration for DefaultFlightSearch content
        const defaultFlightSearchContent = staticPagesData.data?.flightPage?.defaultFlightSearchContent; return (
            <>
                {/* Structured Data for Flight Service */}
                {siteConfig && (
                    <FlightPageStructuredData
                        siteConfig={siteConfig}
                        breadcrumbs={breadcrumbs}
                        flightPageConfig={flightPageConfig}
                    />
                )}
                <DefaultFlightSearch content={defaultFlightSearchContent} />
                {/* NO DatacomFlightSSR component here since we're using DefaultFlightSearch */}
            </>
        );
    }

    return (
        <>
            {/* Structured Data for Flight Search Results */}
            {siteConfig && (
                <FlightPageStructuredData
                    siteConfig={siteConfig}
                    breadcrumbs={breadcrumbs}
                    flightPageConfig={flightPageConfig}
                />
            )}
            <LayoutWrapper className="pb-6">
                <div className="min-h-screen bg-gray-50">
                    {/* Server-rendered container for Datacom plugin */}
                    <div className="datacom-ssr-container w-full">
                        <div
                            id="dtc-plugin"
                            data-flight-url="/ve-may-bay"
                            data-key="DTC10978"
                            className="w-full min-h-screen"
                        />
                    </div>
                    {/* Client-side script loader - no props needed */}
                    <DatacomFlightSSR />
                </div>
            </LayoutWrapper>
        </>
    );
}
