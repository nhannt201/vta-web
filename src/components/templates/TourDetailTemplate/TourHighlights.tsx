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
        <div className="bg-white rounded-xl shadow-md p-6 mb-6">
            <h2 className="text-xl font-semibold mb-5 flex items-center">
                <StarIcon className="h-5 w-5 text-yellow-500 mr-2" />
                Điểm nổi bật của tour
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                {highlights.map((highlight, index) => (
                    <div key={index} className="flex items-start">
                        <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-semibold mr-3 flex-shrink-0">
                            {index + 1}
                        </div>
                        <p className="text-gray-700">{highlight}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TourHighlights;
