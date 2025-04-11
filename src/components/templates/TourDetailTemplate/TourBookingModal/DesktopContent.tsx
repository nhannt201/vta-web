import React from 'react';
import Image from 'next/image';
import {
    CheckCircleIcon,
    InformationCircleIcon,
} from '@heroicons/react/24/outline';
import { TourContent } from '@/types/content';
import { formatDate } from '@/utils/dateUtils';

interface DesktopContentProps {
    tour: TourContent;
    step: 'form' | 'success';
    bookingData: {
        fullName: string;
        email: string;
        phone: string;
        note: string;
    };
    handleChange: (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    ) => void;
    handleSubmit: (e: React.FormEvent) => void;
    departureDate: string;
    returnDate: string;
    adults: number;
    children: number;
    infants: number;
    days: number;
    nights: number;
    displayPrice: number;
    totalPrice: number;
    isBookingValid: boolean;
    onClose: () => void;
    pickupLocation?: string;
    departureLocation?: string;
    childPrice: number;
    discount: number;
    originalPrice: number;
}

const DesktopContent: React.FC<DesktopContentProps> = ({
    tour,
    step,
    bookingData,
    handleChange,
    handleSubmit,
    departureDate,
    returnDate,
    adults,
    children,
    infants,
    days,
    nights,
    displayPrice,
    totalPrice,
    isBookingValid,
    onClose,
    pickupLocation,
    departureLocation,
    childPrice,
    discount,
    originalPrice,
}) => {
    return step === 'form' ? (
        <div className="grid grid-cols-5 gap-6">
            {/* Left side - Tour info */}
            <div className="col-span-2 border-r border-gray-200 pr-6 pt-6 pl-6 pb-6">
                <div className="mb-6">
                    <div className="rounded-lg overflow-hidden mb-4 h-48 relative">
                        <Image
                            src={tour.images[0]}
                            alt={tour.title}
                            fill
                            sizes="(max-width: 768px) 100vw, 300px"
                            className="object-cover"
                            priority
                        />
                    </div>
                    <div>
                        <h3 className="font-bold text-lg mb-1">{tour.title}</h3>
                        <p className="text-gray-600 text-sm mb-2 line-clamp-2">{tour.description}</p>
                    </div>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-medium mb-3">Chi tiết đặt tour</h4>
                    <div className="space-y-3 text-sm">
                        <div className="flex justify-between">
                            <span className="text-gray-600">Thời gian tour:</span>
                            <span className="font-medium">
                                {days} ngày {nights} đêm
                            </span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-600">Ngày khởi hành:</span>
                            <span className="font-medium">{formatDate(departureDate)}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-600">Ngày kết thúc:</span>
                            <span className="font-medium">{formatDate(returnDate)}</span>
                        </div>
                        {departureLocation && (
                            <div className="flex justify-between">
                                <span className="text-gray-600">Điểm khởi hành:</span>
                                <span className="font-medium">{departureLocation}</span>
                            </div>
                        )}
                        {pickupLocation && (
                            <div className="flex justify-between">
                                <span className="text-gray-600">Điểm đón:</span>
                                <span className="font-medium">{pickupLocation}</span>
                            </div>
                        )}
                        <div className="flex justify-between">
                            <span className="text-gray-600">Số khách:</span>
                            <span className="font-medium">
                                {adults} người lớn
                                {children > 0 ? `, ${children} trẻ em` : ''}
                                {infants > 0 ? `, ${infants} em bé` : ''}
                            </span>
                        </div>
                        <div className="pt-2 mt-2 border-t border-gray-200">
                            <div className="flex justify-between">
                                <span className="text-gray-600">Giá tour người lớn:</span>
                                <span className="font-medium">{displayPrice.toLocaleString()}₫</span>
                            </div>
                            {children > 0 && (
                                <div className="flex justify-between">
                                    <span className="text-gray-600">Giá tour trẻ em:</span>
                                    <span className="font-medium">{childPrice.toLocaleString()}₫</span>
                                </div>
                            )}
                            {discount > 0 && (
                                <div className="flex justify-between text-green-600">
                                    <span>Giảm giá:</span>
                                    <span className="font-medium">-{discount}%</span>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Right side - Booking form */}
            <div className="col-span-3 pt-6 pr-6 pb-6">
                <form onSubmit={handleSubmit}>
                    <h3 className="font-semibold text-lg mb-4">Thông tin người đặt</h3>

                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Họ và tên
                            </label>
                            <input
                                type="text"
                                name="fullName"
                                value={bookingData.fullName}
                                onChange={handleChange}
                                required
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="Họ và tên của bạn"
                            />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Email
                                </label>
                                <input
                                    type="email"
                                    name="email"
                                    value={bookingData.email}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    placeholder="Email của bạn"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Số điện thoại
                                </label>
                                <input
                                    type="tel"
                                    name="phone"
                                    value={bookingData.phone}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    placeholder="Số điện thoại của bạn"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Ghi chú đặc biệt
                            </label>
                            <textarea
                                name="note"
                                value={bookingData.note}
                                onChange={handleChange}
                                rows={4}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="Yêu cầu đặc biệt, thông tin thêm về người tham gia tour, nhu cầu ăn uống..."
                            />
                        </div>

                        <div className="bg-blue-50 p-4 rounded-lg text-sm text-blue-700">
                            <div className="flex items-start">
                                <InformationCircleIcon className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5 mr-2" />
                                <p>
                                    Thông tin chi tiết về đặt tour sẽ được gửi đến email của
                                    bạn. Đội ngũ tư vấn viên của chúng tôi sẽ liên hệ với bạn trong thời gian
                                    sớm nhất để xác nhận và hướng dẫn thanh toán.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Terms and conditions */}
                    <div className="mt-6 text-sm text-gray-500">
                        <p>Bằng việc nhấn nút đặt tour, bạn đồng ý với:</p>
                        <ul className="list-disc list-inside mt-1 space-y-1">
                            <li>Điều khoản sử dụng của VietnamTickets</li>
                            <li>Chính sách hủy tour của công ty du lịch</li>
                        </ul>
                    </div>

                    {/* Submit button and price summary */}
                    <div className="mt-6 flex justify-between items-center border-t border-gray-200 pt-4">
                        <div className="text-left">
                            <div className="text-gray-600 text-sm">Tổng thanh toán</div>
                            <div className="font-bold text-2xl text-blue-600">
                                {totalPrice.toLocaleString()}₫
                            </div>
                            {discount > 0 && (
                                <div className="text-gray-500 text-xs flex items-center">
                                    <span className="line-through mr-1">{originalPrice.toLocaleString()}₫</span>
                                    <span className="bg-green-100 text-green-700 px-1 rounded text-xs">-{discount}%</span>
                                </div>
                            )}
                        </div>
                        <button
                            type="submit"
                            className={`px-6 py-3 rounded-lg ${isBookingValid
                                ? 'bg-blue-600 text-white hover:bg-blue-700'
                                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                                } transition-colors font-medium flex-shrink-0`}
                            disabled={!isBookingValid}
                        >
                            Xác nhận đặt tour
                        </button>
                    </div>
                </form>
            </div>
        </div>
    ) : (
        <div className="p-6 text-center">
            <div className="flex justify-center mb-6">
                <CheckCircleIcon className="h-16 w-16 text-green-500" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">
                Đặt tour thành công!
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                Cảm ơn bạn đã đặt tour {tour.title}. Đội ngũ tư vấn viên của
                chúng tôi sẽ sớm liên hệ với bạn qua số điện thoại{' '}
                <span className="font-medium">{bookingData.phone}</span> để xác nhận đặt tour.
            </p>

            <div className="bg-green-50 rounded-lg p-6 mb-6 text-left max-w-2xl mx-auto">
                <h4 className="font-medium text-green-800 mb-3 text-lg">
                    Chi tiết đặt tour
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-3">
                    <div>
                        <p className="text-sm text-gray-600">Thời gian tour:</p>
                        <p className="font-medium">{days} ngày {nights} đêm</p>
                    </div>
                    <div>
                        <p className="text-sm text-gray-600">Ngày khởi hành:</p>
                        <p className="font-medium">{formatDate(departureDate)}</p>
                    </div>
                    <div>
                        <p className="text-sm text-gray-600">Ngày kết thúc:</p>
                        <p className="font-medium">{formatDate(returnDate)}</p>
                    </div>
                    <div>
                        <p className="text-sm text-gray-600">Số khách:</p>
                        <p className="font-medium">
                            {adults} người lớn
                            {children > 0 ? `, ${children} trẻ em` : ''}
                            {infants > 0 ? `, ${infants} em bé` : ''}
                        </p>
                    </div>
                    {pickupLocation && (
                        <div>
                            <p className="text-sm text-gray-600">Điểm đón:</p>
                            <p className="font-medium">{pickupLocation}</p>
                        </div>
                    )}
                    {departureLocation && (
                        <div>
                            <p className="text-sm text-gray-600">Điểm khởi hành:</p>
                            <p className="font-medium">{departureLocation}</p>
                        </div>
                    )}
                    <div className="sm:col-span-2">
                        <p className="text-sm text-gray-600">Tổng tiền:</p>
                        <p className="font-medium text-blue-700 text-lg">
                            {totalPrice.toLocaleString()}₫
                        </p>
                    </div>
                </div>
            </div>

            <div className="bg-blue-50 rounded-lg p-4 max-w-2xl mx-auto text-left">
                <p className="text-sm text-blue-800">
                    Một email xác nhận đã được gửi đến <span className="font-medium">{bookingData.email}</span>.
                    Vui lòng kiểm tra hộp thư của bạn (kể cả thư rác) để biết thêm chi tiết.
                </p>
            </div>

            <div className="mt-6">
                <button
                    onClick={onClose}
                    className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
                >
                    Đóng
                </button>
            </div>
        </div>
    );
};

export default DesktopContent;
