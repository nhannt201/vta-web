'use client';
import React, { useState, useEffect } from 'react';
import {
    ClockIcon,
    CheckIcon,
    PaperAirplaneIcon,
    CurrencyDollarIcon,
    CalendarDaysIcon,
    ArrowTopRightOnSquareIcon,
    BriefcaseIcon,
    TicketIcon
} from '@heroicons/react/24/outline';
import { formatCurrency } from '@/utils/formatCurrency';
import { FlightContent, Airline, GeoCode, Aircraft } from '@/types/flight';
import CenterModal from '@/components/atoms/Modal/CenterModal';
import SlideUpModal from '@/components/atoms/Modal/SlideUpModal';
import airlineImageMap from './utils/airlineLogoMap';
import {
    getAirlineName,
    getAirlineLogo,
    getCabinInfo,
    extractBaggageWeight,
    formatDuration
} from './utils/flightUtils';

interface FlightPreviewModalProps {
    isOpen: boolean;
    onClose: () => void;
    flight: FlightContent | null;
    airlines: Airline[];
    listAircraft?: Aircraft[];
    geoCodeList: GeoCode[];
}

const FlightPreviewModal: React.FC<FlightPreviewModalProps> = ({
    isOpen,
    onClose,
    flight,
    airlines = [],
    listAircraft = [],
    geoCodeList = []
}) => {
    const [isMobileView, setIsMobileView] = useState(false);

    // Check for mobile view on mount and window resize
    useEffect(() => {
        const checkMobileView = () => {
            setIsMobileView(window.innerWidth <= 1024);
        };

        // Initial check
        checkMobileView();

        // Add resize listener
        window.addEventListener('resize', checkMobileView);

        // Cleanup
        return () => {
            window.removeEventListener('resize', checkMobileView);
        };
    }, []);

    if (!flight) return null;    // Helper function to get airport details
    const getAirportDetails = (airportCode: string) => {
        const location = geoCodeList.find(g => g.AirportCode === airportCode);
        return location ? {
            cityName: location.CityName,
            airportName: location.AirportName,
            countryName: location.CountryName
        } : {
            cityName: airportCode,
            airportName: '',
            countryName: ''
        };
    };

    // Helper function to get aircraft details
    const getAircraftDetails = (planeCode: string) => {
        const aircraft = listAircraft.find(a => a.IATA === planeCode);
        return aircraft ? {
            manufacturer: aircraft.Manufacturer,
            model: aircraft.Model
        } : {
            manufacturer: '',
            model: planeCode
        };
    };

    // Extract baggage information
    const extractBaggageWeight = (baggageInfo: string): string => {
        // Extract just the weight information (e.g., "7kg" from "Hành lý xách tay 7kg")
        const weightMatch = baggageInfo.match(/(\d+)\s*kg/i);
        return weightMatch ? weightMatch[0] : baggageInfo;
    };

    // Render the flight details content
    const renderFlightContent = () => (
        <div className="flex flex-col">
            {/* Content area - Compact layout */}
            <div className="p-3 md:p-4">
                {/* Flight summary - Tận dụng toàn bộ không gian header */}
                <div className="flex flex-col md:flex-row items-start mb-4 pb-4 border-b border-gray-200">
                    <div className="flex items-start mb-2 md:mb-0 md:mr-4">
                        {/* Logo hãng bay bên trái */}
                        {getAirlineLogo(flight.Airline, airlineImageMap) ? (
                            <div className="mr-3 p-2 bg-gray-50 rounded-lg flex items-center justify-center">
                                <img
                                    src={`/images/airlines/${getAirlineLogo(flight.Airline, airlineImageMap)}`}
                                    alt={getAirlineName(flight.Airline, airlines)}
                                    className="h-8 w-auto object-contain"
                                />
                            </div>
                        ) : (
                            <div className="h-10 w-10 bg-gray-100 rounded-lg flex items-center justify-center mr-3">
                                <PaperAirplaneIcon className="h-4 w-4 text-gray-500" />
                            </div>
                        )}

                        {/* Tên hãng bay và số hiệu */}
                        <div>
                            <div className="flex items-center flex-wrap gap-1">
                                <h3 className="font-bold text-base md:text-lg">{getAirlineName(flight.Airline, airlines)}</h3>
                                <span className="text-xs bg-blue-50 text-blue-700 px-1.5 py-0.5 rounded-md">{flight.FlightNumber}</span>
                            </div>

                            {/* Thời gian bay - hiển thị trên mobile và desktop */}
                            <div className="flex items-center mt-1">
                                <ClockIcon className="h-3.5 w-3.5 mr-1 text-blue-600 flex-shrink-0" />
                                <span className="text-sm text-gray-700">{formatDuration(flight.DurationFormat, flight.ListSegment)}</span>

                            </div>
                        </div>
                    </div>

                    {/* Thông tin chi tiết - luôn hiển thị 2 cột trên cả desktop và mobile */}
                    <div className="w-full md:flex-1 mt-2 md:mt-0">
                        <div className="grid grid-cols-2 gap-x-3 gap-y-1">
                            {/* Cabin info */}
                            {flight.ListSegment && flight.ListSegment.length > 0 && (
                                <div className="flex items-start col-span-1">
                                    <TicketIcon className="h-3.5 w-3.5 mr-1 text-purple-600 flex-shrink-0 mt-0.5" />
                                    <span className="text-sm text-gray-700 break-words">
                                        {flight.ListSegment[0].Cabin || getCabinInfo('', flight.ListSegment[0].Class)}
                                    </span>
                                </div>
                            )}

                            {/* Aircraft info */}
                            {flight.ListSegment && flight.ListSegment.length > 0 && flight.ListSegment[0].Plane && (
                                <div className="flex items-start col-span-1">
                                    <PaperAirplaneIcon className="h-3.5 w-3.5 mr-1 text-blue-600 flex-shrink-0 mt-0.5" />
                                    <span className="text-sm text-gray-700 break-words">
                                        Tàu bay: {(() => {
                                            const aircraft = getAircraftDetails(flight.ListSegment[0].Plane);
                                            return aircraft.manufacturer ?
                                                `${aircraft.manufacturer} ${aircraft.model}` :
                                                flight.ListSegment[0].Plane;
                                        })()}
                                    </span>
                                </div>
                            )}

                            {/* Hành lý xách tay */}
                            {flight.ListSegment && flight.ListSegment.length > 0 && flight.ListSegment[0].HandBaggage && (
                                <div className="flex items-start col-span-1">
                                    <CheckIcon className="h-3.5 w-3.5 mr-1 text-green-600 flex-shrink-0 mt-0.5" />
                                    <span className="text-sm text-gray-700 break-words">
                                        Xách tay: {flight.ListSegment[0].HandBaggage}
                                    </span>
                                </div>
                            )}

                            {/* Hành lý ký gửi */}
                            {flight.ListSegment && flight.ListSegment.length > 0 && flight.ListSegment[0].AllowanceBaggage && (
                                <div className="flex items-start col-span-1">
                                    <BriefcaseIcon className="h-3.5 w-3.5 mr-1 text-blue-600 flex-shrink-0 mt-0.5" />
                                    <span className="text-sm text-gray-700 break-words">
                                        Ký gửi: {flight.ListSegment[0].AllowanceBaggage}
                                    </span>
                                </div>
                            )}

                            {/* Thông tin điểm dừng */}
                            {flight.ListSegment && (
                                <div className="flex items-start col-span-1">
                                    <CalendarDaysIcon className="h-3.5 w-3.5 mr-1 text-amber-600 flex-shrink-0 mt-0.5" />
                                    <span className="text-sm text-gray-700 break-words">
                                        {flight.ListSegment.length === 1
                                            ? 'Bay thẳng'
                                            : `${flight.ListSegment.length - 1} điểm dừng`}
                                    </span>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Flight journey diagram - Cải thiện cho mobile */}
                <div className="mb-4 bg-blue-50 p-3 rounded-lg">
                    {/* Phần hiển thị điểm đi và điểm đến */}
                    <div className="flex flex-col sm:flex-row items-stretch">
                        {/* Origin và Destination trên mobile - dạng compact */}
                        <div className="flex justify-between items-start sm:hidden mb-3 w-full">
                            {/* Origin */}
                            <div className="text-left">
                                <div className="text-xl font-bold text-blue-700">{flight.StartTime}</div>
                                <div className="text-xs text-gray-500">{flight.StartDate}</div>
                                <div className="font-medium text-sm mt-1">{getAirportDetails(flight.StartPoint).cityName}</div>
                                <div className="text-xs text-gray-600">{flight.StartPoint}</div>
                            </div>

                            {/* Duration - compact for mobile */}
                            <div className="flex flex-col items-center mx-2">
                                <div className="bg-white px-2 py-1 rounded-full border border-blue-200 shadow-sm text-blue-700 text-xs flex items-center mb-1">
                                    <ClockIcon className="h-3 w-3 mr-1" />
                                    <span className="font-medium">{formatDuration(flight.DurationFormat, flight.ListSegment)}</span>
                                </div>

                                <div className="text-xs text-gray-600">
                                    {flight.ListSegment.length === 1
                                        ? 'Bay thẳng'
                                        : `${flight.ListSegment.length - 1} điểm dừng`}
                                </div>
                            </div>

                            {/* Destination */}
                            <div className="text-right">
                                <div className="text-xl font-bold text-blue-700">{flight.EndTime}</div>
                                <div className="text-xs text-gray-500">{flight.EndDate}</div>
                                <div className="font-medium text-sm mt-1">{getAirportDetails(flight.EndPoint).cityName}</div>
                                <div className="text-xs text-gray-600">{flight.EndPoint}</div>
                            </div>
                        </div>

                        {/* Desktop layout */}
                        <div className="hidden sm:flex sm:flex-row sm:items-center sm:justify-between sm:w-full">
                            {/* Origin */}
                            <div className="text-center w-auto">
                                <div className="text-xs text-gray-500">{flight.StartDate}</div>
                                <div className="text-xl font-bold text-blue-700 mt-1">{flight.StartTime}</div>
                                {(() => {
                                    const origin = getAirportDetails(flight.StartPoint);
                                    return (
                                        <>
                                            <div className="font-medium text-sm">{origin.cityName}</div>
                                            <div className="text-xs text-gray-600">{origin.airportName}</div>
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
                                        <span className="font-medium">{formatDuration(flight.DurationFormat, flight.ListSegment)}</span>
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

                                    {/* Stop indicators if needed */}
                                    {flight.ListSegment && flight.ListSegment.length > 1 && (
                                        <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2">
                                            <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Destination */}
                            <div className="text-center w-auto">
                                <div className="text-xs text-gray-500">{flight.EndDate}</div>
                                <div className="text-xl font-bold text-blue-700 mt-1">{flight.EndTime}</div>
                                {(() => {
                                    const destination = getAirportDetails(flight.EndPoint);
                                    return (
                                        <>
                                            <div className="font-medium text-sm">{destination.cityName}</div>
                                            <div className="text-xs text-gray-600">{destination.airportName}</div>
                                        </>
                                    );
                                })()}
                            </div>
                        </div>
                    </div>

                    {/* Flight path visualization - Mobile only */}
                    <div className="sm:hidden w-full mt-2">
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

                            {/* Stop indicators if needed */}
                            {flight.ListSegment && flight.ListSegment.length > 1 && flight.ListSegment.map((_, index) => (
                                index > 0 && index < flight.ListSegment.length && (
                                    <div
                                        key={index}
                                        className="absolute top-1/2 transform -translate-y-1/2"
                                        style={{ left: `${(index / flight.ListSegment.length) * 100}%` }}
                                    >
                                        <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                                    </div>
                                )
                            ))}
                        </div>
                    </div>

                    {/* Thông tin về chuyến bay - Mobile only */}
                    {flight.ListSegment && flight.ListSegment.length > 1 && (
                        <div className="flex items-center justify-center mt-2 pt-2 border-t border-blue-200 text-xs text-gray-600">
                            <div className="flex items-center">
                                <CalendarDaysIcon className="h-3 w-3 mr-1 text-blue-600" />
                                <span>
                                    {flight.ListSegment.length - 1} điểm dừng
                                </span>
                            </div>
                        </div>
                    )}
                </div>

                {/* Flight segments - simplified for mobile */}
                {flight.ListSegment.length > 1 && (
                    <div className="mb-4">
                        <h3 className="font-medium text-sm mb-2 text-gray-800 flex items-center">
                            <CalendarDaysIcon className="h-4 w-4 mr-2 text-blue-600" />
                            Chi tiết chặng bay
                        </h3>

                        <div className="space-y-2">
                            {flight.ListSegment.map((segment, index) => (
                                <div
                                    key={index}
                                    className="border border-gray-200 rounded-lg overflow-hidden"
                                >
                                    {/* Segment header */}
                                    <div className="bg-gray-50 p-2 border-b border-gray-200">
                                        <div className="flex justify-between items-center">
                                            <div className="flex items-center">
                                                {getAirlineLogo(segment.Airline, airlineImageMap) ? (
                                                    <img
                                                        src={`/images/airlines/${getAirlineLogo(segment.Airline, airlineImageMap)}`}
                                                        alt={getAirlineName(segment.Airline, airlines)}
                                                        className="h-4 w-auto object-contain mr-2"
                                                    />
                                                ) : (
                                                    <div className="h-5 w-5 bg-white rounded-md flex items-center justify-center mr-2">
                                                        <PaperAirplaneIcon className="h-3 w-3 text-gray-500" />
                                                    </div>
                                                )}
                                                <div className="font-medium text-xs text-gray-900">
                                                    {getAirlineName(segment.Airline, airlines)} {segment.FlightNumber}
                                                </div>
                                            </div>
                                            <div className="text-xs text-gray-600 flex items-center">
                                                <ClockIcon className="h-3 w-3 mr-1 text-blue-600" />
                                                {segment.Duration}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Segment body - simplified */}
                                    <div className="p-2">
                                        <div className="grid grid-cols-2 md:grid-cols-12 gap-2">
                                            <div className="md:col-span-5">
                                                <div className="text-xs font-medium text-gray-500">Khởi hành</div>
                                                <div className="font-medium text-xs text-gray-900 mt-1">
                                                    {segment.StartTime}, {segment.StartDate}
                                                </div>
                                                {(() => {
                                                    const origin = getAirportDetails(segment.StartPoint);
                                                    return (
                                                        <div className="text-xs text-gray-600 mt-0.5">
                                                            {origin.cityName}
                                                        </div>
                                                    );
                                                })()}
                                            </div>
                                            <div className="md:col-span-5">
                                                <div className="text-xs font-medium text-gray-500">Đến</div>
                                                <div className="font-medium text-xs text-gray-900 mt-1">
                                                    {segment.EndTime}, {segment.EndDate}
                                                </div>
                                                {(() => {
                                                    const destination = getAirportDetails(segment.EndPoint);
                                                    return (
                                                        <div className="text-xs text-gray-600 mt-0.5">
                                                            {destination.cityName}
                                                        </div>
                                                    );
                                                })()}
                                            </div>
                                        </div>

                                        {/* Cabin & Baggage info */}
                                        <div className="mt-1 pt-1 border-t border-gray-100 flex flex-wrap gap-2">
                                            {segment.Cabin && (
                                                <div className="text-xs text-gray-600 flex items-center">
                                                    <TicketIcon className="h-3 w-3 mr-1 text-purple-600" />
                                                    {segment.Cabin}
                                                </div>
                                            )}
                                            {segment.HandBaggage && (
                                                <div className="text-xs text-gray-600 flex items-center">
                                                    <CheckIcon className="h-3 w-3 mr-1 text-green-600" />
                                                    {segment.HandBaggage}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Fare details - simplified */}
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
                                <span className="font-bold text-blue-600">{flight.TotalPriceFormat}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Fixed footer */}
            <div className="sticky bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-3 mt-auto shadow-md">
                <div className="flex items-center justify-between">
                    <div>
                        <div className="text-xs text-gray-600">Tổng chi phí</div>
                        <div className="text-lg font-bold text-blue-600">{formatCurrency(flight.TotalPrice)}</div>
                    </div>
                    <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium text-sm flex items-center">
                        <span>Đặt vé</span>
                        <ArrowTopRightOnSquareIcon className="h-4 w-4 ml-1" />
                    </button>
                </div>
            </div>
        </div>
    );    // Render either SlideUpModal for mobile or CenterModal for desktop
    return isMobileView ? (
        <SlideUpModal
            isOpen={isOpen}
            onClose={onClose}
            title="Chi tiết chuyến bay"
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
            title="Chi tiết chuyến bay"
            width="large"
            showCloseButton={true}
        >
            {renderFlightContent()}
        </CenterModal>
    );
};

export default FlightPreviewModal;
