'use client';

import { Flight, GeoCode } from '@/types/flight';

// Định nghĩa interface chung cho cả DesktopSegmentModal và MobileSegmentModal
export interface SegmentModalProps {
    isOpen: boolean;
    onClose: () => void;
    flightItem: Flight;
    origin: { cityName: string; countryName?: string; airportName?: string };
    destination: { cityName: string; countryName?: string; airportName?: string };
    airlineName: string;
    airlineLogo: string;
    flightNumber: string;
    formattedDuration: string;
    stopCount: number;
    startTime: string;
    endTime: string;
    startDate: string;
    endDate: string;
    startPoint: string;
    endPoint: string;
    connections: Array<{
        airport: string;
        city: string;
        duration: string;
        waitTime?: string;
    }>;
    geoCodeList: GeoCode[];
}
