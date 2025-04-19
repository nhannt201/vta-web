'use client';
import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { getBookingConfirmation } from '@/services/bookingService';
import {
    CheckCircleIcon,
    ClipboardIcon,
    CalendarDaysIcon,
    CurrencyDollarIcon,
    UserIcon,
    PhoneIcon,
    EnvelopeIcon,
    CreditCardIcon,
    ClockIcon,
    ExclamationCircleIcon
} from '@heroicons/react/24/outline';
import Button from '@/components/atoms/Button';
import { useFlightBookingStore } from '@/store/useFlightBookingStore';
import { useShallow } from 'zustand/shallow';
import {
    getAirportDetails,
    getAircraftDetails,
    getAirlineName,
    getAirlineLogo
} from '@/components/templates/FlightSearchTemplate/utils/flightUtils';


interface BookingConfirmationData {
    referenceCode: string;
    bookingCode: string;
    messageAgent: string;
    flights: Array<{
        airline: string;
        startPoint: string;
        endPoint: string;
        code: string;
        segments: Array<{
            flightNumber: string;
            startDate: string;
            startTime: string;
            endDate: string;
            endTime: string;
            duration: string;
            handBaggage: string;
            plane: string;
        }>;
    }>;
    contactInfo: {
        name: string;
        phone: string;
        email: string;
        paymentMethod: string;
    };
    passengers: number;
    totalPassengers: string;
    totalBaggage: string;
    totalMoney: string;
    expirationDate: string;
    currency: string;
}

interface BookingConfirmationProps {
    bookingCode: string | null;
    isError?: boolean;
    errorMessage?: string | null;
}

// Helper function to format airline logo URL
const formatAirlineLogo = (logoPath: string | undefined): string => {
    if (!logoPath) return '';
    return `https://plugin.datacom.vn//Resources/Images/Airline/${logoPath}`;
};

