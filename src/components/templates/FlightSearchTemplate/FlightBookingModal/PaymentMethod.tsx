'use client';
import React from 'react';
import { PaymentMethodType } from './types';
import { useFlightBookingStore } from '@/store/useFlightBookingStore';
import Button from '@/components/atoms/Button';
import { BuildingLibraryIcon, CreditCardIcon, ShieldCheckIcon } from '@heroicons/react/24/outline';

const PaymentMethod: React.FC = () => {
    // Get state and actions from the store
    const { paymentMethod, setPaymentMethod } = useFlightBookingStore();

    // Payment methods definition
    const paymentOptions: Array<{
        id: PaymentMethodType;
        title: string;
        description: string;
        icon: React.ReactNode;
    }> = [
            {
                id: 'bank_transfer',
                title: 'Chuyển khoản ngân hàng',
                description: 'Chuyển khoản tới tài khoản của VietnamTickets. Đặt vé sẽ được xác nhận sau khi nhận được thanh toán.',
                icon: <BuildingLibraryIcon className="w-6 h-6" />
            },
            {
                id: 'office_payment',
                title: 'Thanh toán tại văn phòng',
                description: 'Đến trực tiếp văn phòng để thanh toán bằng tiền mặt hoặc thẻ.',
                icon: <CreditCardIcon className="w-6 h-6" />
            }
        ];

    return (
        <div className="space-y-6">
            <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
                <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
                    <CreditCardIcon className="w-5 h-5 mr-2" />
                    Chọn phương thức thanh toán
                </h3>

                <div className="space-y-4">
                    {paymentOptions.map((option) => (
                        <div
                            key={option.id}
                            className={`border rounded-lg p-4 transition-all ${paymentMethod === option.id
                                ? 'border-blue-500 bg-blue-50'
                                : 'border-gray-200 hover:border-gray-300'
                                }`}
                            onClick={() => setPaymentMethod(option.id)}
                        >
                            <div className="flex items-start">
                                <div className={`flex-shrink-0 p-2 rounded-full mr-3 ${paymentMethod === option.id
                                    ? 'bg-blue-100 text-blue-600'
                                    : 'bg-gray-100 text-gray-500'
                                    }`}>
                                    {option.icon}
                                </div>

                                <div className="flex-grow">
                                    <div className="flex items-center justify-between">
                                        <h4 className="font-medium text-gray-800">{option.title}</h4>
                                        <div>
                                            <input
                                                type="radio"
                                                checked={paymentMethod === option.id}
                                                onChange={() => setPaymentMethod(option.id)}
                                                className="h-4 w-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                                            />
                                        </div>
                                    </div>

                                    <p className="text-sm text-gray-600 mt-1">
                                        {option.description}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Payment instructions */}
            {paymentMethod === 'bank_transfer' && (
                <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
                    <h3 className="text-base font-medium text-gray-900 mb-3">
                        Thông tin chuyển khoản
                    </h3>

                    <div className="space-y-3 text-sm">
                        <div className="grid grid-cols-4 gap-2">
                            <div className="text-gray-600">Ngân hàng:</div>
                            <div className="col-span-3 font-medium">Ngân hàng TMCP Ngoại thương Việt Nam (Vietcombank) - Chi Nhánh Sài Gòn</div>
                        </div>

                        <div className="grid grid-cols-4 gap-2">
                            <div className="text-gray-600">Số tài khoản:</div>
                            <div className="col-span-3 font-medium">0331000517003</div>
                        </div>

                        <div className="grid grid-cols-4 gap-2">
                            <div className="text-gray-600">Chủ tài khoản:</div>
                            <div className="col-span-3 font-medium">CÔNG TY CỔ PHẦN VIỆT NAM TICKETS</div>
                        </div>

                        <div className="grid grid-cols-4 gap-2">
                            <div className="text-gray-600">Nội dung CK:</div>
                            <div className="col-span-3 font-medium">FLIGHTCODE-SĐT</div>
                        </div>
                    </div>

                    <div className="mt-4 bg-yellow-50 p-3 rounded-md border border-yellow-200">
                        <p className="text-sm text-yellow-800">
                            <strong>Lưu ý:</strong> Vé sẽ được xác nhận và xuất sau khi chúng tôi nhận được tiền chuyển khoản của bạn.
                            Vui lòng ghi đúng nội dung chuyển khoản để chúng tôi có thể xác nhận thanh toán của bạn nhanh chóng.
                        </p>
                    </div>
                </div>
            )}

            {paymentMethod === 'office_payment' && (
                <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
                    <h3 className="text-base font-medium text-gray-900 mb-3">
                        Địa chỉ văn phòng
                    </h3>

                    <div className="space-y-3 text-sm">
                        <div className="grid grid-cols-4 gap-2">
                            <div className="text-gray-600">Địa chỉ:</div>
                            <div className="col-span-3 font-medium">69 Võ Thị Sáu, P.6, Q.3 Hồ Chí Minh</div>
                        </div>

                        <div className="grid grid-cols-4 gap-2">
                            <div className="text-gray-600">Giờ làm việc:</div>
                            <div className="col-span-3 font-medium">Thứ Hai - Thứ Bảy: 8:00 - 17:30</div>
                        </div>

                        <div className="grid grid-cols-4 gap-2">
                            <div className="text-gray-600">Hotline:</div>
                            <div className="col-span-3 font-medium">1900 3173</div>
                        </div>
                    </div>

                    <div className="mt-4 bg-yellow-50 p-3 rounded-md border border-yellow-200">
                        <p className="text-sm text-yellow-800">
                            <strong>Lưu ý:</strong> Vui lòng mang theo CMND/CCCD khi đến thanh toán tại văn phòng.
                            Vé sẽ được xuất ngay sau khi bạn hoàn tất thanh toán.
                        </p>
                    </div>
                </div>
            )}

            {/* Security notice */}
            <div className="bg-green-50 p-4 rounded-lg border border-green-200 flex items-start">
                <ShieldCheckIcon className="w-5 h-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-green-800">
                    Mọi thông tin thanh toán của bạn đều được bảo mật và mã hóa.
                    Chúng tôi cam kết không chia sẻ thông tin của bạn với bất kỳ bên thứ ba nào ngoài mục đích hoàn thành giao dịch đặt vé.
                </p>
            </div>
        </div>
    );
};

export default PaymentMethod;
