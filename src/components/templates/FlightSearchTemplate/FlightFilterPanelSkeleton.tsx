'use client';
import React from 'react';
import { motion } from 'framer-motion';

const FlightFilterPanelSkeleton: React.FC = () => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="bg-white p-4 rounded-xl shadow-md border border-gray-200 animate-pulse"
        >
            {/* Filter header skeleton */}
            <div className="flex justify-between items-center mb-4">
                <div className="h-6 w-32 bg-gray-200 rounded"></div>
                <div className="h-6 w-24 bg-gray-200 rounded"></div>
            </div>

            {/* Price range filter skeleton */}
            <div className="mb-6 border-b border-gray-200 pb-6">
                <div className="h-5 w-28 bg-gray-200 rounded mb-4"></div>
                <div className="h-4 w-full bg-gray-200 rounded mb-2"></div>
                <div className="flex justify-between">
                    <div className="h-5 w-16 bg-gray-200 rounded"></div>
                    <div className="h-5 w-16 bg-gray-200 rounded"></div>
                </div>
            </div>

            {/* Airlines filter skeleton */}
            <div className="mb-6 border-b border-gray-200 pb-6">
                <div className="h-5 w-28 bg-gray-200 rounded mb-4"></div>
                {[...Array(3)].map((_, i) => (
                    <div key={i} className="flex items-center mb-3">
                        <div className="h-5 w-5 bg-gray-200 rounded-sm mr-3"></div>
                        <div className="h-5 w-32 bg-gray-200 rounded"></div>
                    </div>
                ))}
            </div>

            {/* Departure time filter skeleton */}
            <div className="mb-6 border-b border-gray-200 pb-6">
                <div className="h-5 w-40 bg-gray-200 rounded mb-4"></div>
                <div className="grid grid-cols-2 gap-3">
                    {[...Array(4)].map((_, i) => (
                        <div key={i} className="h-9 bg-gray-200 rounded-lg"></div>
                    ))}
                </div>
            </div>

            {/* Stops filter skeleton */}
            <div className="mb-6">
                <div className="h-5 w-24 bg-gray-200 rounded mb-4"></div>
                {[...Array(3)].map((_, i) => (
                    <div key={i} className="flex items-center mb-3">
                        <div className="h-5 w-5 bg-gray-200 rounded-sm mr-3"></div>
                        <div className="h-5 w-20 bg-gray-200 rounded"></div>
                    </div>
                ))}
            </div>

            {/* Apply filters button skeleton */}
            <div className="h-10 w-full bg-gray-300 rounded-lg mt-4"></div>
        </motion.div>
    );
};

export default FlightFilterPanelSkeleton;
