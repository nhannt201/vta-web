import React from 'react';
import Image from 'next/image';
import {
    ClockIcon,
    CurrencyDollarIcon,
    ArrowPathRoundedSquareIcon,
    PaperAirplaneIcon
} from '@heroicons/react/24/outline';
import { DomesticFlightContent } from '@/types/flight';
import CenterModal from '@/components/atoms/Modal/CenterModal';
import SlideUpModal from '@/components/atoms/Modal/SlideUpModal';
import * as domesticFlightUtils from './utils/domesticFlightUtils';
import { useFlightBookingStore } from '@/store/useFlightBookingStore';
import { useShallow } from 'zustand/shallow';
import DomesticFlightDetails from './FlightPreviewModal/DomesticFlightDetails';
import _get from 'lodash/get';
import { formatCurrency } from '@/utils/formatCurrency';

// Định nghĩa kiểu dữ liệu cho connecting flights
interface ConnectingFlight {
    city: string;
    duration: string;
    code?: string;
}

interface FlightPreviewModalProps {
    isOpen: boolean;
    onClose: () => void;
    flight: DomesticFlightContent | null;
}

const FlightPreviewModal: React.FC<FlightPreviewModalProps> = ({
    isOpen,
    onClose,
    flight: domFlight,
}) => {
    const { isMobileView, geoCodeList, listAircraft, airlines } = useFlightBookingStore(useShallow(state => ({
        isMobileView: state.isMobileView,
        geoCodeList: state.geoCodeList,
        listAircraft: state.listAircraft,
        airlines: state.listAirline,
    })));

    if (!domFlight) return null;


    // Xác định chuyến bay kết nối từ segment
    const connectingFlights: ConnectingFlight[] = [];
    if (domFlight.ListSegment && domFlight.ListSegment.length > 1) {
        // Đối với mỗi segment trung gian (không phải đầu tiên hoặc cuối cùng)
        for (let i = 0; i < domFlight.ListSegment.length - 1; i++) {
            const segment = domFlight.ListSegment[i];
            const nextSegment = domFlight.ListSegment[i + 1];

            if (segment && nextSegment) {
                const airport = domesticFlightUtils.getAirportDetails(segment.EndPoint, geoCodeList);

                // Thêm điểm dừng kết nối
                connectingFlights.push({
                    city: airport.cityName,
                    code: segment.EndPoint,
                    duration: segment.Duration || ''
                });
            }
        }
    }

    // Lấy số điểm dừng
    const stopCount = domesticFlightUtils.getStopCount(domFlight);

    // Wrap helper functions để truyền các tham số cần thiết
    const getFlightAirportDetails = (airportCode: string) => {
        return domesticFlightUtils.getAirportDetails(airportCode, geoCodeList);
    };

    // Render the flight details content
    const renderFlightContent = () => (
        <div className="flex flex-col">
            {/* Content area - Compact layout */}
            <div className="p-3 md:p-4">
                {/* Flight summary */}
                <div className="flex flex-col md:flex-row items-start mb-4 pb-4 border-b border-gray-200">
                    <div className="flex items-start mb-2 md:mb-0 md:mr-4">
                        {/* Airline logo */}
                        {domesticFlightUtils.getAirlineLogo(domFlight.Airline, airlines) ? (
                            <div className="mr-3 p-2 bg-gray-50 rounded-lg flex items-center justify-center">
                                <Image
                                    src={`https://plugin.datacom.vn/Resources/Images/Airline/${domesticFlightUtils.getAirlineLogo(domFlight.Airline, airlines)}`}
                                    alt={domesticFlightUtils.getAirlineName(domFlight.Airline, airlines)}
                                    width={32}
                                    height={32}
                                    style={{ height: '1rem', width: 'auto' }}
                                    className="object-contain"
                                />
                            </div>
                        ) : (
                            <div className="h-10 w-10 bg-gray-100 rounded-lg flex items-center justify-center mr-3">
                                <PaperAirplaneIcon className="h-4 w-4 text-gray-500" />
                            </div>
                        )}

                        {/* Airline details */}
                        <div>
                            <div className="flex items-center flex-wrap gap-1">
                                <h3 className="font-bold text-base md:text-lg">{domesticFlightUtils.getAirlineName(domFlight.Airline, airlines)}</h3>

                                {domFlight.FlightNumber && (
                                    <span className="text-xs bg-blue-50 text-blue-700 px-1.5 py-0.5 rounded-md">
                                        {domFlight.FlightNumber}
                                    </span>
                                )}
                            </div>

                            {/* Flight duration */}
                            <div className="flex items-center mt-1">
                                <ClockIcon className="h-3.5 w-3.5 mr-1 text-blue-600 flex-shrink-0" />
                                <span className="text-sm text-gray-700">
                                    {domesticFlightUtils.formatDuration(
                                        domFlight.DurationFormat,
                                        domFlight.ListSegment
                                    )}
                                </span>

                                {stopCount > 0 && (
                                    <span className="ml-2 text-xs text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded flex items-center">
                                        <ArrowPathRoundedSquareIcon className="h-3 w-3 mr-1" />
                                        {stopCount} điểm dừng
                                    </span>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Flight journey diagram */}
                <div className="mb-4 bg-blue-50 p-3 rounded-lg">
                    <div className="flex flex-row items-center justify-between w-full">
                        {/* Origin */}
                        <div className="text-center w-auto">
                            <div className="text-xs text-gray-500">{domFlight.StartDate}</div>
                            <div className="text-xl font-bold text-blue-700 mt-1">{domFlight.StartTime}</div>
                            {(() => {
                                const origin = getFlightAirportDetails(domFlight.StartPoint);
                                return (
                                    <>
                                        <div className="font-medium text-sm">{origin.cityName}</div>
                                        <div className="text-xs text-gray-600">
                                            {origin.airportName}
                                        </div>
                                    </>
                                );
                            })()}
                        </div>

                        {/* Flight path visualization */}
                        <div className="flex-1 mx-2 md:mx-4 my-2 md:my-0">
                            {/* Duration indicator */}
                            <div className="flex justify-center mb-2 gap-1 md:gap-2 items-center">
                                <div className="bg-white px-3 py-1 rounded-full border border-blue-200 shadow-sm text-blue-700 text-xs flex items-center">
                                    <ClockIcon className="h-3 w-3 mr-1" />
                                    <span className="font-medium">
                                        {domesticFlightUtils.formatDuration(
                                            domFlight.DurationFormat,
                                            domFlight.ListSegment
                                        )}
                                    </span>
                                </div>
                            </div>

                            {/* Path visualization */}
                            <div className="relative h-6 flex items-center">
                                {/* Path line */}
                                <div className="h-0.5 bg-blue-100 w-full absolute"></div>
                                <div className="h-0.5 bg-blue-500 w-full absolute"></div>

                                {/* Start endpoint */}
                                <div className="absolute left-0 flex flex-col items-center">
                                    <div className="w-2 h-2 bg-blue-600 rounded-full z-10"></div>
                                </div>

                                {/* End endpoint */}
                                <div className="absolute right-0 flex flex-col items-center">
                                    <div className="w-2 h-2 bg-blue-600 rounded-full z-10"></div>
                                </div>

                                {/* Stop indicators */}
                                {connectingFlights && connectingFlights.map((connection, index) => {
                                    // Calculate position based on the number of connections
                                    const position = ((index + 1) / (connectingFlights.length + 1)) * 100;
                                    return (
                                        <div
                                            key={index}
                                            className="absolute flex flex-col items-center"
                                            style={{ left: `${position}%` }}
                                        >
                                            <div className="w-2 h-2 bg-amber-500 rounded-full z-10"></div>
                                        </div>
                                    );
                                })}
                            </div>

                            {/* Connecting flight information */}
                            {connectingFlights && connectingFlights.length > 0 && (
                                <div className="flex justify-center mt-2 gap-1 flex-wrap">
                                    {connectingFlights.map((connection, index) => (
                                        <div key={index} className="text-xs bg-amber-50 text-amber-700 px-2 py-0.5 rounded-full">
                                            {connection.city} · {connection.duration}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Destination */}
                        <div className="text-center w-auto">
                            <div className="text-xs text-gray-500">{domFlight.EndDate}</div>
                            <div className="text-xl font-bold text-blue-700 mt-1">{domFlight.EndTime}</div>
                            {(() => {
                                const destination = getFlightAirportDetails(domFlight.EndPoint);
                                return (
                                    <>
                                        <div className="font-medium text-sm">{destination.cityName}</div>
                                        <div className="text-xs text-gray-600">
                                            {destination.airportName}
                                        </div>
                                    </>
                                );
                            })()}
                        </div>
                    </div>
                </div>

                {/* Flight segments */}
                <DomesticFlightDetails
                    flight={domFlight}
                    airlines={airlines}
                    geoCodeList={geoCodeList}
                    listAircraft={listAircraft}
                />

                {/* Fare details */}
                <div className="mb-4">
                    <h3 className="font-medium text-sm mb-2 text-gray-800 flex items-center">
                        <CurrencyDollarIcon className="h-4 w-4 mr-2 text-blue-600" />
                        Chi tiết giá vé
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div className="bg-gray-50 p-2 rounded-lg text-sm">
                            <div className="flex justify-between items-center py-1">
                                <span className="text-gray-600">Người lớn x {domFlight.Adt}</span>
                                <span className="font-medium">{domFlight.FareAdtFormat}</span>
                            </div>
                            {domFlight.Chd > 0 && (
                                <div className="flex justify-between items-center py-1">
                                    <span className="text-gray-600">Trẻ em x {domFlight.Chd}</span>
                                    <span className="font-medium">{domFlight.FareChdFormat}</span>
                                </div>
                            )}
                            {domFlight.Inf > 0 && (
                                <div className="flex justify-between items-center py-1">
                                    <span className="text-gray-600">Em bé x {domFlight.Inf}</span>
                                    <span className="font-medium">{domFlight.FareInfFormat}</span>
                                </div>
                            )}
                        </div>
                        <div className="bg-gray-50 p-2 rounded-lg text-sm">
                            <div className="flex justify-between items-center py-1">
                                <span className="text-gray-600">Thuế & phí</span>
                                <span className="font-medium">{domFlight.TotalFeeTaxAdtFormat}</span>
                            </div>
                            <div className="flex justify-between items-center py-1 border-t border-gray-200 mt-1 pt-1">
                                <span className="text-gray-800 font-medium">Tổng cộng</span>
                                <span className="font-bold text-blue-600">
                                    {domFlight.TotalPriceFormat || formatCurrency(domFlight.TotalPrice)}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );

    // Render either SlideUpModal for mobile or CenterModal for desktop
    return isMobileView ? (
        <SlideUpModal
            isOpen={isOpen}
            onClose={onClose}
            title="Chi tiết chuyến bay nội địa"
            showCloseButton={true}
            height="tall"
            contentClassName="pb-safe"
        >
            {renderFlightContent()}
        </SlideUpModal>
    ) : (
        <CenterModal
            isOpen={isOpen}
            onClose={onClose}
            title="Chi tiết chuyến bay nội địa"
            showCloseButton={true}
            width="large"
        >
            {renderFlightContent()}
        </CenterModal>
    );
};

export default FlightPreviewModal;
