'use client';
import React from 'react';
import { formatCurrency } from '@/utils/formatCurrency';
import { useFlightBookingStore } from '@/store/useFlightBookingStore';
import FlightPreview from './FlightPreview';

import {
    ClockIcon,
    CalendarIcon,
    BriefcaseIcon,
    UserIcon,
    ShieldCheckIcon,
    BuildingLibraryIcon,
    CheckCircleIcon,
    EnvelopeIcon,
    PhoneIcon,
} from '@heroicons/react/24/outline';

const BookingSummary: React.FC = () => {
    // Get state from the store
    const {
        flight,
        returnFlight,
        isReturnFlight,
        passengers,
        contactInfo,
        paymentMethod,
        isSubmitting,
        submissionSuccess,
        flightType
    } = useFlightBookingStore();

    // Safety check
    if (!flight) {
        return <div className="text-center p-4">Không tìm thấy thông tin chuyến bay</div>;
    }

    // Calculate total baggage price
    const calculateBaggageTotal = (): number => {
        let total = 0;
        passengers.forEach(passenger => {
            if (passenger.ListBaggage && passenger.ListBaggage.length > 0) {
                passenger.ListBaggage.forEach(item => {
                    total += item.Price;
                });
            }
        });
        return total;
    };

    // Get number of passengers by type
    const getPassengerCountByType = (type: 'ADT' | 'CHD' | 'INF'): number => {
        return passengers.filter(p => p.Type === type).length;
    };

    // Format a date (DDMMYYYY) to display format (DD/MM/YYYY)
    const formatBirthday = (birthday: string): string => {
        if (!birthday || birthday.length !== 8) {
            return 'N/A';
        }
        return `${birthday.substring(0, 2)}/${birthday.substring(2, 4)}/${birthday.substring(4, 8)}`;
    };

    // Calculate total price (flight + return flight if any + baggage)
    const calculateTotalPrice = (): number => {
        let total = flight.TotalPrice;

        if (isReturnFlight && returnFlight) {
            total += returnFlight.TotalPrice;
        }

        total += calculateBaggageTotal();

        return total;
    };

    // Get payment method display text
    const getPaymentMethodText = (): string => {
        return paymentMethod === 'bank_transfer'
            ? 'Chuyển khoản ngân hàng'
            : 'Thanh toán tại văn phòng';
    };

    return (
        <div className="space-y-6">
            {/* Success message */}
            {submissionSuccess && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6 flex items-center">
                    <CheckCircleIcon className="h-8 w-8 text-green-500 mr-3" />
                    <div>
                        <h3 className="font-bold text-green-800">Đặt vé thành công!</h3>
                        <p className="text-green-700">
                            Thông tin đặt vé đã được gửi đến email của bạn. Vui lòng kiểm tra email và hoàn tất thanh toán.
                        </p>
                    </div>
                </div>
            )}

            {/* Flights information */}
            <section>
                <h3 className="text-lg font-medium text-gray-900 mb-4">
                    Thông tin chuyến bay
                </h3>

                {/* Departure flight */}
                <div className="mb-4">
                    <FlightPreview

                        showBaggageInfo={true}
                    />
                </div>

                {/* Return flight if available */}
                {isReturnFlight && returnFlight && (
                    <div>
                        <FlightPreview
                            showBaggageInfo={true}
                        />
                    </div>
                )}
            </section>

            {/* Passengers information */}
            <section className="bg-white p-5 rounded-lg border border-gray-200 shadow-sm">
                <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
                    <UserIcon className="h-5 w-5 mr-2" />
                    Thông tin hành khách
                </h3>

                <div className="space-y-6">
                    {/* Adults */}
                    {getPassengerCountByType('ADT') > 0 && (
                        <div>
                            <h4 className="font-medium text-gray-700 mb-2">
                                Người lớn ({getPassengerCountByType('ADT')})
                            </h4>
                            <div className="divide-y divide-gray-200">
                                {passengers
                                    .filter(p => p.Type === 'ADT')
                                    .map((passenger, index) => (
                                        <div
                                            key={`adult-${passenger.Index}`}
                                            className={`py-3 ${index === 0 ? 'pt-0' : ''}`}
                                        >
                                            <div className="grid grid-cols-3 sm:grid-cols-4 gap-y-2">
                                                <div className="text-gray-600 text-sm">Họ tên:</div>
                                                <div className="col-span-2 sm:col-span-3 font-medium">
                                                    {passenger.Gender ? 'Ông' : 'Bà'} {passenger.LastName} {passenger.FirstName}
                                                </div>

                                                <div className="text-gray-600 text-sm">Ngày sinh:</div>
                                                <div className="col-span-2 sm:col-span-3">
                                                    {formatBirthday(passenger.Birthday)}
                                                </div>

                                                {/* Display for international flights */}
                                                {flightType === 'international' && (
                                                    <>
                                                        <div className="text-gray-600 text-sm">Hộ chiếu:</div>
                                                        <div className="col-span-2 sm:col-span-3">
                                                            {passenger.PassportNumber || 'N/A'}
                                                        </div>
                                                    </>
                                                )}

                                                {/* Baggage details */}
                                                <div className="text-gray-600 text-sm">Hành lý:</div>
                                                <div className="col-span-2 sm:col-span-3">
                                                    {passenger.ListBaggage && passenger.ListBaggage.length > 0 ? (
                                                        <div className="space-y-1">
                                                            {passenger.ListBaggage.map((baggage, idx) => (
                                                                <div key={`baggage-${idx}`} className="flex items-center justify-between bg-gray-50 px-3 py-2 rounded">
                                                                    <div className="flex items-center">
                                                                        <span className={`${baggage.Leg === 0 ? 'text-blue-600' : 'text-indigo-600'} mr-2`}>
                                                                            {baggage.Leg === 0 ? '• Chuyến đi: ' : '• Chuyến về: '}
                                                                        </span>
                                                                        <span className="font-medium">{baggage.Name}</span>
                                                                    </div>
                                                                    <span className="text-blue-600 font-medium">
                                                                        {formatCurrency(baggage.Price)} {baggage.Currency}
                                                                    </span>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    ) : (
                                                        <span className="bg-gray-50 px-3 py-2 rounded inline-block">Không mua thêm</span>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    ))
                                }
                            </div>
                        </div>
                    )}

                    {/* Children */}
                    {getPassengerCountByType('CHD') > 0 && (
                        <div>
                            <h4 className="font-medium text-gray-700 mb-2">
                                Trẻ em ({getPassengerCountByType('CHD')})
                            </h4>
                            <div className="divide-y divide-gray-200">
                                {/* Similar structure as Adults */}
                                {passengers
                                    .filter(p => p.Type === 'CHD')
                                    .map((passenger, index) => (
                                        <div
                                            key={`child-${passenger.Index}`}
                                            className={`py-3 ${index === 0 ? 'pt-0' : ''}`}
                                        >
                                            {/* Similar grid structure */}
                                            <div className="grid grid-cols-3 sm:grid-cols-4 gap-y-2">
                                                <div className="text-gray-600 text-sm">Họ tên:</div>
                                                <div className="col-span-2 sm:col-span-3 font-medium">
                                                    {passenger.Gender ? 'Bé trai' : 'Bé gái'} {passenger.LastName} {passenger.FirstName}
                                                </div>

                                                <div className="text-gray-600 text-sm">Ngày sinh:</div>
                                                <div className="col-span-2 sm:col-span-3">
                                                    {formatBirthday(passenger.Birthday)}
                                                </div>

                                                {/* Rest of fields similar to adults */}
                                            </div>
                                        </div>
                                    ))
                                }
                            </div>
                        </div>
                    )}

                    {/* Infants */}
                    {getPassengerCountByType('INF') > 0 && (
                        <div>
                            <h4 className="font-medium text-gray-700 mb-2">
                                Em bé ({getPassengerCountByType('INF')})
                            </h4>
                            <div className="divide-y divide-gray-200">
                                {/* Similar structure as Adults */}
                                {passengers
                                    .filter(p => p.Type === 'INF')
                                    .map((passenger, index) => (
                                        <div
                                            key={`infant-${passenger.Index}`}
                                            className={`py-3 ${index === 0 ? 'pt-0' : ''}`}
                                        >
                                            {/* Similar grid structure */}
                                            <div className="grid grid-cols-3 sm:grid-cols-4 gap-y-2">
                                                <div className="text-gray-600 text-sm">Họ tên:</div>
                                                <div className="col-span-2 sm:col-span-3 font-medium">
                                                    {passenger.Gender ? 'Bé trai' : 'Bé gái'} {passenger.LastName} {passenger.FirstName}
                                                </div>

                                                <div className="text-gray-600 text-sm">Ngày sinh:</div>
                                                <div className="col-span-2 sm:col-span-3">
                                                    {formatBirthday(passenger.Birthday)}
                                                </div>

                                                {/* Rest of fields similar to adults */}
                                            </div>
                                        </div>
                                    ))
                                }
                            </div>
                        </div>
                    )}
                </div>
            </section>

            {/* Contact information */}
            <section className="bg-white p-5 rounded-lg border border-gray-200 shadow-sm">
                <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
                    <UserIcon className="h-5 w-5 mr-2" />
                    Thông tin liên hệ
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6">
                    <div className="flex items-start">
                        <UserIcon className="h-5 w-5 text-gray-500 mr-2" />
                        <div>
                            <div className="text-sm text-gray-600">Họ tên:</div>
                            <div className="font-medium">
                                {contactInfo.Gender ? 'Ông' : 'Bà'} {contactInfo.LastName} {contactInfo.FirstName}
                            </div>
                        </div>
                    </div>

                    <div className="flex items-start">
                        <PhoneIcon className="h-5 w-5 text-gray-500 mr-2" />
                        <div>
                            <div className="text-sm text-gray-600">Điện thoại:</div>
                            <div className="font-medium">{contactInfo.Phone}</div>
                        </div>
                    </div>

                    <div className="flex items-start">
                        <EnvelopeIcon className="h-5 w-5 text-gray-500 mr-2" />
                        <div>
                            <div className="text-sm text-gray-600">Email:</div>
                            <div className="font-medium">{contactInfo.Email}</div>
                        </div>
                    </div>

                    {contactInfo.Address && (
                        <div className="flex items-start sm:col-span-2">
                            <CalendarIcon className="h-5 w-5 text-gray-500 mr-2" />
                            <div>
                                <div className="text-sm text-gray-600">Địa chỉ:</div>
                                <div className="font-medium">{contactInfo.Address}</div>
                            </div>
                        </div>
                    )}

                    {contactInfo.Description && (
                        <div className="flex items-start sm:col-span-2">
                            <ClockIcon className="h-5 w-5 text-gray-500 mr-2" />
                            <div>
                                <div className="text-sm text-gray-600">Ghi chú:</div>
                                <div>{contactInfo.Description}</div>
                            </div>
                        </div>
                    )}
                </div>
            </section>

            {/* Payment information */}
            <section className="bg-white p-5 rounded-lg border border-gray-200 shadow-sm">
                <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
                    {paymentMethod === 'bank_transfer'
                        ? <BuildingLibraryIcon className="h-5 w-5 mr-2" />
                        : <ShieldCheckIcon className="h-5 w-5 mr-2" />
                    }
                    Phương thức thanh toán
                </h3>

                <div className="flex items-center mb-4">
                    <div className={`flex-shrink-0 p-2 rounded-full mr-3 ${paymentMethod === 'bank_transfer'
                        ? 'bg-blue-100 text-blue-600'
                        : 'bg-green-100 text-green-600'
                        }`}>
                        {paymentMethod === 'bank_transfer'
                            ? <BuildingLibraryIcon className="h-5 w-5" />
                            : <ShieldCheckIcon className="h-5 w-5" />
                        }
                    </div>
                    <div>
                        <div className="font-medium">{getPaymentMethodText()}</div>
                        <div className="text-sm text-gray-600">
                            {paymentMethod === 'bank_transfer'
                                ? 'Chuyển khoản đến tài khoản ngân hàng của VietnamTickets'
                                : 'Thanh toán trực tiếp tại văn phòng Vietnam Tickets'
                            }
                        </div>
                    </div>
                </div>

                {paymentMethod === 'bank_transfer' && (
                    <div className="bg-blue-50 border border-blue-200 rounded-md p-3 text-sm text-blue-800">
                        <p className="font-medium mb-1">Thông tin tài khoản:</p>
                        <p>Ngân hàng: <strong>Vietcombank</strong></p>
                        <p>Số tài khoản: <strong>0123456789</strong></p>
                        <p>Chủ tài khoản: <strong>CÔNG TY CỔ PHẦN DU LỊCH VIETNAM TICKETS</strong></p>
                    </div>
                )}
            </section>

            {/* Price details */}
            <section className="bg-white p-5 rounded-lg border border-gray-200 shadow-sm">
                <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
                    <BriefcaseIcon className="h-5 w-5 mr-2" />
                    Chi tiết giá
                </h3>

                <div className="space-y-3">
                    {/* Departing flight */}
                    <div className="flex justify-between items-center">
                        <div>
                            <div className="font-medium">Chuyến đi: {flight.StartPoint} - {flight.EndPoint}</div>
                            <div className="text-sm text-gray-600">
                                {getPassengerCountByType('ADT')} người lớn
                                {getPassengerCountByType('CHD') > 0 && `, ${getPassengerCountByType('CHD')} trẻ em`}
                                {getPassengerCountByType('INF') > 0 && `, ${getPassengerCountByType('INF')} em bé`}
                            </div>
                        </div>
                        <div className="font-medium text-blue-600">
                            {formatCurrency(flight.TotalPrice)}
                        </div>
                    </div>

                    {/* Return flight if available */}
                    {isReturnFlight && returnFlight && (
                        <div className="flex justify-between items-center">
                            <div>
                                <div className="font-medium">Chuyến về: {returnFlight.StartPoint} - {returnFlight.EndPoint}</div>
                                <div className="text-sm text-gray-600">
                                    {getPassengerCountByType('ADT')} người lớn
                                    {getPassengerCountByType('CHD') > 0 && `, ${getPassengerCountByType('CHD')} trẻ em`}
                                    {getPassengerCountByType('INF') > 0 && `, ${getPassengerCountByType('INF')} em bé`}
                                </div>
                            </div>
                            <div className="font-medium text-blue-600">
                                {formatCurrency(returnFlight.TotalPrice)}
                            </div>
                        </div>
                    )}

                    {/* Baggage */}
                    {calculateBaggageTotal() > 0 && (
                        <div className="flex justify-between items-center">
                            <div>
                                <div className="font-medium">Hành lý bổ sung</div>
                            </div>
                            <div className="font-medium text-blue-600">
                                {formatCurrency(calculateBaggageTotal())}
                            </div>
                        </div>
                    )}

                    <div className="border-t border-gray-200 pt-3 mt-3">
                        <div className="flex justify-between items-center">
                            <div className="font-bold text-lg">Tổng cộng</div>
                            <div className="font-bold text-xl text-blue-700">
                                {formatCurrency(calculateTotalPrice())}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Booking terms */}
            <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                <h4 className="font-medium text-yellow-800 mb-2">Điều khoản đặt vé:</h4>
                <ul className="list-disc list-inside text-sm text-yellow-700 space-y-1">
                    <li>Vé máy bay sau khi đặt không được hoàn tiền.</li>
                    <li>Bạn có thể thay đổi ngày giờ bay với một khoản phí.</li>
                    <li>Giá vé có thể thay đổi nếu thời gian thanh toán kéo dài.</li>
                    <li>Vui lòng thanh toán trong vòng 24 giờ để đảm bảo đơn đặt vé được xác nhận.</li>
                </ul>
            </div>


        </div>
    );
};

export default BookingSummary;
