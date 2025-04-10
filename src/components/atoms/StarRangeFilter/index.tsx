import React from 'react';
import { StarIcon } from '@heroicons/react/24/solid';

interface StarRangeFilterProps {
    selectedStars: number[]; // Array of selected star ratings
    onChange: (star: number) => void; // Toggle a star selection
    maxStars?: number;
    minStars?: number;
}

const StarRangeFilter: React.FC<StarRangeFilterProps> = ({
    selectedStars,
    onChange,
    maxStars = 5,
    minStars = 1,
}) => {
    // Create array of available ratings in descending order
    const starOptions = Array.from(
        { length: maxStars - minStars + 1 },
        (_, i) => maxStars - i
    );

    return (
        <div className="flex flex-wrap gap-2">
            {starOptions.map(star => (
                <button
                    key={star}
                    className={`flex items-center px-3 py-1.5 rounded-lg border text-xs font-medium ${selectedStars.includes(star)
                        ? 'bg-yellow-50 border-yellow-300 text-yellow-700'
                        : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
                        }`}
                    onClick={() => onChange(star)}
                >
                    <StarIcon className="h-3.5 w-3.5 text-yellow-400 mr-1" />
                    <span>{star}</span>
                </button>
            ))}
        </div>
    );
};

export default StarRangeFilter;
