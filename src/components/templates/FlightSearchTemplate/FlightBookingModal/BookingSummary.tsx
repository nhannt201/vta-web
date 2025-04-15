import React from 'react';
import { FlightContent } from '@/types/flight';
import { BookingPassenger, ContactInfo, PaymentMethodType } from './types';
import { formatCurrency } from '@/utils/formatCurrency';
import {
    ClockIcon,
    CalendarIcon,
    BriefcaseIcon,
    UserIcon,
    ShieldCheckIcon,
    ArrowTopRightOnSquareIcon,
    BuildingLibraryIcon,
    CheckCircleIcon,
    CreditCardIcon
} from '@heroicons/react/24/outline';
import Button from '@/components/atoms/Button';
import { getAirlineName, formatDuration } from '../utils/flightUtils';

interface BookingSummaryProps {
    flight: FlightContent;
    passengers: BookingPassenger[];
    contactInfo: ContactInfo;
    paymentMethod: PaymentMethodType;
    onBack: () => void;
    onSubmit: () => void;
    isSubmitting: boolean;
    submissionSuccess: boolean;
}

const BookingSummary: React.FC<BookingSummaryProps> = ({
    flight,
    passengers,
    contactInfo,
    paymentMethod,
    onBack,
    onSubmit,
    isSubmitting,
    submissionSuccess
}) => {
    // Calculate total baggage price
    const calculateBaggageTotal = (): number => {
        let total = 0;
        passengers.forEach(passenger => {
            Object.values(passenger.baggageOptions).forEach(option => {
                if (option) {
                    total += option.price;
                }
            });
        });
        return total;
    };

    // Format a date (DDMMYYYY) to display format (DD/MM/YYYY)
    const formatBirthday = (birthday: string): string => {
        if (!birthday || birthday.length !== 8) return birthday;
        return `${birthday.substring(0, 2)}/${birthday.substring(2, 4)}/${birthday.substring(4, 8)}`;
    };

    // Calculate total price (flight + baggage)
    const totalPrice = flight.TotalPrice + calculateBaggageTotal();

    // Get payment method display text
    const getPaymentMethodText = (): string => {
        return paymentMethod === 'bank_transfer'
            ? 'Chuyển khoản ngân hàng'
            : 'Thanh toán tại văn phòng';
    };

    // Render payment method details
    const renderPaymentDetails = () => {
        if (paymentMethod === 'bank_transfer') {
            return (
                <div className="p-3 border border-gray-200 rounded-lg mb-3 bg-blue-50">
                    <div className="flex items-center mb-2">
                        <BuildingLibraryIcon className="h-5 w-5 mr-2 text-blue-600" />
                        <h4 className="font-medium">Thông tin chuyển khoản</h4>
                    </div>
                    <div className="text-sm space-y-1 pl-7">
                        <p><span className="font-medium">Ngân hàng:</span> Vietcombank</p>
                        <p><span className="font-medium">Số tài khoản:</span> 1234567890</p>
                        <p><span className="font-medium">Chủ tài khoản:</span> CÔNG TY VIETNAMTICKETS</p>
                        <p><span className="font-medium">Nội dung CK:</span> {contactInfo.firstName} {contactInfo.phone}</p>
                    </div>
                </div>
            );
        } else {
            return (
                <div className="p-3 border border-gray-200 rounded-lg mb-3 bg-blue-50">
                    <div className="flex items-center mb-2">
                        <UserIcon className="h-5 w-5 mr-2 text-blue-600" />
                        <h4 className="font-medium">Thanh toán tại văn phòng</h4>
                    </div>
                    <div className="text-sm space-y-1 pl-7">
                        <p><span className="font-medium">Địa chỉ:</span> 123 Nguyễn Văn Linh, Quận 7, TP.HCM</p>
                        <p><span className="font-medium">Giờ làm việc:</span> 8:00 - 17:30 (Thứ 2 - Thứ 6)</p>
                        <p><span className="font-medium">Điện thoại:</span> 028 1234 5678</p>
                    </div>
                </div>
            );
        }
    };

    // If submission was successful, show success message
    if (submissionSuccess) {
        return (
            <div className="flex flex-col items-center text-center py-6">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                    <CheckCircleIcon className="h-10 w-10 text-green-600" />
                </div>
                <h3 className="text-xl font-bold text-green-600 mb-2">Đặt vé thành công!</h3>
                <p className="text-gray-600 mb-6">
                    Cảm ơn bạn đã đặt vé. Thông tin chi tiết đã được gửi đến email của bạn.
                </p>
                <p className="text-sm text-gray-500">
                    Cửa sổ này sẽ tự động đóng sau vài giây...
                </p>
            </div>
        );
    }

    return (
        <div className="flex flex-col">
            {/* Flight summary */}
            <div className="bg-blue-50 p-4 mb-5 rounded-lg">
                <h3 className="font-medium text-blue-800 mb-3">Chi tiết chuyến bay</h3>
                <div className="flex items-center justify-between mb-3">
                    <div>
                        <div className="text-sm text-gray-600">Từ {flight.StartPoint} đến {flight.EndPoint}</div>
                        <div className="font-medium">{getAirlineName(flight.Airline)} {flight.FlightNumber}</div>
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                        <CalendarIcon className="h-4 w-4 mr-1" />
                        {flight.StartDate}
                    </div>
                </div>
                <div className="flex items-center justify-between">
                    <div className="text-sm">
                        <div className="font-medium">{flight.StartTime}</div>
                        <div className="text-gray-600">{flight.StartPoint}</div>
                    </div>
                    <div className="flex flex-col items-center px-4">
                        <div className="text-xs text-gray-500">
                            <ClockIcon className="inline-block h-3 w-3 mr-1" />
                            {formatDuration(flight.DurationFormat, flight.ListSegment)}
                        </div>
                        <div className="w-16 h-0.5 bg-gray-300 my-1"></div>
                        <div className="text-xs text-gray-500">
                            {flight.ListSegment.length === 1 ? "Bay thẳng" : `${flight.ListSegment.length - 1} điểm dừng`}
                        </div>
                    </div>
                    <div className="text-sm">
                        <div className="font-medium">{flight.EndTime}</div>
                        <div className="text-gray-600">{flight.EndPoint}</div>
                    </div>
                </div>
            </div>

            {/* Passenger summary */}
            <h3 className="font-medium text-gray-800 mb-3">Thông tin hành khách</h3>
            <div className="border border-gray-200 rounded-lg divide-y divide-gray-200 mb-5">
                {passengers.map((passenger, index) => (
                    <div key={index} className="p-3">
                        <div className="flex justify-between items-center mb-2">
                            <div className="flex items-center">
                                <UserIcon className="h-4 w-4 mr-2 text-blue-600" />
                                <span className="font-medium">
                                    {passenger.gender ? 'Ông' : 'Bà'} {passenger.lastName} {passenger.firstName}
                                </span>
                            </div>
                            <div className="text-sm text-gray-600">
                                {passenger.type === 'ADT' ? 'Người lớn' :
                                    passenger.type === 'CHD' ? 'Trẻ em' : 'Em bé'}
                            </div>
                        </div>
                        <div className="text-sm text-gray-600 mb-3">
                            Ngày sinh: {formatBirthday(passenger.birthday)}
                        </div>

                        {/* Baggage selection */}
                        <div className="bg-gray-50 p-2 rounded text-sm">
                            <div className="flex items-center mb-1">
                                <BriefcaseIcon className="h-4 w-4 mr-1 text-blue-600" />
                                <span className="font-medium">Hành lý</span>
                            </div>
                            {Object.entries(passenger.baggageOptions).length > 0 ? (
                                Object.entries(passenger.baggageOptions).map(([legIndex, option]) => (
                                    option ? (
                                        <div key={legIndex} className="flex justify-between py-0.5">
                                            <span>{option.name}</span>
                                            <span className="font-medium">{formatCurrency(option.price)}</span>
                                        </div>
                                    ) : (
                                        <div key={legIndex} className="text-gray-600">
                                            Không mua thêm hành lý
                                        </div>
                                    )
                                ))
                            ) : (
                                <div className="text-gray-600">
                                    Không mua thêm hành lý
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            {/* Contact information */}
            <h3 className="font-medium text-gray-800 mb-3">Thông tin liên hệ</h3>
            <div className="border border-gray-200 rounded-lg p-3 mb-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                    <div>
                        <span className="font-medium">Họ tên:</span> {contactInfo.firstName}
                    </div>
                    <div>
                        <span className="font-medium">Giới tính:</span> {contactInfo.gender ? 'Nam' : 'Nữ'}
                    </div>
                    <div>
                        <span className="font-medium">Điện thoại:</span> {contactInfo.phone}
                    </div>
                    <div>
                        <span className="font-medium">Email:</span> {contactInfo.email}
                    </div>
                    {contactInfo.address && (
                        <div className="sm:col-span-2">
                            <span className="font-medium">Địa chỉ:</span> {contactInfo.address}
                        </div>
                    )}
                    {contactInfo.description && (
                        <div className="sm:col-span-2">
                            <span className="font-medium">Ghi chú:</span> {contactInfo.description}
                        </div>
                    )}
                </div>
            </div>

            {/* Payment method */}
            <h3 className="font-medium text-gray-800 mb-3">Phương thức thanh toán</h3>
            <div className="mb-3">
                <div className="flex items-center p-3 border border-gray-200 rounded-lg">
                    {paymentMethod === 'bank_transfer' ? (
                        <BuildingLibraryIcon className="h-5 w-5 mr-2 text-blue-600" />
                    ) : (
                        <UserIcon className="h-5 w-5 mr-2 text-blue-600" />
                    )}
                    <span>{getPaymentMethodText()}</span>
                </div>
            </div>

            {/* Payment details */}
            {renderPaymentDetails()}

            {/* Price breakdown */}
            <div className="border border-gray-200 rounded-lg p-4 mb-5">
                <h3 className="font-medium text-gray-800 mb-3">Chi tiết giá</h3>

                {/* Base price for passengers */}
                {flight.Adt > 0 && (
                    <div className="flex justify-between py-1">
                        <span className="text-gray-600">Người lớn x {flight.Adt}</span>
                        <span className="font-medium">{flight.TotalFareAdtFormat}</span>
                    </div>
                )}

                {flight.Chd > 0 && (
                    <div className="flex justify-between py-1">
                        <span className="text-gray-600">Trẻ em x {flight.Chd}</span>
                        <span className="font-medium">{flight.TotalFareChdFormat}</span>
                    </div>
                )}

                {flight.Inf > 0 && (
                    <div className="flex justify-between py-1">
                        <span className="text-gray-600">Em bé x {flight.Inf}</span>
                        <span className="font-medium">{flight.TotalFareInfFormat}</span>
                    </div>
                )}

                {/* Baggage price if any */}
                {calculateBaggageTotal() > 0 && (
                    <div className="flex justify-between py-1">
                        <span className="text-gray-600">Hành lý mua thêm</span>
                        <span className="font-medium">{formatCurrency(calculateBaggageTotal())}</span>
                    </div>
                )}

                {/* Total */}
                <div className="flex justify-between py-2 mt-2 border-t border-gray-200">
                    <span className="font-medium">Tổng cộng</span>
                    <span className="font-bold text-blue-700">{formatCurrency(totalPrice)}</span>
                </div>
            </div>

            {/* Terms and conditions */}
            <div className="mb-5 text-sm">
                <div className="flex items-start">
                    <ShieldCheckIcon className="h-5 w-5 mr-2 text-blue-600 flex-shrink-0" />
                    <p className="text-gray-600">
                        Bằng cách nhấn "Xác nhận đặt vé", bạn đồng ý với Điều khoản sử dụng và Chính sách bảo mật của chúng tôi.
                        Thông tin đặt vé sẽ được gửi tới email của bạn sau khi hoàn tất thanh toán.
                    </p>
                </div>
            </div>

            {/* Navigation buttons */}
            <div className="mt-3 flex justify-between">
                <Button
                    type="button"
                    onClick={onBack}
                    className="px-6 py-2 bg-gray-200 text-gray-800 hover:bg-gray-300"
                    disabled={isSubmitting}
                >
                    Quay lại
                </Button>
                <Button
                    type="button"
                    onClick={onSubmit}
                    className="px-6 py-2 flex items-center bg-blue-600 hover:bg-blue-700"
                    disabled={isSubmitting}
                    isLoading={isSubmitting}
                    loadingText="Đang xử lý..."
                >
                    <span>Xác nhận đặt vé</span>
                    <ArrowTopRightOnSquareIcon className="ml-1 h-4 w-4" />
                </Button>
            </div>
        </div>
    );
};

export default BookingSummary;
