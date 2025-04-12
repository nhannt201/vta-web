'use client';
import React from 'react';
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
import airlineImageMap from './utils/airlineLogoMap';
import {
    getAirlineName,
    getAirlineLogo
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
    if (!flight) return null;

    // Helper function to get airport details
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

    return (
        <CenterModal
            isOpen={isOpen}
            onClose={onClose}
            title="Chi tiết chuyến bay"
            width="large"
            showCloseButton={true}
        >
            {isOpen && (
                <div className="flex flex-col">
                    {/* Content area - Compact layout */}
                    <div className="p-4">
                        {/* Flight summary */}
                        <div className="flex flex-col md:flex-row justify-between items-start mb-4 pb-4 border-b border-gray-200">
                            <div className="flex items-center mb-4 md:mb-0">
                                {getAirlineLogo(flight.Airline, airlineImageMap) ? (
                                    <div className="mr-3 p-2 bg-gray-50 rounded-lg border border-gray-100 flex items-center justify-center">
                                        <img
                                            src={`/images/airlines/${getAirlineLogo(flight.Airline, airlineImageMap)}`}
                                            alt={getAirlineName(flight.Airline, airlines)}
                                            className="h-10 w-auto object-contain"
                                        />
                                    </div>
                                ) : (
                                    <div className="h-12 w-12 bg-gray-100 rounded-lg flex items-center justify-center mr-3 border border-gray-200">
                                        <PaperAirplaneIcon className="h-5 w-5 text-gray-500" />
                                    </div>
                                )}
                                <div>
                                    <h3 className="font-bold text-lg">{getAirlineName(flight.Airline, airlines)}</h3>
                                    <p className="text-sm text-gray-600">{flight.FlightNumber}</p>

                                    {/* Compact baggage info */}
                                    {flight.ListSegment && flight.ListSegment.length > 0 && (
                                        <div className="flex items-center space-x-2 mt-1">
                                            <div className="flex items-center text-xs bg-green-50 text-green-700 px-2 py-0.5 rounded-full">
                                                <CheckIcon className="h-3 w-3 mr-1" />
                                                <span>Xách tay: {extractBaggageWeight(flight.ListSegment[0].HandBaggage)}</span>
                                            </div>
                                            <div className="flex items-center text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full">
                                                <BriefcaseIcon className="h-3 w-3 mr-1" />
                                                <span>Ký gửi: {extractBaggageWeight(flight.ListSegment[0].AllowanceBaggage)}</span>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                            <div className="text-right bg-blue-50 p-3 rounded-lg border border-blue-100">
                                <div className="text-sm text-blue-700 font-medium mb-1 flex items-center justify-end">
                                    <CurrencyDollarIcon className="h-4 w-4 mr-1" />
                                    Tổng chi phí
                                </div>
                                <div className="text-2xl font-bold text-blue-600">
                                    {formatCurrency(flight.TotalPrice)}
                                </div>
                                <div className="text-xs text-blue-500">{flight.Currency}</div>
                            </div>
                        </div>

                        {/* Flight journey diagram */}
                        <div className="mb-4 bg-blue-50 p-4 rounded-lg">
                            <div className="flex flex-col md:flex-row items-center justify-between">
                                {/* Origin */}
                                <div className="text-center mb-3 md:mb-0">
                                    <div className="text-sm text-gray-500">{flight.StartDate}</div>
                                    <div className="text-2xl font-bold text-blue-700 mt-1">{flight.StartTime}</div>
                                    {(() => {
                                        const origin = getAirportDetails(flight.StartPoint);
                                        return (
                                            <>
                                                <div className="font-semibold mt-1">{origin.cityName}</div>
                                                <div className="text-sm text-gray-600">{origin.airportName}</div>
                                            </>
                                        );
                                    })()}
                                </div>

                                {/* Flight path visualization - Redesigned for better layout */}
                                <div className="flex-1 mx-4 my-3 md:my-0 relative">
                                    {/* Flight info indicators at the top with flight type first */}
                                    <div className="flex justify-center mb-4 gap-2 items-center">
                                        {/* Flight type indicator (now positioned first) */}
                                        <div className="bg-white px-4 py-1.5 rounded-full border border-blue-200 shadow-sm text-blue-700 text-sm flex items-center">
                                            <PaperAirplaneIcon className="h-4 w-4 mr-1.5 -rotate-45" />
                                            <span className="font-medium">
                                                {!flight.ListSegment || flight.ListSegment.length === 1
                                                    ? 'Bay thẳng'
                                                    : `${flight.ListSegment.length - 1} điểm dừng`}
                                            </span>
                                        </div>

                                        {/* Time duration indicator (now second) */}
                                        <div className="bg-white px-4 py-1.5 rounded-full border border-blue-200 shadow-sm text-blue-700 text-sm flex items-center">
                                            <ClockIcon className="h-4 w-4 mr-1.5" />
                                            <span className="font-medium">{flight.DurationFormat}</span>
                                        </div>
                                    </div>

                                    {/* Path visualization with endpoints */}
                                    <div className="relative h-8 flex items-center">
                                        {/* Path line */}
                                        <div className="h-0.5 bg-blue-100 w-full absolute"></div>
                                        <div className="h-0.5 bg-blue-500 w-full absolute" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0% 100%)' }}></div>

                                        {/* Start endpoint */}
                                        <div className="absolute left-0 flex flex-col items-center">
                                            <div className="w-3 h-3 bg-blue-600 rounded-full z-10 mb-1"></div>
                                            <div className="text-xs font-medium text-blue-700 whitespace-nowrap">
                                                {flight.StartPoint}
                                            </div>
                                        </div>

                                        {/* End endpoint */}
                                        <div className="absolute right-0 flex flex-col items-center">
                                            <div className="w-3 h-3 bg-blue-600 rounded-full z-10 mb-1"></div>
                                            <div className="text-xs font-medium text-blue-700 whitespace-nowrap">
                                                {flight.EndPoint}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Destination */}
                                <div className="text-center">
                                    <div className="text-sm text-gray-500">{flight.EndDate}</div>
                                    <div className="text-2xl font-bold text-blue-700 mt-1">{flight.EndTime}</div>
                                    {(() => {
                                        const destination = getAirportDetails(flight.EndPoint);
                                        return (
                                            <>
                                                <div className="font-semibold mt-1">{destination.cityName}</div>
                                                <div className="text-sm text-gray-600">{destination.airportName}</div>
                                            </>
                                        );
                                    })()}
                                </div>
                            </div>

                            {/* Aircraft display */}
                            {flight.ListSegment && flight.ListSegment.length > 0 && flight.ListSegment[0].Plane && (
                                <div className="flex flex-wrap items-center justify-center mt-3 pt-2 border-t border-blue-200 gap-4">
                                    <div className="text-sm text-gray-600 flex items-center">
                                        <PaperAirplaneIcon className="h-4 w-4 mr-1 text-blue-600" />
                                        {(() => {
                                            const aircraft = getAircraftDetails(flight.ListSegment[0].Plane);
                                            return (
                                                <span>
                                                    {aircraft.manufacturer} {aircraft.model}
                                                </span>
                                            );
                                        })()}
                                    </div>

                                    {flight.ListSegment[0].Class && (
                                        <div className="text-sm text-gray-600 flex items-center">
                                            <TicketIcon className="h-4 w-4 mr-1 text-blue-600" />
                                            {flight.ListSegment[0].Class} - {flight.ListSegment[0].Cabin}
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* Flight segments */}
                        {flight.ListSegment.length > 1 && (
                            <div className="mb-4">
                                <h3 className="font-medium text-base mb-3 text-gray-800 flex items-center">
                                    <CalendarDaysIcon className="h-5 w-5 mr-2 text-blue-600" />
                                    Chi tiết chặng bay
                                </h3>

                                <div className="space-y-3">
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
                                                            <div className="p-1 bg-white rounded-md shadow-sm mr-2">
                                                                <img
                                                                    src={`/images/airlines/${getAirlineLogo(segment.Airline, airlineImageMap)}`}
                                                                    alt={getAirlineName(segment.Airline, airlines)}
                                                                    className="h-6 w-auto object-contain"
                                                                />
                                                            </div>
                                                        ) : (
                                                            <div className="h-7 w-7 bg-white rounded-md flex items-center justify-center mr-2 shadow-sm">
                                                                <PaperAirplaneIcon className="h-3.5 w-3.5 text-gray-500" />
                                                            </div>
                                                        )}
                                                        <div className="font-medium text-sm text-gray-900">
                                                            {getAirlineName(segment.Airline, airlines)} {segment.FlightNumber}
                                                        </div>
                                                    </div>
                                                    <div className="text-xs text-gray-600 flex items-center">
                                                        <ClockIcon className="h-3.5 w-3.5 mr-1 text-blue-600" />
                                                        {segment.Duration}
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Segment body */}
                                            <div className="p-2">
                                                <div className="grid grid-cols-12 gap-2">
                                                    <div className="col-span-5">
                                                        <div className="text-xs font-medium text-gray-500">Khởi hành</div>
                                                        <div className="font-bold text-sm text-gray-900 mt-1">
                                                            {segment.StartTime}, {segment.StartDate}
                                                        </div>
                                                        {(() => {
                                                            const origin = getAirportDetails(segment.StartPoint);
                                                            return (
                                                                <div className="text-xs text-gray-600 mt-0.5">
                                                                    {origin.airportName}, {origin.cityName}
                                                                </div>
                                                            );
                                                        })()}
                                                    </div>
                                                    <div className="col-span-5">
                                                        <div className="text-xs font-medium text-gray-500">Đến</div>
                                                        <div className="font-bold text-sm text-gray-900 mt-1">
                                                            {segment.EndTime}, {segment.EndDate}
                                                        </div>
                                                        {(() => {
                                                            const destination = getAirportDetails(segment.EndPoint);
                                                            return (
                                                                <div className="text-xs text-gray-600 mt-0.5">
                                                                    {destination.airportName}, {destination.cityName}
                                                                </div>
                                                            );
                                                        })()}
                                                    </div>
                                                    <div className="col-span-2">
                                                        <div className="text-xs font-medium text-gray-500 mb-1">Máy bay</div>
                                                        <div className="text-xs text-gray-600">
                                                            {(() => {
                                                                const aircraft = getAircraftDetails(segment.Plane);
                                                                // Just show manufacturer or model, whichever is shorter
                                                                return aircraft.model.length < aircraft.manufacturer.length
                                                                    ? aircraft.model
                                                                    : aircraft.manufacturer;
                                                            })()}
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Fare details */}
                        <div className="mb-4">
                            <h3 className="font-medium text-base mb-3 text-gray-800 flex items-center">
                                <CurrencyDollarIcon className="h-5 w-5 mr-2 text-blue-600" />
                                Chi tiết giá vé
                            </h3>

                            <div className="grid md:grid-cols-2 gap-3">
                                <div className="bg-gray-50 p-3 rounded-lg">
                                    <table className="w-full text-sm">
                                        <tbody>
                                            <tr>
                                                <td className="py-1 text-gray-600">Người lớn x {flight.Adt}</td>
                                                <td className="py-1 text-right font-medium">{flight.FareAdtFormat} VND</td>
                                            </tr>
                                            {flight.Chd > 0 && (
                                                <tr>
                                                    <td className="py-1 text-gray-600">Trẻ em x {flight.Chd}</td>
                                                    <td className="py-1 text-right font-medium">{flight.FareChdFormat} VND</td>
                                                </tr>
                                            )}
                                            {flight.Inf > 0 && (
                                                <tr>
                                                    <td className="py-1 text-gray-600">Em bé x {flight.Inf}</td>
                                                    <td className="py-1 text-right font-medium">{flight.FareInfFormat} VND</td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                                <div className="bg-gray-50 p-3 rounded-lg">
                                    <table className="w-full text-sm">
                                        <tbody>
                                            <tr>
                                                <td className="py-1 text-gray-600">Thuế & phí</td>
                                                <td className="py-1 text-right font-medium">{flight.TotalFeeTaxAdtFormat} VND</td>
                                            </tr>
                                            <tr className="border-t border-gray-200">
                                                <td className="py-2 text-gray-800 font-medium">Tổng cộng</td>
                                                <td className="py-2 text-right font-bold text-blue-600">{flight.TotalPriceFormat} VND</td>
                                            </tr>
                                        </tbody>
                                    </table>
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
                            <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center">
                                <span>Đặt vé</span>
                                <ArrowTopRightOnSquareIcon className="h-4 w-4 ml-2" />
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </CenterModal>
    );
};

export default FlightPreviewModal;
