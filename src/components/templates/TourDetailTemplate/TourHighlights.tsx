'use client';
import React from 'react';
import { StarIcon } from '@heroicons/react/24/solid';

interface TourHighlightsProps {
    highlights: string[];
}

const TourHighlights: React.FC<TourHighlightsProps> = ({ highlights }) => {
    if (!highlights || highlights.length === 0) {
        return null;
    }

    return (
        <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 mb-6">
            <h2 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-5 flex items-center">
                <StarIcon className="h-4 w-4 sm:h-5 sm:w-5 text-yellow-500 mr-1.5 sm:mr-2 flex-shrink-0" />
                Điểm nổi bật của tour
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 sm:gap-x-6 gap-y-3 sm:gap-y-4">
                {highlights.map((highlight, index) => (
                    <div key={index} className="flex items-start">
                        <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs sm:text-sm font-semibold mr-2 sm:mr-3 flex-shrink-0 mt-0.5">
                            {index + 1}
                        </div>
                        <p className="text-xs sm:text-sm md:text-base text-gray-700">{highlight}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TourHighlights;
