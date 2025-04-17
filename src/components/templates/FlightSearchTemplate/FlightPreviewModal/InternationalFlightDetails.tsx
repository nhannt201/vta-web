import React from 'react';
import {
    CalendarDaysIcon,
    ArrowPathRoundedSquareIcon
} from '@heroicons/react/24/outline';
import { FlightContent, InternationalFlightContent } from '@/types/flight';
import * as flightUtils from '../utils/flightUtils';
import FlightSegmentPreview from './FlightSegmentPreview';

import { Airline, Aircraft, GeoCode } from '@/types/flight';

interface InternationalFlightDetailsProps {
    flight: FlightContent;
    airlines: Airline[];
    geoCodeList: GeoCode[];
    listAircraft: Aircraft[];
}

const InternationalFlightDetails: React.FC<InternationalFlightDetailsProps> = ({
    flight,
    airlines,
    geoCodeList,
    listAircraft
}) => {    // Kiểm tra xem flight có phải là chuyến bay quốc tế không
    if (!flightUtils.isInternationalFlight(flight)) {
        return <div className="text-sm text-gray-500">Không thể hiển thị dữ liệu chuyến bay nội địa trong component dành cho chuyến bay quốc tế.</div>;
    }

    // Cast to international flight content
    const internationalFlight = flight as InternationalFlightContent;

    // Check if we have international flight data
    if (!internationalFlight.ListFlight || !internationalFlight.ListFlight[0]?.ListSegment) {
        return <div className="text-sm text-gray-500">Không có thông tin chuyến bay quốc tế.</div>;
    }

    // Get connecting flights info
    const connectingFlights = flightUtils.getConnectingFlights(flight) || [];

    return (
        <div className="mb-4">
            <h3 className="font-medium text-sm mb-2 text-gray-800 flex items-center">
                <CalendarDaysIcon className="h-4 w-4 mr-2 text-blue-600" />
                Chi tiết chặng bay quốc tế
            </h3>

            <div className="space-y-2">
                {internationalFlight.ListFlight[0].ListSegment.map((segment, index) => (
                    <FlightSegmentPreview
                        key={index}
                        segment={segment}
                        airlines={airlines}
                        geoCodeList={geoCodeList}
                        listAircraft={listAircraft}
                        isInternational={true}
                        index={index}
                    />
                ))}

                {/* Connection information between segments */}
                {connectingFlights && connectingFlights.map((connection, index) => (
                    <div
                        key={`connection-${index}`}
                        className="flex items-center justify-center py-1 px-3 bg-amber-50 rounded-lg text-xs text-amber-700"
                    >
                        <ArrowPathRoundedSquareIcon className="h-3 w-3 mr-1" />
                        <span>
                            Quá cảnh tại {flightUtils.getAirportDetails(connection.airport, geoCodeList).cityName} ({connection.airport}) · {connection.duration}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default InternationalFlightDetails;
