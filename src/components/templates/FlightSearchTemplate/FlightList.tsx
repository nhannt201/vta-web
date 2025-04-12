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
                                <div className="flex items-center justify-between h-full">
                                    {/* Departure with dot marker */}
                                    <div className="text-center relative">
                                        <div className="text-2xl font-bold text-gray-800">
                                            {formatTime(flight.StartTime)}
                                        </div>
                                        <div className="text-sm font-medium text-gray-700 max-w-[120px]">{getLocationName(flight.StartPoint, geoCodeList)}</div>
                                        <div className="text-xs text-gray-500">{flight.StartDate}</div>
                                    </div>

                                    {/* Duration & Stops with directional arrow */}
                                    <div className="flex flex-col items-center px-4 relative">
                                        <div className="text-xs text-gray-600 mb-1 flex items-center">
                                            <ClockIcon className="h-3.5 w-3.5 mr-1" />
                                            {formatDuration(flight.DurationFormat)}
                                        </div>
                                        <div className="w-40 h-1 bg-gray-300 rounded-full relative">
                                            <div className="absolute h-1 bg-blue-500 rounded-full top-0 left-0 right-0"></div>
                                            {flight.ListSegment && flight.ListSegment.length > 1 && (
                                                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-blue-600 rounded-full"></div>
                                            )}
                                            <ArrowLongRightIcon className="h-4 w-4 text-blue-600 absolute -right-1 -top-1.5" />
                                        </div>
                                        <div className="text-xs text-gray-600 mt-1 font-medium">
                                            {!flight.ListSegment || flight.ListSegment.length === 1
                                                ? 'Bay thẳng'
                                                : `${flight.ListSegment.length - 1} điểm dừng`}
                                        </div>
                                    </div>

                                    {/* Arrival with dot marker */}
                                    <div className="text-center relative">
                                        <div className="text-2xl font-bold text-gray-800">
                                            {formatTime(flight.EndTime)}
                                        </div>
                                        <div className="text-sm font-medium text-gray-700 max-w-[120px]">{getLocationName(flight.EndPoint, geoCodeList)}</div>
                                        <div className="text-xs text-gray-500">{flight.EndDate}</div>
                                    </div>
                                </div>


                            </div>

                            {/* Price & Buttons */}
                            <div className="flex flex-col items-center md:items-center justify-center md:w-44 border-t md:border-t-0 md:border-l border-gray-200 pt-4 md:pt-0 md:pl-4">
                                <div className="text-2xl font-bold text-blue-600 mb-3">
                                    {formatCurrency(flight.TotalPrice)}
                                </div>
                                <div className="flex flex-col gap-2 w-full">
                                    <button
                                        onClick={() => handleQuickView(flight)}
                                        className="w-full bg-white text-blue-600 border border-blue-600 py-2 px-3 rounded-lg hover:bg-blue-50 text-sm font-medium"
                                    >
                                        Xem chi tiết
                                    </button>
                                    <button
                                        className="w-full bg-blue-600 text-white py-2 px-3 rounded-lg hover:bg-blue-700 text-sm font-medium"
                                    >
                                        Chọn
                                    </button>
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
