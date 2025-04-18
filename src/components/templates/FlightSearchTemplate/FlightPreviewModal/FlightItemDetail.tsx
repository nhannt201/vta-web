import React, { useState } from 'react';
import {
    ChevronDownIcon,
    ChevronUpIcon,
    ArrowPathRoundedSquareIcon
} from '@heroicons/react/24/outline';
import { Flight, Airline, Aircraft, GeoCode } from '@/types/flight';
import * as internationalFlightUtils from '../utils/internationalFlightUtils';
import FlightSegmentPreview from './FlightSegmentPreview';

interface FlightItemDetailProps {
    flight: Flight;
    airlines: Airline[];
    geoCodeList: GeoCode[];
    listAircraft: Aircraft[];
    index: number;
}

/**
 * Component to display details of each flight in an international journey
 */
const FlightItemDetail: React.FC<FlightItemDetailProps> = ({
    flight,
    airlines,
    geoCodeList,
    listAircraft,
    index
}) => {
    const [expanded, setExpanded] = useState(false);

    // Get flight information using the international utils
    const origin = internationalFlightUtils.getAirportDetails(flight.StartPoint, geoCodeList);
    const destination = internationalFlightUtils.getAirportDetails(flight.EndPoint, geoCodeList);
    const airlineName = internationalFlightUtils.getAirlineName(flight.Airline, airlines);
    const formattedDuration = internationalFlightUtils.formatDuration(flight.DurationFormat || "");

    // For flights with stops, create connection information
    const createConnections = () => {
        if (!flight.ListSegment || flight.ListSegment.length <= 1) return [];

        const connections = [];
        for (let i = 0; i < flight.ListSegment.length - 1; i++) {
            const currentSegment = flight.ListSegment[i];
            const nextSegment = flight.ListSegment[i + 1];

            // Calculate layover time
            const currentEnd = new Date(`${currentSegment.EndDate.split('-').reverse().join('-')}T${currentSegment.EndTime}:00`);
            const nextStart = new Date(`${nextSegment.StartDate.split('-').reverse().join('-')}T${nextSegment.StartTime}:00`);

            const layoverMinutes = (nextStart.getTime() - currentEnd.getTime()) / (1000 * 60);
            const layoverHours = Math.floor(layoverMinutes / 60);
            const remainingMinutes = Math.floor(layoverMinutes % 60);

            connections.push({
                airport: currentSegment.EndPoint,
                duration: layoverHours > 0
                    ? `${layoverHours}h ${remainingMinutes > 0 ? remainingMinutes + 'm' : ''}`
                    : `${remainingMinutes}m`,
                city: internationalFlightUtils.getAirportDetails(currentSegment.EndPoint, geoCodeList).cityName
            });
        }

        return connections;
    };

    const connections = createConnections();

    return (
        <div className="border border-gray-200 rounded-lg overflow-hidden">
            <div className="bg-gray-50 p-2 border-b border-gray-200">
                <div className="flex justify-between items-center">
                    <div className="flex-1">
                        <div className="font-medium text-sm flex items-center">
                            <span className="bg-blue-100 text-blue-700 text-xs font-medium px-2 py-0.5 rounded-full mr-2">
                                {index + 1}
                            </span>
                            {origin.cityName} ({flight.StartPoint}) → {destination.cityName} ({flight.EndPoint})
                        </div>
                        <div className="text-xs text-gray-600 mt-0.5">
                            {flight.StartDate} {flight.StartTime} - {flight.EndDate} {flight.EndTime} • {formattedDuration}
                        </div>
                    </div>
                    <button
                        onClick={() => setExpanded(!expanded)}
                        className="ml-2 p-1 text-gray-700 hover:bg-gray-200 rounded-full"
                    >
                        {expanded ? (
                            <ChevronUpIcon className="h-5 w-5" />
                        ) : (
                            <ChevronDownIcon className="h-5 w-5" />
                        )}
                    </button>
                </div>
            </div>

            {expanded && (
                <div className="p-3">
                    <div className="space-y-2">
                        {flight.ListSegment && flight.ListSegment.map((segment, segmentIndex) => (
                            <FlightSegmentPreview
                                key={`segment-${index}-${segmentIndex}`}
                                segment={segment}
                                airlines={airlines}
                                geoCodeList={geoCodeList}
                                listAircraft={listAircraft}
                                isInternational={true}
                                index={segmentIndex}
                            />
                        ))}

                        {/* Connection information between segments */}
                        {connections.map((connection, connIndex) => (
                            <div
                                key={`connection-${index}-${connIndex}`}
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
            )}
        </div>
    );
};

export default FlightItemDetail;
