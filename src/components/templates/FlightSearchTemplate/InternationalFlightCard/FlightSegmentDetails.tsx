'use client';

import React from 'react';
import Image from 'next/image';
import { PaperAirplaneIcon, ClockIcon, ArrowPathIcon, TicketIcon } from '@heroicons/react/24/outline';
import { FlightSegment, GeoCode } from '@/types/flight';
import * as internationalFlightUtils from '../utils/internationalFlightUtils';
import { useFlightBookingStore } from '@/store/useFlightBookingStore';
import { useShallow } from 'zustand/shallow';

interface FlightSegmentDetailsProps {
    segments: FlightSegment[];
    connections: Array<{
        airport: string;
        city: string;
        duration: string;
        waitTime?: string;
    }>;
    flightId: number | string;
    geoCodeList?: GeoCode[];
    isMobile?: boolean;
}

const FlightSegmentDetails: React.FC<FlightSegmentDetailsProps> = ({
    segments,
    connections,
    flightId,
    geoCodeList: propGeoCodeList,
    isMobile = false
}) => {
    // Use data from store if not provided in props
    const storeData = useFlightBookingStore(useShallow(state => ({
        listAirline: state.listAirline,
        listAircraft: state.listAircraft,
        geoCodeList: state.geoCodeList
    })));

    // Prioritize prop data, fall back to store data
    const geoCodeList = propGeoCodeList?.length ? propGeoCodeList : storeData.geoCodeList;

    // Function to get aircraft details
    const getAircraftDetails = (planeCode: string) => {
        if (!planeCode) return { manufacturer: '', model: planeCode };

        const aircraft = storeData.listAircraft.find(a => a.IATA === planeCode);
        if (!aircraft) return { manufacturer: '', model: planeCode };

        return {
            manufacturer: aircraft.Manufacturer || '',
            model: aircraft.Model || planeCode
        };
    };

    // Function to get airline details
    const getAirlineDetails = (airlineCode: string) => {
        if (!airlineCode) return { name: airlineCode, logo: '' };

        const airline = storeData.listAirline.find(a => a.Code === airlineCode);
        if (!airline) return { name: airlineCode, logo: '' };

        return {
            name: airline.Name,
            logo: airline.Logo,
            description: airline.Description
        };
    };

    if (!segments || segments.length === 0) {
        return <div className="text-sm text-gray-500">No segment details available</div>;
    }

    // Function to format dates to include day of week
    const formatDateWithDay = (dateString: string): string => {
        if (!dateString) return '';
        try {
            const [day, month, year] = dateString.split('-').map(Number);
            const date = new Date(year, month - 1, day);
            const dayNames = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
            const dayOfWeek = dayNames[date.getDay()];
            return `${dayOfWeek}, ${dateString}`;
        } catch {
            return dateString;
        }
    };

    return (
        <div className="flex flex-col space-y-4">
            {segments.map((segment, index) => {
                const originDetails = internationalFlightUtils.getAirportDetails(segment.StartPoint, geoCodeList);
                const destinationDetails = internationalFlightUtils.getAirportDetails(segment.EndPoint, geoCodeList);
                const isLastSegment = index === segments.length - 1;
                const connection = index < connections.length ? connections[index] : null;

                // Get aircraft details
                const aircraftDetails = getAircraftDetails(segment.Plane);

                // Get airline details
                const airlineDetails = getAirlineDetails(segment.Airline);

                // Format dates with day of week
                const formattedStartDate = formatDateWithDay(segment.StartDate);
                const formattedEndDate = formatDateWithDay(segment.EndDate);

                return (
                    <React.Fragment key={`segment-${flightId}-${index}`}>
                        {/* Segment card */}
                        <div className={`flex flex-col ${isMobile ? 'p-3' : 'p-4'} border border-gray-200 rounded-lg bg-white`}>
                            {/* Segment header */}
                            <div className="flex justify-between items-center mb-3">
                                <div className="flex items-center">
                                    <div className={`${isMobile ? 'h-5 w-5' : 'h-6 w-6'} bg-blue-100 rounded-full flex items-center justify-center mr-2`}>
                                        <span className="text-xs font-medium text-blue-700">{index + 1}</span>
                                    </div>
                                    <div className={`${isMobile ? 'text-xs' : 'text-sm'} font-medium text-gray-800`}>
                                        Chặng {index + 1}: {originDetails.cityName || segment.StartPoint} → {destinationDetails.cityName || segment.EndPoint}
                                    </div>
                                </div>
                                <div className={`bg-blue-50 px-2 py-0.5 rounded-full flex items-center ${isMobile ? 'text-xs' : 'text-sm'}`}>
                                    <ClockIcon className={`${isMobile ? 'h-3 w-3' : 'h-3.5 w-3.5'} text-blue-600 mr-1`} />
                                    <span className="text-blue-700 font-medium">{segment.Duration || '—'}</span>
                                </div>
                            </div>

                            {/* Airline logo and info */}
                            <div className="flex items-center mb-3">
                                {airlineDetails.logo ? (
                                    <div className="flex-shrink-0 mr-3">
                                        <Image
                                            src={`https://plugin.datacom.vn/Resources/Images/Airline/${airlineDetails.logo}`}
                                            alt={airlineDetails.name}
                                            width={32}
                                            height={32}
                                            style={{ height: 'auto' }}
                                            className="rounded-md"
                                        />
                                    </div>
                                ) : (
                                    <div className="flex-shrink-0 mr-3 h-8 w-8 bg-blue-50 rounded-md flex items-center justify-center">
                                        <PaperAirplaneIcon className="h-4 w-4 text-blue-500" />
                                    </div>
                                )}
                                <div>
                                    <div className={`${isMobile ? 'text-xs' : 'text-sm'} font-medium text-gray-800`}>{airlineDetails.name}</div>
                                    <div className={`${isMobile ? 'text-xs' : 'text-sm'} text-gray-500`}>
                                        {segment.FlightNumber}
                                        {aircraftDetails.model && ` • ${aircraftDetails.model}`}
                                    </div>
                                </div>
                            </div>

                            {/* Segment flight details - Mobile optimized */}
                            {isMobile ? (
                                <div className="flex flex-col">
                                    {/* Departure */}
                                    <div className="flex justify-between mb-3 pb-2 border-b border-gray-100">
                                        <div>
                                            <div className="text-xs text-gray-500">Khởi hành</div>
                                            <div className="text-base font-bold text-gray-800">{segment.StartTime}</div>
                                            <div className="text-xs text-gray-600">{formattedStartDate}</div>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-xs text-gray-500">Từ</div>
                                            <div className="text-sm font-medium">{segment.StartPoint}</div>
                                            <div className="text-xs text-gray-500">
                                                {originDetails.airportName !== segment.StartPoint ? originDetails.airportName : originDetails.cityName}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Arrival */}
                                    <div className="flex justify-between mb-3">
                                        <div>
                                            <div className="text-xs text-gray-500">Đến</div>
                                            <div className="text-base font-bold text-gray-800">{segment.EndTime}</div>
                                            <div className="text-xs text-gray-600">{formattedEndDate}</div>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-xs text-gray-500">Đến</div>
                                            <div className="text-sm font-medium">{segment.EndPoint}</div>
                                            <div className="text-xs text-gray-500">
                                                {destinationDetails.airportName !== segment.EndPoint ? destinationDetails.airportName : destinationDetails.cityName}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Flight class - mobile */}
                                    <div className="mb-3">
                                        <div className="text-xs text-center bg-blue-50 px-2 py-1 rounded-md text-blue-700 inline-block">
                                            {internationalFlightUtils.getCabinInfo(segment.Cabin, segment.Class)}
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                /* Desktop view - keep original layout */
                                <div className="flex flex-wrap justify-between items-center">
                                    {/* Time & Airport */}
                                    <div className="flex flex-col items-start">
                                        <div className="text-base font-bold">{segment.StartTime}</div>
                                        <div className="text-sm text-gray-600">{formattedStartDate}</div>
                                        <div className="text-sm font-medium mt-1">{segment.StartPoint}</div>
                                        <div className="text-sm text-gray-500">
                                            {originDetails.airportName !== segment.StartPoint ? originDetails.airportName : originDetails.cityName}
                                            {originDetails.countryName && `, ${originDetails.countryName}`}
                                        </div>
                                    </div>

                                    {/* Flight class */}
                                    <div className="flex flex-col items-center">
                                        <div className="text-sm text-center max-w-[150px] bg-blue-50 px-2 py-1 rounded-md text-blue-700">
                                            {internationalFlightUtils.getCabinInfo(segment.Cabin, segment.Class)}
                                        </div>
                                    </div>

                                    {/* Arrival */}
                                    <div className="flex flex-col items-end">
                                        <div className="text-base font-bold">{segment.EndTime}</div>
                                        <div className="text-sm text-gray-600">{formattedEndDate}</div>
                                        <div className="text-sm font-medium mt-1">{segment.EndPoint}</div>
                                        <div className="text-sm text-gray-500">
                                            {destinationDetails.airportName !== segment.EndPoint ? destinationDetails.airportName : destinationDetails.cityName}
                                            {destinationDetails.countryName && `, ${destinationDetails.countryName}`}
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Aircraft and Baggage info */}
                            <div className="mt-3 pt-3 border-t border-gray-200 grid grid-cols-2 gap-2">
                                <div className="flex flex-col">
                                    <div className={`${isMobile ? 'text-xs' : 'text-sm'} text-gray-500`}>Máy bay:</div>
                                    <div className={`${isMobile ? 'text-xs' : 'text-sm'} font-medium`}>
                                        {aircraftDetails.manufacturer && `${aircraftDetails.manufacturer} `}
                                        {segment.Plane || '—'}
                                    </div>
                                </div>
                                <div className="flex flex-col">
                                    <div className={`${isMobile ? 'text-xs' : 'text-sm'} text-gray-500 flex items-center`}>
                                        <TicketIcon className="h-3.5 w-3.5 mr-1 text-blue-600" />
                                        Hành lý:
                                    </div>
                                    <div className={`${isMobile ? 'text-xs' : 'text-sm'} font-medium`}>
                                        {segment.AllowanceBaggage ? (
                                            <span className="text-green-600">{segment.AllowanceBaggage}</span>
                                        ) : (
                                            <span className="text-amber-600">Không bao gồm</span>
                                        )}
                                        {segment.HandBaggage && (
                                            <span className="ml-1">+ <span className="text-green-600">{segment.HandBaggage}</span> (xách tay)</span>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Connection information if not the last segment */}
                        {!isLastSegment && connection && (
                            <div className="flex items-center py-2 px-3">
                                <div className="w-6 flex-shrink-0"></div>
                                <div className="flex items-center bg-amber-50 text-amber-700 px-3 py-1.5 rounded-md text-xs font-medium">
                                    <ArrowPathIcon className="h-3.5 w-3.5 mr-1.5" />
                                    <span>
                                        Chuyển tiếp {connection.duration} tại {connection.city || connection.airport}
                                        {connection.waitTime && connection.waitTime !== connection.duration && (
                                            <span className="ml-1">(Thời gian chờ: {connection.waitTime})</span>
                                        )}
                                    </span>
                                </div>
                            </div>
                        )}
                    </React.Fragment>
                );
            })}
        </div>
    );
};

export default FlightSegmentDetails;
