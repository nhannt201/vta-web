import React from 'react';
import Image from 'next/image';
import { FlightContent, DomesticFlightContent, InternationalFlightContent, Flight } from '@/types/flight';
import {
    BriefcaseIcon,
    ClockIcon,
    PaperAirplaneIcon,
    ArrowPathIcon,
} from '@heroicons/react/24/outline';
import { XMarkIcon } from '@heroicons/react/24/solid';
import { getAirlineName, isInternationalFlight, getAirlineLogo } from '../utils/flightUtils';
import { useFlightBookingStore } from '@/store/useFlightBookingStore';
import { useShallow } from 'zustand/shallow';
import * as internationalFlightUtils from '../utils/internationalFlightUtils';
import * as domesticFlightUtils from '../utils/domesticFlightUtils';

interface UnifiedFlightPreviewProps {
    flight: FlightContent;
    showBaggageInfo?: boolean;
    flightType?: 'outbound' | 'return';
    showPriceInfo?: boolean;
}

const UnifiedFlightPreview: React.FC<UnifiedFlightPreviewProps> = ({
    flight,
    showBaggageInfo = true,
    flightType = 'outbound',
    showPriceInfo = true
}) => {
    const { geoCodeList, airlines, listAircraft, selectedDepartFlightItem, selectedReturnFlightItem } = useFlightBookingStore(useShallow(state => ({
        geoCodeList: state.geoCodeList,
        airlines: state.listAirline,
        listAircraft: state.listAircraft,
        selectedDepartFlightItem: state.selectedDepartFlightItem,
        selectedReturnFlightItem: state.selectedReturnFlightItem
    })));

    if (!flight) return null;

    // Kiểm tra loại chuyến bay (international hoặc domestic)
    const isInter = isInternationalFlight(flight);

    // Get the selected flight item depending on flightType
    const selectedFlightItem = flightType === 'outbound' ? selectedDepartFlightItem : selectedReturnFlightItem;

    // Helper function to get airport details - use different utils based on flight type
    const getAirportDetails = (airportCode: string) => {
        if (isInter) {
            // Use internationalFlightUtils for international flights
            return internationalFlightUtils.getAirportDetails(airportCode, geoCodeList);
        } else {
            // Use original implementation for domestic flights
            const airportInfo = geoCodeList.find(geo => geo.AirportCode === airportCode);
            return {
                airportName: airportInfo?.AirportName || airportCode,
                cityName: airportInfo?.CityName || airportCode,
                countryName: airportInfo?.CountryName || ''
            };
        }
    };

    // Define colors based on flight type
    const colors = {
        outbound: {
            badge: 'bg-blue-600',
            text: 'Chuyến đi'
        },
        return: {
            badge: 'bg-orange-500',
            text: 'Chuyến về'
        }
    };

    // For international flight, find the relevant flight from ListFlight or use the selected one
    const getRelevantFlightItem = (interFlight: InternationalFlightContent): Flight | null => {
        // If we have a selected flight item for this route, use it
        if (isInter && selectedFlightItem) {
            return selectedFlightItem;
        }

        // Otherwise use default logic
        if (!interFlight.ListFlight || interFlight.ListFlight.length === 0) return null;

        // If only one flight, return that
        if (interFlight.ListFlight.length === 1) return interFlight.ListFlight[0];

        // Otherwise, use the first flight which is typically the primary one
        return interFlight.ListFlight[0];
    };

    // Get flight information with improved handling of international flights
    const getFlightInfo = () => {
        if (isInter) {
            const interFlight = flight as InternationalFlightContent;
            const mainFlightItem = getRelevantFlightItem(interFlight);

            if (!mainFlightItem) {
                return {
                    startPoint: '',
                    endPoint: '',
                    startDate: '',
                    endDate: '',
                    startTime: '',
                    endTime: '',
                    flightNumber: '',
                    airlineCode: interFlight.PlatingCarrier || '',
                    duration: interFlight.TotalDurationFormat || '',
                    mainFlightItem: null
                };
            }

            // For international flights, use the internationalFlightUtils.formatDuration function
            // This matches how duration is formatted in the InternationalFlightCard component
            const duration = mainFlightItem.DurationFormat || String(mainFlightItem.Duration) || '';
            const formattedDuration = internationalFlightUtils.formatDuration(
                duration,
                mainFlightItem.ListSegment
            );

            return {
                startPoint: mainFlightItem.StartPoint || '',
                endPoint: mainFlightItem.EndPoint || '',
                startDate: mainFlightItem.StartDate || '',
                endDate: mainFlightItem.EndDate || '',
                startTime: mainFlightItem.StartTime || interFlight.MinStartTime || '',
                endTime: mainFlightItem.EndTime || interFlight.MinEndTime || '',
                flightNumber: mainFlightItem.FlightNumber || '',
                airlineCode: mainFlightItem.Airline || '',
                duration: formattedDuration, // Use the correctly formatted duration
                mainFlightItem
            };
        } else {
            const domFlight = flight as DomesticFlightContent;
            const duration = domFlight.DurationFormat;
            const segments = domFlight.ListSegment || [];
            const formattedDuration = domesticFlightUtils.formatDuration(duration, segments);
            return {
                startPoint: domFlight.StartPoint || '',
                endPoint: domFlight.EndPoint || '',
                startDate: domFlight.StartDate || '',
                endDate: domFlight.EndDate || '',
                startTime: domFlight.StartTime || '',
                endTime: domFlight.EndTime || '',
                flightNumber: domFlight.FlightNumber || '',
                airlineCode: domFlight.Airline || '',
                duration: formattedDuration, // Use the correctly formatted duration
                mainFlightItem: null
            };
        }
    };

    // Create connections similar to how InternationalFlightCard does it - only for international flights
    const createConnections = (flightItem: Flight) => {
        if (!flightItem.ListSegment || flightItem.ListSegment.length <= 1) return [];

        const connections = [];
        for (let i = 0; i < flightItem.ListSegment.length - 1; i++) {
            const currentSegment = flightItem.ListSegment[i];
            const nextSegment = flightItem.ListSegment[i + 1];

            // Calculate layover time
            const currentEnd = new Date(`${currentSegment.EndDate.split('-').reverse().join('-')}T${currentSegment.EndTime}:00`);
            const nextStart = new Date(`${nextSegment.StartDate.split('-').reverse().join('-')}T${nextSegment.StartTime}:00`);

            const layoverMinutes = (nextStart.getTime() - currentEnd.getTime()) / (1000 * 60);
            const layoverHours = Math.floor(layoverMinutes / 60);
            const remainingMinutes = Math.floor(layoverMinutes % 60);

            const layoverDuration = layoverHours > 0
                ? `${layoverHours}h${remainingMinutes > 0 ? remainingMinutes + 'm' : ''}`
                : `${remainingMinutes}m`;

            const airportDetails = internationalFlightUtils.getAirportDetails(currentSegment.EndPoint, geoCodeList);

            connections.push({
                airport: currentSegment.EndPoint,
                duration: layoverDuration,
                waitTime: layoverDuration,
                city: airportDetails.cityName
            });
        }

        return connections;
    };

    // Get stop count for visualizing the flight path
    const getStopCount = () => {
        if (isInter) {
            const interFlight = flight as InternationalFlightContent;
            const mainFlightItem = getRelevantFlightItem(interFlight);

            if (mainFlightItem && mainFlightItem.ListSegment) {
                return mainFlightItem.ListSegment.length > 1 ? mainFlightItem.ListSegment.length - 1 : 0;
            }

            return 0;
        }

        // For domestic, it's just segments - 1 (keep original logic)
        const domFlight = flight as DomesticFlightContent;
        return domFlight.ListSegment && domFlight.ListSegment.length > 1 ? domFlight.ListSegment.length - 1 : 0;
    };

    // Get aircraft info from segments - only for international flights
    const getAircraftInfo = (flightItem: Flight | null) => {
        if (!flightItem || !flightItem.ListSegment || flightItem.ListSegment.length === 0) return null;

        const firstSegment = flightItem.ListSegment[0];
        if (!firstSegment.Plane) return null;

        const aircraft = listAircraft.find(a => a.IATA === firstSegment.Plane);
        if (!aircraft) return { code: firstSegment.Plane };

        return {
            code: firstSegment.Plane,
            manufacturer: aircraft.Manufacturer,
            model: aircraft.Model
        };
    };

    const flightInfo = getFlightInfo();
    const stopCount = getStopCount();

    // Get connections based on flight type
    const connections = isInter && flightInfo.mainFlightItem
        ? createConnections(flightInfo.mainFlightItem)
        : [];

    // Get aircraft info for display - only for international flights
    const aircraftInfo = isInter && flightInfo.mainFlightItem
        ? getAircraftInfo(flightInfo.mainFlightItem)
        : null;

    // Get baggage info from the first segment
    const getBaggageInfo = () => {
        if (isInter) {
            const interFlight = flight as InternationalFlightContent;
            const mainFlightItem = getRelevantFlightItem(interFlight);

            if (mainFlightItem && mainFlightItem.ListSegment && mainFlightItem.ListSegment.length > 0) {
                return mainFlightItem.ListSegment[0];
            }
        } else {
            const domFlight = flight as DomesticFlightContent;
            if (domFlight.ListSegment && domFlight.ListSegment.length > 0) {
                return domFlight.ListSegment[0];
            }
        }

        return null;
    };

    const baggageInfo = getBaggageInfo();

    return (
        <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden relative">
            {/* Flight type indicator */}
            <div className="absolute top-0 right-0">
                <div className={`px-3 py-1 text-white text-xs font-medium rounded-bl-lg ${colors[flightType].badge}`}>
                    {colors[flightType].text}
                </div>
            </div>

            {/* Flight summary */}
            <div className="p-4">
                {/* Airline info - Different styling for international vs domestic */}
                <div className="flex items-center mb-3">
                    {isInter ? (
                        // International flight styling
                        <>
                            {getAirlineLogo(flightInfo.airlineCode, airlines) && (
                                <div className="bg-white p-1 rounded-md mr-2 shadow-sm">
                                    <Image
                                        src={`https://plugin.datacom.vn/Resources/Images/Airline/${getAirlineLogo(flightInfo.airlineCode, airlines)}`}
                                        alt={getAirlineName(flightInfo.airlineCode, airlines)}
                                        width={24}
                                        height={24}
                                        style={{ height: '0.5rem', width: 'auto' }}
                                        className="h-5 w-auto object-contain"
                                    />
                                </div>
                            )}
                            <div>
                                <div className="font-medium text-sm flex items-center gap-1">
                                    {getAirlineName(flightInfo.airlineCode, airlines)}
                                    {flightInfo.flightNumber && (
                                        <span className="text-xs text-gray-600 ml-1">{flightInfo.flightNumber}</span>
                                    )}
                                    {aircraftInfo && (
                                        <span className="text-xs text-blue-600 ml-1">
                                            • {aircraftInfo.model || aircraftInfo.code}
                                        </span>
                                    )}
                                </div>
                                <div className="text-xs text-gray-500">
                                    Quốc tế
                                </div>
                            </div>
                        </>
                    ) : (
                        // Domestic flight styling - keep original
                        <>
                            {getAirlineLogo(flightInfo.airlineCode, airlines) && (
                                <Image
                                    src={`https://plugin.datacom.vn/Resources/Images/Airline/${getAirlineLogo(flightInfo.airlineCode, airlines)}`}
                                    alt={getAirlineName(flightInfo.airlineCode, airlines)}
                                    width={24}
                                    height={24}
                                    style={{ height: '0.5rem', width: 'auto' }}
                                    className="h-5 w-auto mr-2 object-contain"
                                />
                            )}
                            <div>
                                <div className="font-medium text-sm">
                                    {getAirlineName(flightInfo.airlineCode, airlines)}
                                    {flightInfo.flightNumber && (
                                        <span className="text-gray-600 ml-1">{flightInfo.flightNumber}</span>
                                    )}
                                </div>
                                <div className="text-xs text-gray-500">
                                    Nội địa
                                </div>
                            </div>
                        </>
                    )}
                </div>

                {/* Flight journey */}
                <div className="flex justify-between items-center my-4">
                    {/* Origin */}
                    <div className="text-center">
                        <div className="text-xl font-bold text-blue-700">{flightInfo.startTime}</div>
                        <div className="text-xs text-gray-500">{flightInfo.startDate}</div>
                        <div className="font-medium text-sm mt-1">
                            {getAirportDetails(flightInfo.startPoint).cityName}
                        </div>
                        <div className="text-xs text-gray-600">{flightInfo.startPoint}</div>
                    </div>

                    {/* Flight path visualization - Different for international vs domestic */}
                    <div className="flex-1 mx-4 my-2 flex flex-col items-center">
                        {/* Duration indicator */}
                        <div className="flex justify-center mb-2 items-center">
                            <div className="bg-white px-3 py-1 rounded-full border border-blue-200 shadow-sm text-blue-700 text-xs flex items-center whitespace-nowrap min-w-0">
                                <ClockIcon className="h-3 w-3 mr-1 flex-shrink-0" />
                                <span className="font-medium truncate">
                                    {flightInfo.duration}
                                </span>
                            </div>
                        </div>

                        <div className="relative h-6 w-full flex items-center">
                            {/* Path line */}
                            <div className="h-0.5 bg-blue-100 w-full absolute"></div>
                            <div className="h-0.5 bg-blue-500 w-full absolute"></div>

                            {/* Start endpoint */}
                            <div className="absolute left-0 flex flex-col items-center">
                                <div className="w-2 h-2 bg-blue-600 rounded-full z-10"></div>
                            </div>

                            {/* Stop indicators - Different for international vs domestic */}
                            {stopCount > 0 && (
                                isInter ?
                                    // For international flights with stops
                                    connections.map((connection, index) => (
                                        <div
                                            key={index}
                                            className="absolute flex flex-col items-center transform -translate-x-1/2"
                                            style={{ left: `${((index + 1) / (connections.length + 1)) * 100}%` }}
                                        >
                                            <div className="w-2 h-2 bg-amber-500 rounded-full z-10"></div>
                                        </div>
                                    ))
                                    :
                                    // For domestic flights with stops - keep original logic
                                    Array(stopCount).fill(0).map((_, index) => (
                                        <div
                                            key={index}
                                            className="absolute flex flex-col items-center transform -translate-x-1/2"
                                            style={{ left: `${((index + 1) / (stopCount + 1)) * 100}%` }}
                                        >
                                            <div className="w-2 h-2 bg-blue-600 rounded-full z-10"></div>
                                        </div>
                                    ))
                            )}

                            {/* End endpoint */}
                            <div className="absolute right-0 flex flex-col items-center">
                                <div className="w-2 h-2 bg-blue-600 rounded-full z-10"></div>
                            </div>
                        </div>

                        {/* Flight type indicator - Different for international vs domestic */}
                        <div className="flex justify-center mt-2">
                            {stopCount === 0 ? (
                                <div className="text-xs text-gray-600">Bay thẳng</div>
                            ) : (
                                isInter ? (
                                    <div className="text-xs text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full flex items-center">
                                        <ArrowPathIcon className="h-3 w-3 mr-1" />
                                        {stopCount} điểm dừng
                                    </div>
                                ) : (
                                    <div className="text-xs text-gray-600 flex items-center">
                                        {stopCount} điểm dừng
                                    </div>
                                )
                            )}
                        </div>

                        {/* Connection info - only show for international flights with stops */}
                        {isInter && stopCount > 0 && connections.length > 0 && (
                            <div className="flex flex-wrap justify-center gap-1 mt-1">
                                {connections.map((connection, idx) => (
                                    <div key={idx} className="text-xs bg-amber-50 text-amber-700 px-1.5 py-0.5 rounded-full">
                                        {connection.city} ({connection.waitTime})
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Destination */}
                    <div className="text-center">
                        <div className="text-xl font-bold text-blue-700">{flightInfo.endTime}</div>
                        <div className="text-xs text-gray-500">{flightInfo.endDate}</div>
                        <div className="font-medium text-sm mt-1">
                            {getAirportDetails(flightInfo.endPoint).cityName}
                        </div>
                        <div className="text-xs text-gray-600">{flightInfo.endPoint}</div>
                    </div>
                </div>

                {/* Price summary */}

                {showPriceInfo && (
                    <div className="mt-3 pt-3 border-t border-gray-200">
                        <div className="flex justify-between items-center">
                            <div className="text-sm text-gray-600">
                                <span className="font-medium">Hành khách:</span> {flight.Adt} người lớn
                                {flight.Chd > 0 && `, ${flight.Chd} trẻ em`}
                                {flight.Inf > 0 && `, ${flight.Inf} em bé`}
                            </div>
                            <div className="text-right">
                                <div className="text-sm text-gray-600">Tổng giá:</div>
                                <div className="text-blue-600 font-bold text-lg">
                                    {flight.TotalPriceFormat}
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Baggage info */}
                {showBaggageInfo && baggageInfo && (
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
                                    <span className="text-gray-700">{baggageInfo.HandBaggage || 'Tiêu chuẩn'}</span>
                                </div>
                            </div>

                            {/* Checked baggage - only show if available */}
                            {baggageInfo.AllowanceBaggage && baggageInfo.AllowanceBaggage !== '0kg' && (
                                <div className="flex items-start">
                                    <div className="bg-blue-50 p-1.5 rounded-full mr-2">
                                        <PaperAirplaneIcon className="h-4 w-4 text-blue-500 flex-shrink-0 transform rotate-45" />
                                    </div>
                                    <div>
                                        <span className="font-medium text-gray-600">Hành lý ký gửi:</span>{' '}
                                        <span className="text-gray-700">{baggageInfo.AllowanceBaggage}</span>
                                    </div>
                                </div>
                            )}

                            {/* No checked baggage message */}
                            {(!baggageInfo.AllowanceBaggage || baggageInfo.AllowanceBaggage === '0kg') && (
                                <div className="flex items-start">
                                    <div className="bg-amber-50 p-1.5 rounded-full mr-2">
                                        <XMarkIcon className="h-4 w-4 text-amber-500 flex-shrink-0 transform" />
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

export default UnifiedFlightPreview;
