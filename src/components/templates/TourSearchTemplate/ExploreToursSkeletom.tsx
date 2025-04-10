'use client';
import React from 'react';
import { motion } from 'framer-motion';

const ExploreToursSkeletion: React.FC = () => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="py-12 animate-pulse"
        >
            {/* Header */}
            <div className="mb-10">
                <div className="h-8 w-64 bg-gray-300 rounded mb-2"></div>
                <div className="h-5 w-96 bg-gray-200 rounded"></div>
            </div>

            {/* Popular destinations grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
                {[...Array(4)].map((_, index) => (
                    <div key={index} className="cursor-pointer">
                        <div className="relative h-48 sm:h-56 lg:h-64 w-full rounded-xl overflow-hidden mb-3 bg-gray-200"></div>
                    </div>
                ))}
            </div>

            {/* Popular tour types section */}
            <div className="mb-8">
                <div className="h-8 w-64 bg-gray-300 rounded mb-2"></div>
                <div className="h-5 w-80 bg-gray-200 rounded"></div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {[...Array(6)].map((_, index) => (
                    <div
                        key={index}
                        className="bg-white p-4 rounded-lg border border-gray-200 h-20"
                    ></div>
                ))}
            </div>
        </motion.div>
    );
};

export default ExploreToursSkeletion;
