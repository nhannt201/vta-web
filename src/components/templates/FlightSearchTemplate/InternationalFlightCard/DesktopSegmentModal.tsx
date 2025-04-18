'use client';

import React from 'react';
import CenterModal from '@/components/atoms/Modal/CenterModal';
import { Flight, FlightSegment, GeoCode, InternationalFlightContent } from '@/types/flight';
import Image from 'next/image';
import { PaperAirplaneIcon, ClockIcon, InformationCircleIcon } from '@heroicons/react/24/outline';
import FlightSegmentDetails from './FlightSegmentDetails';
import { useFlightBookingStore } from '@/store/useFlightBookingStore';

interface DesktopSegmentModalProps {
    isOpen: boolean;
    onClose: () => void;
    flightItem: Flight;
    parentFlight: InternationalFlightContent;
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

const DesktopSegmentModal: React.FC<DesktopSegmentModalProps> = ({
    isOpen,
    onClose,
    flightItem,
    parentFlight,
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
        <CenterModal
            isOpen={isOpen}
            onClose={onClose}
            title={modalTitle}
            width="large"
        >
            <div className="p-6">
                {/* Header with airline info */}
                <div className="flex items-center justify-between mb-6 border-b border-gray-200 pb-4">
                    <div className="flex items-center">
                        {airlineLogo ? (
                            <div className="bg-white p-1 rounded-md shadow-sm mr-3 h-12 w-12 flex items-center justify-center">
                                <Image
                                    src={`https://plugin.datacom.vn/Resources/Images/Airline/${airlineLogo}`}
                                    alt={airlineName}
                                    width={40}
                                    height={40}
                                    className="object-contain"
                                />
                            </div>
                        ) : (
                            <div className="bg-blue-50 p-1 rounded-md mr-3 h-12 w-12 flex items-center justify-center">
                                <PaperAirplaneIcon className="h-8 w-8 text-blue-600" />
                            </div>
                        )}
                        <div>
                            <div className="font-semibold text-lg">{airlineName}</div>
                            <div className="text-sm text-gray-500">
                                {flightNumber}
                                {aircraftInfo && (
                                    <span className="ml-2 text-blue-600">
                                        • {aircraftInfo.manufacturer ? `${aircraftInfo.manufacturer} ` : ''}{aircraftInfo.model || aircraftInfo.code}
                                    </span>
                                )}
                            </div>
                        </div>
                    </div>
                    <div className="text-right">
                        <div className="inline-flex items-center bg-blue-50 px-3 py-1.5 rounded-full text-sm font-medium text-blue-700">
                            <ClockIcon className="h-4 w-4 mr-1.5" />
                            {formattedDuration}
                        </div>
                        <div className="text-xs text-gray-500 mt-1">
                            {stopCount === 0
                                ? 'Bay thẳng'
                                : `${stopCount} điểm dừng`}
                        </div>
                    </div>
                </div>

                {/* Flight summary */}
                <div className="flex justify-between items-start mb-8 bg-gray-50 p-6 rounded-lg shadow-sm">
                    <div className="text-center">
                        <div className="text-2xl font-bold text-blue-700">{startTime}</div>
                        <div className="text-sm text-gray-500">{startDate}</div>
                        <div className="font-medium mt-2 text-gray-800">{origin.cityName}</div>
                        <div className="text-xs text-gray-500">{startPoint}</div>
                        {origin.countryName && (
                            <div className="text-xs text-gray-500 mt-1">{origin.countryName}</div>
                        )}
                    </div>

                    <div className="flex-1 mx-8 flex flex-col items-center justify-center">
                        <div className="w-full h-0.5 bg-blue-200 relative">
                            {stopCount > 0 && flightItem.ListSegment && flightItem.ListSegment.length > 1 &&
                                flightItem.ListSegment.slice(0, -1).map((segment, i) => (
                                    <div
                                        key={i}
                                        className="absolute w-3 h-3 bg-amber-500 border-2 border-white rounded-full"
                                        style={{
                                            left: `${((i + 1) / flightItem.ListSegment.length) * 100}%`,
                                            top: '-6px'
                                        }}
                                    />
                                ))
                            }
                        </div>
                        <div className="flex justify-center items-center mt-2 bg-white px-3 py-1 rounded-full border border-blue-200 shadow-sm">
                            <ClockIcon className="h-3 w-3 mr-1.5 text-blue-700" />
                            <span className="text-xs font-medium text-blue-700">{formattedDuration}</span>
                        </div>

                        {/* Show connection info if available */}
                        {stopCount > 0 && connections.length > 0 && (
                            <div className="mt-2 flex flex-wrap justify-center gap-2">
                                {connections.map((connection, idx) => (
                                    <div key={idx} className="text-xs bg-amber-50 text-amber-700 px-2 py-0.5 rounded-full">
                                        {connection.city || connection.airport} ({connection.duration})
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="text-center">
                        <div className="text-2xl font-bold text-blue-700">{endTime}</div>
                        <div className="text-sm text-gray-500">{endDate}</div>
                        <div className="font-medium mt-2 text-gray-800">{destination.cityName}</div>
                        <div className="text-xs text-gray-500">{endPoint}</div>
                        {destination.countryName && (
                            <div className="text-xs text-gray-500 mt-1">{destination.countryName}</div>
                        )}
                    </div>
                </div>

                {/* Flight segments */}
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
                            />
                        </div>
                    </div>
                )}
            </div>
        </CenterModal>
    );
};

export default DesktopSegmentModal;
