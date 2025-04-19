'use client';
import React from 'react';
import { motion } from 'framer-motion';
import FlightDatePriceHeaderSkeleton from './FlightDatePriceHeaderSkeleton';
import { format } from 'date-fns';

interface FlightListSkeletonProps {
    selectedDate?: string; // Format ddMMyyyy
    isReturn?: boolean;
    showDateHeader?: boolean;
}

const FlightListSkeleton: React.FC<FlightListSkeletonProps> = ({
    selectedDate,
    isReturn = false,
    showDateHeader = true
}) => {
    // If no date is provided, use today's date
    const currentDate = selectedDate || format(new Date(), 'ddMMyyyy');

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="space-y-4"
        >            {/* Date Price Header Skeleton - conditionally rendered */}
            {showDateHeader && (
                <FlightDatePriceHeaderSkeleton
                    selectedDate={currentDate}
                    isReturn={isReturn}
                />
            )}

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
                {[...Array(5)].map((_, index) => (
                    <div
                        key={index}
                        className="bg-white rounded-xl p-4 mb-4 shadow-md border border-gray-200"
                    >
                        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                            {/* Airline info */}
                            <div className="md:col-span-3 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-gray-200 pb-3 md:pb-0">
                                <div className="h-12 w-12 bg-gray-200 rounded-full mb-2"></div>
                                <div className="h-5 w-32 bg-gray-200 rounded mb-1"></div>
                                <div className="h-4 w-20 bg-gray-200 rounded"></div>
                            </div>

                            {/* Flight route info */}
                            <div className="md:col-span-6 flex flex-col md:flex-row items-center justify-between pt-3 md:pt-0">
                                {/* Departure */}
                                <div className="text-center mb-3 md:mb-0">
                                    <div className="h-6 w-16 bg-gray-200 rounded mb-2 mx-auto"></div>
                                    <div className="h-4 w-24 bg-gray-200 rounded mx-auto"></div>
                                </div>

                                {/* Flight duration */}
                                <div className="flex flex-col items-center mb-3 md:mb-0">
                                    <div className="h-4 w-20 bg-gray-200 rounded mb-1"></div>
                                    <div className="w-32 h-1 bg-gray-200 rounded-full relative my-2">
                                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-gray-300 rounded-full"></div>
                                    </div>
                                    <div className="h-4 w-16 bg-gray-200 rounded"></div>
                                </div>

                                {/* Arrival */}
                                <div className="text-center">
                                    <div className="h-6 w-16 bg-gray-200 rounded mb-2 mx-auto"></div>
                                    <div className="h-4 w-24 bg-gray-200 rounded mx-auto"></div>
                                </div>
                            </div>

                            {/* Price and action buttons */}
                            <div className="md:col-span-3 flex flex-col items-center justify-center border-t md:border-t-0 md:border-l border-gray-200 pt-3 md:pt-0">
                                <div className="h-6 w-24 bg-gray-200 rounded mb-3"></div>
                                <div className="h-9 w-28 bg-gray-300 rounded-lg mb-2"></div>
                                <div className="h-9 w-28 bg-gray-200 rounded-lg"></div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </motion.div>
    );
};

export default FlightListSkeleton;