const BookingConfirmation: React.FC<BookingConfirmationProps> = ({
    bookingCode,
    isError = false,
    errorMessage = null
}) => {
    const [isLoading, setIsLoading] = useState(false);
    const [bookingData, setBookingData] = useState<BookingConfirmationData | null>(null);
    const [error, setError] = useState<string | null>(errorMessage);
    const [copiedId, setCopiedId] = useState<string | null>(null);

    const { geoCodeList, airlines, listAircraft } = useFlightBookingStore(useShallow(state => ({
        geoCodeList: state.geoCodeList,
        airlines: state.listAirline,
        listAircraft: state.listAircraft
    })));

    useEffect(() => {
        const fetchBookingConfirmation = async () => {
            if (!bookingCode) {
                setError('Không tìm thấy mã giữ chỗ');
                return;
            }

            setIsLoading(true);
            try {
                const response = await getBookingConfirmation(bookingCode);
                const data = response.Data;

                // Transform API data into more usable format
                const transformedData: BookingConfirmationData = {
                    referenceCode: data.Code,
                    bookingCode: bookingCode,
                    messageAgent: data.MessageAgent,
                    flights: data.Flights.map(flight => ({
                        airline: flight.Airline,
                        startPoint: flight.StartPoint,
                        endPoint: flight.EndPoint,
                        code: flight.Code || '', // Store the flight code, even if empty
                        segments: flight.ListSegment.map(seg => ({
                            flightNumber: seg.FlightNumber,
                            startDate: seg.StartDate,
                            startTime: seg.StartTime,
                            endDate: seg.EndDate,
                            endTime: seg.EndTime,
                            duration: seg.Duration,
                            handBaggage: seg.HandBaggage,
                            plane: seg.Plane
                        }))
                    })),
                    contactInfo: {
                        name: data.Contact.Name,
                        phone: `${data.Contact.Area}${data.Contact.Phone}`,
                        email: data.Contact.Email,
                        paymentMethod: data.Contact.PaymentMethod
                    },
                    passengers: data.Passengers.length,
                    totalPassengers: data.TotalPassengers,
                    totalBaggage: data.TotalBaggage,
                    totalMoney: data.TotalMoney,
                    expirationDate: data.ExpirationDate,
                    currency: data.Currency
                };

                setBookingData(transformedData);
            } catch (err) {
                console.error('Failed to fetch booking confirmation:', err);
                setError('Không thể lấy thông tin chi tiết đặt chỗ. Vui lòng kiểm tra email của bạn.');
            } finally {
                setIsLoading(false);
            }
        };

        // Only fetch if not in error state and we have a booking code
        if (!isError && bookingCode) {
            fetchBookingConfirmation();
        }
    }, [isError, bookingCode, errorMessage]);

    // Copy airline code to clipboard
    const copyToClipboard = (text: string, id: string) => {
        navigator.clipboard.writeText(text)
            .then(() => {
                setCopiedId(id);
                setTimeout(() => setCopiedId(null), 2000);
            })
            .catch(err => console.error('Failed to copy text: ', err));
    };

    if (isLoading) {
        return (
            <div className="flex flex-col items-center justify-center p-8">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mb-4"></div>
                <p className="text-gray-600">Đang tải thông tin đặt chỗ...</p>
            </div>
        );
    }

    // Display error state
    if (isError || error) {
        return (
            <div className="bg-white rounded-lg shadow-sm p-6 text-center">
                <ExclamationCircleIcon className="h-12 w-12 text-red-500 mx-auto mb-4" />
                <h3 className="text-xl font-medium text-gray-900 mb-2">Đặt vé không thành công</h3>
                <p className="text-gray-600 mb-4">{errorMessage || error || 'Có lỗi xảy ra khi đặt vé. Vui lòng thử lại sau.'}</p>

                {bookingCode && bookingCode !== 'ERROR' && (
                    <div className="bg-orange-50 rounded-lg p-4 mb-4 text-left">
                        <h4 className="font-medium text-orange-800 mb-2">Mã tham chiếu</h4>
                        <p className="text-orange-900 font-bold text-lg">#{bookingCode}</p>
                        <p className="text-sm text-orange-700 mt-2">
                            Vui lòng cung cấp mã này khi liên hệ với nhân viên hỗ trợ
                        </p>
                    </div>
                )}

                <div className="border-t border-gray-200 pt-4 mt-4">
                    <p className="text-gray-500 text-sm">
                        Nếu bạn đã thanh toán và gặp lỗi này, vui lòng liên hệ với nhân viên tư vấn của chúng tôi để được hỗ trợ.
                    </p>
                </div>
            </div>
        );
    }

    if (!bookingData) {
        return null;
    }

    return (
        <div className="space-y-6 py-2">
            {/* Success header */}
            <div className="bg-green-50 rounded-lg shadow-sm p-6 text-center">
                <CheckCircleIcon className="h-12 w-12 text-green-500 mx-auto mb-3" />
                <h3 className="text-xl font-medium text-gray-900 mb-2">Đặt vé thành công!</h3>
                <p className="text-gray-600">Cảm ơn bạn đã đặt vé. Booker sẽ sớm liên hệ bạn để xác nhận thông tin.</p>
            </div>

            {/* Booking code */}
            <div className="bg-white rounded-lg shadow-sm p-4">
                <div className="flex justify-between items-center">
                    <div>
                        <p className="text-sm text-gray-500">Mã tham chiếu trên Vietnam Tickets</p>
                        <div className="flex items-center">
                            <p className="text-xl font-semibold text-blue-600">{bookingData.referenceCode}</p>
                            <button
                                onClick={() => copyToClipboard(bookingData.referenceCode, 'reference')}
                                className="text-blue-600 hover:text-blue-800 transition-colors ml-2 relative"
                                title="Copy to clipboard"
                            >
                                <ClipboardIcon className="h-5 w-5" />
                                {copiedId === 'reference' && <span className="absolute text-xs bg-gray-800 text-white py-1 px-2 rounded -top-8 left-1/2 transform -translate-x-1/2 whitespace-nowrap">Đã sao chép!</span>}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Flight details */}
            {bookingData.flights.map((flight, index) => (
                <div key={index} className="bg-white rounded-lg shadow-sm divide-y divide-gray-200">
                    {/* Flight header */}
                    <div className="p-4">
                        <div className="flex items-center justify-between mb-2">
                            <h3 className="text-lg font-medium">
                                <span className={`${index === 0 ? 'text-blue-600' : 'text-orange-500'} font-semibold`}>
                                    {index === 0 ? 'Chuyến đi' : 'Chuyến về'}
                                </span>: {getAirportDetails(flight.startPoint, geoCodeList).cityName} - {getAirportDetails(flight.endPoint, geoCodeList).cityName}
                            </h3>
                            <div className="text-sm font-medium flex items-center">
                                {getAirlineLogo(flight.airline, airlines) && (
                                    <Image
                                        src={formatAirlineLogo(getAirlineLogo(flight.airline, airlines))}
                                        alt={getAirlineName(flight.airline, airlines)}
                                        width={24}
                                        height={24}
                                        className="h-6 w-auto mr-2 object-contain"
                                        unoptimized={true}
                                    />
                                )}
                                {getAirlineName(flight.airline, airlines)}
                            </div>
                        </div>

                        {/* Display flight code if available */}
                        {flight.code ? (
                            <div className="flex items-center mt-1 text-sm text-gray-600">
                                <span className="mr-1">Mã đặt chỗ:</span>
                                <span className="font-semibold">{flight.code}</span>
                                <button
                                    onClick={() => copyToClipboard(flight.code, `flight-${index}`)}
                                    className="text-blue-600 hover:text-blue-800 transition-colors ml-2 relative"
                                    title="Copy to clipboard"
                                >
                                    <ClipboardIcon className="h-4 w-4" />
                                    {copiedId === `flight-${index}` && <span className="absolute text-xs bg-gray-800 text-white py-1 px-2 rounded -top-8 left-1/2 transform -translate-x-1/2 whitespace-nowrap">Đã sao chép!</span>}
                                </button>
                            </div>
                        ) : (
                            <div className="flex items-center mt-1 text-sm text-gray-600">
                                <span className="mr-1">Mã đặt chỗ:</span>
                                <span className="font-semibold">Chưa có </span>
                            </div>
                        )}
                    </div>

                    {/* Segment details */}
                    {flight.segments.map((segment, segIdx) => (
                        <div key={segIdx} className="p-4">
                            <div className="flex justify-between mb-2">
                                <div className="flex items-center">
                                    <CalendarDaysIcon className="h-5 w-5 text-gray-500 mr-1" />
                                    <span className="font-medium">{segment.startDate}</span>
                                </div>
                                <div className="text-sm text-gray-500">
                                    Chuyến bay: <span className="font-medium">{segment.flightNumber}</span>
                                    {segment.plane && (
                                        <span className="ml-2">• {getAircraftDetails(segment.plane, listAircraft).manufacturer} {getAircraftDetails(segment.plane, listAircraft).model}</span>
                                    )}
                                </div>
                            </div>

                            <div className="flex justify-between mt-3">
                                <div>
                                    <p className="font-bold text-lg">{segment.startTime}</p>
                                    <p className="text-sm text-gray-600">
                                        {getAirportDetails(flight.startPoint, geoCodeList).airportName}
                                    </p>
                                    <p className="text-xs text-gray-500">
                                        {getAirportDetails(flight.startPoint, geoCodeList).cityName}
                                    </p>
                                </div>

                                <div className="text-center flex flex-col items-center flex-1 mx-2">
                                    <p className="text-xs text-gray-500 mb-2">{segment.duration}</p>
                                    <div className="w-full h-0.5 bg-gray-200 relative mt-1">
                                        <div className="absolute top-1/2 left-0 right-0 border-t border-gray-400 border-dashed" style={{ transform: 'translateY(-50%)' }}></div>
                                        <div className="absolute -top-1 left-0 w-2 h-2 rounded-full bg-blue-500"></div>
                                        <div className="absolute -top-1 right-0 w-2 h-2 rounded-full bg-blue-500"></div>
                                    </div>
                                </div>

                                <div className="text-right">
                                    <p className="font-bold text-lg">{segment.endTime}</p>
                                    <p className="text-sm text-gray-600">
                                        {getAirportDetails(flight.endPoint, geoCodeList).airportName}
                                    </p>
                                    <p className="text-xs text-gray-500">
                                        {getAirportDetails(flight.endPoint, geoCodeList).cityName}
                                    </p>
                                </div>
                            </div>

                            <div className="mt-3 text-sm text-gray-600">
                                <p>Hành lý xách tay: {segment.handBaggage ? segment.handBaggage : "Hành lý cơ bản, không có mua thêm"}</p>
                            </div>
                        </div>
                    ))}
                </div>
            ))}

            {/* Contact information */}
            <div className="bg-white rounded-lg shadow-sm p-4">
                <h3 className="text-lg font-medium mb-3 flex items-center">
                    <UserIcon className="h-5 w-5 mr-2" />
                    Thông tin liên hệ
                </h3>

                <div className="space-y-2 text-sm">
                    <p className="flex items-center">
                        <UserIcon className="h-4 w-4 text-gray-500 mr-2" />
                        <span className="font-medium">{bookingData.contactInfo.name}</span>
                    </p>
                    <p className="flex items-center">
                        <PhoneIcon className="h-4 w-4 text-gray-500 mr-2" />
                        <span>{bookingData.contactInfo.phone}</span>
                    </p>
                    <p className="flex items-center">
                        <EnvelopeIcon className="h-4 w-4 text-gray-500 mr-2" />
                        <span>{bookingData.contactInfo.email}</span>
                    </p>
                </div>
            </div>

            {/* Payment information */}
            <div className="bg-white rounded-lg shadow-sm p-4">
                <h3 className="text-lg font-medium mb-3 flex items-center">
                    <CurrencyDollarIcon className="h-5 w-5 mr-2" />
                    Thông tin thanh toán
                </h3>

                <div className="space-y-3">
                    <div className="flex justify-between">
                        <span className="text-gray-600">Giá vé ({bookingData.passengers} hành khách)</span>
                        <span className="font-medium">{bookingData.totalPassengers} {bookingData.currency}</span>
                    </div>

                    {bookingData.totalBaggage !== "0" && (
                        <div className="flex justify-between">
                            <span className="text-gray-600">Phụ thu hành lý</span>
                            <span className="font-medium">{bookingData.totalBaggage} {bookingData.currency}</span>
                        </div>
                    )}

                    <div className="flex justify-between border-t border-gray-200 pt-3 mt-3">
                        <span className="text-gray-800 font-semibold">Tổng tiền</span>
                        <span className="font-bold text-blue-600">{bookingData.totalMoney} {bookingData.currency}</span>
                    </div>

                    <div className="flex justify-between pt-2">
                        <span className="flex items-center text-gray-600">
                            <CreditCardIcon className="h-4 w-4 mr-2" />
                            Phương thức thanh toán
                        </span>
                        <span className="font-medium">{bookingData.contactInfo.paymentMethod}</span>
                    </div>

                    <div className="flex items-center text-sm bg-yellow-50 p-3 rounded-lg mt-3">
                        <ClockIcon className="h-5 w-5 text-yellow-500 mr-2 flex-shrink-0" />
                        <span>Vui lòng hoàn tất thanh toán trước: <span className="font-semibold">{bookingData.expirationDate}</span></span>
                    </div>
                </div>
            </div>

            {/* Save ticket button */}
            <div className="flex justify-center mt-6">
                <Button
                    variant="primary"
                    className="px-6"
                    onClick={() => window.print()}
                >
                    Lưu thông tin vé
                </Button>
            </div>
        </div>
    );
};

export default BookingConfirmation;
