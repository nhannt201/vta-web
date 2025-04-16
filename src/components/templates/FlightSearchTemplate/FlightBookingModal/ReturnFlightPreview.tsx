import React from 'react';
import { FlightContent } from '@/types/flight';
import {
    BriefcaseIcon,
    ClockIcon,
    PaperAirplaneIcon,
} from '@heroicons/react/24/outline';
import { XMarkIcon } from '@heroicons/react/24/solid';
import { getAirlineName, formatDuration } from '../utils/flightUtils';
import airlineImageMap from '../utils/airlineLogoMap';
import { useFlightBookingStore } from '@/store/useFlightBookingStore';
import { useShallow } from 'zustand/shallow';

interface ReturnFlightPreviewProps {
    returnFlight: FlightContent;
    showBaggageInfo?: boolean;
}

const ReturnFlightPreview: React.FC<ReturnFlightPreviewProps> = ({
    returnFlight,
    showBaggageInfo = true,
}) => {
    const { flightType, geoCodeList, airlines } = useFlightBookingStore(useShallow(state => ({
        flightType: state.flightType,
        geoCodeList: state.geoCodeList,
        airlines: state.listAirline,
    })));

    if (!returnFlight) return null;

    // Helper function to get airline logo
    const getAirlineLogo = (airlineCode: string) => {
        return airlineImageMap[airlineCode] || null;
    };

    // Helper function to get airport details
    const getAirportDetails = (airportCode: string) => {
        const airportInfo = geoCodeList.find(geo => geo.AirportCode === airportCode);
        return {
            airportName: airportInfo?.AirportName || airportCode,
            cityName: airportInfo?.CityName || airportCode
        };
    }; return (
        <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden relative">{/* Flight type indicator */}
            <div className="absolute top-0 left-0">
                <div className="px-3 py-1 text-white text-xs font-medium rounded-br-lg bg-orange-500">
                    Chuyến về
                </div>
            </div>

            {/* Flight summary */}
            <div className="p-4">
                {/* Airline info */}
                <div className="flex items-center mb-3">
                    {getAirlineLogo(returnFlight.Airline) && (
                        <img
                            src={`/images/airlines/${getAirlineLogo(returnFlight.Airline)}`}
                            alt={getAirlineName(returnFlight.Airline, airlines)}
                            className="h-6 w-auto mr-2"
                        />
                    )}
                    <div>
                        <div className="font-medium text-sm">
                            {getAirlineName(returnFlight.Airline, airlines)} {returnFlight.FlightNumber}
                        </div>
                        <div className="text-xs text-gray-500">
                            {flightType === "international" ? 'Quốc tế' : 'Nội địa'}
                        </div>
                    </div>
                </div>

                {/* Flight journey */}
                <div className="flex justify-between items-center my-4">
                    {/* Origin */}
                    <div className="text-center">
                        <div className="text-xl font-bold text-blue-700">{returnFlight.StartTime}</div>
                        <div className="text-xs text-gray-500">{returnFlight.StartDate}</div>
                        <div className="font-medium text-sm mt-1">
                            {getAirportDetails(returnFlight.StartPoint).cityName}
                        </div>
                        <div className="text-xs text-gray-600">{returnFlight.StartPoint}</div>
                    </div>

                    {/* Flight path visualization */}
                    <div className="flex-1 mx-4 my-2 flex flex-col items-center">
                        <div className="bg-white px-3 py-1 rounded-full border border-blue-200 shadow-sm text-blue-700 text-xs flex items-center">
                            <ClockIcon className="h-3 w-3 mr-1" />
                            <span className="font-medium">{formatDuration(returnFlight.DurationFormat, returnFlight.ListSegment)}</span>
                        </div>

                        <div className="relative h-6 w-full flex items-center my-1">
                            <div className="h-0.5 bg-blue-100 w-full absolute"></div>
                            <div className="absolute left-0">
                                <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                            </div>
                            {returnFlight.ListSegment.length > 1 && (
                                <div className="absolute left-1/2 transform -translate-x-1/2">
                                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                                </div>
                            )}
                            <div className="absolute right-0">
                                <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                            </div>
                        </div>

                        <div className="text-xs text-gray-500">
                            {returnFlight.ListSegment.length === 1
                                ? 'Bay thẳng'
                                : `${returnFlight.ListSegment.length - 1} điểm dừng`
                            }
                        </div>
                    </div>

                    {/* Destination */}
                    <div className="text-center">
                        <div className="text-xl font-bold text-blue-700">{returnFlight.EndTime}</div>
                        <div className="text-xs text-gray-500">{returnFlight.EndDate}</div>
                        <div className="font-medium text-sm mt-1">
                            {getAirportDetails(returnFlight.EndPoint).cityName}
                        </div>
                        <div className="text-xs text-gray-600">{returnFlight.EndPoint}</div>
                    </div>
                </div>

                {/* Price summary */}
                <div className="mt-3 pt-3 border-t border-gray-200">
                    <div className="flex justify-between items-center">
                        <div className="text-sm text-gray-600">
                            <span className="font-medium">Hành khách:</span> {returnFlight.Adt} người lớn
                            {returnFlight.Chd > 0 && `, ${returnFlight.Chd} trẻ em`}
                            {returnFlight.Inf > 0 && `, ${returnFlight.Inf} em bé`}
                        </div>
                        <div className="text-right">
                            <div className="text-sm text-gray-600">Tổng giá:</div>
                            <div className="text-blue-600 font-bold text-lg">
                                {returnFlight.TotalPriceFormat}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Baggage info */}
                {showBaggageInfo && returnFlight.ListSegment && returnFlight.ListSegment.length > 0 && (
                    <div className="mt-3 pt-3 border-t border-gray-200 text-sm">
                        <div className="font-medium mb-2 text-gray-700">Thông tin hành lý:</div>
                        <div className="flex flex-col gap-2">
                            {/* Hand baggage */}
                            <div className="flex items-start">
                                <div className="bg-blue-50 p-1.5 rounded-full mr-2">
                                    <BriefcaseIcon className="h-4 w-4 text-blue-500 flex-shrink-0 transform" />
                                </div>
                                <div>
                                    <span className="font-medium text-gray-600">Hành lý xách tay:</span>{' '}
                                    <span className="text-gray-700">{returnFlight.ListSegment[0].HandBaggage || 'Tiêu chuẩn'}</span>
                                </div>
                            </div>

                            {/* Checked baggage - only show if available */}
                            {returnFlight.ListSegment[0].AllowanceBaggage && returnFlight.ListSegment[0].AllowanceBaggage !== '0kg' && (
                                <div className="flex items-start">
                                    <div className="bg-blue-50 p-1.5 rounded-full mr-2">
                                        <PaperAirplaneIcon className="h-4 w-4 text-blue-500 flex-shrink-0 transform rotate-45" />
                                    </div>
                                    <div>
                                        <span className="font-medium text-gray-600">Hành lý ký gửi:</span>{' '}
                                        <span className="text-gray-700">{returnFlight.ListSegment[0].AllowanceBaggage}</span>
                                    </div>
                                </div>
                            )}

                            {/* No checked baggage message */}
                            {(!returnFlight.ListSegment[0].AllowanceBaggage || returnFlight.ListSegment[0].AllowanceBaggage === '0kg') && (
                                <div className="flex items-start">
                                    <div className="bg-amber-50 p-1.5 rounded-full mr-2">
                                        <XMarkIcon className="h-4 w-4 text-blue-500 flex-shrink-0 transform" />
                                    </div>
                                    <div>
                                        <span className="text-amber-700">Không bao gồm hành lý ký gửi</span>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ReturnFlightPreview;
