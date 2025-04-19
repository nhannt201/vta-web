'use client';
import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline';
import { motion } from 'framer-motion';

const FlightDatePriceHeaderSkeleton: React.FC = () => {
    const [isMobile, setIsMobile] = useState(false);
    const scrollContainerRef = useRef<HTMLDivElement>(null);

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
            className="bg-blue-50 px-4 py-3 rounded-lg mb-4"
        >
            <div className="flex items-center justify-between mb-2">
                <button
                    className="p-2 rounded-full hover:bg-gray-100 text-gray-500"
                    disabled
                    aria-label="Previous day"
                >
                    <ChevronLeftIcon className="h-5 w-5" />
                </button>

                {/* Replace h3 with skeleton */}
                <div className="h-5 w-32 bg-gray-200 rounded animate-pulse"></div>

                <button
                    className="p-2 rounded-full hover:bg-gray-100 text-gray-500"
                    disabled
                    aria-label="Next day"
                >
                    <ChevronRightIcon className="h-5 w-5" />
                </button>
            </div>

            <div>
                <div
                    ref={scrollContainerRef}
                    className={`
                        ${isMobile
                            ? 'flex overflow-x-auto space-x-2 pb-2 hide-scrollbar'
                            : 'grid grid-cols-3 md:grid-cols-7 gap-2'
                        }
                    `}
                >
                    {[...Array(isMobile ? 7 : 7)].map((_, index) => (
                        <div
                            key={`skeleton-day-${index}`}
                            className={`
                                p-2 rounded-lg flex flex-col items-center justify-center bg-white animate-pulse
                                ${isMobile ? 'flex-shrink-0 w-[calc(33.333%-0.5rem)]' : ''}
                            `}
                        >
                            {/* Day of week skeleton */}
                            <div className="h-3 w-8 bg-gray-200 rounded mb-1"></div>

                            {/* Date skeleton */}
                            <div className="h-4 w-10 bg-gray-200 rounded mb-1"></div>

                            {/* Price skeleton */}
                            <div className="h-4 w-12 bg-gray-200 rounded mt-1"></div>
                        </div>
                    ))}
                </div>
            </div>
        </motion.div>
    );
};

export default FlightDatePriceHeaderSkeleton;
