import React from 'react';
import { StarIcon as StarIconOutline } from '@heroicons/react/24/outline';
import { StarIcon as StarIconSolid } from '@heroicons/react/24/solid';

interface StarRatingFilterProps {
    selectedStars: number[];
    onChange: (star: number) => void;
    maxStars?: number;
    minStars?: number;
    showPlus?: boolean;
}

const StarRatingFilter: React.FC<StarRatingFilterProps> = ({
    selectedStars,
    onChange,
    maxStars = 5,
    minStars = 1,
    showPlus = true,
}) => {
    // Create array of stars in descending order
    const stars = Array.from(
        { length: maxStars - minStars + 1 },
        (_, i) => maxStars - i
    );

    return (
        <div className="flex flex-wrap gap-2">
            {stars.map(star => (
                <button
                    key={star}
                    className={`flex items-center p-2 rounded-lg border ${selectedStars.includes(star)
                        ? 'border-yellow-400 bg-yellow-50'
                        : 'border-gray-300 hover:border-gray-400'
                        } transition-colors`}
                    onClick={() => onChange(star)}
                >
                    <div className="flex text-yellow-400">
                        {[...Array(star)].map((_, i) => (
                            <StarIconSolid key={i} className="h-4 w-4" />
                        ))}
                        {[...Array(maxStars - star)].map((_, i) => (
                            <StarIconOutline key={i} className="h-4 w-4" />
                        ))}
                    </div>
                    {showPlus && (
                        <span className="ml-1 text-xs text-gray-600">{star}+</span>
                    )}
                </button>
            ))}
        </div>
    );
};

export default StarRatingFilter;
