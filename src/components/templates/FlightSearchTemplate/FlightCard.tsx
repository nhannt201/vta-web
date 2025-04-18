'use client';
import React from 'react';
import Image from 'next/image';
import { formatCurrency } from '@/utils/formatCurrency';
import {
    PaperAirplaneIcon,
    ClockIcon,
    ArrowLongRightIcon,
    GlobeAsiaAustraliaIcon,
    ArrowPathIcon
} from '@heroicons/react/24/outline';
import { FlightContent, DomesticFlightContent, InternationalFlightContent } from '@/types/flight';
import {
    formatTime,
    getAirlineName,
    getLocationName,
    formatDuration,
    getAirlineLogo,
    isInternationalFlight
} from './utils/flightUtils';
import FlightBookingModal from './FlightBookingModal';
import { useSearchParams } from 'next/navigation';
import { parseFlightSearchParams } from '@/utils/flightParamsUtils';
import { useFlightBookingStore } from '@/store/useFlightBookingStore';
import { useShallow } from 'zustand/shallow';
import _get from 'lodash/get';
import _isEmpty from 'lodash/isEmpty';

interface FlightCardProps {
    flight: FlightContent;
    onQuickView: (flight: FlightContent) => void;
    onSelect?: (flight: FlightContent) => void;
}

