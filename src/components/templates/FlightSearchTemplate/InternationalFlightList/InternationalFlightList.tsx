import React, { useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import { format } from 'date-fns';
import { PaperAirplaneIcon } from '@heroicons/react/24/outline';
import { InternationalFlightContent, Airline, GeoCode, Flight } from '@/types/flight';
import InternationalFlightCard from '../InternationalFlightCard/InternationalFlightCard';
import { parseFlightSearchParams } from '@/utils/flightParamsUtils';
import { useFlightBookingStore } from '@/store/useFlightBookingStore';
import { useFlightFilterStore } from '@/store/useFlightFilterStore';
import { useShallow } from 'zustand/react/shallow';
import { flatMap } from 'lodash';
import {
    FlattenedFlightItem,
    applyFlattenedFilters
} from '../utils/flattenedFlightUtils';

interface InternationalFlightListProps {
    flights: InternationalFlightContent[];
    onSelect: (flight: Flight, parentFlight: InternationalFlightContent) => void;
    onQuickView: (flight: Flight, parentFlight: InternationalFlightContent) => void;
    airlines: Airline[];
    geoCodeList: GeoCode[];
    isReturnList?: boolean;
}

const InternationalFlightList: React.FC<InternationalFlightListProps> = ({
    flights,
    onSelect,
    onQuickView,
    airlines,
    geoCodeList,
    isReturnList = false
}) => {
    const searchParamsObj = useSearchParams();
    const flightParams = parseFlightSearchParams(searchParamsObj);

    const originFromUrl = flightParams.origin;
    const returnDate = flightParams.returnDate;
    const departDate = flightParams.departDate;

    // Get selected flights from store
    const { departFlight, returnFlight } = useFlightBookingStore(
        useShallow(state => ({
            departFlight: state.departFlight,
            returnFlight: state.returnFlight
        }))
    );

    // Lấy bộ lọc từ useFlightFilterStore
    const { filters } = useFlightFilterStore(
        useShallow(state => ({
            filters: state.filters
        }))
    );

    // Flattened and filtered flights
    const flattenedFlights = useMemo(() => {
        // Filter out flights with no ListFlight
        const validFlights = flights.filter(flight => flight.ListFlight && flight.ListFlight.length > 0);

        // Use flatMap to create individual flight entries for each flight in ListFlight
        return flatMap(validFlights, (parentFlight) => {
            // Map each flight in ListFlight to a tuple [flight, parentFlight]
            return parentFlight.ListFlight
                .map(flightItem => {
                    const isOutboundFlight = flightItem.StartPoint === originFromUrl;
                    const isReturnFlight = flightItem.StartPoint === flightParams.destination && returnDate;

                    // Skip flights that don't match the current list type
                    if ((isReturnList && !isReturnFlight) || (!isReturnList && !isOutboundFlight)) {
                        return null;
                    }

                    // Check dates match
                    let dateMatches = false;
                    if (isReturnList && returnDate) {
                        const formattedReturnDate = format(new Date(returnDate), 'dd-MM-yyyy');
                        dateMatches = flightItem.StartDate === formattedReturnDate;
                    } else if (departDate) {
                        const formattedDepartDate = format(new Date(departDate), 'dd-MM-yyyy');
                        dateMatches = flightItem.StartDate === formattedDepartDate;
                    } else {
                        // For one-way trips with no specific date
                        dateMatches = true;
                    }

                    if (!dateMatches) {
                        return null;
                    }

                    // Return the flight item and its parent
                    return {
                        flightItem,
                        parentFlight
                    } as FlattenedFlightItem;
                })
                .filter((item): item is FlattenedFlightItem => item !== null); // Remove null entries with type assertion
        });
    }, [flights, isReturnList, originFromUrl, flightParams.destination, departDate, returnDate]);

    // Áp dụng bộ lọc cho danh sách đã làm phẳng
    const filteredFlights = useMemo(() => {
        return applyFlattenedFilters(flattenedFlights, filters);
    }, [flattenedFlights, filters]);

    if (filteredFlights.length === 0) {
        return (
            <div className="bg-white rounded-xl p-8 shadow-md border border-gray-200 text-center">
                <div className="text-gray-500 mb-3">
                    <PaperAirplaneIcon className="h-12 w-12 mx-auto text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-800 mb-2">Không tìm thấy chuyến bay quốc tế</h3>
                <p className="text-gray-600">Vui lòng thử lại với các tiêu chí tìm kiếm khác</p>
            </div>
        );
    }

    return (
        <div className="space-y-4">
            {filteredFlights.map((item, index) => (
                <InternationalFlightCard
                    key={`international-flight-${item.parentFlight.Id}-${item.flightItem.FlightId}-${index}`}
                    flightItem={item.flightItem}
                    parentFlight={item.parentFlight}
                    onSelect={onSelect}
                    onQuickView={onQuickView}
                    airlines={airlines}
                    geoCodeList={geoCodeList}
                    showJourneyType={!!returnDate && returnDate.trim() !== ''}
                    isSelected={false} // Cập nhật logic selected ở đây nếu cần
                />
            ))}
        </div>
    );
};

export default InternationalFlightList;
