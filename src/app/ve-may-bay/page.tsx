
import React, { Suspense } from 'react';
import FlightSearchTemplate from '@/components/templates/FlightSearchTemplate';
import Loading from '@/app/loading';
import { Metadata } from 'next';
import LayoutWrapper from '@/components/layouts/LayoutWrapper';
import { format, parseISO, addDays } from 'date-fns';
import { fetchFlightPricesForRange } from '@/services/flightPriceService';

// export const metadata: Metadata = {
//     title: 'Vé máy bay giá rẻ | Vietnam Tickets',
//     description: 'Tìm và đặt vé máy bay giá rẻ cho các chuyến bay trong nước và quốc tế tại Vietnam Tickets. So sánh giá vé từ nhiều hãng hàng không và đặt vé với giá tốt nhất.',
// };

export default async function FlightSearchPage({
    searchParams
}: {
    searchParams?: { [key: string]: string | string[] | undefined }
}) {
    // Need to handle searchParams safely since it's a dynamic API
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

    // Fetch flight prices for the selected route
    const flightPrices = await fetchFlightPricesForRange(
        origin,
        destination,
        departDate,
        7 // Fetch prices for 7 days
    );

    // Map API response to a more convenient format for the component
    const datePrices = flightPrices.map(price => ({
        date: price.Date,
        price: price.Price,
        priceFormat: price.PriceFormat
    }));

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
                />
            </Suspense>
        </LayoutWrapper>
    );
}
