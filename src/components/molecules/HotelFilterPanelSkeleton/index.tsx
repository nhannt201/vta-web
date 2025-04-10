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
                <div className="h-6 w-32 bg-gray-300 rounded"></div>
                <div className="h-6 w-6 bg-gray-200 rounded-full"></div>
            </div>

            {/* Filter sections */}
            <div className="p-4 space-y-6">
                {/* Star filter section */}
                <div className="space-y-3">
                    <div className="h-5 w-28 bg-gray-300 rounded"></div>
                    <div className="flex flex-wrap gap-2">
                        {[...Array(5)].map((_, i) => (
                            <div key={i} className="h-8 w-12 bg-gray-200 rounded-md"></div>
                        ))}
                    </div>
                </div>

                {/* Price range */}
                <div className="space-y-3">
                    <div className="h-5 w-28 bg-gray-300 rounded"></div>
                    <div className="h-8 w-full bg-gray-200 rounded"></div>
                    <div className="flex justify-between">
                        <div className="h-5 w-20 bg-gray-200 rounded"></div>
                        <div className="h-5 w-20 bg-gray-200 rounded"></div>
                    </div>
                </div>

                {/* Accommodation type */}
                <div className="space-y-3">
                    <div className="h-5 w-36 bg-gray-300 rounded"></div>
                    <div className="space-y-2">
                        {[...Array(4)].map((_, i) => (
                            <div key={i} className="flex items-center gap-2">
                                <div className="h-4 w-4 bg-gray-300 rounded"></div>
                                <div className="h-4 w-32 bg-gray-200 rounded"></div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Amenities */}
                <div className="space-y-3">
                    <div className="h-5 w-24 bg-gray-300 rounded"></div>
                    <div className="space-y-2">
                        {[...Array(5)].map((_, i) => (
                            <div key={i} className="flex items-center gap-2">
                                <div className="h-4 w-4 bg-gray-300 rounded"></div>
                                <div className="h-4 w-36 bg-gray-200 rounded"></div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Apply filter button */}
                <div className="h-10 w-full bg-gray-300 rounded-lg"></div>
            </div>
        </motion.div>
    );
};

export default HotelFilterPanelSkeleton;
