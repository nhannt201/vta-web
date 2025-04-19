'use client';

import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Image from 'next/image';
import {
    InternationalFlightContent,
    Airline,
    GeoCode,
    Flight,
} from '@/types/flight';
import { parseFlightSearchParams } from '@/utils/flightParamsUtils';
import * as internationalFlightUtils from '../utils/internationalFlightUtils';
import CarbonEmissions from '@/components/atoms/CarbonEmissions';
import DesktopSegmentModal from './DesktopSegmentModal';
import MobileSegmentModal from './MobileSegmentModal';
import {
    PaperAirplaneIcon,
    ClockIcon,
    GlobeAsiaAustraliaIcon,
    ArrowLongRightIcon,
    ArrowPathIcon,
    InformationCircleIcon
} from '@heroicons/react/24/outline';
import { useFlightBookingStore } from '@/store/useFlightBookingStore';

// Mở rộng interface Flight để bao gồm thêm các thuộc tính cần thiết từ InternationalFlightContent
interface FlightCardProps {
    flightItem: Flight; // Flight item hiện tại
    parentFlight: InternationalFlightContent; // InternationalFlightContent gốc chứa thông tin giá cả
    onSelect?: (parentFlight: InternationalFlightContent) => void;
    isSelected?: boolean;
    showJourneyType?: boolean;
    airlines: Airline[];
    geoCodeList: GeoCode[];
}

