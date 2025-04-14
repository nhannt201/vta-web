'use client';
import React, { useState } from 'react';
import { formatCurrency } from '@/utils/formatCurrency';
import {
    PaperAirplaneIcon,
    ClockIcon,
    ArrowLongRightIcon
} from '@heroicons/react/24/outline';
import { FlightContent, Airline, Aircraft, GeoCode } from '@/types/flight';
import FlightPreviewModal from './FlightPreviewModal';
import airlineImageMap from './utils/airlineLogoMap';
import {
    formatTime,
    getAirlineName,
    getLocationName,
    formatDuration,
    getAirlineLogo
} from './utils/flightUtils';

interface FlightListProps {
    flights: FlightContent[];
    airlines?: Airline[];
    listAircraft?: Aircraft[];
    geoCodeList?: GeoCode[];
}

const FlightList: React.FC<FlightListProps> = ({
    flights,
    airlines = [],
    listAircraft = [],
    geoCodeList = []
}) => {
    // State for the preview modal
    const [selectedFlight, setSelectedFlight] = useState<FlightContent | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Open the flight preview modal
    const handleQuickView = (flight: FlightContent) => {
        setSelectedFlight(flight);
        setIsModalOpen(true);
    };

    // Close the flight preview modal
    const handleCloseModal = () => {
        setIsModalOpen(false);
    };

    return (
        <div className="space-y-4">
            {/* Flight preview modal */}
            <FlightPreviewModal
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                flight={selectedFlight}
                airlines={airlines}
                listAircraft={listAircraft}
                geoCodeList={geoCodeList}
            />

            {flights.length === 0 ? (
                <div className="bg-white rounded-xl p-8 shadow-md border border-gray-200 text-center">
                    <div className="text-gray-500 mb-3">
                        <PaperAirplaneIcon className="h-12 w-12 mx-auto text-gray-400" />
                    </div>
                    <h3 className="text-lg font-medium text-gray-800 mb-2">Không tìm thấy chuyến bay</h3>
                    <p className="text-gray-600">Vui lòng thử lại với các tiêu chí tìm kiếm khác</p>
                </div>
            ) : (
                flights.map((flight) => (
                    <div
                        key={flight.Id}
                        className="bg-white rounded-xl p-5 shadow-md border border-gray-200 hover:shadow-lg transition-shadow duration-300"
                    >
                        <div className="flex flex-col md:flex-row items-stretch">
                            {/* Airline info */}
                            <div className="flex flex-row md:flex-col items-center justify-center md:w-40 border-b md:border-b-0 md:border-r border-gray-200 pb-4 md:pb-0 md:pr-4">
                                <div className="relative h-16 w-16 flex items-center justify-center shrink-0 mr-3 md:mr-0 md:mb-3">
                                    {getAirlineLogo(flight.Airline, airlineImageMap) ? (
                                        <img
                                            src={`/images/airlines/${getAirlineLogo(flight.Airline, airlineImageMap)}`}
                                            alt={getAirlineName(flight.Airline, airlines)}
                                            className="h-14 w-auto object-contain"
                                        />
                                    ) : (
                                        <div className="h-14 w-14 bg-gray-200 rounded-full flex items-center justify-center">
                                            <PaperAirplaneIcon className="h-8 w-8 text-gray-500" />
                                        </div>
                                    )}
                                </div>
                                <div className="flex flex-col md:items-center">
                                    <div className="font-medium text-base md:text-center">{getAirlineName(flight.Airline, airlines)}</div>
                                </div>
                            </div>

                            {/* Flight details with improved visualization */}
                            <div className="flex-grow py-4 md:py-0 md:px-4">
                                {/* Desktop view - updated to match modal style */}
                                <div className="hidden md:flex items-center justify-between h-full">
                                    {/* Departure */}
                                    <div className="text-center">
                                        <div className="text-2xl font-bold text-blue-700">
                                            {formatTime(flight.StartTime)}
                                        </div>
                                        <div className="text-xs text-gray-500">{flight.StartDate}</div>
                                        <div className="font-medium text-sm mt-1">{getLocationName(flight.StartPoint, geoCodeList)}</div>
                                        <div className="text-xs text-gray-600">{flight.StartPoint}</div>
                                    </div>

                                    {/* Flight path visualization */}
                                    <div className="flex-1 mx-4 my-0">                                        {/* Duration indicator */}
                                        <div className="flex justify-center mb-2 items-center">
                                            <div className="bg-white px-3 py-1 rounded-full border border-blue-200 shadow-sm text-blue-700 text-xs flex items-center whitespace-nowrap min-w-0">
                                                <ClockIcon className="h-3 w-3 mr-1 flex-shrink-0" />
                                                <span className="font-medium truncate">{formatDuration(flight.DurationFormat)}</span>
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

                                            {/* Stop indicators if needed */}
                                            {flight.ListSegment && flight.ListSegment.length > 1 && (
                                                <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2">
                                                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                                                </div>
                                            )}
                                        </div>

                                        {/* Flight type */}
                                        <div className="flex justify-center mt-2">
                                            <div className="text-xs text-gray-600">
                                                {!flight.ListSegment || flight.ListSegment.length === 1
                                                    ? 'Bay thẳng'
                                                    : `${flight.ListSegment.length - 1} điểm dừng`}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Arrival */}
                                    <div className="text-center">
                                        <div className="text-2xl font-bold text-blue-700">
                                            {formatTime(flight.EndTime)}
                                        </div>
                                        <div className="text-xs text-gray-500">{flight.EndDate}</div>
                                        <div className="font-medium text-sm mt-1">{getLocationName(flight.EndPoint, geoCodeList)}</div>
                                        <div className="text-xs text-gray-600">{flight.EndPoint}</div>
                                    </div>
                                </div>                                {/* Mobile view - optimized for small screens */}
                                <div className="flex md:hidden flex-col h-full w-full">
                                    {/* Duration time removed for mobile */}

                                    {/* Times and locations - stacked layout to show full text */}
                                    <div className="flex justify-between items-start mb-3">
                                        {/* Departure */}
                                        <div className="text-left w-[45%]">
                                            <div className="text-xl font-bold text-gray-800">
                                                {formatTime(flight.StartTime)}
                                            </div>
                                            <div className="text-sm font-medium text-gray-700 break-words hyphens-auto">
                                                {getLocationName(flight.StartPoint, geoCodeList)}
                                            </div>
                                            <div className="text-xs text-gray-500">{flight.StartDate}</div>
                                            <div className="text-xs text-blue-600 mt-1">{flight.StartPoint}</div>
                                        </div>

                                        <div className="flex flex-col items-center justify-center">
                                            <ArrowLongRightIcon className="h-4 w-4 text-blue-600" />
                                        </div>

                                        {/* Arrival */}
                                        <div className="text-right w-[45%]">
                                            <div className="text-xl font-bold text-gray-800">
                                                {formatTime(flight.EndTime)}
                                            </div>
                                            <div className="text-sm font-medium text-gray-700 break-words hyphens-auto">
                                                {getLocationName(flight.EndPoint, geoCodeList)}
                                            </div>
                                            <div className="text-xs text-gray-500">{flight.EndDate}</div>
                                            <div className="text-xs text-blue-600 mt-1">{flight.EndPoint}</div>
                                        </div>
                                    </div>

                                    {/* Flight path visualization - mobile */}
                                    <div className="w-full px-1">
                                        <div className="relative h-6">
                                            {/* Path line */}
                                            <div className="h-0.5 bg-gray-200 w-full absolute top-1/2 -mt-px"></div>
                                            <div className="h-0.5 bg-blue-500 w-full absolute top-1/2 -mt-px z-10"></div>

                                            {/* Start dot */}
                                            <div className="absolute left-0 top-1/2 transform -translate-y-1/2 w-3 h-3 bg-blue-600 rounded-full z-20"></div>

                                            {/* Stop dots */}
                                            {flight.ListSegment && flight.ListSegment.length > 1 &&
                                                flight.ListSegment.slice(1, -1).map((_, index) => (
                                                    <div
                                                        key={index}
                                                        className="absolute top-1/2 transform -translate-y-1/2 w-3 h-3 bg-blue-600 rounded-full z-20"
                                                        style={{
                                                            left: `${((index + 1) / (flight.ListSegment.length)) * 100}%`
                                                        }}
                                                    ></div>
                                                ))
                                            }

                                            {/* End dot */}
                                            <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-3 h-3 bg-blue-600 rounded-full z-20"></div>

                                            {/* Right arrow */}
                                            <ArrowLongRightIcon className="absolute text-blue-600 h-4 w-4 right-1 top-1/2 transform -translate-y-1/2 z-30" />
                                        </div>

                                        {/* Flight type badge */}
                                        <div className="flex justify-center mt-1">
                                            <div className="text-xs bg-gray-100 text-gray-700 font-medium px-2 py-0.5 rounded-full flex items-center">
                                                {!flight.ListSegment || flight.ListSegment.length === 1
                                                    ? 'Bay thẳng'
                                                    : (
                                                        <>
                                                            <span className="w-2 h-2 bg-blue-600 rounded-full mr-1"></span>
                                                            {`${flight.ListSegment.length - 1} điểm dừng`}
                                                        </>
                                                    )
                                                }
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Price & Buttons */}
                            <div className="flex flex-col md:flex-col items-start border-t md:border-t-0 md:border-l border-gray-200 pt-4 md:pt-0 md:pl-4 md:w-44">
                                {/* Mobile: Price & buttons stacked on very small screens, side by side on larger mobile */}
                                <div className="flex flex-col xs:flex-row w-full justify-between items-start xs:items-center">
                                    <div className="flex flex-col items-start md:items-center mb-3 xs:mb-0">
                                        <div className="text-xs text-gray-500 md:text-center">Giá vé</div>
                                        <div className="text-xl md:text-2xl font-bold text-blue-600">
                                            {formatCurrency(flight.TotalPrice)}
                                        </div>
                                        <div className="text-xs text-gray-500">{flight.Currency}</div>
                                    </div>
                                    <div className="flex flex-row xs:flex-row md:flex-col gap-2 w-full xs:w-auto md:w-full mt-2 xs:mt-0">
                                        <button
                                            onClick={() => handleQuickView(flight)}
                                            className="bg-white text-blue-600 border border-blue-600 py-1.5 md:py-2 px-3 rounded-lg hover:bg-blue-50 text-xs md:text-sm font-medium flex-1 xs:flex-none"
                                        >
                                            Xem chi tiết
                                        </button>
                                        <button
                                            className="bg-blue-600 text-white py-1.5 md:py-2 px-4 rounded-lg hover:bg-blue-700 text-xs md:text-sm font-medium flex-1 xs:flex-none"
                                        >
                                            Chọn
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))
            )}
        </div>
    );
};

export default FlightList;
