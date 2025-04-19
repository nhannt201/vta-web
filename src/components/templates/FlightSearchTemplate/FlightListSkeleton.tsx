'use client';
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import FlightDatePriceHeaderSkeleton from './FlightDatePriceHeaderSkeleton';
import { useFlightBookingStore } from '@/store/useFlightBookingStore';
import { ArrowLongRightIcon } from '@heroicons/react/24/outline';

const FlightListSkeleton: React.FC = () => {
    const [isMobile, setIsMobile] = useState(false);
    const isReturn = Boolean(useFlightBookingStore(state => state.returnFlight));

    // Check for mobile view when component mounts
    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 768);
        };

        checkMobile();
        window.addEventListener('resize', checkMobile);

        return () => {
            window.removeEventListener('resize', checkMobile);
        };
    }, []);

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="space-y-4"
        >
            <FlightDatePriceHeaderSkeleton />

            {/* Flight list tabs for round-trip */}
            {isReturn && (
                <div className="flex border-b border-gray-200 mb-4">
                    <button
                        className={`px-4 py-2 text-sm font-medium ${!isReturn
                            ? 'text-blue-600 border-b-2 border-blue-600'
                            : 'text-gray-500'
                            }`}
                        disabled
                    >
                        Chuyến đi
                    </button>
                    <button
                        className={`px-4 py-2 text-sm font-medium ${isReturn
                            ? 'text-blue-600 border-b-2 border-blue-600'
                            : 'text-gray-500'
                            }`}
                        disabled
                    >
                        Chuyến về
                    </button>
                </div>
            )}

            {/* Generate multiple flight card skeletons */}
            <div className="animate-pulse">
                {[...Array(isMobile ? 3 : 5)].map((_, index) => (
                    <div
                        key={index}
                        className="bg-white rounded-xl p-4 mb-4 shadow-md border border-gray-200"
                    >
                        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                            {/* Airline info */}
                            <div className="md:col-span-3 flex flex-row md:flex-col items-center justify-center border-b md:border-b-0 md:border-r border-gray-200 pb-3 md:pb-0 md:pr-4">
                                <div className="h-14 w-14 bg-gray-200 rounded-full mr-3 md:mr-0 md:mb-2"></div>
                                <div className="flex flex-col md:items-center">
                                    <div className="h-5 w-32 bg-gray-200 rounded mb-1"></div>
                                    <div className="h-4 w-20 bg-gray-200 rounded"></div>
                                </div>
                            </div>

                            {/* Flight route info */}
                            <div className="md:col-span-6 md:flex-row flex-col pt-3 md:pt-0">
                                {/* Desktop view */}
                                <div className="hidden md:flex items-center justify-between w-full h-full">
                                    {/* Departure */}
                                    <div className="text-center">
                                        <div className="h-6 w-16 bg-gray-200 rounded mb-2 mx-auto"></div>
                                        <div className="h-8 w-24 bg-gray-200 rounded-lg mb-1 mx-auto"></div>
                                        <div className="h-4 w-20 bg-gray-200 rounded mx-auto"></div>
                                    </div>

                                    {/* Flight duration */}
                                    <div className="flex flex-col items-center mx-4 my-0 flex-1">
                                        <div className="h-6 w-20 bg-gray-200 rounded mb-2"></div>
                                        <div className="relative h-6 flex items-center w-full">
                                            <div className="h-0.5 bg-gray-200 w-full absolute"></div>
                                            <div className="absolute left-0">
                                                <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
                                            </div>
                                            <div className="absolute right-0">
                                                <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
                                            </div>
                                        </div>
                                        <div className="h-4 w-16 bg-gray-200 rounded mt-2"></div>
                                        <div className="h-4 w-28 bg-gray-200 rounded mt-2"></div>
                                    </div>

                                    {/* Arrival */}
                                    <div className="text-center">
                                        <div className="h-6 w-16 bg-gray-200 rounded mb-2 mx-auto"></div>
                                        <div className="h-8 w-24 bg-gray-200 rounded-lg mb-1 mx-auto"></div>
                                        <div className="h-4 w-20 bg-gray-200 rounded mx-auto"></div>
                                    </div>
                                </div>

                                {/* Mobile view - matching DomesticFlightCard mobile layout */}
                                <div className="flex md:hidden flex-col h-full w-full">
                                    {/* Times and locations */}
                                    <div className="flex justify-between items-center mb-3">
                                        {/* Departure */}
                                        <div className="text-left w-[42%]">
                                            <div className="h-8 w-20 bg-gray-200 rounded mb-1"></div>
                                            <div className="h-3 w-16 bg-gray-200 rounded mb-2"></div>
                                            <div className="h-5 w-24 bg-gray-200 rounded mb-1"></div>
                                            <div className="h-3 w-12 bg-gray-200 rounded"></div>
                                        </div>

                                        {/* Flight path visual indicator */}
                                        <div className="flex flex-col items-center w-[16%]">
                                            <div className="relative w-full flex items-center justify-center">
                                                <div className="h-0.5 bg-gray-200 w-full absolute"></div>
                                                <div className="w-5 h-5 bg-white border border-gray-300 rounded-full z-10 flex items-center justify-center">
                                                    <ArrowLongRightIcon className="h-3 w-3 text-gray-300" />
                                                </div>
                                            </div>
                                            <div className="h-3 w-12 bg-gray-200 rounded mt-1"></div>
                                        </div>

                                        {/* Arrival */}
                                        <div className="text-right w-[42%]">
                                            <div className="h-8 w-20 bg-gray-200 rounded mb-1 ml-auto"></div>
                                            <div className="h-3 w-16 bg-gray-200 rounded mb-2 ml-auto"></div>
                                            <div className="h-5 w-24 bg-gray-200 rounded mb-1 ml-auto"></div>
                                            <div className="h-3 w-12 bg-gray-200 rounded ml-auto"></div>
                                        </div>
                                    </div>

                                    {/* Flight type for mobile */}
                                    <div className="flex justify-center mt-2">
                                        <div className="h-5 w-32 bg-gray-200 rounded-full"></div>
                                    </div>

                                    {/* Carbon emissions for mobile */}
                                    <div className="flex justify-center mt-2">
                                        <div className="h-4 w-24 bg-gray-200 rounded-full"></div>
                                    </div>
                                </div>
                            </div>

                            {/* Price and action buttons */}
                            <div className="md:col-span-3 flex flex-col md:w-44 border-t md:border-t-0 md:border-l border-gray-200 pt-4 md:pt-0 md:pl-4">
                                <div className="flex flex-col xs:flex-row w-full justify-between items-start xs:items-center">
                                    <div className="flex flex-col items-start md:items-center mb-3 xs:mb-0">
                                        <div className="h-3 w-12 bg-gray-200 rounded mb-1"></div>
                                        <div className="h-7 w-20 bg-gray-200 rounded mb-1"></div>
                                        <div className="h-3 w-10 bg-gray-200 rounded"></div>
                                    </div>
                                    <div className="flex flex-row xs:flex-row md:flex-col gap-2 w-full xs:w-auto md:w-full mt-2 xs:mt-0">
                                        <div className="h-8 w-full xs:w-24 md:w-full bg-gray-200 rounded-lg mb-2"></div>
                                        {!isMobile && <div className="h-8 w-24 md:w-full bg-gray-300 rounded-lg"></div>}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </motion.div>
    );
};

export default FlightListSkeleton;