const FlightCard: React.FC<FlightCardProps> = ({
    flight,
    onQuickView,
    onSelect,
}) => {

    const urlSearchParams = useSearchParams();

    const { origin: originFromUrl, returnDate: returnDate } = parseFlightSearchParams(urlSearchParams);

    const {
        geoCodeList,
        airlines,
        departFlight,
        returnFlight,
        setDepartFlight,
        setReturnFlight,
        initializePassengers,
        loadBaggageOptions
    } = useFlightBookingStore(useShallow(state => ({
        geoCodeList: state.geoCodeList,
        airlines: state.listAirline,
        departFlight: state.departFlight,
        returnFlight: state.returnFlight,
        setDepartFlight: state.setDepartFlight,
        setReturnFlight: state.setReturnFlight,
        initializePassengers: state.initializePassengers,
        loadBaggageOptions: state.loadBaggageOptions
    })));

    // Kiểm tra xem flight có phải là InternationalFlightContent hay không
    const isInterFlight = isInternationalFlight(flight);    // Lấy các thông tin chuyến bay dựa trên kiểu dữ liệu
    const getFlightProperty = (property: string): any => {
        if (isInterFlight) {
            const interFlight = flight as InternationalFlightContent;
            switch (property) {
                case 'startPoint': return _get(interFlight, 'ListFlight[0].StartPoint', '');
                case 'endPoint': return _get(interFlight, 'ListFlight[0].EndPoint', '');
                case 'startDate': return _get(interFlight, 'ListFlight[0].StartDate', '');
                case 'endDate': return _get(interFlight, 'ListFlight[0].EndDate', '');
                case 'startTime': return _get(interFlight, 'ListFlight[0].StartTime', '');
                case 'endTime': return _get(interFlight, 'ListFlight[0].EndTime', '');
                case 'flightNumber': return _get(interFlight, 'ListFlight[0].FlightNumber', '');
                case 'duration': {
                    // Sử dụng Duration của flight segment nếu có
                    const segmentDuration = _get(interFlight, 'ListFlight[0].Duration');
                    const formatDuration = _get(interFlight, 'ListFlight[0].DurationFormat');

                    // Ưu tiên DurationFormat từ segment, sau đó đến Duration, cuối cùng là TotalDurationFormat
                    return formatDuration || segmentDuration || interFlight.TotalDurationFormat || '';
                }
                case 'listSegment': return _get(interFlight, 'ListFlight[0].ListSegment', []);
                case 'id': return interFlight.Id;
                case 'price': {
                    // Nếu có thông tin giá trên segment, sử dụng nó
                    const originalFlightId = interFlight.Session ?
                        interFlight.Session.split('_orig:').pop() : null;

                    // Nếu đây là chuyến bay đã được phẳng hóa, giá có thể đã được tính lại
                    if (interFlight.Session && interFlight.Session.includes('_orig:')) {
                        // Thường thì giá vé sẽ được tính dựa trên số lượng hành khách
                        const totalAdult = interFlight.Adt || 1;
                        const totalChild = interFlight.Chd || 0;
                        const totalInfant = interFlight.Inf || 0;

                        // Tính giá mỗi segment (giá vé người lớn + trẻ em + em bé)
                        const adultPrice = _get(interFlight, 'FareAdt', 0) * totalAdult;
                        const childPrice = _get(interFlight, 'FareChd', 0) * totalChild;
                        const infantPrice = _get(interFlight, 'FareInf', 0) * totalInfant;

                        // Tính thuế phí cho mỗi loại hành khách
                        const adultTax = _get(interFlight, 'TotalFeeTaxAdt', 0) * totalAdult;
                        const childTax = _get(interFlight, 'TotalFeeTaxChd', 0) * totalChild;
                        const infantTax = _get(interFlight, 'TotalFeeTaxInf', 0) * totalInfant;

                        // Tổng giá = giá vé + thuế phí
                        return adultPrice + childPrice + infantPrice + adultTax + childTax + infantTax;
                    }

                    // Trường hợp mặc định, sử dụng TotalPrice
                    return interFlight.TotalPrice;
                }
                case 'priceFormat': {
                    // Nếu chuyến bay đã được phẳng hóa, format lại giá
                    if (interFlight.Session && interFlight.Session.includes('_orig:')) {
                        const price = getFlightProperty('price');
                        return formatCurrency(price);
                    }
                    return interFlight.TotalPriceFormat;
                }
            }
        } else {
            const domFlight = flight as DomesticFlightContent;
            switch (property) {
                case 'startPoint': return domFlight.StartPoint;
                case 'endPoint': return domFlight.EndPoint;
                case 'startDate': return domFlight.StartDate;
                case 'endDate': return domFlight.EndDate;
                case 'startTime': return domFlight.StartTime;
                case 'endTime': return domFlight.EndTime;
                case 'flightNumber': return domFlight.FlightNumber;
                case 'duration': return domFlight.DurationFormat;
                case 'listSegment': return domFlight.ListSegment;
                case 'id': return domFlight.Id;
                case 'price': return domFlight.TotalPrice;
                case 'priceFormat': return domFlight.TotalPriceFormat;
            }
        }
        return '';
    };

    // Calculate stop count based on flight type
    const stopCount = isInterFlight
        ? (flight as InternationalFlightContent).ListFlight?.[0]?.StopNum || 0
        : ((flight as DomesticFlightContent).ListSegment?.length > 1 ? (flight as DomesticFlightContent).ListSegment.length - 1 : 0);

    // Kiểm tra returnDate có giá trị hợp lệ không (không rỗng)
    const hasValidReturnDate = returnDate && returnDate.trim() !== '';

    // Kiểm tra xem đây là chuyến đi hay về dựa trên điểm khởi hành
    const isOutbound = getFlightProperty('startPoint') === originFromUrl;
    const showMark = hasValidReturnDate; // Chỉ hiển thị mark khi có returnDate hợp lệ

    // Check if this flight is selected as depart or return flight
    const isSelected = isOutbound
        ? departFlight === flight  // Compare flight objects directly
        : returnFlight === flight;

    const [isBookingModalOpen, setIsBookingModalOpen] = React.useState(false);
    return (
        <>
            <div className={`bg-white rounded-xl p-5 shadow-md border ${isSelected ? 'border-blue-500 ring-2 ring-blue-200' : 'border-gray-200'} hover:shadow-lg transition-shadow duration-300 relative overflow-hidden`}>
                {/* Flight Type Badge - Chỉ hiển thị khi có returnDate hợp lệ */}
                {showMark && (
                    <div className="absolute top-0 left-0">
                        <div className={`px-3 py-1 text-white text-xs font-medium rounded-br-lg ${isOutbound ? 'bg-blue-600' : 'bg-orange-500'}`}>
                            {isOutbound ? 'Chuyến đi' : 'Chuyến về'}
                        </div>
                    </div>
                )}

                {/* International Flight Badge */}
                {isInterFlight && (
                    <div className="absolute top-0 right-0">
                        <div className="px-3 py-1 bg-purple-600 text-white text-xs font-medium rounded-bl-lg flex items-center">
                            <GlobeAsiaAustraliaIcon className="h-3 w-3 mr-1" />
                            Quốc tế
                        </div>
                    </div>
                )}

                <div className="flex flex-col md:flex-row items-stretch mt-8 md:mt-0">
                    {/* Airline info */}
                    <div className="flex flex-row md:flex-col items-center justify-center md:w-40 border-b md:border-b-0 md:border-r border-gray-200 pb-4 md:pb-0 md:pr-4">
                        <div className="relative h-16 w-16 flex items-center justify-center shrink-0 mr-3 md:mr-0 md:mb-3">
                            {getAirlineLogo(flight, airlines) ? (
                                <Image
                                    src={`https://plugin.datacom.vn/Resources/Images/Airline/${getAirlineLogo(flight, airlines)}`}
                                    alt={getAirlineName(flight, airlines)}
                                    width={56}
                                    height={56}
                                    style={{ height: '1.5rem', width: 'auto' }}
                                    className="h-14 w-auto object-contain"
                                />
                            ) : (
                                <div className="h-14 w-14 bg-gray-200 rounded-full flex items-center justify-center">
                                    <PaperAirplaneIcon className="h-8 w-8 text-gray-500" />
                                </div>
                            )}
                        </div>
                        <div className="flex flex-col md:items-center">
                            <div className="font-medium text-base md:text-center">{getAirlineName(flight, airlines)}</div>
                            {isInterFlight && getFlightProperty('flightNumber') && (
                                <div className="text-xs text-gray-500 md:text-center">
                                    {getFlightProperty('flightNumber').split(',').join(', ')}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Flight details with improved visualization */}
                    <div className="flex-grow py-4 md:py-0 md:px-4">
                        {/* Desktop view */}
                        <div className="hidden md:flex items-center justify-between h-full">
                            {/* Departure */}
                            <div className="text-center">
                                <div className="font-medium text-sm mt-1">
                                    {getLocationName(flight, geoCodeList)}
                                    {isInterFlight && (
                                        <div className="text-xs text-gray-500 font-normal mt-0.5">
                                            {getFlightProperty('startPoint')}
                                        </div>
                                    )}
                                </div>
                                <div className="text-2xl font-bold text-blue-700">
                                    {formatTime(getFlightProperty('startTime'))}
                                </div>
                                <div className="text-xs text-gray-500">{getFlightProperty('startDate')}</div>
                            </div>

                            {/* Flight path visualization */}
                            <div className="flex-1 mx-4 my-0">
                                {/* Duration indicator */}
                                <div className="flex justify-center mb-2 items-center">
                                    <div className="bg-white px-3 py-1 rounded-full border border-blue-200 shadow-sm text-blue-700 text-xs flex items-center whitespace-nowrap min-w-0">
                                        <ClockIcon className="h-3 w-3 mr-1 flex-shrink-0" />
                                        <span className="font-medium truncate">
                                            {formatDuration(getFlightProperty('duration'), getFlightProperty('listSegment'))}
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
                                    {stopCount > 0 && (
                                        isInterFlight && (flight as InternationalFlightContent).ListFlight && (flight as InternationalFlightContent).ListFlight[0]?.ListSegment ?
                                            // For international flights, show stops based on segments
                                            (flight as InternationalFlightContent).ListFlight[0].ListSegment.slice(0, -1).map((segment, i) => (
                                                <div
                                                    className="absolute flex flex-col items-center"
                                                    style={{ left: `${((i + 1) / (flight as InternationalFlightContent).ListFlight![0].ListSegment.length) * 100}%` }}
                                                    key={i}
                                                >
                                                    <div className="w-2 h-2 bg-amber-500 rounded-full z-10"></div>
                                                </div>
                                            )) :
                                            // For domestic flights, use the existing approach
                                            Array(stopCount).fill(0).map((_, i) => (
                                                <div
                                                    className="absolute flex flex-col items-center"
                                                    style={{ left: `${((i + 1) / (stopCount + 1)) * 100}%` }}
                                                    key={i}
                                                >
                                                    <div className="w-2 h-2 bg-blue-600 rounded-full z-10"></div>
                                                </div>
                                            ))
                                    )}
                                </div>

                                {/* Flight type */}
                                <div className="flex justify-center mt-2">
                                    {stopCount === 0 ? (
                                        <div className="text-xs text-gray-600">Bay thẳng</div>
                                    ) : isInterFlight ? (
                                        <div className="text-xs text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full flex items-center">
                                            <ArrowPathIcon className="h-3 w-3 mr-1" />
                                            {stopCount} điểm dừng
                                        </div>
                                    ) : (
                                        <div className="text-xs text-gray-600">{stopCount} điểm dừng</div>
                                    )}
                                </div>

                                {/* Layover information - only for international flights */}
                                {isInterFlight && (flight as InternationalFlightContent).ListFlight &&
                                    (flight as InternationalFlightContent).ListFlight[0]?.ListSegment &&
                                    (flight as InternationalFlightContent).ListFlight[0].ListSegment.length > 1 && (
                                        <div className="flex justify-center mt-1 gap-2 flex-wrap">
                                            {(flight as InternationalFlightContent).ListFlight[0].ListSegment.slice(0, -1).map((segment, idx) => (
                                                <div key={idx} className="text-xs text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded">
                                                    {segment.EndPoint} · {segment.Duration}
                                                </div>
                                            ))}
                                        </div>
                                    )}
                            </div>

                            {/* Arrival */}
                            <div className="text-center">
                                <div className="font-medium text-sm mt-1">
                                    {getLocationName(flight, geoCodeList, true)}
                                    {isInterFlight && (
                                        <div className="text-xs text-gray-500 font-normal mt-0.5">
                                            {getFlightProperty('endPoint')}
                                        </div>
                                    )}
                                </div>
                                <div className="text-2xl font-bold text-blue-700">
                                    {formatTime(getFlightProperty('endTime'))}
                                </div>
                                <div className="text-xs text-gray-500">{getFlightProperty('endDate')}</div>
                            </div>
                        </div>

                        {/* Mobile view - optimized for small screens */}
                        <div className="flex md:hidden flex-col h-full w-full">
                            {/* Times and locations - stacked layout to show full text */}
                            <div className="flex justify-between items-start mb-3">
                                {/* Departure */}
                                <div className="text-left w-[45%]">
                                    <div className="text-sm font-medium text-gray-700 break-words hyphens-auto">
                                        {getLocationName(flight, geoCodeList, false)}
                                    </div>
                                    {isInterFlight && (
                                        <div className="text-xs text-gray-500 mb-1">
                                            {getFlightProperty('startPoint')}
                                        </div>
                                    )}
                                    <div className="text-xl font-bold text-gray-800">
                                        {formatTime(getFlightProperty('startTime'))}
                                    </div>
                                    <div className="text-xs text-gray-500">{getFlightProperty('startDate')}</div>
                                </div>

                                <div className="flex flex-col items-center justify-center">
                                    <ArrowLongRightIcon className="h-4 w-4 text-blue-600" />
                                </div>

                                {/* Arrival */}
                                <div className="text-right w-[45%]">
                                    <div className="text-sm font-medium text-gray-700 break-words hyphens-auto">
                                        {getLocationName(flight, geoCodeList, true)}
                                    </div>
                                    {isInterFlight && (
                                        <div className="text-xs text-gray-500 mb-1">
                                            {getFlightProperty('endPoint')}
                                        </div>
                                    )}
                                    <div className="text-xl font-bold text-gray-800">
                                        {formatTime(getFlightProperty('endTime'))}
                                    </div>
                                    <div className="text-xs text-gray-500">{getFlightProperty('endDate')}</div>
                                </div>
                            </div>

                            {/* Flight path visualization - mobile */}
                            <div className="w-full px-1">
                                <div className="relative h-6">
                                    {/* Path line */}
                                    <div className="h-0.5 bg-gray-200 w-full absolute top-1/2 -mt-px"></div>
                                    <div className="h-0.5 bg-blue-500 w-full absolute top-1/2 -mt-px z-10"></div>

                                    {/* Start dot */}
                                    <div className="absolute left-0 top-1/2 transform -translate-y-1/2 w-3 h-3 bg-blue-600 rounded-full z-20"></div>

                                    {/* Stop dots */}
                                    {stopCount > 0 && Array(stopCount).fill(0).map((_, i) => (
                                        <div
                                            key={i}
                                            className="absolute top-1/2 transform -translate-y-1/2 w-3 h-3 bg-blue-600 rounded-full z-20"
                                            style={{ left: `${((i + 1) / (stopCount + 1)) * 100}%` }}
                                        ></div>
                                    ))}

                                    {/* End dot */}
                                    <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-3 h-3 bg-blue-600 rounded-full z-20"></div>

                                    {/* Right arrow */}
                                    <ArrowLongRightIcon className="absolute text-blue-600 h-4 w-4 right-1 top-1/2 transform -translate-y-1/2 z-30" />
                                </div>

                                {/* Flight type badge */}
                                <div className="flex justify-center mt-1">
                                    {stopCount === 0 ? (
                                        <div className="text-xs bg-gray-100 text-gray-700 font-medium px-2 py-0.5 rounded-full flex items-center">
                                            Bay thẳng
                                        </div>
                                    ) : (
                                        <div className="text-xs bg-amber-50 text-amber-700 font-medium px-2 py-0.5 rounded-full flex items-center">
                                            <span className="w-2 h-2 bg-amber-500 rounded-full mr-1"></span>
                                            {stopCount} điểm dừng ({formatDuration(getFlightProperty('duration'), getFlightProperty('listSegment'))})
                                        </div>
                                    )}
                                </div>

                                {/* Layover information - only for international flights mobile view */}
                                {isInterFlight && (flight as InternationalFlightContent).ListFlight &&
                                    (flight as InternationalFlightContent).ListFlight[0]?.ListSegment &&
                                    (flight as InternationalFlightContent).ListFlight[0].ListSegment.length > 1 && (
                                        <div className="flex justify-center mt-1 gap-1 flex-wrap">
                                            {(flight as InternationalFlightContent).ListFlight[0].ListSegment.slice(0, -1).map((segment, idx) => (
                                                <div key={idx} className="text-xs text-gray-600 bg-gray-50 px-1.5 py-0.5 rounded text-center">
                                                    {segment.EndPoint} · {segment.Duration}
                                                </div>
                                            ))}
                                        </div>
                                    )}
                            </div>
                        </div>
                    </div>

                    {/* Price & Buttons */}
                    <div className="flex flex-col md:flex-col items-start border-t md:border-t-0 md:border-l border-gray-200 pt-4 md:pt-0 md:pl-4 md:w-44">
                        {/* Mobile: Price & buttons stacked on very small screens, side by side on larger mobile */}
                        <div className="flex flex-col xs:flex-row w-full justify-between items-start xs:items-center">                            <div className="flex flex-col items-start md:items-center mb-3 xs:mb-0">
                            <div className="text-xs text-gray-500 md:text-center">Giá vé</div>
                            <div className="text-xl md:text-2xl font-bold text-blue-600">
                                {getFlightProperty('priceFormat') || formatCurrency(getFlightProperty('price'))}
                            </div>
                            <div className="text-xs text-gray-500">{flight.Currency}</div>
                        </div>
                            <div className="flex flex-row xs:flex-row md:flex-col gap-2 w-full xs:w-auto md:w-full mt-2 xs:mt-0">
                                <button
                                    onClick={() => onQuickView(flight)}
                                    className="cursor-pointer bg-white text-blue-600 border border-blue-600 py-1.5 md:py-2 px-3 rounded-lg hover:bg-blue-50 text-xs md:text-sm font-medium flex-1 xs:flex-none"
                                >
                                    Xem chi tiết
                                </button>

                                <button
                                    onClick={() => {
                                        if (isOutbound) {
                                            // Toggle selection for outbound flight
                                            if (isSelected) {
                                                setDepartFlight(null);
                                            } else {
                                                setDepartFlight(flight);
                                                // For one-way tickets, open modal immediately
                                                if (!hasValidReturnDate) {
                                                    // Initialize passengers and load baggage options before opening the modal
                                                    setTimeout(() => {
                                                        initializePassengers();
                                                        loadBaggageOptions();
                                                        setIsBookingModalOpen(true);
                                                    }, 0);
                                                }
                                                // If this is a round-trip and we have both flights, open the modal
                                                else if (returnFlight) {
                                                    setTimeout(() => {
                                                        initializePassengers();
                                                        loadBaggageOptions();
                                                        setIsBookingModalOpen(true);
                                                    }, 0);
                                                }
                                            }
                                        } else {
                                            // Toggle selection for return flight
                                            if (isSelected) {
                                                setReturnFlight(null);
                                            } else {
                                                setReturnFlight(flight);
                                                // If we have a depart flight, open the booking modal
                                                if (departFlight) {
                                                    setTimeout(() => {
                                                        initializePassengers();
                                                        loadBaggageOptions();
                                                        setIsBookingModalOpen(true);
                                                    }, 0);
                                                }
                                            }
                                        }

                                        // If props.onSelect is provided, also call it
                                        if (onSelect) {
                                            onSelect(flight);
                                        }
                                    }}
                                    className={`cursor-pointer py-1.5 md:py-2 px-4 rounded-lg text-xs md:text-sm font-medium flex-1 xs:flex-none transition-colors duration-200
                                        ${isSelected
                                            ? 'bg-green-600 hover:bg-green-700 text-white'
                                            : 'bg-blue-600 hover:bg-blue-700 text-white'}`}
                                >
                                    {isSelected ? 'Đã chọn' : 'Chọn'}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Flight Booking Modal - mở cho cả chuyến bay một chiều và khứ hồi */}
            <FlightBookingModal
                isOpen={isBookingModalOpen}
                onClose={() => {
                    setIsBookingModalOpen(false);
                }}
            />
        </>
    );
};

export default FlightCard;