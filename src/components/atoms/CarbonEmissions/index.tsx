'use client';

import React from 'react';
import { calculateFlightEmissions, estimateDistanceFromDuration, extractDurationMinutes, getEmissionsCategory } from '@/utils/carbonEmissionsUtils';
import { ExclamationCircleIcon, CheckCircleIcon } from '@heroicons/react/24/outline';

interface CarbonEmissionsProps {
    durationFormat: string;
    className?: string;
}

/**
 * Component to display estimated carbon emissions for a flight
 */
const CarbonEmissions: React.FC<CarbonEmissionsProps> = ({ durationFormat, className = '' }) => {
    // Extract duration in minutes from the duration format
    const durationMinutes = extractDurationMinutes(durationFormat);

    // Estimate distance based on duration
    const estimatedDistanceKm = estimateDistanceFromDuration(durationMinutes);

    // Calculate emissions based on estimated distance
    const emissionsKg = calculateFlightEmissions(estimatedDistanceKm);

    // Get styling based on emissions category
    const category = getEmissionsCategory(emissionsKg);

    return (
        <div className={`flex items-center ${category.bgClass} ${category.textClass} text-xs px-2 py-1 rounded-full ${className}`}>
            {emissionsKg <= 100 ? (
                <CheckCircleIcon className={`h-3 w-3 mr-1 ${category.iconClass}`} />
            ) : (
                <ExclamationCircleIcon className={`h-3 w-3 mr-1 ${category.iconClass}`} />
            )}
            <span>{emissionsKg} kg CO₂</span>
        </div>
    );
};

export default CarbonEmissions;
