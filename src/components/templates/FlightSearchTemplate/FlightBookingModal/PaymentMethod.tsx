import React from 'react';
import { BuildingLibraryIcon, UserIcon } from '@heroicons/react/24/outline';
import Button from '@/components/atoms/Button';
import { PaymentMethodType } from './types';

interface PaymentMethodProps {
    selectedMethod: PaymentMethodType;
    onSelectMethod: (method: PaymentMethodType) => void;
    onBack: () => void;
    onNext: () => void;
}

const PaymentMethod: React.FC<PaymentMethodProps> = ({
    selectedMethod,
    onSelectMethod,
    onBack,
    onNext
}) => {
    // Payment methods available
    const paymentMethods = [
        {
            id: 'bank_transfer',
            name: 'Chuyển khoản ngân hàng',
            description: 'Chuyển khoản đến tài khoản ngân hàng của chúng tôi',
            icon: <BuildingLibraryIcon className="h-6 w-6" />
        },
        {
            id: 'office_payment',
            name: 'Thanh toán tại văn phòng',
            description: 'Đến văn phòng của chúng tôi để thanh toán trực tiếp',
            icon: <UserIcon className="h-6 w-6" />
        }
    ];

    return (
        <div className="flex flex-col">
            <h3 className="font-medium text-gray-800 mb-4">Chọn phương thức thanh toán</h3>

            <div className="space-y-3 mb-6">
                {paymentMethods.map((method) => (
                    <div
                        key={method.id}
                        className={`p-4 border rounded-lg cursor-pointer transition-colors ${selectedMethod === method.id
                            ? 'border-blue-500 bg-blue-50'
                            : 'border-gray-200 hover:border-blue-300'
                            }`}
                        onClick={() => onSelectMethod(method.id as PaymentMethodType)}
                    >
                        <div className="flex items-center">
                            <div className={`w-5 h-5 rounded-full border flex-shrink-0 mr-4 ${selectedMethod === method.id ? 'border-blue-500' : 'border-gray-300'
                                }`}>
                                {selectedMethod === method.id && (
                                    <div className="w-3 h-3 bg-blue-500 rounded-full m-auto"></div>
                                )}
                            </div>
                            <div className="flex items-center flex-grow">
                                <div className="mr-3 text-blue-600">
                                    {method.icon}
                                </div>
                                <div>
                                    <h4 className="font-medium text-gray-800">{method.name}</h4>
                                    <p className="text-sm text-gray-500">{method.description}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {selectedMethod === 'bank_transfer' && (
                <div className="bg-blue-50 p-4 rounded-lg mb-5">
                    <h4 className="font-medium text-blue-800 mb-2">Thông tin chuyển khoản</h4>
                    <div className="space-y-2 text-sm">
                        <p><span className="font-medium">Ngân hàng:</span> Vietcombank</p>
                        <p><span className="font-medium">Số tài khoản:</span> 1234567890</p>
                        <p><span className="font-medium">Chủ tài khoản:</span> CÔNG TY VIETNAMTICKETS</p>
                        <p><span className="font-medium">Nội dung chuyển khoản:</span> Họ tên + Số điện thoại</p>
                        <p className="text-xs italic mt-2">Lưu ý: Vui lòng chuyển khoản trong vòng 24 giờ sau khi đặt vé.</p>
                    </div>
                </div>
            )}

            {selectedMethod === 'office_payment' && (
                <div className="bg-blue-50 p-4 rounded-lg mb-5">
                    <h4 className="font-medium text-blue-800 mb-2">Thanh toán tại văn phòng</h4>
                    <div className="space-y-2 text-sm">
                        <p><span className="font-medium">Địa chỉ:</span> 123 Nguyễn Văn Linh, Quận 7, TP.HCM</p>
                        <p><span className="font-medium">Giờ làm việc:</span> 8:00 - 17:30 (Thứ 2 - Thứ 6)</p>
                        <p><span className="font-medium">Điện thoại:</span> 028 1234 5678</p>
                        <p className="text-xs italic mt-2">Lưu ý: Vui lòng thanh toán trong vòng 24 giờ sau khi đặt vé.</p>
                    </div>
                </div>
            )}

            <div className="mt-6 flex justify-between">
                <Button
                    type="button"
                    onClick={onBack}
                    className="px-6 py-2 bg-gray-200 text-gray-800 hover:bg-gray-300"
                >
                    Quay lại
                </Button>
                <Button
                    type="button"
                    onClick={onNext}
                    className="px-6 py-2"
                >
                    Tiếp tục
                </Button>
            </div>
        </div>
    );
};

export default PaymentMethod;
