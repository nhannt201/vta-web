'use client';
import React from 'react';
import UnifiedFlightPreview from './UnifiedFlightPreview';
import { FlightContent } from '@/types/flight';

interface FlightDetailsProps {
    departFlight: FlightContent;
    returnFlight?: FlightContent | null;
}

const FlightDetails: React.FC<FlightDetailsProps> = ({ departFlight, returnFlight }) => {
    return (
        <div className="mb-6">
            <h3 className="font-medium text-gray-800 mb-3">Chi tiết chuyến bay</h3>

            {/* Outbound flight */}
            <div className="mb-4">
                <UnifiedFlightPreview
                    flight={departFlight}
                    showBaggageInfo={true}
                    flightType="outbound"
                />
            </div>

            {/* Return flight - only shown for round trips */}
            {returnFlight && (
                <div className="mt-4">
                    <UnifiedFlightPreview
                        flight={returnFlight}
                        showBaggageInfo={true}
                        flightType="return"
                    />
                </div>
            )}

            {/* Additional flight information like cancellation policy */}
            <div className="mt-6 bg-blue-50 border border-blue-100 rounded-lg p-4">
                <h4 className="text-sm font-medium text-blue-800 mb-2">Chính sách hoàn hủy</h4>
                <ul className="text-sm text-blue-700 space-y-2">
                    <li>• Hủy trước 24h: Hoàn 70% giá vé</li>
                    <li>• Hủy trong vòng 24h: Không hoàn tiền</li>
                    <li>• Thay đổi ngày bay: Phụ thu 300.000₫ + chênh lệch giá vé (nếu có)</li>
                </ul>
            </div>
        </div>
    );
};

export default FlightDetails;
