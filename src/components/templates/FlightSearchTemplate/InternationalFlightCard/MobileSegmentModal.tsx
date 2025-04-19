'use client';

import React from 'react';
import SlideUpModal from '@/components/atoms/Modal/SlideUpModal';
import { Flight, GeoCode } from '@/types/flight';
import Image from 'next/image';
import { PaperAirplaneIcon, InformationCircleIcon, ClockIcon, CalendarIcon } from '@heroicons/react/24/outline';
import FlightSegmentDetails from './FlightSegmentDetails';
import { useFlightBookingStore } from '@/store/useFlightBookingStore';

interface MobileSegmentModalProps {
    isOpen: boolean;
    onClose: () => void;
    flightItem: Flight;
    origin: { cityName: string; countryName?: string; airportName?: string };
    destination: { cityName: string; countryName?: string; airportName?: string };
    airlineName: string;
    airlineLogo: string;
    flightNumber: string;
    formattedDuration: string;
    stopCount: number;
    startTime: string;
    endTime: string;
    startDate: string;
    endDate: string;
    startPoint: string;
    endPoint: string;
    connections: Array<{
        airport: string;
        city: string;
        duration: string;
        waitTime?: string;
    }>;
    geoCodeList: GeoCode[];
}

const MobileSegmentModal: React.FC<MobileSegmentModalProps> = ({
    isOpen,
    onClose,
    flightItem,
    origin,
    destination,
    airlineName,
    airlineLogo,
    flightNumber,
    formattedDuration,
    stopCount,
    startTime,
    endTime,
    startDate,
    endDate,
    startPoint,
    endPoint,
    connections,
    geoCodeList
}) => {
    // Title cho modal hiển thị chi tiết chặng bay
    const modalTitle = `Chi tiết chuyến bay`;

    // Get store data for additional information
    const listAircraft = useFlightBookingStore(state => state.listAircraft);

    // Get information about the main aircraft if available
    const getMainAircraftInfo = () => {
        if (!flightItem.ListSegment || flightItem.ListSegment.length === 0) return null;

        const firstSegment = flightItem.ListSegment[0];
        if (!firstSegment.Plane) return null;

        const aircraft = listAircraft.find(a => a.IATA === firstSegment.Plane);
        if (!aircraft) return { code: firstSegment.Plane };

        return {
            code: firstSegment.Plane,
            manufacturer: aircraft.Manufacturer,
            model: aircraft.Model
        };
    };

    const aircraftInfo = getMainAircraftInfo();

    return (
        <SlideUpModal
            isOpen={isOpen}
            onClose={onClose}
            title={modalTitle}
            height="tall"
        >
            <div className="flex flex-col">
                {/* Flight header with route - light blue background */}
                <div className="bg-blue-50 p-4 border-b border-blue-100">
                    <div className="text-center mb-1 text-sm font-medium text-blue-700">
                        {origin.cityName} → {destination.cityName}
                    </div>
                    <div className="text-center text-xs text-blue-500">
                        {flightNumber} • {startDate}
                    </div>
                </div>

                <div className="p-4">
                    {/* Airline and aircraft info - improved layout */}
                    <div className="flex items-center justify-between mb-5 bg-white rounded-lg p-3 shadow-sm">
                        <div className="flex items-center">
                            {airlineLogo ? (
                                <div className="mr-3 bg-white p-1 rounded-md shadow-sm">
                                    <Image
                                        src={`https://plugin.datacom.vn/Resources/Images/Airline/${airlineLogo}`}
                                        alt={airlineName}
                                        width={40}
                                        height={40}
                                        className="h-6 w-auto object-contain"
                                    />
                                </div>
                            ) : (
                                <div className="mr-3 h-10 w-10 bg-blue-50 rounded-full flex items-center justify-center">
                                    <PaperAirplaneIcon className="h-5 w-5 text-blue-600" />
                                </div>
                            )}
                            <div>
                                <div className="font-medium text-sm">{airlineName}</div>
                                <div className="text-xs text-gray-500 mt-0.5">
                                    {flightNumber}
                                    {aircraftInfo && (
                                        <span className="text-blue-600 ml-1">
                                            {aircraftInfo.model || aircraftInfo.code}
                                        </span>
                                    )}
                                </div>
                            </div>
                        </div>
                        <div className="text-right">
                            <div className="flex items-center text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded-full">
                                <ClockIcon className="h-3 w-3 mr-1" />
                                {formattedDuration}
                            </div>
                            <div className="text-xs text-gray-500 mt-1">
                                {stopCount === 0
                                    ? 'Bay thẳng'
                                    : `${stopCount} điểm dừng`}
                            </div>
                        </div>
                    </div>

                    {/* Flight route visualization - improved contrast and spacing */}
                    <div className="flex justify-between items-start mb-6 bg-blue-50 p-4 rounded-xl">
                        {/* Departure */}
                        <div className="text-center">
                            <div className="text-xl font-bold text-gray-800">{startTime}</div>
                            <div className="text-xs flex items-center justify-center text-gray-500 mt-1">
                                <CalendarIcon className="h-3 w-3 mr-1" />
                                {startDate}
                            </div>
                            <div className="font-medium text-sm mt-2">{origin.cityName}</div>
                            <div className="text-xs text-gray-500 mt-0.5">{startPoint}</div>
                            {origin.countryName && (
                                <div className="text-xs text-gray-500 mt-1">{origin.countryName}</div>
                            )}
                        </div>

                        {/* Flight path visualization */}
                        <div className="flex-1 mx-2 flex flex-col items-center justify-center">
                            <div className="w-full h-0.5 bg-blue-200 relative">
                                {stopCount > 0 && connections.map((connection, i) => (
                                    <div
                                        key={i}
                                        className="absolute w-2 h-2 bg-amber-500 rounded-full"
                                        style={{ left: `${((i + 1) / (connections.length + 1)) * 100}%`, top: '-0.25rem' }}
                                    />
                                ))}
                            </div>
                            <div className="text-xs text-blue-600 font-medium mt-2">{formattedDuration}</div>
                            {stopCount > 0 && (
                                <div className="text-xs text-amber-600 mt-1">{stopCount} điểm dừng</div>
                            )}
                        </div>

                        {/* Arrival */}
                        <div className="text-center">
                            <div className="text-xl font-bold text-gray-800">{endTime}</div>
                            <div className="text-xs flex items-center justify-center text-gray-500 mt-1">
                                <CalendarIcon className="h-3 w-3 mr-1" />
                                {endDate}
                            </div>
                            <div className="font-medium text-sm mt-2">{destination.cityName}</div>
                            <div className="text-xs text-gray-500 mt-0.5">{endPoint}</div>
                            {destination.countryName && (
                                <div className="text-xs text-gray-500 mt-1">{destination.countryName}</div>
                            )}
                        </div>
                    </div>

                    {/* Flight segments section with improved styling */}
                    {flightItem.ListSegment && flightItem.ListSegment.length > 0 && (
                        <div className="border border-gray-200 rounded-lg overflow-hidden bg-white">
                            <div className="bg-gray-50 border-b border-gray-200 px-4 py-3 flex items-center">
                                <InformationCircleIcon className="h-5 w-5 text-blue-600 mr-2" />
                                <h3 className="font-medium text-gray-800">Chi tiết chặng bay</h3>
                            </div>
                            <div className="p-3">
                                <FlightSegmentDetails
                                    segments={flightItem.ListSegment}
                                    connections={connections}
                                    flightId={flightItem.FlightId || 0}
                                    geoCodeList={geoCodeList}
                                    isMobile={true}
                                />
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </SlideUpModal>
    );
};

export default MobileSegmentModal;
