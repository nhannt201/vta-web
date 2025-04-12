'use client';
import React from 'react';
import { ClockIcon, CheckIcon, PaperAirplaneIcon } from '@heroicons/react/24/outline';
import { formatCurrency } from '@/utils/formatCurrency';
import { FlightData, Airline, GeoCode } from '@/types/flight';
import CenterModal from '@/components/atoms/Modal/CenterModal';

interface FlightPreviewModalProps {
    isOpen: boolean;
    onClose: () => void;
    flight: FlightData | null;
    airlines: Airline[];
    geoCodeList: GeoCode[];
}

const FlightPreviewModal: React.FC<FlightPreviewModalProps> = ({
    isOpen,
    onClose,
    flight,
    airlines,
    geoCodeList
}) => {
    if (!flight) return null;

    // Helper function to get airline name from code
    const getAirlineName = (code: string): string => {
        const airline = airlines.find(a => a.Code === code);
        return airline ? airline.Name : code;
    };

    // Helper function to get airline logo from code
    const getAirlineLogo = (code: string): string | undefined => {
        const airline = airlines.find(a => a.Code === code);
        return airline?.Logo;
    };

    // Helper function to get location name from airport code
    const getLocationName = (airportCode: string): string => {
        const location = geoCodeList.find(g => g.AirportCode === airportCode);
        return location ? `${location.CityName} (${airportCode})` : airportCode;
    };
    return (
        <CenterModal
            isOpen={isOpen}
            onClose={onClose}
            title="Chi tiết chuyến bay"
            width="large"
            showCloseButton={true}
        >
            <div className="p-6">
                {/* Flight summary */}
                <div className="flex flex-col md:flex-row justify-between items-start mb-6 pb-6 border-b border-gray-200">
                    <div className="flex items-center mb-4 md:mb-0">
                        {getAirlineLogo(flight.Airline) ? (
                            <img
                                src={`/images/airlines/${getAirlineLogo(flight.Airline)}`}
                                alt={getAirlineName(flight.Airline)}
                                className="h-12 w-12 object-contain mr-3"
                            />
                        ) : (
                            <div className="h-12 w-12 bg-gray-200 rounded-full flex items-center justify-center mr-3">
                                <PaperAirplaneIcon className="h-6 w-6 text-gray-500" />
                            </div>
                        )}
                        <div>
                            <h3 className="font-bold text-lg">{getAirlineName(flight.Airline)}</h3>
                            <p className="text-sm text-gray-600">{flight.FlightNumber}</p>
                        </div>
                    </div>
                    <div className="text-right">
                        <div className="text-sm text-gray-600 mb-1">Tổng giá</div>
                        <div className="text-2xl font-bold text-blue-600">
                            {formatCurrency(flight.TotalPrice, 'VND')}
                        </div>
                        <div className="text-xs text-gray-500">{flight.Currency}</div>
                    </div>
                </div>

                {/* Flight details */}
                <div className="mb-6">
                    <h3 className="font-medium text-lg mb-4">Chi tiết hành trình</h3>

                    <div className="flex flex-col md:flex-row justify-between mb-2">
                        <div className="flex items-start mb-2 md:mb-0">
                            <div className="min-w-[110px] text-sm font-medium">Khởi hành</div>
                            <div>
                                <div className="font-bold">{flight.StartTime}, {flight.StartDate}</div>
                                <div className="text-sm text-gray-600">{getLocationName(flight.StartPoint)}</div>
                            </div>
                        </div>
                        <div className="flex items-start">
                            <div className="min-w-[110px] text-sm font-medium">Đến</div>
                            <div>
                                <div className="font-bold">{flight.EndTime}, {flight.EndDate}</div>
                                <div className="text-sm text-gray-600">{getLocationName(flight.EndPoint)}</div>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center mb-4">
                        <ClockIcon className="h-4 w-4 text-gray-600 mr-2" />
                        <span className="text-sm text-gray-600">Thời gian bay: {flight.DurationFormat}</span>
                    </div>
                </div>

                {/* Flight segments */}
                {flight.ListSegment.length > 0 && (
                    <div className="mb-6">
                        <h3 className="font-medium text-lg mb-4">Chi tiết chặng bay</h3>

                        {flight.ListSegment.map((segment, index) => (
                            <div key={index} className="mb-6 pb-6 border-b border-gray-200 last:border-b-0 last:pb-0">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <div className="font-medium">{getAirlineName(segment.Airline)} {segment.FlightNumber}</div>
                                        <div className="text-sm text-gray-600">Máy bay: {segment.Plane}</div>
                                    </div>
                                    <div className="text-sm text-gray-600 flex items-center">
                                        <ClockIcon className="h-4 w-4 mr-1" />
                                        {segment.Duration}
                                    </div>
                                </div>

                                <div className="flex">
                                    <div className="relative flex flex-col items-center mr-4">
                                        <div className="h-4 w-4 rounded-full bg-blue-600"></div>
                                        <div className="h-full w-0.5 bg-gray-300"></div>
                                        <div className="h-4 w-4 rounded-full bg-blue-600 mt-auto"></div>
                                    </div>

                                    <div className="flex-1">
                                        <div className="mb-8">
                                            <div className="font-bold">{segment.StartTime}, {segment.StartDate}</div>
                                            <div className="text-sm text-gray-600">{getLocationName(segment.StartPoint)}</div>
                                        </div>
                                        <div>
                                            <div className="font-bold">{segment.EndTime}, {segment.EndDate}</div>
                                            <div className="text-sm text-gray-600">{getLocationName(segment.EndPoint)}</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Fare details */}
                <div className="mb-6">
                    <h3 className="font-medium text-lg mb-4">Chi tiết giá vé</h3>

                    <div className="space-y-2 mb-4">
                        <div className="flex justify-between">
                            <span>Giá vé (Người lớn x {flight.Adt})</span>
                            <span>{flight.FareAdtFormat} VND</span>
                        </div>
                        {flight.Chd > 0 && (
                            <div className="flex justify-between">
                                <span>Giá vé (Trẻ em x {flight.Chd})</span>
                                <span>{flight.FareChdFormat} VND</span>
                            </div>
                        )}
                        {flight.Inf > 0 && (
                            <div className="flex justify-between">
                                <span>Giá vé (Em bé x {flight.Inf})</span>
                                <span>{flight.FareInfFormat} VND</span>
                            </div>
                        )}
                        <div className="flex justify-between">
                            <span>Thuế & phí</span>
                            <span>{flight.TotalFeeTaxAdtFormat} VND</span>
                        </div>
                        <div className="flex justify-between font-bold text-lg pt-2 border-t">
                            <span>Tổng cộng</span>
                            <span className="text-blue-600">{flight.TotalPriceFormat} VND</span>
                        </div>
                    </div>
                </div>

                {/* Baggage info */}
                <div className="mb-6">
                    <h3 className="font-medium text-lg mb-4">Thông tin hành lý</h3>

                    <div className="space-y-4">
                        <div className="flex items-start">
                            <CheckIcon className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                            <div>
                                <div className="font-medium">Hành lý xách tay</div>
                                <div className="text-sm text-gray-600">{flight.ListSegment[0].HandBaggage}</div>
                            </div>
                        </div>
                        <div className="flex items-start">
                            <CheckIcon className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                            <div>
                                <div className="font-medium">Hành lý ký gửi</div>
                                <div className="text-sm text-gray-600">{flight.ListSegment[0].AllowanceBaggage}</div>
                            </div>
                        </div>
                    </div>
                </div>            {/* Booking button */}
                <div className="flex justify-end">
                    <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
                        Đặt vé
                    </button>
                </div>
            </div>
        </CenterModal>
    );
};

export default FlightPreviewModal;
