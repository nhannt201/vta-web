'use client';
import React, { useState } from 'react';
import { formatCurrency } from '@/utils/formatCurrency';
import { PaperAirplaneIcon, ClockIcon } from '@heroicons/react/24/outline';
import { FlightContent, Airline, GeoCode } from '@/types/flight';
import FlightPreviewModal from './FlightPreviewModal';
import Image from 'next/image';

interface FlightListProps {
    flights: FlightContent[];
    airlines?: Airline[];
    geoCodeList?: GeoCode[];
}

// Map airline codes to image filenames
const airlineImageMap: Record<string, string> = {
    'VN': 'vietnam-airlines.png',
    'VJ': 'vietjet.png',
    'QH': 'bamboo.png',
    'VU': 'vietravel.png',
    'BL': 'pacific.png',
    'JL': 'japan.png',
    'KE': 'korean.png',
    'SQ': 'singapore.png',
    'TG': 'thai.png',
    // Add more mappings as needed
};

const FlightList: React.FC<FlightListProps> = ({
    flights,
    airlines = [],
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

    // Helper function to format time (e.g., "05:45")
    const formatTime = (timeString: string): string => {
        return timeString;
    };

    // Helper function to get airline name from code
    const getAirlineName = (code: string): string => {
        const airline = airlines.find(a => a.Code === code);
        return airline ? airline.Name : code;
    };

    // Helper function to get airline logo from code
    const getAirlineLogo = (code: string): string | undefined => {
        return airlineImageMap[code] || undefined;
    };

    // Helper function to get location name from airport code
    const getLocationName = (airportCode: string): string => {
        const location = geoCodeList.find(g => g.AirportCode === airportCode);
        return location ? `${location.CityName} (${airportCode})` : airportCode;
    };

    // Helper to format duration
    const formatDuration = (durationFormat: string): string => {
        return durationFormat;
    };

    return (
        <div className="space-y-4">
            {/* Flight preview modal */}
            <FlightPreviewModal
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                flight={selectedFlight}
                airlines={airlines}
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
                        className="bg-white rounded-xl p-4 shadow-md border border-gray-200 hover:shadow-lg transition-shadow duration-300"
                    >
                        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                            {/* Airline info */}
                            <div className="md:col-span-3 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-gray-200 pb-3 md:pb-0">
                                <div className="mb-2 relative h-10 w-10">
                                    {getAirlineLogo(flight.Airline) ? (
                                        <img
                                            src={`/images/airlines/${getAirlineLogo(flight.Airline)}`}
                                            alt={getAirlineName(flight.Airline)}
                                            className="h-10 w-auto object-contain"
                                        />
                                    ) : (
                                        <div className="h-10 w-10 bg-gray-200 rounded-full flex items-center justify-center">
                                            <PaperAirplaneIcon className="h-6 w-6 text-gray-500" />
                                        </div>
                                    )}
                                </div>
                                <div className="text-center">
                                    <div className="font-medium">{getAirlineName(flight.Airline)}</div>
                                    <div className="text-xs text-gray-500">{flight.FlightNumber}</div>
                                </div>
                            </div>

                            {/* Flight info */}
                            <div className="md:col-span-6 flex items-center justify-between">
                                {/* Departure */}
                                <div className="text-center">
                                    <div className="text-xl font-bold">
                                        {formatTime(flight.StartTime)}
                                    </div>
                                    <div className="text-sm text-gray-500">{getLocationName(flight.StartPoint)}</div>
                                    <div className="text-xs text-gray-400">{flight.StartDate}</div>
                                </div>

                                {/* Duration & Stops */}
                                <div className="flex flex-col items-center px-3">
                                    <div className="text-xs text-gray-500 mb-1 flex items-center">
                                        <ClockIcon className="h-3 w-3 mr-1" />
                                        {formatDuration(flight.DurationFormat)}
                                    </div>
                                    <div className="w-32 h-0.5 bg-gray-300 rounded-full relative">
                                        {flight.ListSegment && flight.ListSegment.length > 1 && (
                                            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-gray-500 rounded-full"></div>
                                        )}
                                    </div>
                                    <div className="text-xs text-gray-500 mt-1">
                                        {!flight.ListSegment || flight.ListSegment.length === 1
                                            ? 'Bay thẳng'
                                            : `${flight.ListSegment.length - 1} điểm dừng`}
                                    </div>
                                </div>

                                {/* Arrival */}
                                <div className="text-center">
                                    <div className="text-xl font-bold">
                                        {formatTime(flight.EndTime)}
                                    </div>
                                    <div className="text-sm text-gray-500">{getLocationName(flight.EndPoint)}</div>
                                    <div className="text-xs text-gray-400">{flight.EndDate}</div>
                                </div>
                            </div>

                            {/* Price & Buttons */}
                            <div className="md:col-span-3 flex flex-col items-center justify-center border-t md:border-t-0 md:border-l border-gray-200 pt-3 md:pt-0">
                                <div className="text-2xl font-bold text-blue-600 mb-2">
                                    {formatCurrency(flight.TotalPrice)}
                                </div>
                                <button
                                    onClick={() => handleQuickView(flight)}
                                    className="w-full bg-white text-blue-600 border border-blue-600 py-2 px-4 rounded-lg hover:bg-blue-50 mb-2 text-sm"
                                >
                                    Xem chi tiết
                                </button>
                                <button
                                    className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 text-sm"
                                >
                                    Chọn
                                </button>
                            </div>
                        </div>
                    </div>
                ))
            )}
        </div>
    );
};

export default FlightList;
