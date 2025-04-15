
import React, { Suspense } from 'react';
import FlightSearchTemplate from '@/components/templates/FlightSearchTemplate';
import Loading from '@/app/loading';
import { Metadata } from 'next';
import LayoutWrapper from '@/components/layouts/LayoutWrapper';
import { parseISO } from 'date-fns';
import { fetchFlightPricesForRange } from '@/services/flightPriceService';
import { searchFlightsMultiAirline } from '@/services/flightSearchService';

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
) {
    try {
        return searchFlightsMultiAirline(
            origin,
            destination,
            departDate,
            returnDate,
            adults,
            children,
            infants,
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
    returnDate?: Date
) {
    // Tính toán các ngày lấy giá vé để giảm số lượng API calls
    // Lấy 3 ngày trước và 3 ngày sau ngày khởi hành (tổng 7 ngày)
    const daysForOneWay = 7;

    // Khởi tạo ngày bắt đầu trước ngày khởi hành 3 ngày
    const baseDepartDate = new Date(departDate);
    baseDepartDate.setDate(baseDepartDate.getDate() - 3);

    // Fetch flight prices for departure (for date navigation)
    const departPrices = await fetchFlightPricesForRange(
        origin,
        destination,
        baseDepartDate,
        daysForOneWay
    );

    // Nếu có ngày về (round trip), thì lấy thêm giá cho ngày về
    let returnPrices: any[] = [];
    if (returnDate) {
        // Khởi tạo ngày bắt đầu trước ngày về 3 ngày
        const baseReturnDate = new Date(returnDate);
        baseReturnDate.setDate(baseReturnDate.getDate() - 3);

        // Fetch prices cho ngày về
        returnPrices = await fetchFlightPricesForRange(
            destination, // Đảo ngược origin/destination cho chuyến về
            origin,
            baseReturnDate,
            daysForOneWay
        );
    }

    // Map API response to a more convenient format for the component
    const departPricesFormatted = departPrices.map(price => ({
        date: price.Date,
        price: price.Price,
        priceFormat: price.PriceFormat,
        isReturn: false // Đánh dấu là giá cho chuyến đi
    }));

    const returnPricesFormatted = returnPrices.map(price => ({
        date: price.Date,
        price: price.Price,
        priceFormat: price.PriceFormat,
        isReturn: true // Đánh dấu là giá cho chuyến về
    }));

    // Gộp cả hai mảng giá vé
    return [...departPricesFormatted, ...returnPricesFormatted];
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
    );    // Initiate both requests in parallel
    const [flights, datePrices] = await Promise.all([
        flightData,
        getFlightPricesData(origin, destination, departDate, returnDate)
    ])

    return (
        <Suspense fallback={<Loading />}>
            <LayoutWrapper>

                <FlightSearchTemplate
                    initialDatePrices={datePrices}
                    initialSearchParams={{
                        origin,
                        destination,
                        departDate
                    }}
                    flightData={flights}
                />

            </LayoutWrapper>
        </Suspense>
    );
}
