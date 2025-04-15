
import React, { Suspense } from 'react';
import FlightSearchTemplate from '@/components/templates/FlightSearchTemplate';
import Loading from '@/app/loading';
import LayoutWrapper from '@/components/layouts/LayoutWrapper';
import { parseISO } from 'date-fns';
import { fetchFlightPricesForRange, FlightPriceResponse } from '@/services/flightPriceService';
import { searchFlightsMultiAirline } from '@/services/flightSearchService';
import { parseFlightSearchParams } from '@/utils/flightParamsUtils';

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
    // Tổng số ngày cần lấy dữ liệu
    const totalDaysNeeded = 7;

    // Lấy ngày hiện tại
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Đặt giờ về 00:00:00 để so sánh chính xác ngày

    // Tính ngày bắt đầu cho chuyến đi
    let baseDepartDate = new Date(departDate);
    baseDepartDate.setDate(baseDepartDate.getDate() - 3); // Thử lấy từ 3 ngày trước

    // Kiểm tra nếu ngày bắt đầu nằm trong quá khứ, điều chỉnh thành ngày hiện tại
    if (baseDepartDate < today) {
        baseDepartDate = new Date(today);
    }

    // Tính số ngày cần bổ sung thêm ở tương lai
    const daysLost = Math.max(0, Math.floor((today.getTime() - baseDepartDate.getTime()) / (24 * 60 * 60 * 1000)));
    const daysToFetch = totalDaysNeeded + daysLost;

    // Fetch flight prices for departure (for date navigation)
    const departPrices = await fetchFlightPricesForRange(
        origin,
        destination,
        baseDepartDate,
        daysToFetch
    );

    // Nếu có ngày về (round trip), thì lấy thêm giá cho ngày về
    let returnPrices: FlightPriceResponse[] = [];
    if (returnDate) {
        // Tính ngày bắt đầu cho chuyến về
        let baseReturnDate = new Date(returnDate);
        baseReturnDate.setDate(baseReturnDate.getDate() - 3); // Thử lấy từ 3 ngày trước

        // Kiểm tra nếu ngày bắt đầu chuyến về nằm trong quá khứ, điều chỉnh thành ngày hiện tại
        if (baseReturnDate < today) {
            baseReturnDate = new Date(today);
        }

        // Tính số ngày cần bổ sung thêm ở tương lai cho chuyến về
        const returnDaysLost = Math.max(0, Math.floor((today.getTime() - baseReturnDate.getTime()) / (24 * 60 * 60 * 1000)));
        const returnDaysToFetch = totalDaysNeeded + returnDaysLost;

        // Fetch prices cho ngày về
        returnPrices = await fetchFlightPricesForRange(
            destination, // Đảo ngược origin/destination cho chuyến về
            origin,
            baseReturnDate,
            returnDaysToFetch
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
}) {
    // Need to handle searchParams safely since it's a dynamic API
    // Use default values for parameters if not available
    const params = await searchParams || {};

    // Create searchParams-like object for parsing
    const searchParamsObj = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
        if (typeof value === 'string') {
            searchParamsObj.set(key, value);
        } else if (Array.isArray(value)) {
            searchParamsObj.set(key, value[0] || '');
        }
    });

    // Parse parameters, supporting both compact and detailed formats
    const flightParams = parseFlightSearchParams(searchParamsObj);

    // Extract search parameters from parsed data
    const origin = flightParams.origin || 'HAN';
    const destination = flightParams.destination || 'SGN';

    // Parse dates
    let departDate: Date;
    try {
        departDate = flightParams.departDate ? parseISO(flightParams.departDate) : new Date();
        // Validate if the date is valid
        if (isNaN(departDate.getTime())) {
            departDate = new Date();
        }
    } catch {
        departDate = new Date();
    }

    // Get passenger counts
    const adults = flightParams.adults || 1;
    const children = flightParams.children || 0;
    const infants = flightParams.infants || 0;

    // Get return date if available
    let returnDate: Date | undefined;
    if (flightParams.returnDate) {
        try {
            returnDate = parseISO(flightParams.returnDate);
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
