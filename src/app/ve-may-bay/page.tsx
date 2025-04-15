import React, { Suspense } from 'react';
import FlightSearchTemplate from '@/components/templates/FlightSearchTemplate';
import Loading from '@/app/loading';
import LayoutWrapper from '@/components/layouts/LayoutWrapper';
import { parseISO } from 'date-fns';
import { fetchFlightPricesForRange, FlightPriceResponse } from '@/services/flightPriceService';
import { searchFlightsMultiAirline } from '@/services/flightSearchService';
import { parseFlightSearchParams } from '@/utils/flightParamsUtils';
import { cache } from 'react';
import { unstable_cache } from 'next/cache';

// Cache cho dữ liệu chuyến bay - 10 phút
const getCachedFlightData = unstable_cache(
    async (
        origin: string,
        destination: string,
        departDate: Date,
        returnDate: Date | undefined,
        adults: number,
        children: number,
        infants: number,
    ) => {
        try {
            return await searchFlightsMultiAirline(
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
    },
    ['flight-search-results'],
    // Thời gian cache: 10 phút (600 giây)
    { revalidate: 600, tags: ['flight-search-results'] }
);

// Cache với React.cache cho cú pháp đơn giản
const getFlightPricesData = cache(
    async (
        origin: string,
        destination: string,
        departDate: Date,
        returnDate?: Date
    ) => {
        // Tổng số ngày cần lấy dữ liệu
        const totalDaysNeeded = 7;

        // Lấy ngày hiện tại
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        // Tính ngày bắt đầu cho chuyến đi
        let baseDepartDate = new Date(departDate);
        baseDepartDate.setDate(baseDepartDate.getDate() - 3);

        // Kiểm tra nếu ngày bắt đầu nằm trong quá khứ
        if (baseDepartDate < today) {
            baseDepartDate = new Date(today);
        }

        // Tính số ngày cần bổ sung thêm
        const daysLost = Math.max(0, Math.floor((today.getTime() - baseDepartDate.getTime()) / (24 * 60 * 60 * 1000)));
        const daysToFetch = totalDaysNeeded + daysLost;

        // Fetch giá vé cho chuyến đi
        const departPrices = await fetchFlightPricesForRange(
            origin,
            destination,
            baseDepartDate,
            daysToFetch
        );

        // Nếu có ngày về, lấy thêm giá cho ngày về
        let returnPrices: FlightPriceResponse[] = [];
        if (returnDate) {
            let baseReturnDate = new Date(returnDate);
            baseReturnDate.setDate(baseReturnDate.getDate() - 3);

            if (baseReturnDate < today) {
                baseReturnDate = new Date(today);
            }

            const returnDaysLost = Math.max(0, Math.floor((today.getTime() - baseReturnDate.getTime()) / (24 * 60 * 60 * 1000)));
            const returnDaysToFetch = totalDaysNeeded + returnDaysLost;

            returnPrices = await fetchFlightPricesForRange(
                destination,
                origin,
                baseReturnDate,
                returnDaysToFetch
            );
        }

        // Format kết quả
        const departPricesFormatted = departPrices.map(price => ({
            date: price.Date,
            price: price.Price,
            priceFormat: price.PriceFormat,
            isReturn: false
        }));

        const returnPricesFormatted = returnPrices.map(price => ({
            date: price.Date,
            price: price.Price,
            priceFormat: price.PriceFormat,
            isReturn: true
        }));

        return [...departPricesFormatted, ...returnPricesFormatted];
    }
);

// Thời gian cache cho Route Segment: 10 phút
export const revalidate = 600;

export default async function FlightSearchPage({
    searchParams
}: {
    searchParams?: { [key: string]: string | string[] | undefined }
}) {
    // Xử lý searchParams
    const params = await searchParams || {};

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
        departDate = flightParams.departDate ? parseISO(flightParams.departDate) : new Date();
        if (isNaN(departDate.getTime())) {
            departDate = new Date();
        }
    } catch {
        departDate = new Date();
    }

    // Lấy số lượng hành khách
    const adults = flightParams.adults || 1;
    const children = flightParams.children || 0;
    const infants = flightParams.infants || 0;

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

    // Gọi các hàm đã được cache với params hiện tại
    const [flights, datePrices] = await Promise.all([
        getCachedFlightData(
            origin,
            destination,
            departDate,
            returnDate,
            adults,
            children,
            infants,
        ),
        getFlightPricesData(origin, destination, departDate, returnDate)
    ]);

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