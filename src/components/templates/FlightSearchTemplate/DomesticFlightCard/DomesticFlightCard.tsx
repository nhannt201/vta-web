'use client';

import React, { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Image from 'next/image';
import { DomesticFlightContent, Airline, GeoCode } from '@/types/flight';
import { parseFlightSearchParams } from '@/utils/flightParamsUtils';
import * as domesticFlightUtils from '../utils/domesticFlightUtils';
import CarbonEmissions from '@/components/atoms/CarbonEmissions';
import {
    PaperAirplaneIcon,
    ClockIcon,
    ArrowLongRightIcon,
    ArrowPathIcon,
    ChevronDownIcon,
    ChevronUpIcon,
    ArrowPathRoundedSquareIcon
} from '@heroicons/react/24/outline';

interface DomesticFlightCardProps {
    flight: DomesticFlightContent;
    onQuickView: (flight: DomesticFlightContent) => void;
    onSelect?: (flight: DomesticFlightContent) => void;
    isSelected?: boolean;
    showJourneyType?: boolean;
    airlines: Airline[];
    geoCodeList: GeoCode[];
}

const DomesticFlightCard: React.FC<DomesticFlightCardProps> = ({
    flight,
    onQuickView,
    onSelect,
    isSelected = false,
    showJourneyType = true,
    airlines,
    geoCodeList
}) => {
    const [expandedSegments, setExpandedSegments] = useState(false);
    const urlSearchParams = useSearchParams();
    const { origin: originFromUrl, returnDate } = parseFlightSearchParams(urlSearchParams);

    // Get flight information directly from the DomesticFlightContent
    const {
        StartPoint: startPoint,
        EndPoint: endPoint,
        FlightNumber: flightNumber,
        StartTime: startTime,
        EndTime: endTime,
        StartDate: startDate,
        EndDate: endDate,
        DurationFormat: duration,
        Airline: airline,
        TotalPrice: price,
        TotalPriceFormat: priceFormat,
        ListSegment: segments,
        Currency: currency
    } = flight;    // Get stop count using the domestic flight utils
    const stopCount = domesticFlightUtils.getStopCount(flight);

    // Determine journey direction (outbound or return)
    const isOutbound = startPoint === originFromUrl;
    const showJourneyDirection = showJourneyType && returnDate && returnDate.trim() !== '';

    // Get airport and airline details using utility functions
    const airlineName = domesticFlightUtils.getAirlineName(airline, airlines);
    const airlineLogo = domesticFlightUtils.getAirlineLogo(airline, airlines);
    const origin = domesticFlightUtils.getAirportDetails(startPoint, geoCodeList);
    const destination = domesticFlightUtils.getAirportDetails(endPoint, geoCodeList);
    const formattedDuration = domesticFlightUtils.formatDuration(duration, segments);

    // Toggle function to show/hide flight segments
    const toggleSegments = () => {
        setExpandedSegments(!expandedSegments);
    };

    return (
        <div className={`bg-white rounded-xl p-5 shadow-md border ${isSelected ? 'border-blue-500 ring-2 ring-blue-200' : 'border-gray-200'} hover:shadow-lg transition-shadow duration-300 relative overflow-hidden`}>
            {/* Flight Type Badge - Only show when there's a valid return date */}
            {showJourneyDirection && (
                <div className="absolute top-0 left-0">
                    <div className={`px-3 py-1 text-white text-xs font-medium rounded-br-lg ${isOutbound ? 'bg-blue-600' : 'bg-orange-500'}`}>
                        {isOutbound ? 'Chuyến đi' : 'Chuyến về'}
                    </div>
                </div>
            )}

            {/* Domestic Flight Badge */}
            <div className="absolute top-0 right-0">
                <div className="px-3 py-1 bg-green-600 text-white text-xs font-medium rounded-bl-lg">
                    Nội địa
                </div>
            </div>

            <div className="flex flex-col md:flex-row items-stretch mt-8 md:mt-0">
                {/* Airline info */}
                <div className="flex flex-row md:flex-col items-center justify-center md:w-40 border-b md:border-b-0 md:border-r border-gray-200 pb-4 md:pb-0 md:pr-4">
                    <div className="relative h-16 w-16 flex items-center justify-center shrink-0 mr-3 md:mr-0 md:mb-3">
                        {airlineLogo ? (
                            <Image
                                src={`https://plugin.datacom.vn/Resources/Images/Airline/${airlineLogo}`}
                                alt={airlineName}
                                width={56}
                                height={56}
                                style={{ height: '1.5rem', width: 'auto' }}
                                className="h-14 w-auto object-contain"
                            />
                        ) : (
                            <div className="h-14 w-14 bg-gray-200 rounded-full flex items-center justify-center">
                                <PaperAirplaneIcon className="h-8 w-8 text-gray-500" />
                            </div>
                        )}
                    </div>
                    <div className="flex flex-col md:items-center">
                        <div className="font-medium text-base md:text-center">{airlineName}</div>
                        {flightNumber && (
                            <div className="text-xs text-gray-500 md:text-center">
                                {flightNumber}
                            </div>
                        )}
                    </div>
                </div>

                {/* Flight details with improved visualization */}
                <div className="flex-grow py-4 md:py-0 md:px-4">
                    {/* Desktop view */}
                    <div className="hidden md:flex items-center justify-between h-full">
                        {/* Departure */}
                        <div className="text-center">
                            <div className="font-medium text-sm mt-1">
                                {origin.cityName}
                                <div className="text-xs text-gray-500 font-normal mt-0.5">
                                    {startPoint}
                                </div>
                            </div>
                            <div className="text-2xl font-bold text-blue-700">
                                {startTime}
                            </div>
                            <div className="text-xs text-gray-500">{startDate}</div>
                        </div>

                        {/* Flight path visualization */}
                        <div className="flex-1 mx-4 my-0">
                            {/* Duration indicator */}
                            <div className="flex justify-center mb-2 items-center">
                                <div className="bg-white px-3 py-1 rounded-full border border-blue-200 shadow-sm text-blue-700 text-xs flex items-center whitespace-nowrap min-w-0">
                                    <ClockIcon className="h-3 w-3 mr-1 flex-shrink-0" />
                                    <span className="font-medium truncate">
                                        {formattedDuration}
                                    </span>
                                </div>
                            </div>

                            {/* Path visualization */}
                            <div className="relative h-6 flex items-center">
                                {/* Path line */}
                                <div className="h-0.5 bg-blue-100 w-full absolute"></div>
                                <div className="h-0.5 bg-blue-500 w-full absolute"></div>

                                {/* Start endpoint */}
                                <div className="absolute left-0 flex flex-col items-center">
                                    <div className="w-2 h-2 bg-blue-600 rounded-full z-10"></div>
                                </div>

                                {/* End endpoint */}
                                <div className="absolute right-0 flex flex-col items-center">
                                    <div className="w-2 h-2 bg-blue-600 rounded-full z-10"></div>
                                </div>

                                {/* Stop indicators */}
                                {stopCount > 0 && segments.slice(0, -1).map((segment, i) => (
                                    <div
                                        className="absolute flex flex-col items-center"
                                        style={{ left: `${((i + 1) / segments.length) * 100}%` }}
                                        key={i}
                                    >
                                        <div className="w-2 h-2 bg-amber-500 rounded-full z-10"></div>
                                    </div>
                                ))}
                            </div>                            {/* Flight type */}
                            <div className="flex justify-center mt-2">
                                {stopCount === 0 ? (
                                    <div className="text-xs text-gray-600">Bay thẳng</div>
                                ) : (
                                    <div className="text-xs text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full flex items-center">
                                        <ArrowPathIcon className="h-3 w-3 mr-1" />
                                        {stopCount} điểm dừng
                                    </div>
                                )}
                            </div>

                            {/* Carbon emissions */}
                            <div className="flex justify-center mt-2">
                                <CarbonEmissions durationFormat={formattedDuration} />
                            </div>

                            {/* Toggle button for segments - only show if there are segments */}
                            {segments && segments.length > 0 && (
                                <div className="flex justify-center mt-2">
                                    <button
                                        onClick={toggleSegments}
                                        className="text-xs text-blue-600 flex items-center hover:text-blue-800"
                                    >
                                        {expandedSegments ? (
                                            <>
                                                Ẩn chi tiết các chặng bay <ChevronUpIcon className="h-3 w-3 ml-1" />
                                            </>
                                        ) : (
                                            <>
                                                Xem chi tiết các chặng bay <ChevronDownIcon className="h-3 w-3 ml-1" />
                                            </>
                                        )}
                                    </button>
                                </div>
                            )}
                        </div>

                        {/* Arrival */}
                        <div className="text-center">
                            <div className="font-medium text-sm mt-1">
                                {destination.cityName}
                                <div className="text-xs text-gray-500 font-normal mt-0.5">
                                    {endPoint}
                                </div>
                            </div>
                            <div className="text-2xl font-bold text-blue-700">
                                {endTime}
                            </div>
                            <div className="text-xs text-gray-500">{endDate}</div>
                        </div>
                    </div>

                    {/* Mobile view - optimized for small screens */}
                    <div className="flex md:hidden flex-col h-full w-full">
                        {/* Times and locations - stacked layout to show full text */}
                        <div className="flex justify-between items-start mb-3">
                            {/* Departure */}
                            <div className="text-left w-[45%]">
                                <div className="text-sm font-medium text-gray-700 break-words hyphens-auto">
                                    {origin.cityName}
                                </div>
                                <div className="text-xs text-gray-500 mb-1">
                                    {startPoint}
                                </div>
                                <div className="text-xl font-bold text-gray-800">
                                    {startTime}
                                </div>
                                <div className="text-xs text-gray-500">{startDate}</div>
                            </div>

                            <div className="flex flex-col items-center justify-center">
                                <ArrowLongRightIcon className="h-4 w-4 text-blue-600" />
                            </div>

                            {/* Arrival */}
                            <div className="text-right w-[45%]">
                                <div className="text-sm font-medium text-gray-700 break-words hyphens-auto">
                                    {destination.cityName}
                                </div>
                                <div className="text-xs text-gray-500 mb-1">
                                    {endPoint}
                                </div>
                                <div className="text-xl font-bold text-gray-800">
                                    {endTime}
                                </div>
                                <div className="text-xs text-gray-500">{endDate}</div>
                            </div>
                        </div>

                        {/* Flight duration and stops - mobile */}
                        <div className="flex justify-center mt-2">
                            {stopCount === 0 ? (
                                <div className="text-xs bg-gray-100 text-gray-700 font-medium px-2 py-0.5 rounded-full flex items-center">
                                    Bay thẳng ({formattedDuration})
                                </div>
                            ) : (
                                <div className="text-xs bg-amber-50 text-amber-700 font-medium px-2 py-0.5 rounded-full flex items-center">
                                    <span className="w-2 h-2 bg-amber-500 rounded-full mr-1"></span>
                                    {stopCount} điểm dừng ({formattedDuration})
                                </div>
                            )}
                        </div>

                        {/* Carbon emissions - mobile */}
                        <div className="flex justify-center mt-2">
                            <CarbonEmissions durationFormat={formattedDuration} />
                        </div>
                    </div>
                </div>

                {/* Price & Buttons */}
                <div className="flex flex-col md:flex-col items-start border-t md:border-t-0 md:border-l border-gray-200 pt-4 md:pt-0 md:pl-4 md:w-44">
                    <div className="flex flex-col xs:flex-row w-full justify-between items-start xs:items-center">
                        <div className="flex flex-col items-start md:items-center mb-3 xs:mb-0">
                            <div className="text-xs text-gray-500 md:text-center">Giá vé</div>
                            <div className="text-xl md:text-2xl font-bold text-blue-600">
                                {priceFormat}
                            </div>
                            <div className="text-xs text-gray-500">{currency}</div>
                        </div>
                        <div className="flex flex-row xs:flex-row md:flex-col gap-2 w-full xs:w-auto md:w-full mt-2 xs:mt-0">
                            <button
                                onClick={() => onQuickView(flight)}
                                className="cursor-pointer bg-white text-blue-600 border border-blue-600 py-1.5 md:py-2 px-3 rounded-lg hover:bg-blue-50 text-xs md:text-sm font-medium flex-1 xs:flex-none"
                            >
                                Xem chi tiết
                            </button>

                            {onSelect && (
                                <button
                                    onClick={() => onSelect(flight)}
                                    className="cursor-pointer py-1.5 md:py-2 px-4 rounded-lg text-xs md:text-sm font-medium flex-1 xs:flex-none transition-colors duration-200 bg-blue-600 hover:bg-blue-700 text-white"
                                >
                                    {isSelected ? 'Đã chọn' : 'Chọn'}
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DomesticFlightCard;
