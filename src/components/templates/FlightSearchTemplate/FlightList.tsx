'use client';

import React, { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { format } from 'date-fns';

import { DomesticFlightContent, InternationalFlightContent, FlightContent } from '@/types/flight';
import { useFlightBookingStore } from '@/store/useFlightBookingStore';
import { useShallow } from 'zustand/react/shallow';
import { parseFlightSearchParams } from '@/utils/flightParamsUtils';
import FlightPreviewModal from './FlightPreviewModal';
import FlightBookingModal from './FlightBookingModal';
import FlightDatePriceHeader from './FlightDatePriceHeader';
import DomesticFlightList from './DomesticFlightList/DomesticFlightList';
import InternationalFlightList from './InternationalFlightList/InternationalFlightList';
import * as internationalFlightUtils from './utils/internationalFlightUtils';

interface DatePrice {
    date: string | null; // in DDMMYYYY format
    price: number;
    priceFormat: string;
    isReturn?: boolean; // Đánh dấu là giá cho chuyến đi hay chuyến về
}

interface FlightListProps {
    flights: Array<DomesticFlightContent | InternationalFlightContent>;
    datePrices?: DatePrice[];
}

const FlightList: React.FC<FlightListProps> = ({
    flights,
    datePrices = [],
}) => {
    // Get URL search params for filtering
    const searchParamsObj = useSearchParams();
    const flightParams = parseFlightSearchParams(searchParamsObj);

    const returnDate = flightParams.returnDate;
    const departDate = flightParams.departDate;

    // Has valid return date
    const hasReturnDate = returnDate && returnDate.trim() !== '';

    // Active tab state
    const [activeTab, setActiveTab] = useState(0);

    // State for the preview modal
    const [selectedFlight, setSelectedFlight] = useState<FlightContent | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    // State for booking modal
    const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

    // Get flight selection state from the store
    const {
        geoCodeList,
        airlines,
        setDepartFlight,
        setReturnFlight,
        flightType,
        departFlight,

    } = useFlightBookingStore(useShallow(state => ({
        geoCodeList: state.geoCodeList,
        airlines: state.listAirline,
        setDepartFlight: state.setDepartFlight,
        setReturnFlight: state.setReturnFlight,
        flightType: state.flightType,
        departFlight: state.departFlight,

    })));

    // Open the flight preview modal
    const handleQuickView = (flight: FlightContent) => {
        setSelectedFlight(flight);
        setIsModalOpen(true);
    };

    // Close the flight preview modal
    const handleCloseModal = () => {
        setIsModalOpen(false);
    };

    // Get initialization functions from the store
    const {
        initializePassengers,
        loadBaggageOptions
    } = useFlightBookingStore(useShallow(state => ({
        initializePassengers: state.initializePassengers,
        loadBaggageOptions: state.loadBaggageOptions
    })));

    // Handle flight selection for booking
    const handleFlightSelect = (flight: DomesticFlightContent | InternationalFlightContent) => {
        if (hasReturnDate) {
            if (activeTab === 0) {
                // Selected outbound flight
                setDepartFlight(flight);
                // Automatically switch to the return tab
                setActiveTab(1);
            } else {
                // Check if the selected return flight is the same as the departure flight
                if (departFlight === flight) {
                    // Reset return flight selection if it's the same as departure flight
                    alert('Không thể chọn cùng một chuyến bay cho chuyến đi và chuyến về');
                    return;
                }

                // Selected return flight
                setReturnFlight(flight);

                // Initialize passengers and load baggage options before opening the modal
                setTimeout(() => {
                    initializePassengers();
                    loadBaggageOptions();

                    // Ensure both departure and return flights are selected
                    if (departFlight && flight) {
                        // Open the booking modal with both flights
                        setIsBookingModalOpen(true);
                    }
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

    // New handler specifically for international flights
    // const handleInternationalFlightSelect = (flight: Flight, parentFlight: InternationalFlightContent) => {
    //     setFlightType('international')

    //     // Create a deep copy to prevent mutation issues
    //     const flightCopy = JSON.parse(JSON.stringify(parentFlight));

    //     if (hasReturnDate) {
    //         if (activeTab === 0) {
    //             // Selected outbound flight
    //             setDepartFlight(flightCopy);
    //             // Set flight type to international
    //             useFlightBookingStore.getState().setFlightType('international');
    //             // Automatically switch to the return tab
    //             setActiveTab(1);
    //         } else {
    //             // Selected return flight
    //             setReturnFlight(flightCopy);
    //             // Set flight type to international
    //             useFlightBookingStore.getState().setFlightType('international');

    //             // Initialize passengers and load baggage options before opening the modal
    //             setTimeout(() => {
    //                 initializePassengers();
    //                 loadBaggageOptions();

    //                 // Verify passengers were created
    //                 const passengerCount = useFlightBookingStore.getState().passengers.length;
    //                 console.log(`Passenger count before opening modal: ${passengerCount}`);

    //                 // Open the booking modal with both flights
    //                 setIsBookingModalOpen(true);
    //             }, 0);
    //         }
    //     } else {
    //         // For one-way trips
    //         setDepartFlight(flightCopy);
    //         // Set flight type to international
    //         useFlightBookingStore.getState().setFlightType('international');

    //         // Initialize passengers and load baggage options before opening the modal
    //         setTimeout(() => {
    //             initializePassengers();
    //             loadBaggageOptions();

    //             // Verify passengers were created
    //             const passengerCount = useFlightBookingStore.getState().passengers.length;
    //             console.log(`Passenger count before opening modal: ${passengerCount}`);

    //             // Open booking modal with the selected flight
    //             setIsBookingModalOpen(true);
    //         }, 0);
    //     }
    // };

    // Get current date from tab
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

    // Filter price data based on journey type (outbound/return)
    const filteredDatePrices = hasReturnDate
        ? datePrices.filter(price => price.isReturn === (activeTab === 1))
        : datePrices.filter(price => !price.isReturn);

    // Separate flights by type
    const domesticFlights = flights.filter(flight => !internationalFlightUtils.isInternationalFlight(flight)) as DomesticFlightContent[];
    const internationalFlights = flights.filter(flight => internationalFlightUtils.isInternationalFlight(flight)) as InternationalFlightContent[];

    return (
        <div className="space-y-4">
            {/* Flight preview modal */}
            <FlightPreviewModal
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                flight={selectedFlight}
            />

            {/* Flight date price header */}
            <Suspense fallback={<div className="h-24 bg-gray-100 rounded-xl animate-pulse"></div>}>
                <FlightDatePriceHeader
                    selectedDate={currentDate}
                    origin={origin}
                    destination={destination}
                    prices={filteredDatePrices}
                    isReturn={hasReturnDate && activeTab === 1 || false}
                />
            </Suspense>

            {/* Tabs for outbound and return flights */}
            {hasReturnDate ? (
                <>
                    <div className="flex border-b border-gray-200">
                        <button
                            className={`px-4 py-2 text-sm font-medium ${activeTab === 0
                                ? 'text-blue-600 border-b-2 border-blue-600'
                                : 'text-gray-500 hover:text-gray-700'
                                }`}
                            onClick={() => setActiveTab(0)}
                        >
                            Chuyến đi
                        </button>
                        <button
                            className={`px-4 py-2 text-sm font-medium ${activeTab === 1
                                ? 'text-blue-600 border-b-2 border-blue-600'
                                : 'text-gray-500 hover:text-gray-700'
                                }`}
                            onClick={() => setActiveTab(1)}
                        >
                            Chuyến về
                        </button>
                    </div>

                    <div className="space-y-6">
                        {flightType === 'international' ? (
                            <InternationalFlightList
                                flights={internationalFlights}
                                onSelect={handleFlightSelect}
                                airlines={airlines}
                                geoCodeList={geoCodeList}
                                isReturnList={activeTab === 1}
                            />
                        ) : (
                            <DomesticFlightList
                                flights={domesticFlights}
                                onSelect={handleFlightSelect}
                                onQuickView={handleQuickView}
                                airlines={airlines}
                                geoCodeList={geoCodeList}
                                isReturnList={activeTab === 1}
                            />
                        )}
                    </div>
                </>
            ) : (
                // Display one-way flights
                <div className="space-y-6">
                    {flightType === 'international' ? (
                        <InternationalFlightList
                            flights={internationalFlights}
                            onSelect={handleFlightSelect}  // Use the international handler here
                            airlines={airlines}
                            geoCodeList={geoCodeList}
                        />
                    ) : (
                        <DomesticFlightList
                            flights={domesticFlights}
                            onSelect={handleFlightSelect}
                            onQuickView={handleQuickView}
                            airlines={airlines}
                            geoCodeList={geoCodeList}
                        />
                    )}
                </div>
            )}

            {/* Flight Booking Modal - This handles both one-way and round-trip bookings */}
            <FlightBookingModal
                isOpen={isBookingModalOpen}
                onClose={() => {
                    setIsBookingModalOpen(false);
                }}
            />
        </div>
    );
};

export default FlightList;
