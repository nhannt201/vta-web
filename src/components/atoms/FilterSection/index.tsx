'use client';
import React, { useState, ReactNode } from 'react';
import { ChevronDownIcon, ChevronUpIcon } from '@heroicons/react/24/outline';

interface FilterSectionProps {
    title: string;
    children: ReactNode;
    badgeCount?: number;
    initiallyExpanded?: boolean;
}

const FilterSection: React.FC<FilterSectionProps> = ({
    title,
    children,
    badgeCount = 0,
    initiallyExpanded = true,
}) => {
    const [isExpanded, setIsExpanded] = useState(initiallyExpanded);

    return (
        <div className="filter-section border border-gray-200 rounded-lg overflow-hidden">
            <div
                className="flex justify-between items-center p-3 bg-gray-50 cursor-pointer"
                onClick={() => setIsExpanded(!isExpanded)}
            >
                <h3 className="text-sm font-medium text-gray-700">{title}</h3>
                <div className="flex items-center">
                    {badgeCount > 0 && (
                        <span className="mr-2 text-xs bg-blue-100 text-blue-800 font-medium px-2 py-0.5 rounded-full">
                            {badgeCount}
                        </span>
                    )}
                    {isExpanded ? (
                        <ChevronUpIcon className="h-4 w-4 text-gray-500" />
                    ) : (
                        <ChevronDownIcon className="h-4 w-4 text-gray-500" />
                    )}
                </div>
            </div>

            {isExpanded && <div className="p-3">{children}</div>}
        </div>
    );
};

export default FilterSection;
