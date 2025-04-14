
import React, { Suspense } from 'react';
import FlightSearchTemplate from '@/components/templates/FlightSearchTemplate';
import Loading from '@/app/loading';
import { Metadata } from 'next';
import LayoutWrapper from '@/components/layouts/LayoutWrapper';
import { parseISO, format } from 'date-fns';
import { fetchFlightPricesForRange } from '@/services/flightPriceService';
import { searchFlights, formatDateForApi } from '@/services/flightSearchService';

// export const metadata: Metadata = {
//     title: 'Vé máy bay giá rẻ | Vietnam Tickets',
//     description: 'Tìm và đặt vé máy bay giá rẻ cho các chuyến bay trong nước và quốc tế tại Vietnam Tickets. So sánh giá vé từ nhiều hãng hàng không và đặt vé với giá tốt nhất.',
// };

async function getFlightData(
    origin: string,
    destination: string,
    departDate: Date,
    returnDate: Date | undefined,
    adults: number,
    children: number,
    infants: number,
    airline: string) {
    try {
        return searchFlights(
            origin,
            destination,
            departDate,
            returnDate,
            adults,
            children,
            infants,
            airline
        );
    } catch (error) {
        console.error('Error fetching flight data:', error);
        return { success: false };
    }
}


async function getFlightPricesData(
    origin: string,
    destination: string,
    departDate: Date,
    days: number
) {
    // Fetch flight prices for the selected route (for date navigation)
    const flightPrices = await fetchFlightPricesForRange(
        origin,
        destination,
        departDate,
        days // Use the days parameter for fetching prices
    );    // Map API response to a more convenient format for the component
    return flightPrices.map(price => ({
        date: price.Date,
        price: price.Price,
        priceFormat: price.PriceFormat
    }));
}

export default async function FlightSearchPage({
    searchParams
}: {
    searchParams?: { [key: string]: string | string[] | undefined }
}) {    // Need to handle searchParams safely since it's a dynamic API
    // Use default values for parameters if not available
    const params = await searchParams || {};

    // Extract search parameters
    const origin = typeof params.origin === 'string' ? params.origin : 'HAN';
    const destination = typeof params.destination === 'string' ? params.destination : 'SGN';

    // Parse departure date or use default (today)
    let departDate: Date;
    const departDateParam = params.departDate;
    if (typeof departDateParam === 'string' && departDateParam) {
        try {
            departDate = parseISO(departDateParam);
            // Validate if the date is valid
            if (isNaN(departDate.getTime())) {
                departDate = new Date();
            }
        } catch {
            departDate = new Date();
        }
    } else {
        departDate = new Date();
    }

    // Get passenger counts from query params or use defaults
    const adults = typeof params.adults === 'string' ? parseInt(params.adults, 10) || 1 : 1;
    const children = typeof params.children === 'string' ? parseInt(params.children, 10) || 0 : 0;
    const infants = typeof params.infants === 'string' ? parseInt(params.infants, 10) || 0 : 0;

    // Get airline from query params if available
    const airline = typeof params.airline === 'string' ? params.airline : '';

    // Get return date if available (for round-trip flights)
    let returnDate: Date | undefined;
    const returnDateParam = params.returnDate;
    if (typeof returnDateParam === 'string' && returnDateParam) {
        try {
            returnDate = parseISO(returnDateParam);
            // Validate if the date is valid
            if (isNaN(returnDate.getTime())) {
                returnDate = undefined;
            }
        } catch {
            returnDate = undefined;
        }
    }

    // Call search flights service to get flight data
    const flightData = await getFlightData(
        origin,
        destination,
        departDate,
        returnDate,
        adults,
        children,
        infants,
        airline
    );

    const datePricesData = await getFlightPricesData(
        origin,
        destination,
        departDate,
        7 // Fetch prices for 7 days
    );


    // Initiate both requests in parallel
    const [flights, datePrices] = await Promise.all([flightData, datePricesData])


    return (
        <LayoutWrapper>
            <Suspense fallback={<Loading />}>
                <FlightSearchTemplate
                    initialDatePrices={datePrices}
                    initialSearchParams={{
                        origin,
                        destination,
                        departDate
                    }}
                    flightData={flights}
                />
            </Suspense>
        </LayoutWrapper>
    );
}
