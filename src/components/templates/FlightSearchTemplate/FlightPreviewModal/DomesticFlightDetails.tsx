import React from 'react';
import {
    CalendarDaysIcon,
    ArrowPathRoundedSquareIcon
} from '@heroicons/react/24/outline';
import { FlightContent, DomesticFlightContent } from '@/types/flight';
import * as flightUtils from '../utils/flightUtils';
import FlightSegmentPreview from './FlightSegmentPreview';

import { Airline, Aircraft, GeoCode } from '@/types/flight';

interface DomesticFlightDetailsProps {
    flight: FlightContent;
    airlines: Airline[];
    geoCodeList: GeoCode[];
    listAircraft: Aircraft[];
}

const DomesticFlightDetails: React.FC<DomesticFlightDetailsProps> = ({
    flight,
    airlines,
    geoCodeList,
    listAircraft
}) => {    // Kiểm tra xem flight có phải là chuyến bay nội địa không
    if (flightUtils.isInternationalFlight(flight)) {
        return <div className="text-sm text-gray-500">Không thể hiển thị dữ liệu chuyến bay quốc tế trong component dành cho chuyến bay nội địa.</div>;
    }

    // Cast to domestic flight content
    const domesticFlight = flight as DomesticFlightContent;

    // Check if we have domestic flight data
    if (!domesticFlight.ListSegment || domesticFlight.ListSegment.length === 0) {
        return <div className="text-sm text-gray-500">Không có thông tin chuyến bay nội địa.</div>;
    }

    // For domestic flights with multiple segments, we need to calculate connections
    const createConnections = () => {
        if (domesticFlight.ListSegment.length <= 1) return [];

        const connections = [];
        for (let i = 0; i < domesticFlight.ListSegment.length - 1; i++) {
            const currentSegment = domesticFlight.ListSegment[i];
            const nextSegment = domesticFlight.ListSegment[i + 1];

            // Convert times to Date objects
            const currentEnd = new Date(`${currentSegment.EndDate.split('-').reverse().join('-')}T${currentSegment.EndTime}:00`);
            const nextStart = new Date(`${nextSegment.StartDate.split('-').reverse().join('-')}T${nextSegment.StartTime}:00`);

            // Calculate time difference in minutes
            const layoverMinutes = (nextStart.getTime() - currentEnd.getTime()) / (1000 * 60);
            const layoverHours = Math.floor(layoverMinutes / 60);
            const remainingMinutes = Math.floor(layoverMinutes % 60);

            connections.push({
                airport: currentSegment.EndPoint,
                duration: layoverHours > 0
                    ? `${layoverHours}h ${remainingMinutes > 0 ? remainingMinutes + 'm' : ''}`
                    : `${remainingMinutes}m`,
                city: flightUtils.getAirportDetails(currentSegment.EndPoint, geoCodeList).cityName
            });
        }

        return connections;
    };

    const connections = createConnections();

    return (
        <div className="mb-4">
            <h3 className="font-medium text-sm mb-2 text-gray-800 flex items-center">
                <CalendarDaysIcon className="h-4 w-4 mr-2 text-blue-600" />
                Chi tiết chặng bay
            </h3>

            <div className="space-y-2">
                {domesticFlight.ListSegment.map((segment, index) => (
                    <FlightSegmentPreview
                        key={index}
                        segment={segment}
                        airlines={airlines}
                        geoCodeList={geoCodeList}
                        listAircraft={listAircraft}
                        isInternational={false}
                        index={index}
                    />
                ))}

                {/* Connection information between segments */}
                {connections.map((connection, index) => (
                    <div
                        key={`connection-${index}`}
                        className="flex items-center justify-center py-1 px-3 bg-amber-50 rounded-lg text-xs text-amber-700"
                    >
                        <ArrowPathRoundedSquareIcon className="h-3 w-3 mr-1" />
                        <span>
                            Quá cảnh tại {connection.city} ({connection.airport}) · {connection.duration}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default DomesticFlightDetails;
