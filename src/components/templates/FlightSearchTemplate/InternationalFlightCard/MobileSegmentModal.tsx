'use client';

import React from 'react';
import SlideUpModal from '@/components/atoms/Modal/SlideUpModal';
import { Flight, GeoCode } from '@/types/flight';
import Image from 'next/image';
import { PaperAirplaneIcon, InformationCircleIcon } from '@heroicons/react/24/outline';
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
    const modalTitle = `Chi tiết chuyến bay ${flightNumber || ''} - ${origin.cityName || startPoint} đến ${destination.cityName || endPoint}`;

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
            <div className="p-4">
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center">
                        {airlineLogo ? (
                            <Image
                                src={`https://plugin.datacom.vn/Resources/Images/Airline/${airlineLogo}`}
                                alt={airlineName}
                                width={40}
                                height={40}
                                className="mr-3"
                                style={{ height: '1rem', width: 'auto' }}
                            // className="h-14 w-auto object-contain"
                            />
                        ) : (
                            <PaperAirplaneIcon className="h-8 w-8 text-blue-600 mr-3" />
                        )}
                        <div>
                            <div className="font-medium">{airlineName}</div>
                            <div className="text-sm text-gray-500">
                                {flightNumber}
                                {aircraftInfo && (
                                    <div className="text-xs text-blue-600 mt-0.5">
                                        {aircraftInfo.manufacturer ? `${aircraftInfo.manufacturer} ` : ''}{aircraftInfo.model || aircraftInfo.code}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                    <div className="text-right">
                        <div className="text-sm font-medium">{formattedDuration}</div>
                        <div className="text-xs text-gray-500">
                            {stopCount === 0
                                ? 'Bay thẳng'
                                : `${stopCount} điểm dừng`}
                        </div>
                    </div>
                </div>

                <div className="flex justify-between items-start mb-6 bg-gray-50 p-4 rounded-lg">
                    <div className="text-center">
                        <div className="text-xl font-bold">{startTime}</div>
                        <div className="text-sm">{startDate}</div>
                        <div className="font-medium mt-1">{origin.cityName}</div>
                        <div className="text-xs text-gray-500">{startPoint}</div>
                        {origin.countryName && (
                            <div className="text-xs text-gray-500 mt-1">{origin.countryName}</div>
                        )}
                    </div>

                    <div className="flex-1 mx-6 flex flex-col items-center justify-center">
                        <div className="w-full h-0.5 bg-gray-300 relative">
                            {stopCount > 0 && flightItem.ListSegment && flightItem.ListSegment.length > 1 &&
                                flightItem.ListSegment.slice(0, -1).map((segment, i) => (
                                    <div
                                        key={i}
                                        className="absolute w-2 h-2 bg-amber-500 rounded-full -mt-0.75"
                                        style={{ left: `${((i + 1) / flightItem.ListSegment.length) * 100}%`, top: '-0.25rem' }}
                                    />
                                ))
                            }
                        </div>
                        <div className="text-xs text-gray-500 mt-1">{formattedDuration}</div>
                    </div>

                    <div className="text-center">
                        <div className="text-xl font-bold">{endTime}</div>
                        <div className="text-sm">{endDate}</div>
                        <div className="font-medium mt-1">{destination.cityName}</div>
                        <div className="text-xs text-gray-500">{endPoint}</div>
                        {destination.countryName && (
                            <div className="text-xs text-gray-500 mt-1">{destination.countryName}</div>
                        )}
                    </div>
                </div>

                {flightItem.ListSegment && flightItem.ListSegment.length > 0 && (
                    <div className="border border-gray-200 rounded-lg overflow-hidden">
                        <div className="bg-gray-50 border-b border-gray-200 px-4 py-3 flex items-center">
                            <InformationCircleIcon className="h-5 w-5 text-blue-600 mr-2" />
                            <h3 className="font-medium text-gray-800">Chi tiết chặng bay</h3>
                        </div>
                        <div className="p-4">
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
        </SlideUpModal>
    );
};

export default MobileSegmentModal;
