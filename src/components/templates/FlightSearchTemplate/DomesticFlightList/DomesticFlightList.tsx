import React from 'react';
import { useSearchParams } from 'next/navigation';
import { PaperAirplaneIcon } from '@heroicons/react/24/outline';
import { DomesticFlightContent, Airline, GeoCode } from '@/types/flight';
import DomesticFlightCard from '../DomesticFlightCard/DomesticFlightCard';
import { parseFlightSearchParams } from '@/utils/flightParamsUtils';
import { format } from 'date-fns';
import { useFlightBookingStore } from '@/store/useFlightBookingStore';
import { useShallow } from 'zustand/react/shallow';

interface DomesticFlightListProps {
    flights: DomesticFlightContent[];
    onSelect: (flight: DomesticFlightContent) => void;
    onQuickView: (flight: DomesticFlightContent) => void;
    airlines: Airline[];
    geoCodeList: GeoCode[];
    isReturnList?: boolean;
}

const DomesticFlightList: React.FC<DomesticFlightListProps> = ({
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
    const destinationFromUrl = flightParams.destination;
    const returnDate = flightParams.returnDate;
    const departDate = flightParams.departDate;

    // Get selected flights from store
    const { departFlight, returnFlight } = useFlightBookingStore(
        useShallow(state => ({
            departFlight: state.departFlight,
            returnFlight: state.returnFlight
        }))
    );

    // Filter flights based on journey type (outbound/return)
    const filteredFlights = flights.filter(flight => {
        if (isReturnList) {
            // For return flights - should start at destination and end at origin
            if (!returnDate) return false;

            return flight.StartPoint === destinationFromUrl &&
                flight.EndPoint === originFromUrl;
        } else if (returnDate) {
            // For outbound flights with return date - should start at origin and end at destination
            return flight.StartPoint === originFromUrl &&
                flight.EndPoint === destinationFromUrl;
        } else {
            // For one-way trips, show all flights from origin
            return flight.StartPoint === originFromUrl;
        }
    });

    if (filteredFlights.length === 0) {
        return (
            <div className="bg-white rounded-xl p-8 shadow-md border border-gray-200 text-center">
                <div className="text-gray-500 mb-3">
                    <PaperAirplaneIcon className="h-12 w-12 mx-auto text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-800 mb-2">Không tìm thấy chuyến bay nội địa</h3>
                <p className="text-gray-600">Vui lòng thử lại với các tiêu chí tìm kiếm khác</p>
            </div>
        );
    }

    return (
        <div className="space-y-4">
            {filteredFlights.map((flight, index) => (
                <DomesticFlightCard
                    key={`domestic-flight-${flight.Id}-${index}`}
                    flight={flight}
                    onSelect={onSelect}
                    onQuickView={onQuickView}
                    airlines={airlines}
                    geoCodeList={geoCodeList}
                    showJourneyType={!!returnDate && returnDate.trim() !== ''}
                    isSelected={isReturnList
                        ? returnFlight === flight
                        : departFlight === flight}
                />
            ))}
        </div>
    );
};

export default DomesticFlightList;
