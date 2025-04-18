import React from 'react';
import {
    GlobeAsiaAustraliaIcon
} from '@heroicons/react/24/outline';
import { InternationalFlightContent, Airline, Aircraft, GeoCode } from '@/types/flight';
import * as internationalFlightUtils from '../utils/internationalFlightUtils';
import FlightItemDetail from './FlightItemDetail';

interface InternationalFlightDetailsProps {
    flight: InternationalFlightContent;
    airlines: Airline[];
    geoCodeList: GeoCode[];
    listAircraft: Aircraft[];
}

const InternationalFlightDetails: React.FC<InternationalFlightDetailsProps> = ({
    flight,
    airlines,
    geoCodeList,
    listAircraft
}) => {
    // Check if we have international flight data
    if (!flight.ListFlight || flight.ListFlight.length === 0) {
        return <div className="text-sm text-gray-500">Không có thông tin chuyến bay quốc tế.</div>;
    }

    return (
        <div className="mb-4">
            <h3 className="font-medium text-sm mb-2 text-gray-800 flex items-center">
                <GlobeAsiaAustraliaIcon className="h-4 w-4 mr-2 text-purple-600" />
                Chi tiết chuyến bay quốc tế
            </h3>

            <div className="text-xs text-blue-600 mb-2">
                Thời gian bay tổng cộng: {internationalFlightUtils.formatDuration(flight.TotalDurationFormat)}
            </div>

            <div className="space-y-4">
                {flight.ListFlight.map((flightItem, flightIndex) => (
                    <FlightItemDetail
                        key={`flight-${flightIndex}`}
                        flight={flightItem}
                        airlines={airlines}
                        geoCodeList={geoCodeList}
                        listAircraft={listAircraft}
                        index={flightIndex}
                    />
                ))}
            </div>
        </div>
    );
};

export default InternationalFlightDetails;
