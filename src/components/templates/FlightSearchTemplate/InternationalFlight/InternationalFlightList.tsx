import React, { useMemo, useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { format } from 'date-fns';
import { PaperAirplaneIcon } from '@heroicons/react/24/outline';
import { InternationalFlightContent, Airline, GeoCode, Flight } from '@/types/flight';
import InternationalFlightCard from './InternationalFlightCard';
import { parseFlightSearchParams } from '@/utils/flightParamsUtils';
import { useFlightFilterStore } from '@/store/useFlightFilterStore';
import { useShallow } from 'zustand/react/shallow';
import flatMap from 'lodash/flatMap';
import {
    FlattenedFlightItem,
    applyFlattenedFilters
} from '../utils/flattenedFlightUtils';
import DesktopSegmentModal from './DesktopSegmentModal';
import MobileSegmentModal from './MobileSegmentModal';
import * as internationalFlightUtils from '../utils/internationalFlightUtils';
import { SegmentModalProps } from './SegmentModalProps';

interface InternationalFlightListProps {
    flights: InternationalFlightContent[];
    onSelect: (parentFlight: InternationalFlightContent, flightItem: Flight) => void;
    airlines: Airline[];
    geoCodeList: GeoCode[];
    isReturnList?: boolean;
}

const InternationalFlightList: React.FC<InternationalFlightListProps> = ({
    flights,
    onSelect,
    airlines,
    geoCodeList,
    isReturnList = false
}) => {
    const searchParamsObj = useSearchParams();
    const flightParams = parseFlightSearchParams(searchParamsObj);

    const originFromUrl = flightParams.origin;
    const returnDate = flightParams.returnDate;
    const departDate = flightParams.departDate;

    // State để quản lý modal 
    const [showSegmentsModal, setShowSegmentsModal] = useState(false);
    const [isDesktop, setIsDesktop] = useState(true); interface FlightModalData {
        origin: {
            airportName: string;
            cityName: string;
            countryName?: string;
        };
        destination: {
            airportName: string;
            cityName: string;
            countryName?: string;
        };
        airlineName: string;
        airlineLogo: string;
        flightNumber: string;
        formattedDuration: string;
        stopCount: number;
        startTime: string;
        endTime: string;
        startDate: string;
        endDate: string;
        startPoint: string;
        endPoint: string;
        connections: Array<{
            airport: string;
            city: string;
            duration: string;
            waitTime: string;
        }>;
    }

    const [selectedFlightForModal, setSelectedFlightForModal] = useState<{
        flightItem: Flight;
        modalData: FlightModalData;
    } | null>(null);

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

    // Hàm để mở modal từ flight card
    const handleOpenModal = (flightItem: Flight) => {
        // Get flight information directly from the Flight item
        const startPoint = flightItem.StartPoint;
        const endPoint = flightItem.EndPoint;
        const startTime = flightItem.StartTime;
        const endTime = flightItem.EndTime;
        const startDate = flightItem.StartDate;
        const endDate = flightItem.EndDate;
        const airlineCode = flightItem.Airline;
        const flightNumber = flightItem.FlightNumber;

        // Get formatted info using the utils
        const airlineName = internationalFlightUtils.getAirlineName(airlineCode, airlines);
        const airlineLogo = internationalFlightUtils.getAirlineLogo(airlineCode, airlines);
        const origin = internationalFlightUtils.getAirportDetails(startPoint, geoCodeList);
        const destination = internationalFlightUtils.getAirportDetails(endPoint, geoCodeList);

        // Determine formatted duration
        const duration = flightItem.DurationFormat || String(flightItem.Duration) || '';
        const formattedDuration = internationalFlightUtils.formatDuration(duration, flightItem.ListSegment);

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

        const connections = createConnections();
        const stopCount = flightItem.ListSegment && flightItem.ListSegment.length > 1
            ? flightItem.ListSegment.length - 1
            : 0;

        const modalData = {
            origin,
            destination,
            airlineName,
            airlineLogo,
            flightNumber,
            formattedDuration,
            stopCount,
            startTime,
            endTime,
            startDate,
            endDate,
            startPoint,
            endPoint,
            connections
        };

        setSelectedFlightForModal({ flightItem, modalData });
        setShowSegmentsModal(true);
    };

    // Lấy bộ lọc từ useFlightFilterStore
    const { filters } = useFlightFilterStore(
        useShallow(state => ({
            filters: state.filters
        }))
    );

    // Flattened and filtered flights
    const flattenedFlights = useMemo(() => {
        // Filter out flights with no ListFlight
        const validFlights = flights.filter(flight => flight.ListFlight && flight.ListFlight.length > 0);

        // Use flatMap to create individual flight entries for each flight in ListFlight
        return flatMap(validFlights, (parentFlight) => {
            // Map each flight in ListFlight to a tuple [flight, parentFlight]
            return parentFlight.ListFlight
                .map(flightItem => {
                    const isOutboundFlight = flightItem.StartPoint === originFromUrl;
                    const isReturnFlight = flightItem.StartPoint === flightParams.destination && returnDate;

                    // Skip flights that don't match the current list type
                    if ((isReturnList && !isReturnFlight) || (!isReturnList && !isOutboundFlight)) {
                        return null;
                    }

                    // Check dates match
                    let dateMatches = false;
                    if (isReturnList && returnDate) {
                        const formattedReturnDate = format(new Date(returnDate), 'dd-MM-yyyy');
                        dateMatches = flightItem.StartDate === formattedReturnDate;
                    } else if (departDate) {
                        const formattedDepartDate = format(new Date(departDate), 'dd-MM-yyyy');
                        dateMatches = flightItem.StartDate === formattedDepartDate;
                    } else {
                        // For one-way trips with no specific date
                        dateMatches = true;
                    }

                    if (!dateMatches) {
                        return null;
                    }

                    // Return the flight item and its parent
                    return {
                        flightItem,
                        parentFlight
                    } as FlattenedFlightItem;
                })
                .filter((item): item is FlattenedFlightItem => item !== null); // Remove null entries with type assertion
        });
    }, [flights, isReturnList, originFromUrl, flightParams.destination, departDate, returnDate]);

    // Áp dụng bộ lọc cho danh sách đã làm phẳng
    const filteredFlights = useMemo(() => {
        return applyFlattenedFilters(flattenedFlights, filters);
    }, [flattenedFlights, filters]);

    if (filteredFlights.length === 0) {
        return (
            <div className="bg-white rounded-xl p-8 shadow-md border border-gray-200 text-center">
                <div className="text-gray-500 mb-3">
                    <PaperAirplaneIcon className="h-12 w-12 mx-auto text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-800 mb-2">Không tìm thấy chuyến bay quốc tế</h3>
                <p className="text-gray-600">Vui lòng thử lại với các tiêu chí tìm kiếm khác</p>
            </div>
        );
    }

    return (
        <div className="space-y-4">
            {filteredFlights.map((item, index) => (
                <InternationalFlightCard
                    key={`international-flight-${item.parentFlight.Id}-${item.flightItem.FlightId}-${index}`}
                    flightItem={item.flightItem}
                    parentFlight={item.parentFlight}
                    onSelect={(parentFlight) => onSelect(parentFlight, item.flightItem)}
                    airlines={airlines}
                    geoCodeList={geoCodeList}
                    showJourneyType={!!returnDate && returnDate.trim() !== ''}
                    isSelected={false} // Cập nhật logic selected ở đây nếu cần
                    onOpenModal={() => handleOpenModal(item.flightItem)}
                />
            ))}

            {/* Modals for flight details - conditionally render dựa trên kích thước màn hình */}
            {selectedFlightForModal && (() => {
                // Tạo props chung cho cả hai loại modal
                const commonModalProps: SegmentModalProps = {
                    isOpen: showSegmentsModal,
                    onClose: () => setShowSegmentsModal(false),
                    flightItem: selectedFlightForModal.flightItem,
                    geoCodeList: geoCodeList,
                    origin: selectedFlightForModal.modalData.origin,
                    destination: selectedFlightForModal.modalData.destination,
                    airlineName: selectedFlightForModal.modalData.airlineName,
                    airlineLogo: selectedFlightForModal.modalData.airlineLogo,
                    flightNumber: selectedFlightForModal.modalData.flightNumber,
                    formattedDuration: selectedFlightForModal.modalData.formattedDuration,
                    stopCount: selectedFlightForModal.modalData.stopCount,
                    startTime: selectedFlightForModal.modalData.startTime,
                    endTime: selectedFlightForModal.modalData.endTime,
                    startDate: selectedFlightForModal.modalData.startDate,
                    endDate: selectedFlightForModal.modalData.endDate,
                    startPoint: selectedFlightForModal.modalData.startPoint,
                    endPoint: selectedFlightForModal.modalData.endPoint,
                    connections: selectedFlightForModal.modalData.connections
                };

                return isDesktop
                    ? <DesktopSegmentModal {...commonModalProps} />
                    : <MobileSegmentModal {...commonModalProps} />;
            })()}
        </div>
    );
};

export default InternationalFlightList;
