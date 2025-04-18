import React from 'react';
import Image from 'next/image';
import {
    ClockIcon,
    CurrencyDollarIcon,
    GlobeAsiaAustraliaIcon,
    ArrowPathRoundedSquareIcon,
    PaperAirplaneIcon
} from '@heroicons/react/24/outline';
import { FlightContent, DomesticFlightContent, InternationalFlightContent } from '@/types/flight';
import CenterModal from '@/components/atoms/Modal/CenterModal';
import SlideUpModal from '@/components/atoms/Modal/SlideUpModal';
import * as flightUtils from './utils/flightUtils';
import { useFlightBookingStore } from '@/store/useFlightBookingStore';
import { useShallow } from 'zustand/shallow';
import InternationalFlightDetails from './FlightPreviewModal/InternationalFlightDetails';
import DomesticFlightDetails from './FlightPreviewModal/DomesticFlightDetails';

interface FlightPreviewModalProps {
    isOpen: boolean;
    onClose: () => void;
    flight: FlightContent | null;
}

const FlightPreviewModal: React.FC<FlightPreviewModalProps> = ({
    isOpen,
    onClose,
    flight,
}) => {
    const { isMobileView, geoCodeList, listAircraft, airlines, flightType } = useFlightBookingStore(useShallow(state => ({
        isMobileView: state.isMobileView,
        geoCodeList: state.geoCodeList,
        listAircraft: state.listAircraft,
        airlines: state.listAirline,
        flightType: state.flightType,
    })));

    // Use utility functions from flightUtils to determine if this is an international flight
    const isInternationalFlightData = flight ? flightUtils.isInternationalFlight(flight) : false;
    const isInternational = flightType === 'international' || isInternationalFlightData;

    if (!flight) return null;

    // Use the getConnectingFlights utility function from flightUtils
    const connectingFlights = flightUtils.getConnectingFlights(flight) || [];

    // Get stop count
    const stopCount = isInternational ? flightUtils.getInternationalStopCount(flight) : flightUtils.getStopCount(flight);

    // Wrap helper functions to pass required parameters
    const getFlightAirportDetails = (airportCode: string) => {
        return flightUtils.getAirportDetails(airportCode, geoCodeList);
    };    // Sử dụng hàm tiện ích từ flightUtils để lấy thông tin chuyến bay
    const getFlightBasicInfo = () => {
        // Đảm bảo flight không null
        if (!flight) {
            return {
                flightNumber: '',
                startPoint: '',
                endPoint: '',
                startDate: '',
                endDate: '',
                startTime: '',
                endTime: '',
                duration: '',
                airline: '',
            };
        }

        try {
            // Sử dụng hàm getFlightInfo từ flightUtils
            const flightInfo = flightUtils.getFlightInfo(flight);

            return {
                flightNumber: flightUtils.getFormattedFlightNumber(flight),
                startPoint: flightInfo.startPoint,
                endPoint: flightInfo.endPoint,
                startDate: flightUtils.getFlightDate(flight),
                endDate: flightUtils.getFlightDate(flight, true),
                startTime: flightUtils.getFlightTime(flight),
                endTime: flightUtils.getFlightTime(flight, true),
                duration: flightInfo.duration,
                airline: flightInfo.airlineCode,
            };
        } catch (error) {
            console.error("Lỗi khi xử lý dữ liệu chuyến bay:", error);
            // Trường hợp có lỗi, trả về đối tượng mặc định
            return {
                flightNumber: '',
                startPoint: '',
                endPoint: '',
                startDate: '',
                endDate: '',
                startTime: '',
                endTime: '',
                duration: '',
                airline: '',
            };
        }
    };

    const flightInfo = getFlightBasicInfo();

    // Render the flight details content
    const renderFlightContent = () => (
        <div className="flex flex-col">
            {/* Content area - Compact layout */}
            <div className="p-3 md:p-4">
                {/* Flight summary - With international indicators */}
                <div className="flex flex-col md:flex-row items-start mb-4 pb-4 border-b border-gray-200">
                    <div className="flex items-start mb-2 md:mb-0 md:mr-4">
                        {/* Airline logo */}
                        {flightUtils.getAirlineLogo(flight, airlines) ? (
                            <div className="mr-3 p-2 bg-gray-50 rounded-lg flex items-center justify-center">
                                <Image
                                    src={`https://plugin.datacom.vn/Resources/Images/Airline/${flightUtils.getAirlineLogo(flight, airlines)}`}
                                    alt={flightUtils.getAirlineName(flightInfo.airline, airlines)}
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
                                <h3 className="font-bold text-base md:text-lg">{flightUtils.getAirlineName(flight, airlines)}</h3>

                                {flightInfo.flightNumber && (
                                    <span className="text-xs bg-blue-50 text-blue-700 px-1.5 py-0.5 rounded-md">
                                        {flightInfo.flightNumber}
                                    </span>
                                )}

                                {isInternational && (
                                    <span className="text-xs bg-purple-50 text-purple-700 px-1.5 py-0.5 rounded-md flex items-center">
                                        <GlobeAsiaAustraliaIcon className="h-3 w-3 mr-1" />
                                        Quốc tế
                                    </span>
                                )}
                            </div>

                            {/* Flight duration */}
                            <div className="flex items-center mt-1">
                                <ClockIcon className="h-3.5 w-3.5 mr-1 text-blue-600 flex-shrink-0" />
                                <span className="text-sm text-gray-700">
                                    {flightUtils.formatDuration(
                                        flightInfo.duration,
                                        isInternational && (flight as InternationalFlightContent).ListFlight && (flight as InternationalFlightContent).ListFlight[0]?.ListSegment ?
                                            (flight as InternationalFlightContent).ListFlight[0].ListSegment :
                                            (flight as DomesticFlightContent).ListSegment
                                    )}
                                </span>

                                {stopCount > 0 && (
                                    <span className="ml-2 text-xs text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded flex items-center">
                                        <ArrowPathRoundedSquareIcon className="h-3 w-3 mr-1" />
                                        {connectingFlights.length} điểm dừng
                                    </span>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Flight journey diagram */}
                <div className="mb-4 bg-blue-50 p-3 rounded-lg">
                    {/* Desktop layout with international enhancements */}
                    <div className="flex flex-row items-center justify-between w-full">
                        {/* Origin */}
                        <div className="text-center w-auto">
                            <div className="text-xs text-gray-500">{flightInfo.startDate}</div>
                            <div className="text-xl font-bold text-blue-700 mt-1">{flightInfo.startTime}</div>
                            {(() => {
                                const origin = getFlightAirportDetails(flightInfo.startPoint);
                                return (
                                    <>
                                        <div className="font-medium text-sm">{origin.cityName}</div>
                                        <div className="text-xs text-gray-600">
                                            {origin.airportName}
                                            {isInternational && (
                                                <div className="text-xs text-gray-500 mt-1">
                                                    {flightInfo.startPoint} · {origin.countryName}
                                                </div>
                                            )}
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
                                        {flightUtils.formatDuration(
                                            flightInfo.duration,
                                            isInternational && (flight as InternationalFlightContent).ListFlight && (flight as InternationalFlightContent).ListFlight[0]?.ListSegment ?
                                                (flight as InternationalFlightContent).ListFlight[0].ListSegment :
                                                (flight as DomesticFlightContent).ListSegment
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
                            {isInternational && connectingFlights && connectingFlights.length > 0 && (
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
                            <div className="text-xs text-gray-500">{flightInfo.endDate}</div>
                            <div className="text-xl font-bold text-blue-700 mt-1">{flightInfo.endTime}</div>
                            {(() => {
                                const destination = getFlightAirportDetails(flightInfo.endPoint);
                                return (
                                    <>
                                        <div className="font-medium text-sm">{destination.cityName}</div>
                                        <div className="text-xs text-gray-600">
                                            {destination.airportName}
                                            {isInternational && (
                                                <div className="text-xs text-gray-500 mt-1">
                                                    {flightInfo.endPoint} · {destination.countryName}
                                                </div>
                                            )}
                                        </div>
                                    </>
                                );
                            })()}
                        </div>
                    </div>
                </div>

                {/* Flight segments - use appropriate component based on flight type */}
                {isInternational ? (
                    <InternationalFlightDetails
                        flight={flight}
                        airlines={airlines}
                        geoCodeList={geoCodeList}
                        listAircraft={listAircraft}
                    />
                ) : (
                    <DomesticFlightDetails
                        flight={flight}
                        airlines={airlines}
                        geoCodeList={geoCodeList}
                        listAircraft={listAircraft}
                    />
                )}

                {/* Fare details */}
                <div className="mb-4">
                    <h3 className="font-medium text-sm mb-2 text-gray-800 flex items-center">
                        <CurrencyDollarIcon className="h-4 w-4 mr-2 text-blue-600" />
                        Chi tiết giá vé
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div className="bg-gray-50 p-2 rounded-lg text-sm">
                            <div className="flex justify-between items-center py-1">
                                <span className="text-gray-600">Người lớn x {flight.Adt}</span>
                                <span className="font-medium">{flight.FareAdtFormat}</span>
                            </div>
                            {flight.Chd > 0 && (
                                <div className="flex justify-between items-center py-1">
                                    <span className="text-gray-600">Trẻ em x {flight.Chd}</span>
                                    <span className="font-medium">{flight.FareChdFormat}</span>
                                </div>
                            )}
                            {flight.Inf > 0 && (
                                <div className="flex justify-between items-center py-1">
                                    <span className="text-gray-600">Em bé x {flight.Inf}</span>
                                    <span className="font-medium">{flight.FareInfFormat}</span>
                                </div>
                            )}
                        </div>
                        <div className="bg-gray-50 p-2 rounded-lg text-sm">
                            <div className="flex justify-between items-center py-1">
                                <span className="text-gray-600">Thuế & phí</span>
                                <span className="font-medium">{flight.TotalFeeTaxAdtFormat}</span>
                            </div>
                            <div className="flex justify-between items-center py-1 border-t border-gray-200 mt-1 pt-1">
                                <span className="text-gray-800 font-medium">Tổng cộng</span>
                                <span className="font-bold text-blue-600">{flightUtils.formatTotalPrice(flight)}</span>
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
            title={`Chi tiết chuyến bay ${isInternational ? 'quốc tế' : 'nội địa'}`}
            showCloseButton={true}
            height="tall"
            showDragHandle={true}
            contentClassName="pb-safe"
        >
            {renderFlightContent()}
        </SlideUpModal>
    ) : (
        <CenterModal
            isOpen={isOpen}
            onClose={onClose}
            title={`Chi tiết chuyến bay ${isInternational ? 'quốc tế' : 'nội địa'}`}
            width="large"
            showCloseButton={true}
        >
            {renderFlightContent()}
        </CenterModal>
    );
};

export default FlightPreviewModal;
