import React from 'react';
import UnifiedFlightPreview from './UnifiedFlightPreview';
import { FlightContent } from '@/types/flight';
import { useFlightBookingStore } from '@/store/useFlightBookingStore';

interface FlightReviewProps {
    departFlight: FlightContent;
    returnFlight: FlightContent | null;
}

/**
 * Component to display flight details for review in the booking modal
 */
const FlightReview: React.FC<FlightReviewProps> = ({ departFlight, returnFlight }) => {
    const isInter = useFlightBookingStore(state => state.flightType) === 'international';
    return (
        <div className="mb-6">
            <h3 className="font-medium text-gray-800 mb-3">Chi tiết chuyến bay</h3>

            {/* Outbound flight */}
            <div className="mb-4">
                <UnifiedFlightPreview
                    flight={departFlight}
                    showBaggageInfo={true}
                    flightType="outbound"
                    showPriceInfo={isInter && returnFlight ? false : true}
                />
            </div>

            {/* Return flight - only shown for round trips */}
            {returnFlight && (
                <div className="mt-4">
                    <UnifiedFlightPreview
                        flight={returnFlight}
                        showBaggageInfo={true}
                        flightType="return"
                        showPriceInfo={isInter && returnFlight ? false : true}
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

export default FlightReview;