const InternationalFlightCard: React.FC<FlightCardProps> = ({
    flightItem,
    parentFlight,
    onSelect,
    isSelected = false,
    showJourneyType = true,
    airlines,
    geoCodeList
}) => {
    const urlSearchParams = useSearchParams();
    const { origin: originFromUrl, returnDate } = parseFlightSearchParams(urlSearchParams);
    const [showSegmentsModal, setShowSegmentsModal] = useState(false);
    const [isDesktop, setIsDesktop] = useState(true);

    // Use flight data from store if it's available, otherwise use props
    const storeData = useFlightBookingStore();
    const airlinesList = storeData.listAirline.length > 0 ? storeData.listAirline : airlines;
    const geoCodesList = storeData.geoCodeList.length > 0 ? storeData.geoCodeList : geoCodeList;

    // Kiểm tra xem thiết bị có phải là desktop hay không
    useEffect(() => {
        const checkIfDesktop = () => {
            setIsDesktop(window.innerWidth > 1024);
        };

        // Kiểm tra lần đầu
        checkIfDesktop();

        // Đăng ký event listener khi resize cửa sổ
        window.addEventListener('resize', checkIfDesktop);

        // Cleanup event listener khi unmount
        return () => {
            window.removeEventListener('resize', checkIfDesktop);
        };
    }, []);

    // Get flight information directly from the Flight item
    const startPoint = flightItem.StartPoint;
    const endPoint = flightItem.EndPoint;
    const startTime = flightItem.StartTime;
    const endTime = flightItem.EndTime;
    const startDate = flightItem.StartDate;
    const endDate = flightItem.EndDate;
    const airlineCode = flightItem.Airline || parentFlight.PlatingCarrier;
    const flightNumber = flightItem.FlightNumber;

    // Get formatted info using the utils
    const airlineName = internationalFlightUtils.getAirlineName(airlineCode, airlinesList);
    const airlineLogo = internationalFlightUtils.getAirlineLogo(airlineCode, airlinesList);
    const origin = internationalFlightUtils.getAirportDetails(startPoint, geoCodesList);
    const destination = internationalFlightUtils.getAirportDetails(endPoint, geoCodesList);

    // Determine formatted duration
    const duration = flightItem.DurationFormat || String(flightItem.Duration) || '';
    const formattedDuration = internationalFlightUtils.formatDuration(duration, flightItem.ListSegment);

    // Price information - lấy từ parentFlight (InternationalFlightContent)
    const { priceFormat } = internationalFlightUtils.calculateFlightPrice(parentFlight);

    // Determine journey type (outbound or return)
    const isOutbound = startPoint === originFromUrl;
    const showJourneyDirection = showJourneyType && returnDate && returnDate.trim() !== '';

    // Create connection information for flights with stops
    const createConnections = () => {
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
                ? `${layoverHours}h ${remainingMinutes > 0 ? remainingMinutes + 'm' : ''}`
                : `${remainingMinutes}m`;

            const airportDetails = internationalFlightUtils.getAirportDetails(currentSegment.EndPoint, geoCodesList);

            connections.push({
                airport: currentSegment.EndPoint,
                duration: layoverDuration,
                waitTime: layoverDuration,
                city: airportDetails.cityName
            });
        }

        return connections;
    };

    const connections = createConnections();
    const stopCount = flightItem.ListSegment && flightItem.ListSegment.length > 1
        ? flightItem.ListSegment.length - 1
        : 0;

    // Toggle flight segments modal
    const toggleSegmentsModal = () => {
        setShowSegmentsModal(!showSegmentsModal);
    };

    return (
        <div className={`bg-white rounded-xl p-5 shadow-md border ${isSelected ? 'border-blue-500 ring-2 ring-blue-200' : 'border-gray-200'} hover:shadow-lg transition-shadow duration-300 relative overflow-hidden`}>
            {/* Flight Type Badge - Chỉ hiển thị khi có returnDate hợp lệ */}
            {showJourneyDirection && (
                <div className="absolute top-0 left-0">
                    <div className={`px-3 py-1 text-white text-xs font-medium rounded-br-lg ${isOutbound ? 'bg-blue-600' : 'bg-orange-500'}`}>
                        {isOutbound ? 'Chuyến đi' : 'Chuyến về'}
                    </div>
                </div>
            )}

            {/* International Flight Badge */}
            <div className="absolute top-0 right-0">
                <div className="px-3 py-1 bg-purple-600 text-white text-xs font-medium rounded-bl-lg flex items-center">
                    <GlobeAsiaAustraliaIcon className="h-3 w-3 mr-1" />
                    Quốc tế
                </div>
            </div>

            <div className="flex flex-col md:flex-row items-stretch mt-8 md:mt-0">
                {/* Airline info */}
                <div className="flex flex-row md:flex-col items-center justify-center md:w-40 border-b md:border-b-0 md:border-r border-gray-200 pb-4 md:pb-0 md:pr-4">
                    <div className="relative h-16 w-16 flex items-center justify-center shrink-0 mr-3 md:mr-0 md:mb-3">
                        {airlineLogo ? (
                            <Image
                                src={`https://plugin.datacom.vn/Resources/Images/Airline/${airlineLogo}`}
                                alt={airlineName}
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
                        <div className="font-medium text-base md:text-center">{airlineName}</div>
                        {flightNumber && (
                            <div className="text-xs text-gray-500 md:text-center">
                                {flightNumber.split(',').join(', ')}
                            </div>
                        )}
                    </div>
                </div>

                {/* Flight details */}
                <div className="flex-grow py-4 md:py-0 md:px-4">
                    {/* Desktop view */}
                    <div className="hidden md:flex items-center justify-between h-full">
                        {/* Departure */}
                        <div className="text-center">
                            <div className="font-medium text-sm mt-1">
                                {origin.cityName}
                                <div className="text-xs text-gray-500 font-normal mt-0.5">
                                    {startPoint}
                                </div>
                            </div>
                            <div className="text-2xl font-bold text-blue-700">
                                {startTime}
                            </div>
                            <div className="text-xs text-gray-500">{startDate}</div>
                        </div>

                        {/* Flight path visualization */}
                        <div className="flex-1 mx-4 my-0">
                            {/* Duration indicator */}
                            <div className="flex justify-center mb-2 items-center">
                                <div className="bg-white px-3 py-1 rounded-full border border-blue-200 shadow-sm text-blue-700 text-xs flex items-center whitespace-nowrap min-w-0">
                                    <ClockIcon className="h-3 w-3 mr-1 flex-shrink-0" />
                                    <span className="font-medium truncate">
                                        {formattedDuration}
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
                                    flightItem.ListSegment && flightItem.ListSegment.length > 1 ?
                                        // For international flights, show stops based on segments
                                        flightItem.ListSegment.slice(0, -1).map((segment, i) => (
                                            <div
                                                className="absolute flex flex-col items-center"
                                                style={{ left: `${((i + 1) / flightItem.ListSegment.length) * 100}%` }}
                                                key={i}
                                            >
                                                <div className="w-2 h-2 bg-amber-500 rounded-full z-10"></div>
                                            </div>
                                        )) :
                                        // For connection flights, use simple stop indicators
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

                            {/* Carbon emissions */}
                            <div className="flex justify-center mt-2">
                                <CarbonEmissions durationFormat={formattedDuration} />
                            </div>

                            {/* Flight type */}
                            <div className="flex justify-center mt-2">
                                {stopCount === 0 ? (
                                    <div className="text-xs text-gray-600">Bay thẳng</div>
                                ) : (
                                    <div className="text-xs text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full flex items-center">
                                        <ArrowPathIcon className="h-3 w-3 mr-1" />
                                        {stopCount} điểm dừng
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Arrival */}
                        <div className="text-center">
                            <div className="font-medium text-sm mt-1">
                                {destination.cityName}
                                <div className="text-xs text-gray-500 font-normal mt-0.5">
                                    {endPoint}
                                </div>
                            </div>
                            <div className="text-2xl font-bold text-blue-700">
                                {endTime}
                            </div>
                            <div className="text-xs text-gray-500">{endDate}</div>
                        </div>
                    </div>

                    {/* Mobile view */}
                    <div className="flex md:hidden flex-col h-full w-full">
                        {/* Times and locations */}
                        <div className="flex justify-between items-center mb-3">
                            {/* Departure */}
                            <div className="text-left w-[42%]">
                                <div className="text-2xl font-bold text-gray-800">
                                    {startTime}
                                </div>
                                <div className="text-xs text-gray-500 mb-1">
                                    {startDate}
                                </div>
                                <div className="text-sm font-medium text-gray-700 line-clamp-1">
                                    {origin.cityName}
                                </div>
                                <div className="text-xs text-gray-500">
                                    {startPoint}
                                </div>
                            </div>

                            {/* Flight path visual indicator */}
                            <div className="flex flex-col items-center w-[16%]">
                                <div className="relative w-full flex items-center justify-center">
                                    <div className="h-0.5 bg-blue-200 w-full absolute"></div>
                                    <div className="w-5 h-5 bg-white border border-blue-400 rounded-full z-10 flex items-center justify-center">
                                        <ArrowLongRightIcon className="h-3 w-3 text-blue-600" />
                                    </div>
                                </div>
                                <div className="text-[10px] text-gray-500 mt-1 text-center">
                                    {formattedDuration}
                                </div>
                            </div>

                            {/* Arrival */}
                            <div className="text-right w-[42%]">
                                <div className="text-2xl font-bold text-gray-800">
                                    {endTime}
                                </div>
                                <div className="text-xs text-gray-500 mb-1">
                                    {endDate}
                                </div>
                                <div className="text-sm font-medium text-gray-700 line-clamp-1">
                                    {destination.cityName}
                                </div>
                                <div className="text-xs text-gray-500">
                                    {endPoint}
                                </div>
                            </div>
                        </div>

                        {/* Flight type for mobile */}
                        <div className="flex justify-center mt-2">
                            {stopCount === 0 ? (
                                <div className="text-xs bg-gray-100 text-gray-700 font-medium px-2 py-0.5 rounded-full flex items-center">
                                    Bay thẳng ({formattedDuration})
                                </div>
                            ) : (
                                <div className="text-xs bg-amber-50 text-amber-700 font-medium px-2 py-0.5 rounded-full flex items-center">
                                    <span className="w-2 h-2 bg-amber-500 rounded-full mr-1"></span>
                                    {stopCount} điểm dừng ({formattedDuration})
                                </div>
                            )}
                        </div>

                        {/* Carbon emissions for mobile */}
                        <div className="flex justify-center mt-2">
                            <CarbonEmissions durationFormat={formattedDuration} />
                        </div>
                    </div>
                </div>

                {/* Price & Buttons */}
                <div className="flex flex-col md:flex-col items-start border-t md:border-t-0 md:border-l border-gray-200 pt-4 md:pt-0 md:pl-4 md:w-44">
                    <div className="flex flex-col xs:flex-row w-full justify-between items-start xs:items-center">
                        <div className="flex flex-col items-start md:items-center mb-3 xs:mb-0">
                            <div className="text-xs text-gray-500 md:text-center">Giá vé</div>
                            <div className="text-xl md:text-2xl font-bold text-blue-600">
                                {priceFormat}
                            </div>
                            <div className="text-xs text-gray-500">{parentFlight.Currency}</div>
                        </div>
                        <div className="flex flex-row xs:flex-row md:flex-col gap-2 w-full xs:w-auto md:w-full mt-2 xs:mt-0">
                            {/* Nút Xem chi tiết */}
                            {flightItem.ListSegment && flightItem.ListSegment.length > 0 && (
                                <button
                                    onClick={toggleSegmentsModal}
                                    className="cursor-pointer bg-white text-blue-600 border border-blue-600 py-1.5 md:py-2 px-3 rounded-lg hover:bg-blue-50 text-xs md:text-sm font-medium flex-1 xs:flex-none flex items-center justify-center"
                                >
                                    Xem chi tiết
                                </button>
                            )}

                            {/* Nút Chọn */}
                            {onSelect && (
                                <button
                                    onClick={() => onSelect(parentFlight)}
                                    className="cursor-pointer py-1.5 md:py-2 px-4 rounded-lg text-xs md:text-sm font-medium flex-1 xs:flex-none transition-colors duration-200 bg-blue-600 hover:bg-blue-700 text-white w-full"
                                >
                                    {isSelected ? 'Đã chọn' : 'Chọn'}
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Modals for flight details - conditionally render dựa trên kích thước màn hình */}
            {isDesktop ? (
                <DesktopSegmentModal
                    isOpen={showSegmentsModal}
                    onClose={() => setShowSegmentsModal(false)}
                    flightItem={flightItem}
                    origin={origin}
                    destination={destination}
                    airlineName={airlineName}
                    airlineLogo={airlineLogo}
                    flightNumber={flightNumber}
                    formattedDuration={formattedDuration}
                    stopCount={stopCount}
                    startTime={startTime}
                    endTime={endTime}
                    startDate={startDate}
                    endDate={endDate}
                    startPoint={startPoint}
                    endPoint={endPoint}
                    connections={connections}
                    geoCodeList={geoCodeList}
                />
            ) : (
                <MobileSegmentModal
                    isOpen={showSegmentsModal}
                    onClose={() => setShowSegmentsModal(false)}
                    flightItem={flightItem}
                    origin={origin}
                    destination={destination}
                    airlineName={airlineName}
                    airlineLogo={airlineLogo}
                    flightNumber={flightNumber}
                    formattedDuration={formattedDuration}
                    stopCount={stopCount}
                    startTime={startTime}
                    endTime={endTime}
                    startDate={startDate}
                    endDate={endDate}
                    startPoint={startPoint}
                    endPoint={endPoint}
                    connections={connections}
                    geoCodeList={geoCodeList}
                />
            )}
        </div>
    );
};

export default InternationalFlightCard;
