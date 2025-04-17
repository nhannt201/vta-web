'use client';
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowPathIcon } from '@heroicons/react/24/outline';

const FlightListSkeleton: React.FC = () => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="animate-pulse"
        >
            {/* Loading indicator */}
            <div className="flex items-center justify-center mb-4 bg-blue-50 p-4 rounded-lg">
                <ArrowPathIcon className="h-5 w-5 text-blue-600 animate-spin mr-2" />
                <p className="text-blue-700 font-medium">Đang tìm kiếm chuyến bay phù hợp...</p>
            </div>
            {/* Generate multiple flight card skeletons */}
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
        </motion.div>
    );
};

export default FlightListSkeleton;
