'use client';
import React, { useState, useEffect, Suspense } from 'react';
import { PaperAirplaneIcon } from '@heroicons/react/24/outline';
import { FlightContent, Airline, Aircraft, GeoCode } from '@/types/flight';
import FlightPreviewModal from './FlightPreviewModal';
import FlightCard from './FlightCard';
import FlightDatePriceHeader from './FlightDatePriceHeader';
import { useSearchParams } from 'next/navigation';
import { parseFlightSearchParams } from '@/utils/flightParamsUtils';
import { format } from 'date-fns';

interface FlightListProps {
    flights: FlightContent[];
    airlines?: Airline[];
    listAircraft?: Aircraft[];
    geoCodeList?: GeoCode[];
    datePrices?: Array<{
        date: string | null; // in DDMMYYYY format
        price: number;
        priceFormat: string;
        isReturn?: boolean; // Đánh dấu là giá cho chuyến đi hay chuyến về
    }>;
}

const FlightList: React.FC<FlightListProps> = ({
    flights,
    airlines = [],
    listAircraft = [],
    geoCodeList = [],
    datePrices = [],
}) => {    // Get URL search params for filtering
    const searchParamsObj = useSearchParams();
    const flightParams = parseFlightSearchParams(searchParamsObj);

    const originFromUrl = flightParams.origin;
    const returnDate = flightParams.returnDate;
    const departDate = flightParams.departDate;

    // Has valid return date
    const hasReturnDate = returnDate && returnDate.trim() !== '';

    // Active tab state
    const [activeTab, setActiveTab] = useState(0);

    // Filter flights for outbound and return
    const outboundFlights = flights.filter(flight => flight.StartPoint === originFromUrl);
    const returnFlights = flights.filter(flight => flight.EndPoint === originFromUrl);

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

    // Get current flights based on tab
    const currentFlights = hasReturnDate
        ? (activeTab === 0 ? outboundFlights : returnFlights)
        : flights;    // Get current date from tab
    const currentDate = activeTab === 0 || !hasReturnDate
        ? departDate ? format(new Date(departDate), 'ddMMyyyy') : format(new Date(), 'ddMMyyyy')
        : returnDate ? format(new Date(returnDate), 'ddMMyyyy') : format(new Date(), 'ddMMyyyy');

    // Get origin and destination based on tab
    const origin = activeTab === 0 || !hasReturnDate
        ? flightParams.origin || ''
        : flightParams.destination || '';

    const destination = activeTab === 0 || !hasReturnDate
        ? flightParams.destination || ''
        : flightParams.origin || '';

    // Lọc giá vé theo loại chuyến bay (đi hoặc về)
    const filteredDatePrices = hasReturnDate
        ? datePrices.filter(price => price.isReturn === (activeTab === 1))
        : datePrices.filter(price => !price.isReturn);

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
            />            {/* Flight date price header */}
            <Suspense fallback={<div className="bg-white rounded-lg shadow p-4 mb-4 border border-gray-200 h-28 animate-pulse"></div>}>
                <FlightDatePriceHeader
                    selectedDate={currentDate}
                    origin={origin}
                    destination={destination}
                    prices={filteredDatePrices}
                    isReturn={hasReturnDate && activeTab === 1 || false}
                />
            </Suspense>{/* Tabs for outbound and return flights */}
            {hasReturnDate ? (
                <>
                    {/* Custom tab navigation */}
                    <div className="flex rounded-lg bg-gray-100 p-1 mb-4">
                        <button
                            onClick={() => setActiveTab(0)}
                            className={`w-full rounded-lg py-2.5 text-sm font-medium leading-5 transition-all duration-300 ${activeTab === 0
                                ? 'bg-white shadow text-blue-700'
                                : 'text-gray-500 hover:bg-white/[0.12] hover:text-gray-700'
                                }`}
                        >
                            Chuyến đi
                        </button>
                        <button
                            onClick={() => setActiveTab(1)}
                            className={`w-full rounded-lg py-2.5 text-sm font-medium leading-5 transition-all duration-300 ${activeTab === 1
                                ? 'bg-white shadow text-orange-600'
                                : 'text-gray-500 hover:bg-white/[0.12] hover:text-gray-700'
                                }`}
                        >
                            Chuyến về
                        </button>
                    </div>

                    {/* Custom tab panels */}
                    <div className="mt-2">
                        {/* Outbound panel */}
                        <div className={activeTab === 0 ? 'block' : 'hidden'}>
                            {outboundFlights.length === 0 ? (
                                <div className="bg-white rounded-xl p-8 shadow-md border border-gray-200 text-center">
                                    <div className="text-gray-500 mb-3">
                                        <PaperAirplaneIcon className="h-12 w-12 mx-auto text-gray-400" />
                                    </div>
                                    <h3 className="text-lg font-medium text-gray-800 mb-2">Không tìm thấy chuyến bay</h3>
                                    <p className="text-gray-600">Vui lòng thử lại với các tiêu chí tìm kiếm khác</p>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    {outboundFlights.map((flight) => (
                                        <FlightCard
                                            key={flight.Id}
                                            flight={flight}
                                            airlines={airlines}
                                            geoCodeList={geoCodeList}
                                            onQuickView={handleQuickView}
                                        />
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Return panel */}
                        <div className={activeTab === 1 ? 'block' : 'hidden'}>
                            {returnFlights.length === 0 ? (
                                <div className="bg-white rounded-xl p-8 shadow-md border border-gray-200 text-center">
                                    <div className="text-gray-500 mb-3">
                                        <PaperAirplaneIcon className="h-12 w-12 mx-auto text-gray-400" />
                                    </div>
                                    <h3 className="text-lg font-medium text-gray-800 mb-2">Không tìm thấy chuyến bay</h3>
                                    <p className="text-gray-600">Vui lòng thử lại với các tiêu chí tìm kiếm khác</p>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    {returnFlights.map((flight) => (
                                        <FlightCard
                                            key={flight.Id}
                                            flight={flight}
                                            airlines={airlines}
                                            geoCodeList={geoCodeList}
                                            onQuickView={handleQuickView}
                                        />
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </>
            ) : (
                currentFlights.length === 0 ? (
                    <div className="bg-white rounded-xl p-8 shadow-md border border-gray-200 text-center">
                        <div className="text-gray-500 mb-3">
                            <PaperAirplaneIcon className="h-12 w-12 mx-auto text-gray-400" />
                        </div>
                        <h3 className="text-lg font-medium text-gray-800 mb-2">Không tìm thấy chuyến bay</h3>
                        <p className="text-gray-600">Vui lòng thử lại với các tiêu chí tìm kiếm khác</p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {currentFlights.map((flight) => (
                            <FlightCard
                                key={flight.Id}
                                flight={flight}
                                airlines={airlines}
                                geoCodeList={geoCodeList}
                                onQuickView={handleQuickView}
                            />
                        ))}
                    </div>
                )
            )}
        </div>
    );
};

export default FlightList;
