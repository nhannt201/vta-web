'use server';

import { parseISO } from 'date-fns';
import { fetchFlightPricesForRange, FlightPriceResponse } from '@/services/flightPriceService';
import { searchFlightsMultiAirline } from '@/services/flightSearchService';
import { FlightSearchResponse } from '@/types/flight';

/**
 * Server action to fetch flight data
 */
export async function getFlightData(
    origin: string,
    destination: string,
    departDate: Date,
    returnDate: Date | undefined,
    adults: number,
    children: number,
    infants: number,
): Promise<FlightSearchResponse> {
    console.log('Server Action: Fetching flight data');
    return searchFlightsMultiAirline(
        origin,
        destination,
        departDate,
        returnDate,
        adults,
        children,
        infants,
    );
}

/**
 * Server action to fetch flight price data
 */
export async function getFlightPricesData(
    origin: string,
    destination: string,
    departDate: Date,
    returnDate?: Date
) {
    console.log('Server Action: Fetching flight price data');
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
