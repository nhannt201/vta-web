'use client';

import React, { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { format } from 'date-fns';

import { DomesticFlightContent, InternationalFlightContent, Flight } from '@/types/flight';
import { useFlightBookingStore } from '@/store/useFlightBookingStore';
import { useShallow } from 'zustand/react/shallow';
import { parseFlightSearchParams } from '@/utils/flightParamsUtils';
import FlightBookingModal from './FlightBookingModal';
import FlightDatePriceHeader from './FlightDatePriceHeader';
import DomesticFlightList from './DomesticFlight/DomesticFlightList';
import InternationalFlightList from './InternationalFlight/InternationalFlightList';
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
        returnFlight

    } = useFlightBookingStore(useShallow(state => ({
        geoCodeList: state.geoCodeList,
        airlines: state.listAirline,
        setDepartFlight: state.setDepartFlight,
        setReturnFlight: state.setReturnFlight,
        flightType: state.flightType,
        departFlight: state.departFlight,
        returnFlight: state.returnFlight,

    })));



    // Get initialization functions from the store
    const {
        initializePassengers,
        loadBaggageOptions
    } = useFlightBookingStore(useShallow(state => ({
        initializePassengers: state.initializePassengers,
        loadBaggageOptions: state.loadBaggageOptions
    })));    // Handle flight selection for booking
    const handleFlightSelect = (flight: DomesticFlightContent | InternationalFlightContent, flightItem?: Flight) => {
        // Special case for international round-trip flights
        if (hasReturnDate && flightType === 'international' && !flightItem) {
            // For international round-trip, both outbound and return flights are in the same object
            // We need to find the appropriate flights from ListFlight array

            // Get the parent flight (which contains both outbound and return flights)
            const internationalFlight = flight as InternationalFlightContent;

            if (internationalFlight.ListFlight && internationalFlight.ListFlight.length > 0) {
                // Find outbound flight (from origin to destination)
                const outboundFlight = internationalFlight.ListFlight.find(f =>
                    f.StartPoint === flightParams.origin
                );

                // Find return flight (from destination to origin)
                const returnFlight = internationalFlight.ListFlight.find(f =>
                    f.StartPoint === flightParams.destination
                );

                if (outboundFlight && returnFlight) {
                    // Set both depart and return flights at once
                    setDepartFlight(internationalFlight, outboundFlight);
                    setReturnFlight(internationalFlight, returnFlight);

                    // Open booking modal immediately
                    setTimeout(() => {
                        initializePassengers();
                        loadBaggageOptions();
                        setIsBookingModalOpen(true);
                    }, 0);
                    return;
                }
            }
        }

        // Standard tab-based logic for domestic flights or specific legs of international flights
        if (hasReturnDate) {
            if (activeTab === 0) {
                // Selected outbound flight
                setDepartFlight(flight, flightItem);

                // If return flight is already selected, show booking modal
                if (returnFlight) {
                    setTimeout(() => {
                        initializePassengers();
                        loadBaggageOptions();
                        setIsBookingModalOpen(true);
                    }, 0);
                } else {
                    // Otherwise switch to return tab to select return flight
                    setActiveTab(1);
                }
            } else {
                // We're in the return tab (activeTab === 1)
                // Selected return flight
                setReturnFlight(flight, flightItem);

                // If depart flight is already selected, show booking modal
                if (departFlight) {
                    setTimeout(() => {
                        initializePassengers();
                        loadBaggageOptions();
                        setIsBookingModalOpen(true);
                    }, 0);
                } else {
                    // Otherwise switch to depart tab to select depart flight
                    setActiveTab(0);
                }
            }
        } else {
            // For one-way trips
            setDepartFlight(flight, flightItem);

            // Initialize passengers and load baggage options before opening the modal
            setTimeout(() => {
                initializePassengers();
                loadBaggageOptions();

                // Open booking modal with the selected flight
                setIsBookingModalOpen(true);
            }, 0);
        }
    };    // Get current date from tab
    const currentDate = activeTab === 0 || !hasReturnDate
        ? departDate ? format(new Date(departDate), 'ddMMyyyy') : format(new Date(), 'ddMMyyyy')
        : returnDate ? format(new Date(returnDate), 'ddMMyyyy') : format(new Date(), 'ddMMyyyy');

    // Determine if we're in the special international round-trip mode
    const isInternationalRoundTrip = hasReturnDate && flightType === 'international';

    // Filter price data based on journey type (outbound/return)
    // For international round-trips, include both outbound and return prices
    const filteredDatePrices = isInternationalRoundTrip
        ? datePrices // Include all prices for international round-trips
        : hasReturnDate
            ? datePrices.filter(price => price.isReturn === (activeTab === 1))
            : datePrices.filter(price => !price.isReturn);

    // Separate flights by type
    const domesticFlights = flights.filter(flight => !internationalFlightUtils.isInternationalFlight(flight)) as DomesticFlightContent[];
    const internationalFlights = flights.filter(flight => internationalFlightUtils.isInternationalFlight(flight)) as InternationalFlightContent[];

    return (
        <div className="space-y-4">


            {/* Flight date price header */}
            <Suspense fallback={<div className="h-24 bg-gray-100 rounded-xl animate-pulse"></div>}>
                <FlightDatePriceHeader
                    selectedDate={currentDate}
                    prices={filteredDatePrices}
                    isReturn={hasReturnDate && activeTab === 1 || false}
                />
            </Suspense>            {/* For international round-trip flights, we show paired flights directly */}
            {hasReturnDate && flightType === 'international' ? (
                // International round-trip flights - use special display mode
                <div className="space-y-6">
                    <InternationalFlightList
                        flights={internationalFlights}
                        onSelect={handleFlightSelect}
                        airlines={airlines}
                        geoCodeList={geoCodeList}
                        isReturnList={false} // Important: Set to false for round-trip paired display
                    />
                </div>
            ) : hasReturnDate ? (
                // Domestic round-trip or tab-based navigation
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
