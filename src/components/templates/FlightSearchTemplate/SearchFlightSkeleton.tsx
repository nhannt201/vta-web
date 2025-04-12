'use client';
import React from 'react';
import { motion } from 'framer-motion';

const SearchFlightSkeleton: React.FC = () => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="w-full"
        >
            <div className="flex flex-col md:flex-row items-stretch md:items-center gap-2 md:gap-3 animate-pulse">
                {/* From location input skeleton */}
                <div className="md:w-1/4">
                    <div className="h-[46px] bg-gray-200 rounded-lg relative">
                        <div className="absolute top-2 left-2 h-3 w-24 bg-gray-300 rounded"></div>
                    </div>
                </div>

                {/* To location input skeleton */}
                <div className="md:w-1/4">
                    <div className="h-[46px] bg-gray-200 rounded-lg relative">
                        <div className="absolute top-2 left-2 h-3 w-24 bg-gray-300 rounded"></div>
                    </div>
                </div>

                {/* Date Range Picker skeleton */}
                <div className="md:w-1/3">
                    <div className="h-[46px] bg-gray-200 rounded-lg"></div>
                </div>

                {/* Search button skeleton */}
                <div className="md:w-auto">
                    <div className="w-full md:w-[100px] h-[46px] bg-gray-300 rounded-lg"></div>
                </div>
            </div>

            {/* Popular destinations skeleton */}
            <div className="mt-5">
                <div className="flex flex-wrap items-center gap-2">
                    <div className="h-5 w-40 bg-gray-200 rounded"></div>
                    {/* Destination buttons skeletons */}
                    {[...Array(6)].map((_, i) => (
                        <div key={i} className="h-8 w-16 md:w-20 bg-gray-200 rounded-full"></div>
                    ))}
                </div>
            </div>
        </motion.div>
    );
};

export default SearchFlightSkeleton;
