'use client';
import React from 'react';
import { motion } from 'framer-motion';

const HotelFilterPanelSkeleton: React.FC = () => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden animate-pulse"
        >
            {/* Filter panel header */}
            <div className="border-b border-gray-100 p-4 flex justify-between items-center">
                <div className="flex items-center">
                    <div className="h-6 w-32 bg-gray-300 rounded"></div>
                    {/* Badge placeholder */}
                    <div className="ml-2 h-5 w-6 bg-gray-200 rounded-full"></div>
                </div>
                <div className="h-5 w-12 bg-gray-200 rounded"></div>
            </div>

            {/* Filter sections */}
            <div className="p-4 space-y-6">
                {/* Accommodation Type Filter skeleton */}
                <div className="space-y-3">
                    <div className="h-5 w-32 bg-gray-300 rounded"></div>
                    <div className="grid grid-cols-2 gap-2">
                        {[...Array(4)].map((_, i) => (
                            <div key={i} className="h-8 bg-gray-200 rounded-lg"></div>
                        ))}
                    </div>
                </div>

                {/* Star Rating Filter skeleton */}
                <div className="space-y-3">
                    <div className="h-5 w-20 bg-gray-300 rounded"></div>
                    <div className="flex space-x-2">
                        {[...Array(5)].map((_, i) => (
                            <div key={i} className="h-8 w-8 bg-gray-200 rounded flex items-center justify-center">
                                <div className="h-4 w-4 bg-gray-300 rounded-full"></div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Price Range Filter skeleton */}
                <div className="space-y-3">
                    <div className="flex justify-between items-center">
                        <div className="h-5 w-24 bg-gray-300 rounded"></div>
                        <div className="h-5 w-12 bg-gray-200 rounded"></div>
                    </div>
                    <div className="px-2">
                        <div className="h-4 w-full bg-gray-200 rounded-full"></div>
                        <div className="flex justify-between mt-2">
                            <div className="h-4 w-20 bg-gray-200 rounded"></div>
                            <div className="h-4 w-20 bg-gray-200 rounded"></div>
                        </div>
                    </div>
                </div>

                {/* Amenities Filter skeleton */}
                <div className="space-y-3">
                    <div className="h-5 w-20 bg-gray-300 rounded"></div>
                    <div className="space-y-2 max-h-48 overflow-auto custom-scrollbar">
                        {[...Array(6)].map((_, i) => (
                            <div key={i} className="flex items-center gap-2">
                                <div className="h-4 w-4 bg-gray-300 rounded"></div>
                                <div className="h-4 w-36 bg-gray-200 rounded"></div>
                            </div>
                        ))}
                        <div className="mt-2 h-6 w-full flex justify-center">
                            <div className="h-5 w-24 bg-gray-200 rounded"></div>
                        </div>
                    </div>
                </div>

                {/* Apply filter button - only shown in mobile version */}
                <div className="h-10 w-full bg-gray-300 rounded-lg"></div>
            </div>
        </motion.div>
    );
};

export default HotelFilterPanelSkeleton;
