'use client';
import React, { useState } from 'react';
import { PaperAirplaneIcon } from '@heroicons/react/24/outline';
import { FlightContent, Airline, Aircraft, GeoCode } from '@/types/flight';
import FlightPreviewModal from './FlightPreviewModal';
import FlightCard from './FlightCard';

interface FlightListProps {
    flights: FlightContent[];
    airlines?: Airline[];
    listAircraft?: Aircraft[];
    geoCodeList?: GeoCode[];
}

const FlightList: React.FC<FlightListProps> = ({
    flights,
    airlines = [],
    listAircraft = [],
    geoCodeList = []
}) => {
    // State for the preview modal
    const [selectedFlight, setSelectedFlight] = useState<FlightContent | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Open the flight preview modal
    const handleQuickView = (flight: FlightContent) => {
        setSelectedFlight(flight);
        setIsModalOpen(true);
    };

    // Close the flight preview modal
    const handleCloseModal = () => {
        setIsModalOpen(false);
    };

    return (
        <div className="space-y-4">
            {/* Flight preview modal */}
            <FlightPreviewModal
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                flight={selectedFlight}
                airlines={airlines}
                listAircraft={listAircraft}
                geoCodeList={geoCodeList}
            />

            {flights.length === 0 ? (
                <div className="bg-white rounded-xl p-8 shadow-md border border-gray-200 text-center">
                    <div className="text-gray-500 mb-3">
                        <PaperAirplaneIcon className="h-12 w-12 mx-auto text-gray-400" />
                    </div>
                    <h3 className="text-lg font-medium text-gray-800 mb-2">Không tìm thấy chuyến bay</h3>
                    <p className="text-gray-600">Vui lòng thử lại với các tiêu chí tìm kiếm khác</p>
                </div>
            ) : (
                flights.map((flight) => (
                    <FlightCard
                        key={flight.Id}
                        flight={flight}
                        airlines={airlines}
                        geoCodeList={geoCodeList}
                        onQuickView={handleQuickView}
                    />
                ))
            )}
        </div>
    );
};

export default FlightList;
