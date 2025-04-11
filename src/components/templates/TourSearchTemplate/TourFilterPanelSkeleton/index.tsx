'use client';
import React from 'react';
import { motion } from 'framer-motion';

const TourFilterPanelSkeleton: React.FC = () => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden animate-pulse"
        >
            {/* Filter panel header */}
            <div className="border-b border-gray-100 p-4 flex justify-between items-center">
                <div className="h-6 w-40 bg-gray-300 rounded"></div>
                <div className="h-6 w-16 bg-gray-200 rounded"></div>
            </div>

            {/* Filter sections */}
            <div className="p-4 space-y-6">
                {/* Tour type filter skeleton - First section */}
                <div className="space-y-3">
                    <div className="h-5 w-20 bg-gray-300 rounded"></div>
                    <div className="grid grid-cols-2 gap-2">
                        {[...Array(6)].map((_, i) => (
                            <div key={i} className="flex items-center gap-2">
                                <div className="h-4 w-4 bg-gray-300 rounded"></div>
                                <div className="h-4 w-16 bg-gray-200 rounded"></div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Transportation type filter skeleton - Second section */}
                <div className="space-y-3">
                    <div className="h-5 w-40 bg-gray-300 rounded"></div>
                    <div className="grid grid-cols-2 gap-2">
                        {[...Array(4)].map((_, i) => (
                            <div key={i} className="flex items-center gap-2">
                                <div className="h-4 w-4 bg-gray-300 rounded"></div>
                                <div className="h-4 w-16 bg-gray-200 rounded"></div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Duration filter skeleton - Third section */}
                <div className="space-y-3">
                    <div className="h-5 w-28 bg-gray-300 rounded"></div>
                    <div className="inline-flex flex-wrap items-center gap-1.5 border border-gray-200 rounded-lg p-1 bg-gray-50">
                        {[...Array(5)].map((_, i) => (
                            <div key={i} className="h-7 w-12 bg-gray-200 rounded"></div>
                        ))}
                    </div>
                </div>

                {/* Star rating filter skeleton - Fourth section */}
                <div className="space-y-3">
                    <div className="h-5 w-28 bg-gray-300 rounded"></div>
                    <div className="flex space-x-2">
                        {[...Array(5)].map((_, i) => (
                            <div key={i} className="h-8 w-8 bg-gray-200 rounded-md"></div>
                        ))}
                    </div>
                </div>

                {/* Price range skeleton - Last section */}
                <div className="space-y-3">
                    <div className="flex justify-between items-center">
                        <div className="h-5 w-24 bg-gray-300 rounded"></div>
                        <div className="h-5 w-16 bg-gray-200 rounded"></div>
                    </div>
                    <div className="h-4 w-full bg-gray-200 rounded-full mx-2"></div>
                    <div className="flex justify-between px-2">
                        <div className="h-4 w-16 bg-gray-200 rounded"></div>
                        <div className="h-4 w-16 bg-gray-200 rounded"></div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default TourFilterPanelSkeleton;
