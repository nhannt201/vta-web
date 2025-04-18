import React from 'react';
import Image from 'next/image';
import {
    ClockIcon,
    CheckIcon,
    PaperAirplaneIcon,
    BriefcaseIcon,
    TicketIcon,
    ArrowLongRightIcon
} from '@heroicons/react/24/outline';
import { FlightSegment, Airline, GeoCode, Aircraft } from '@/types/flight';
import * as domesticFlightUtils from '../utils/domesticFlightUtils';
import * as internationalFlightUtils from '../utils/internationalFlightUtils';

interface FlightSegmentPreviewProps {
    segment: FlightSegment;
    airlines: Airline[];
    geoCodeList: GeoCode[];
    listAircraft: Aircraft[];
    isInternational: boolean;
    index: number;
}

const FlightSegmentPreview: React.FC<FlightSegmentPreviewProps> = ({
    segment,
    airlines,
    geoCodeList,
    listAircraft,
    isInternational,
    index
}) => {
    // Use the appropriate utility functions based on whether the flight is international or domestic
    const getAirportDetails = (airportCode: string) => {
        return isInternational
            ? internationalFlightUtils.getAirportDetails(airportCode, geoCodeList)
            : domesticFlightUtils.getAirportDetails(airportCode, geoCodeList);
    };

    const getAircraftDetails = (planeCode: string) => {
        return isInternational
            ? internationalFlightUtils.getAircraftDetails(planeCode, listAircraft)
            : domesticFlightUtils.getAircraftDetails(planeCode, listAircraft);
    };

    const getAirlineName = (airlineCode: string) => {
        return isInternational
            ? internationalFlightUtils.getAirlineName(airlineCode, airlines)
            : domesticFlightUtils.getAirlineName(airlineCode, airlines);
    };

    const getAirlineLogo = (airlineCode: string) => {
        return isInternational
            ? internationalFlightUtils.getAirlineLogo(airlineCode, airlines)
            : domesticFlightUtils.getAirlineLogo(airlineCode, airlines);
    };

    const getCabinInfo = (cabin: string, classCode: string) => {
        return isInternational
            ? internationalFlightUtils.getCabinInfo(cabin, classCode)
            : domesticFlightUtils.getCabinInfo(cabin, classCode);
    };

    // Ensure segment exists and has required properties
    if (!segment) {
        return <div className="text-xs text-gray-500 p-2">Không có thông tin chuyến bay</div>;
    }

    // Đảm bảo thông tin segment có đầy đủ dữ liệu cần thiết
    if (!segment.StartPoint || !segment.EndPoint || !segment.StartTime || !segment.EndTime) {
        return <div className="text-xs text-gray-500 p-2">Thông tin chuyến bay không đầy đủ</div>;
    }

    return (
        <div className="border border-gray-200 rounded-lg overflow-hidden">
            {/* Segment header */}
            <div className="bg-gray-50 p-2 border-b border-gray-200">
                <div className="flex justify-between items-center">
                    <div className="flex items-center">
                        {getAirlineLogo(segment.Airline) ? (
                            <Image
                                src={`https://plugin.datacom.vn/Resources/Images/Airline/${getAirlineLogo(segment.Airline)}`}
                                alt={getAirlineName(segment.Airline)}
                                width={16}
                                height={16}
                                style={{ height: '0.5rem', width: 'auto' }}
                                className="h-4 w-auto object-contain mr-2"
                            />
                        ) : (
                            <div className="h-5 w-5 bg-white rounded-md flex items-center justify-center mr-2">
                                <PaperAirplaneIcon className="h-3 w-3 text-gray-500" />
                            </div>
                        )}
                        <div className="font-medium text-xs text-gray-900">
                            {getAirlineName(segment.Airline)} {segment.FlightNumber}
                        </div>
                    </div>
                    <div className="text-xs text-gray-600 flex items-center">
                        <ClockIcon className="h-3 w-3 mr-1 text-blue-600" />
                        {segment.Duration || ""}
                    </div>
                </div>
            </div>

            {/* Segment body - enhanced */}
            <div className="p-2">
                <div className="grid grid-cols-2 md:grid-cols-12 gap-2">
                    <div className="md:col-span-5">
                        <div className="text-xs font-medium text-gray-500">Khởi hành</div>
                        <div className="font-medium text-xs text-gray-900 mt-1">
                            {segment.StartTime}, {segment.StartDate}
                        </div>
                        {(() => {
                            const origin = getAirportDetails(segment.StartPoint);
                            return (
                                <div className="text-xs text-gray-600 mt-0.5">
                                    {origin.cityName} ({segment.StartPoint})
                                    {isInternational && origin.countryName && (
                                        <div className="text-xs text-gray-500">{origin.countryName}</div>
                                    )}
                                </div>
                            );
                        })()}
                    </div>

                    {/* Flight direction arrow for desktop */}
                    <div className="hidden md:flex md:col-span-2 items-center justify-center">
                        <ArrowLongRightIcon className="h-4 w-4 text-blue-500" />
                    </div>

                    <div className="md:col-span-5">
                        <div className="text-xs font-medium text-gray-500">Đến</div>
                        <div className="font-medium text-xs text-gray-900 mt-1">
                            {segment.EndTime}, {segment.EndDate}
                        </div>
                        {(() => {
                            const destination = getAirportDetails(segment.EndPoint);
                            return (
                                <div className="text-xs text-gray-600 mt-0.5">
                                    {destination.cityName} ({segment.EndPoint})
                                    {isInternational && destination.countryName && (
                                        <div className="text-xs text-gray-500">{destination.countryName}</div>
                                    )}
                                </div>
                            );
                        })()}
                    </div>
                </div>

                {/* Cabin & Baggage info */}
                <div className="mt-1 pt-1 border-t border-gray-100 flex flex-wrap gap-2">
                    {segment.Cabin && (
                        <div className="text-xs text-gray-600 flex items-center">
                            <TicketIcon className="h-3 w-3 mr-1 text-purple-600" />
                            {segment.Cabin}
                        </div>
                    )}
                    {!segment.Cabin && segment.Class && (
                        <div className="text-xs text-gray-600 flex items-center">
                            <TicketIcon className="h-3 w-3 mr-1 text-purple-600" />
                            {getCabinInfo('', segment.Class)}
                        </div>
                    )}
                    {segment.HandBaggage && (
                        <div className="text-xs text-gray-600 flex items-center">
                            <CheckIcon className="h-3 w-3 mr-1 text-green-600" />
                            Xách tay: {segment.HandBaggage}
                        </div>
                    )}
                    {segment.AllowanceBaggage && (
                        <div className="text-xs text-gray-600 flex items-center">
                            <BriefcaseIcon className="h-3 w-3 mr-1 text-blue-600" />
                            Ký gửi: {segment.AllowanceBaggage}
                        </div>
                    )}
                    {segment.Plane && (
                        <div className="text-xs text-gray-600 flex items-center">
                            <PaperAirplaneIcon className="h-3 w-3 mr-1 text-gray-600" />
                            {getAircraftDetails(segment.Plane).manufacturer} {getAircraftDetails(segment.Plane).model}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default FlightSegmentPreview;
