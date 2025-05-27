'use client';

import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import DatacomFlightPlugin from './index';

interface DatacomFlightPluginWrapperProps {
    flightUrl?: string;
    apiKey?: string;
    className?: string;
    initialHasParams?: boolean;
}

const DatacomFlightPluginWrapper: React.FC<DatacomFlightPluginWrapperProps> = ({
    flightUrl = '/flight',
    apiKey = 'DTC10978',
    className = '',
    initialHasParams = false,
}) => {
    const searchParams = useSearchParams();
    const [hasParams, setHasParams] = useState(initialHasParams);
    const [forceRerender, setForceRerender] = useState(0);

    // Monitor search params changes on client side
    useEffect(() => {
        const paramString = searchParams.toString();
        const currentHasParams = paramString.length > 0;

        setHasParams(currentHasParams);
    }, [searchParams]);

    // Listen for navigation events to force re-render
    useEffect(() => {
        const handleNavigationEvent = () => {
            // Force re-render of the plugin component
            setForceRerender(prev => prev + 1);
        };

        window.addEventListener('flight-search-navigation', handleNavigationEvent);

        return () => {
            window.removeEventListener('flight-search-navigation', handleNavigationEvent);
        };
    }, []);

    return (
        <DatacomFlightPlugin
            key={`datacom-plugin-${forceRerender}`}
            flightUrl={flightUrl}
            apiKey={apiKey}
            className={className}
            hasParams={hasParams}
        />
    );
};

export default DatacomFlightPluginWrapper;
