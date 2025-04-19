'use client';
import React from 'react';
import { formatCurrency } from '@/utils/formatCurrency';
import { useFlightBookingStore } from '@/store/useFlightBookingStore';
import UnifiedFlightPreview from './UnifiedFlightPreview';

import {
    UserIcon,
    ShieldCheckIcon,
    BuildingLibraryIcon,
    EnvelopeIcon,
    PaperAirplaneIcon,
} from '@heroicons/react/24/outline';
import { useShallow } from 'zustand/shallow';

const BookingSummary: React.FC = () => {
    // Get state from the store
    const {
        departFlight,
        returnFlight,
        passengers,
        contactInfo,
        paymentMethod,
        flightType
    } = useFlightBookingStore(useShallow(state => ({
        departFlight: state.departFlight,
        returnFlight: state.returnFlight,
        passengers: state.passengers,
        contactInfo: state.contactInfo,
        paymentMethod: state.paymentMethod,
        flightType: state.flightType
    })));

    // Safety check
    if (!departFlight) {
        return <div className="text-center p-4">Không tìm thấy thông tin chuyến bay</div>;
    }


    const isInter = flightType === 'international';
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
        let total = departFlight.TotalPrice;

        // For domestic flights, add return flight price separately
        // For international flights with return, the price is already included in departFlight.TotalPrice
        if (returnFlight && !isInter) {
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

            {/* Flight Information */}
            <section className="bg-white p-5 rounded-lg border border-gray-200 shadow-sm">
                <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
                    <PaperAirplaneIcon className="h-5 w-5 mr-2 transform rotate-45" />
                    Thông tin chuyến bay
                </h3>

                <div className="space-y-6">
                    {/* Outbound Flight */}
                    <div>
                        <UnifiedFlightPreview
                            flight={departFlight}
                            showBaggageInfo={false}
                            flightType="outbound"
                            showPriceInfo={isInter && returnFlight ? false : true}
                        />
                    </div>

                    {/* Return Flight (if applicable) */}
                    {returnFlight && (
                        <div>
                            <UnifiedFlightPreview
                                flight={returnFlight}
                                showBaggageInfo={false}
                                flightType="return"
                                showPriceInfo={isInter && returnFlight ? false : true}
                            />
                        </div>
                    )}
                </div>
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
                            <div className="space-y-3">
                                {passengers
                                    .filter(p => p.Type === 'ADT')
                                    .map((passenger, index) => (
                                        <div key={index} className="border-b pb-2">
                                            <p className="text-sm text-gray-700">
                                                {passenger.FirstName} {passenger.LastName}
                                            </p>
                                            <p className="text-sm text-gray-500">
                                                Ngày sinh: {formatBirthday(passenger.Birthday)}
                                            </p>
                                            {flightType === 'international' && (
                                                <p className="text-sm text-gray-500">
                                                    Hộ chiếu: {passenger.PassportNumber || 'N/A'}
                                                </p>
                                            )}
                                        </div>
                                    ))}
                            </div>
                        </div>
                    )}

                    {/* Children */}
                    {getPassengerCountByType('CHD') > 0 && (
                        <div>
                            <h4 className="font-medium text-gray-700 mb-2">
                                Trẻ em ({getPassengerCountByType('CHD')})
                            </h4>
                            <div className="space-y-3">
                                {passengers
                                    .filter(p => p.Type === 'CHD')
                                    .map((passenger, index) => (
                                        <div key={index} className="border-b pb-2">
                                            <p className="text-sm text-gray-700">
                                                {passenger.FirstName} {passenger.LastName}
                                            </p>
                                            <p className="text-sm text-gray-500">
                                                Ngày sinh: {formatBirthday(passenger.Birthday)}
                                            </p>
                                        </div>
                                    ))}
                            </div>
                        </div>
                    )}

                    {/* Infants */}
                    {getPassengerCountByType('INF') > 0 && (
                        <div>
                            <h4 className="font-medium text-gray-700 mb-2">
                                Em bé ({getPassengerCountByType('INF')})
                            </h4>
                            <div className="space-y-3">
                                {passengers
                                    .filter(p => p.Type === 'INF')
                                    .map((passenger, index) => (
                                        <div key={index} className="border-b pb-2">
                                            <p className="text-sm text-gray-700">
                                                {passenger.FirstName} {passenger.LastName}
                                            </p>
                                            <p className="text-sm text-gray-500">
                                                Ngày sinh: {formatBirthday(passenger.Birthday)}
                                            </p>
                                        </div>
                                    ))}
                            </div>
                        </div>
                    )}
                </div>
            </section>

            {/* Contact information */}
            <section className="bg-white p-5 rounded-lg border border-gray-200 shadow-sm">
                <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
                    <EnvelopeIcon className="h-5 w-5 mr-2" />
                    Thông tin liên hệ
                </h3>
                <div className="space-y-2">
                    <p className="text-gray-700">
                        <span className="font-medium">Tên: </span>
                        {contactInfo.FirstName} {contactInfo.LastName}
                    </p>
                    <p className="text-gray-700">
                        <span className="font-medium">Email: </span>
                        {contactInfo.Email}
                    </p>
                    <p className="text-gray-700">
                        <span className="font-medium">Điện thoại: </span>
                        {contactInfo.Phone}
                    </p>
                    {contactInfo.Description && (
                        <p className="text-gray-700">
                            <span className="font-medium">Ghi chú: </span>
                            {contactInfo.Description}
                        </p>
                    )}
                </div>
            </section>

            {/* Payment information */}
            <section className="bg-white p-5 rounded-lg border border-gray-200 shadow-sm">
                <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
                    <BuildingLibraryIcon className="h-5 w-5 mr-2" />
                    Thanh toán
                </h3>
                <p className="text-gray-700 mb-2">
                    <span className="font-medium">Phương thức thanh toán: </span>
                    {getPaymentMethodText()}
                </p>
                {paymentMethod === 'bank_transfer' && (
                    <div className="bg-blue-50 border border-blue-100 rounded p-4">
                        <p className="text-sm text-blue-800 font-medium mb-2">
                            Thông tin chuyển khoản
                        </p>
                        <ul className="text-sm text-blue-700 space-y-1">
                            <li>Ngân hàng: Vietcombank</li>
                            <li>Số tài khoản: 1022328868</li>
                            <li>Chủ tài khoản: CÔNG TY TNHH DU LỊCH VIETNAM TICKETS</li>
                            <li>Nội dung: [Tên khách hàng] - [Số điện thoại]</li>
                        </ul>
                    </div>
                )}
            </section>

            {/* Price summary */}
            <section className="bg-white p-5 rounded-lg border border-gray-200 shadow-sm">
                <h3 className="text-lg font-medium text-gray-900 mb-4">
                    Thông tin giá
                </h3>
                <div className="space-y-2 border-b pb-4 mb-4">
                    {isInter && returnFlight ? (
                        <div className="flex justify-between">
                            <span className="text-gray-600">Giá vé khứ hồi</span>
                            <span>{formatCurrency(departFlight.TotalPrice)}</span>
                        </div>
                    ) : (
                        <>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Giá vé chuyến đi</span>
                                <span>{formatCurrency(departFlight.TotalPrice)}</span>
                            </div>
                            {returnFlight && (
                                <div className="flex justify-between">
                                    <span className="text-gray-600">Giá vé chuyến về</span>
                                    <span>{formatCurrency(returnFlight.TotalPrice)}</span>
                                </div>
                            )}
                        </>
                    )}
                    <div className="flex justify-between">
                        <span className="text-gray-600">Hành lý bổ sung</span>
                        <span>{formatCurrency(calculateBaggageTotal())}</span>
                    </div>
                </div>
                <div className="flex justify-between font-medium text-lg">
                    <span>Tổng cộng</span>
                    <span className="text-blue-600">{formatCurrency(calculateTotalPrice())}</span>
                </div>
            </section>

            {/* Cancellation policy */}
            <section className="bg-white p-5 rounded-lg border border-gray-200 shadow-sm">
                <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
                    <ShieldCheckIcon className="h-5 w-5 mr-2" />
                    Chính sách hoàn hủy
                </h3>
                <ul className="text-sm text-gray-700 space-y-2">
                    <li>• Hủy trước 24h: Hoàn 70% giá vé</li>
                    <li>• Hủy trong vòng 24h: Không hoàn tiền</li>
                    <li>• Thay đổi ngày bay: Phụ thu 300.000₫ + chênh lệch giá vé (nếu có)</li>
                </ul>
            </section>
        </div>
    );
};

export default BookingSummary;
