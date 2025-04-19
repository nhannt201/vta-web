import React, { useState, useEffect } from 'react';
import { InternationalFlightContent, Airline, GeoCode, Flight } from '@/types/flight';
import CenterModal from '@/components/atoms/Modal/CenterModal';
import SlideUpModal from '@/components/atoms/Modal/SlideUpModal';
import InternationalFlightCard from './InternationalFlightCard';
import * as internationalFlightUtils from '../utils/internationalFlightUtils';

interface FlightDetailModalProps {
    isOpen: boolean;
    onClose: () => void;
    flight: InternationalFlightContent;
    airlines: Airline[];
    geoCodeList: GeoCode[];
    origin: string;
    destination: string;
}

const FlightDetailModal: React.FC<FlightDetailModalProps> = ({
    isOpen,
    onClose,
    flight,
    airlines,
    geoCodeList,
    origin,
    destination
}) => {
    const [isDesktop, setIsDesktop] = useState(true);

    // Check if device is desktop
    useEffect(() => {
        const checkIfDesktop = () => {
            setIsDesktop(window.innerWidth > 1024);
        };

        // Check on initial load
        checkIfDesktop();

        // Add resize listener
        window.addEventListener('resize', checkIfDesktop);

        // Cleanup
        return () => {
            window.removeEventListener('resize', checkIfDesktop);
        };
    }, []);

    // Get outbound and return flights
    const outboundFlight = flight.ListFlight.find(f => f.StartPoint === origin);
    const returnFlight = flight.ListFlight.find(f => f.StartPoint === destination);

    if (!outboundFlight || !returnFlight) {
        return null;
    }

    // Get origin and destination details
    const originDetails = internationalFlightUtils.getAirportDetails(origin, geoCodeList);
    const destinationDetails = internationalFlightUtils.getAirportDetails(destination, geoCodeList);

    // Modal title
    const modalTitle = `Chi tiết chuyến bay khứ hồi: ${originDetails.cityName} - ${destinationDetails.cityName}`;

    // Get airline info
    const airlineCode = flight.PlatingCarrier;
    const airlineName = internationalFlightUtils.getAirlineName(airlineCode, airlines);

    // Content for the modal
    const modalContent = (
        <div className="p-4 space-y-6">
            {/* Summary information */}
            <div className="bg-gray-50 p-4 rounded-lg mb-4">
                <div className="flex justify-between items-center mb-2">
                    <div>
                        <span className="text-gray-600 font-medium">Hãng bay:</span>
                        <span className="ml-2 font-semibold">{airlineName}</span>
                    </div>
                    <div>
                        <span className="text-gray-600 font-medium">Thời gian bay tổng:</span>
                        <span className="ml-2 font-semibold">{flight.TotalDurationFormat || ''}</span>
                    </div>
                </div>
                <div className="text-sm text-gray-500">
                    Mã đặt chỗ: <span className="font-medium">{flight.Session}</span>
                </div>
            </div>

            {/* Outbound flight */}
            <div className="mb-4">
                <div className="bg-blue-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-blue-600 mb-2 flex items-center">
                        <span className="bg-blue-600 text-white px-2 py-1 rounded text-xs mr-2">Chuyến đi</span>
                        <span>{originDetails.cityName} ({origin}) → {destinationDetails.cityName} ({destination})</span>
                        <span className="ml-auto text-xs text-gray-500">{outboundFlight.StartDate}</span>
                    </div>
                    <InternationalFlightCard
                        flightItem={outboundFlight}
                        parentFlight={flight}
                        airlines={airlines}
                        geoCodeList={geoCodeList}
                        showJourneyType={false}
                    />
                </div>
            </div>

            {/* Return flight */}
            <div>
                <div className="bg-orange-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-orange-600 mb-2 flex items-center">
                        <span className="bg-orange-500 text-white px-2 py-1 rounded text-xs mr-2">Chuyến về</span>
                        <span>{destinationDetails.cityName} ({destination}) → {originDetails.cityName} ({origin})</span>
                        <span className="ml-auto text-xs text-gray-500">{returnFlight.StartDate}</span>
                    </div>
                    <InternationalFlightCard
                        flightItem={returnFlight}
                        parentFlight={flight}
                        airlines={airlines}
                        geoCodeList={geoCodeList}
                        showJourneyType={false}
                    />
                </div>
            </div>

            {/* Price information */}
            <div className="mt-6 border-t border-gray-200 pt-4">
                <div className="flex justify-between items-center">
                    <div className="text-gray-700 font-medium">Tổng giá</div>
                    <div className="text-xl font-bold text-blue-600">{flight.TotalPriceFormat}</div>
                </div>
                <div className="text-xs text-gray-500 text-right">{flight.Currency}</div>
            </div>
        </div>
    );

    return isDesktop ? (
        <CenterModal
            isOpen={isOpen}
            onClose={onClose}
            title={modalTitle}
            width="large"
            contentClassName="bg-white"
        >
            {modalContent}
        </CenterModal>
    ) : (
        <SlideUpModal
            isOpen={isOpen}
            onClose={onClose}
            title={modalTitle}
            height="tall"
            contentClassName="bg-white"
        >
            {modalContent}
        </SlideUpModal>
    );
};

export default FlightDetailModal;
