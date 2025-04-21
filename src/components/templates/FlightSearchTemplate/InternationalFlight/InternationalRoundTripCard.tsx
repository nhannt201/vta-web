import React, { useState } from 'react';
import Image from 'next/image';
import { PaperAirplaneIcon, ClockIcon, GlobeAsiaAustraliaIcon, InformationCircleIcon } from '@heroicons/react/24/outline';
import { InternationalFlightContent, Airline, GeoCode } from '@/types/flight';
import FlightDetailModal from './FlightDetailModal';
import * as internationalFlightUtils from '../utils/internationalFlightUtils';
import { useFlightBookingStore } from '@/store/useFlightBookingStore';
import { getAirlineLogo, getAirlineName, getAirportDetails } from '../utils/baseFlightUtils';
import { calculateFlightPrice } from '../utils/internationalFlightUtils';

interface InternationalRoundTripCardProps {
    flight: InternationalFlightContent;
    onSelect: (flight: InternationalFlightContent) => void;
    airlines: Airline[];
    geoCodeList: GeoCode[];
    origin: string;
    destination: string;
}

const InternationalRoundTripCard: React.FC<InternationalRoundTripCardProps> = ({
    flight,
    onSelect,
    airlines,
    geoCodeList,
    origin,
    destination
}) => {
    // State for the detail modal
    const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);

    const isMobileView = useFlightBookingStore(state => state.isMobileView);
    // Get outbound and return flights
    const outboundFlight = flight.ListFlight.find(f => f.StartPoint === origin);
    const returnFlight = flight.ListFlight.find(f => f.StartPoint === destination);

    if (!outboundFlight || !returnFlight) {
        return null; // Don't render if we don't have both flights
    }    // Get formatted price
    const { priceFormat } = calculateFlightPrice(flight);

    // Get airline info - use Airline from the outbound flight (primary airline)
    const airlineCode = outboundFlight.Airline || flight.PlatingCarrier;
    const airlineName = getAirlineName(airlineCode, airlines);
    const airlineLogo = getAirlineLogo(airlineCode, airlines);

    // Get total duration
    const formattedDuration = flight.TotalDurationFormat || '';

    // Get origin and destination details
    const originDetails = getAirportDetails(origin, geoCodeList);
    const destinationDetails = getAirportDetails(destination, geoCodeList);

    // Calculate total stops
    const outboundStops = outboundFlight.ListSegment ? outboundFlight.ListSegment.length - 1 : 0;
    const returnStops = returnFlight.ListSegment ? returnFlight.ListSegment.length - 1 : 0;
    const totalStops = outboundStops + returnStops;

    // Format dates for display
    const formatDateForDisplay = (dateString: string) => {
        if (!dateString) return '';
        const [day, month, year] = dateString.split('-');
        return `${day}/${month}/${year}`;
    };

    const outboundDate = formatDateForDisplay(outboundFlight.StartDate);
    const returnDate = formatDateForDisplay(returnFlight.StartDate);

    // Format times
    const outboundTime = `${outboundFlight.StartTime} - ${outboundFlight.EndTime}`;
    const returnTime = `${returnFlight.StartTime} - ${returnFlight.EndTime}`;

    return (
        <>
            <div className="bg-white rounded-xl p-5 shadow-md border border-gray-200 hover:shadow-lg transition-shadow duration-300 relative">
                {/* Round-trip Badge */}
                <div className="absolute top-0 left-0">
                    <div className="px-3 py-1 bg-purple-600 text-white text-xs font-medium rounded-br-lg flex items-center">
                        <GlobeAsiaAustraliaIcon className="h-3 w-3 mr-1" />
                        Khứ hồi quốc tế
                    </div>
                </div>                <div className={`flex flex-col ${!isMobileView ? 'md:flex-row' : ''} mt-6 md:mt-0`}>
                    {/* Airline info - stacked vertically */}
                    <div className={`flex flex-col items-center ${!isMobileView ? 'md:w-40 md:border-r md:pr-4' : 'w-full pb-3 border-b'} border-gray-200 pb-4 md:pb-0`}>
                        <div className="h-14 w-14 flex items-center justify-center mb-1">
                            {airlineLogo ? (
                                <Image
                                    src={`https://plugin.datacom.vn/Resources/Images/Airline/${airlineLogo}`}
                                    alt={airlineName}
                                    width={56}
                                    height={56}
                                    style={{ height: 'auto', width: 'auto', maxHeight: '2.5rem' }}
                                    className="object-contain"
                                />
                            ) : (
                                <div className="h-10 w-10 bg-gray-200 rounded-full flex items-center justify-center">
                                    <PaperAirplaneIcon className="h-6 w-6 text-gray-500" />
                                </div>
                            )}
                        </div>
                        <div className="text-center">
                            <div className="font-medium text-sm">{airlineName}</div>
                            <div className="text-xs text-gray-500 flex items-center justify-center gap-1">
                                <span>{outboundFlight.FlightNumber.split(',')[0]}</span>
                                <span>&</span>
                                <span>{returnFlight.FlightNumber.split(',')[0]}</span>
                            </div>
                            <div className="text-xs text-gray-500 mt-1">
                                {totalStops === 0 ? 'Bay thẳng' : `${totalStops} điểm dừng`}
                            </div>
                        </div>
                    </div>                    {/* Flight details in center */}
                    <div className={`flex-grow ${!isMobileView ? 'md:px-4 py-4 md:py-0 md:border-t-0 md:border-b-0' : 'px-0 py-3'} border-t border-b border-gray-200`}>
                        {/* Flight info */}
                        <div className="flex flex-col">
                            {/* Route header with duration */}
                            <div className="mb-3 flex justify-center items-center">
                                <div className="flex items-center bg-gray-50 px-3 py-1 rounded-full">
                                    <ClockIcon className="h-4 w-4 mr-1 text-gray-500" />
                                    <span className="text-sm font-medium text-gray-600">Ước tính: {formattedDuration}</span>
                                </div>
                            </div>

                            {/* Routes */}
                            <div className={`grid grid-cols-1 ${!isMobileView ? 'md:grid-cols-2' : ''} gap-3 mb-2`}>
                                {/* Outbound Flight */}
                                <div className="bg-blue-50 rounded-lg p-3">
                                    <div className="flex justify-between items-start mb-2">
                                        <div className="bg-blue-600 text-white text-xs font-medium px-2 py-0.5 rounded">
                                            Chuyến đi
                                        </div>
                                        <div className="text-xs text-gray-500">
                                            {outboundDate}
                                        </div>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <div className="text-right">
                                            <div className="font-medium text-gray-800">{origin}</div>
                                            <div className="text-xs text-gray-500">{originDetails.cityName}</div>
                                        </div>
                                        <div className="mx-2 text-xs text-gray-500 flex flex-col items-center">
                                            <PaperAirplaneIcon className="h-3 w-3 text-blue-500 -rotate-45 mb-1" />
                                            <div>{outboundTime}</div>
                                        </div>
                                        <div className="text-left">
                                            <div className="font-medium text-gray-800">{destination}</div>
                                            <div className="text-xs text-gray-500">{destinationDetails.cityName}</div>
                                        </div>
                                    </div>
                                    {outboundStops > 0 && (
                                        <div className="text-xs mt-1 text-amber-700 flex justify-center">
                                            {outboundStops} điểm dừng
                                        </div>
                                    )}
                                </div>

                                {/* Return Flight */}
                                <div className="bg-orange-50 rounded-lg p-3">
                                    <div className="flex justify-between items-start mb-2">
                                        <div className="bg-orange-500 text-white text-xs font-medium px-2 py-0.5 rounded">
                                            Chuyến về
                                        </div>
                                        <div className="text-xs text-gray-500">
                                            {returnDate}
                                        </div>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <div className="text-right">
                                            <div className="font-medium text-gray-800">{destination}</div>
                                            <div className="text-xs text-gray-500">{destinationDetails.cityName}</div>
                                        </div>
                                        <div className="mx-2 text-xs text-gray-500 flex flex-col items-center">
                                            <PaperAirplaneIcon className="h-3 w-3 text-orange-500 -rotate-45 mb-1" />
                                            <div>{returnTime}</div>
                                        </div>
                                        <div className="text-left">
                                            <div className="font-medium text-gray-800">{origin}</div>
                                            <div className="text-xs text-gray-500">{originDetails.cityName}</div>
                                        </div>
                                    </div>
                                    {returnStops > 0 && (
                                        <div className="text-xs mt-1 text-amber-700 flex justify-center">
                                            {returnStops} điểm dừng
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>                    {/* Price & Buttons */}
                    <div className={`flex flex-col justify-between ${!isMobileView ? 'md:w-44 md:border-l md:pl-4' : 'w-full'} border-gray-200 pt-4 md:pt-0`}>
                        <div className={`flex ${isMobileView ? 'flex-row justify-between items-center' : 'flex-col items-center'}`}>
                            <div className={`${isMobileView ? 'text-left' : 'text-center'}`}>
                                <div className="text-xs text-gray-500">Tổng giá</div>
                                <div className="text-xl md:text-2xl font-bold text-blue-600">{priceFormat}</div>
                                <div className="text-xs text-gray-500 mb-0 md:mb-4">{flight.Currency}</div>
                            </div>

                            <div className={`flex ${isMobileView ? 'flex-row' : 'flex-col'} gap-2 ${isMobileView ? 'w-auto' : 'w-full'} ${isMobileView ? 'mt-0' : 'mt-4'}`}>
                                <button
                                    onClick={() => setIsDetailModalOpen(true)}
                                    className={`flex items-center justify-center px-3 py-2 text-blue-600 border border-blue-600 rounded-lg text-xs font-medium hover:bg-blue-50 ${isMobileView ? 'w-auto' : 'w-full'}`}
                                >
                                    <InformationCircleIcon className="w-4 h-4 mr-1" />
                                    {isMobileView ? 'Chi tiết' : 'Xem chi tiết'}
                                </button>

                                <button
                                    onClick={() => onSelect(flight)}
                                    className={`px-3 py-2 bg-blue-600 text-white rounded-lg text-xs font-medium hover:bg-blue-700 ${isMobileView ? 'w-auto' : 'w-full'}`}
                                >
                                    Chọn
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Detail Modal */}
            <FlightDetailModal
                isOpen={isDetailModalOpen}
                onClose={() => setIsDetailModalOpen(false)}
                flight={flight}
                airlines={airlines}
                geoCodeList={geoCodeList}
                origin={origin}
                destination={destination}
            />
        </>
    );
};

export default InternationalRoundTripCard;
