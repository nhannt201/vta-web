'use client';
import React, { useState, useEffect, Suspense } from 'react';
import { PaperAirplaneIcon } from '@heroicons/react/24/outline';
import { FlightContent, DomesticFlightContent, InternationalFlightContent, Airline, Aircraft, GeoCode } from '@/types/flight';
// Đảm bảo đường dẫn trỏ đến file FlightPreviewModal.tsx đúng vị trí
import FlightPreviewModal from './FlightPreviewModal';
import FlightCard from './FlightCard';
import FlightBookingModal from './FlightBookingModal';
import FlightDatePriceHeader from './FlightDatePriceHeader';
import { useSearchParams } from 'next/navigation';
import { parseFlightSearchParams } from '@/utils/flightParamsUtils';
import { format } from 'date-fns';
import { useFlightBookingStore } from '@/store/useFlightBookingStore';
import { useShallow } from 'zustand/shallow';

interface FlightListProps {
    flights: FlightContent[];
    datePrices?: Array<{
        date: string | null; // in DDMMYYYY format
        price: number;
        priceFormat: string;
        isReturn?: boolean; // Đánh dấu là giá cho chuyến đi hay chuyến về
    }>;
}

const FlightList: React.FC<FlightListProps> = ({
    flights,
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
    const [activeTab, setActiveTab] = useState(0);    // Helper function to check if a flight is outbound (from origin to destination)
    const isOutboundFlight = (flight: FlightContent): boolean => {
        if ('ListFlight' in flight && flight.ListFlight.length > 0) {
            // International flight - check first flight segment
            return flight.ListFlight.find(f => f.StartPoint === originFromUrl) !== undefined;
        } else if ('StartPoint' in flight) {
            // Domestic flight
            return flight.StartPoint === originFromUrl;
        }
        return false;
    };

    // Helper function to check if a flight is return (from destination to origin)
    const isReturnFlight = (flight: FlightContent): boolean => {
        if ('ListFlight' in flight && flight.ListFlight.length > 0) {
            // International flight - check if any flight segment ends at the origin
            console.log('Return Date:', flight);
            return flight.ListFlight.find(f => returnDate && f.StartDate === format(new Date(returnDate), 'dd-MM-yyyy') && f.EndDate === format(new Date(returnDate), 'dd-MM-yyyy')) !== undefined;
        } else if ('EndPoint' in flight) {
            // Domestic flight
            return flight.EndPoint === originFromUrl;
        }
        return false;
    };

    // Filter flights for outbound and return
    const outboundFlights = flights.filter(isOutboundFlight);
    const returnFlights = flights.filter(isReturnFlight);// State for the preview modal

    const [selectedFlight, setSelectedFlight] = useState<FlightContent | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);    // State for booking modal
    const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

    // Get flight selection state from the store
    const {

        setDepartFlight,
        setReturnFlight
    } = useFlightBookingStore(useShallow(state => ({
        departFlight: state.departFlight,
        returnFlight: state.returnFlight,
        setDepartFlight: state.setDepartFlight,
        setReturnFlight: state.setReturnFlight,
    })));

    // Open the flight preview modal
    const handleQuickView = (flight: FlightContent) => {
        setSelectedFlight(flight);
        setIsModalOpen(true);
    };

    // Close the flight preview modal
    const handleCloseModal = () => {
        setIsModalOpen(false);
    };    // Get initialization functions from the store
    const {
        initializePassengers,
        loadBaggageOptions
    } = useFlightBookingStore(useShallow(state => ({
        initializePassengers: state.initializePassengers,
        loadBaggageOptions: state.loadBaggageOptions
    })));

    // Handle flight selection for booking
    const handleFlightSelect = (flight: FlightContent) => {
        if (hasReturnDate) {
            if (activeTab === 0) {
                // Selected outbound flight
                setDepartFlight(flight);
                // Automatically switch to the return tab
                setActiveTab(1);
            } else {
                // Selected return flight
                setReturnFlight(flight);

                // Initialize passengers and load baggage options before opening the modal
                setTimeout(() => {
                    initializePassengers();
                    loadBaggageOptions();

                    // Open the booking modal with both flights
                    setIsBookingModalOpen(true);
                }, 0);
            }
        } else {
            // For one-way trips
            setDepartFlight(flight);

            // Initialize passengers and load baggage options before opening the modal
            setTimeout(() => {
                initializePassengers();
                loadBaggageOptions();

                // Open booking modal with the selected flight
                setIsBookingModalOpen(true);
            }, 0);
        }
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

            />

            {/* Flight date price header */}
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
                            ) : (<div className="space-y-4">                                    {outboundFlights.map((flight, index) => (
                                <FlightCard
                                    key={flight.Id || `outbound-flight-${index}-${Math.random()}`}
                                    flight={flight}
                                    onSelect={handleFlightSelect}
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
                            ) : (<div className="space-y-4">                                    {returnFlights.map((flight, index) => (
                                <FlightCard
                                    key={flight.Id || `return-flight-${index}-${Math.random()}`}
                                    flight={flight}
                                    onSelect={handleFlightSelect}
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
                    </div>) : (
                    <div className="space-y-4">
                        {currentFlights.map((flight) => (
                            <FlightCard
                                key={flight.Id || `flight-${Math.random()}`}
                                flight={flight}
                                onSelect={handleFlightSelect}
                                onQuickView={handleQuickView}
                            />
                        ))}
                    </div>
                ))}{/* Flight Booking Modal - This handles both one-way and round-trip bookings */}
            <FlightBookingModal
                isOpen={isBookingModalOpen}
                onClose={() => {
                    setIsBookingModalOpen(false);
                    // Reset all selections when modal is closed
                    setDepartFlight(null);
                    setReturnFlight(null);
                    // Reset active tab to outbound when booking is canceled
                    if (hasReturnDate) {
                        setActiveTab(0);
                    }
                }}

            />
        </div>
    );
};

export default FlightList;
