import React, { useState } from 'react';
import { XMarkIcon, CheckCircleIcon, CalendarDaysIcon, UserGroupIcon, BuildingOfficeIcon, ExclamationTriangleIcon } from '@heroicons/react/24/outline';
import { format } from 'date-fns';
import { vi } from 'date-fns/locale';
import { RoomContent } from '@/types/content';
import DateRangePicker from '@/components/molecules/DateRangePicker';
import CounterSelect from '@/components/molecules/CounterSelect';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  room: RoomContent;
  hotelName: string;
  checkInDate: string;
  checkOutDate: string;
  roomCount: number;
  guestCount: number;
  isGuestCountEditable?: boolean;
}

const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  room,
  hotelName,
  checkInDate: initialCheckInDate,
  checkOutDate: initialCheckOutDate,
  roomCount: initialRoomCount,
  guestCount: initialGuestCount,
  isGuestCountEditable = true
}) => {
  const [step, setStep] = useState<'form' | 'success'>('form');
  const [bookingData, setBookingData] = useState({
    fullName: '',
    email: '',
    phone: '',
    note: '',
  });
  
  // State for booking details that can be modified in the modal
  const [checkInDate, setCheckInDate] = useState<string>(initialCheckInDate);
  const [checkOutDate, setCheckOutDate] = useState<string>(initialCheckOutDate);
  const [roomCount, setRoomCount] = useState<number>(initialRoomCount);
  const [guestCount, setGuestCount] = useState<number>(initialGuestCount);
  
  // Kiểm tra số khách có vượt quá giới hạn không
  const isGuestCountValid = guestCount <= room.maxGuests * roomCount;

  if (!isOpen) return null;

  // Format date for display
  const formatDate = (dateString: string) => {
    if (!dateString) return '';
    try {
      return format(new Date(dateString), 'dd/MM/yyyy', { locale: vi });
    } catch (e) {
      return dateString;
    }
  };

  // Parse date string to Date object
  const parseDate = (dateString: string): Date => {
    return dateString ? new Date(dateString) : new Date();
  };

  // Handle date change from DateRangePicker
  const handleDateChange = (startDate: Date, endDate?: Date) => {
    setCheckInDate(startDate.toISOString().split('T')[0]);
    if (endDate) {
      setCheckOutDate(endDate.toISOString().split('T')[0]);
    }
  };

  // Calculate number of nights
  const calculateNights = () => {
    if (!checkInDate || !checkOutDate) return 1;
    
    const start = new Date(checkInDate);
    const end = new Date(checkOutDate);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    return diffDays || 1;
  };

  const nights = calculateNights();
  const totalPrice = room.price * nights * roomCount;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setBookingData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would normally send the data to your API
    console.log("Booking data:", {
      room,
      checkInDate,
      checkOutDate,
      roomCount,
      guestCount,
      ...bookingData
    });
    
    // Show success message
    setStep('success');
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 backdrop-blur-sm p-0 md:p-6 z-[100] flex items-center justify-center">
      <div className="relative bg-white rounded-xl shadow-xl w-full max-w-3xl md:max-h-[90vh] h-full md:h-auto overflow-y-auto">
        {/* Header - make sticky with higher z-index */}
        <div className="sticky top-0 z-20 bg-white px-4 md:px-6 py-3 md:py-4 border-b flex justify-between items-center">
          <h2 className="text-xl font-semibold text-gray-800">
            {step === 'form' ? 'Đặt phòng' : 'Đặt phòng thành công'}
          </h2>
          <button 
            onClick={onClose}
            className="p-1 rounded-full hover:bg-gray-100 transition-colors"
            aria-label="Đóng"
          >
            <XMarkIcon className="h-6 w-6 text-gray-500" />
          </button>
        </div>
        
        {step === 'form' ? (
          <div className="p-6">
            {/* Thông báo cảnh báo khi số khách vượt quá giới hạn */}
            {!isGuestCountValid && !isGuestCountEditable && (
              <div className="mb-4 bg-amber-50 border border-amber-200 rounded-lg p-3 flex items-start">
                <ExclamationTriangleIcon className="h-5 w-5 text-amber-500 mr-2 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-amber-700">
                  <p>Số lượng khách ({guestCount}) vượt quá giới hạn cho phép của loại phòng này ({room.maxGuests} khách/phòng).</p>
                  <p className="mt-1">Đặt phòng vẫn được tiếp tục, nhưng bạn có thể cần thêm phụ phí hoặc đặt thêm phòng.</p>
                </div>
              </div>
            )}
            
            {/* Booking details section */}
            <div className="bg-blue-50 rounded-lg p-4 mb-6">
              <h3 className="font-semibold text-blue-800 mb-3">Thông tin đặt phòng</h3>
              
              <div className="grid grid-cols-1 gap-4">
                <div className="flex items-center">
                  <BuildingOfficeIcon className="h-5 w-5 text-blue-600 mr-2" />
                  <div>
                    <p className="text-sm text-gray-500">Khách sạn</p>
                    <p className="font-medium">{hotelName}</p>
                  </div>
                </div>
                
                <div>
                  <p className="text-sm text-gray-500 mb-1">Loại phòng</p>
                  <div className="flex items-center space-x-3">
                    <p className="font-medium">{room.name}</p>
                    <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded">
                      {room.squareMeters}m² • {room.bedCount} giường ({room.bedType})
                    </span>
                  </div>
                </div>
                
                {/* Date selection with DateRangePicker */}
                <div>
                  <p className="text-sm text-gray-500 mb-1">Thời gian</p>
                  <DateRangePicker 
                    mode="range"
                    startDate={parseDate(checkInDate)}
                    endDate={parseDate(checkOutDate)}
                    onChange={handleDateChange}
                    minDate={new Date()}
                    startPlaceholder="Nhận phòng"
                    endPlaceholder="Trả phòng"
                  />
                </div>
                
                {/* Room & Guest selection with CounterSelect */}
                {isGuestCountEditable ? (
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Phòng & Khách</p>
                    <CounterSelect 
                      rooms={roomCount}
                      guests={guestCount}
                      onRoomsChange={setRoomCount}
                      onGuestsChange={setGuestCount}
                      maxGuests={room.maxGuests * roomCount}
                    />
                  </div>
                ) : (
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Phòng & Khách</p>
                    <div className="p-3 border border-gray-300 rounded-md bg-gray-50">
                      <div className="flex">
                        <UserGroupIcon className="h-5 w-5 text-gray-500 mr-2" />
                        <div>
                          <span className="font-medium">{roomCount} phòng, {guestCount} khách</span>
                          <p className="text-xs text-gray-500 mt-1">
                            Tối đa {room.maxGuests} khách/phòng
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              
              <div className="mt-4 pt-4 border-t border-blue-100">
                <div className="flex justify-between items-center">
                  <span className="text-gray-700">Giá phòng ({roomCount} x {nights} đêm)</span>
                  <span className="font-semibold">{room.price.toLocaleString()}₫ x {roomCount} x {nights}</span>
                </div>
                <div className="flex justify-between items-center mt-2 text-lg font-bold">
                  <span>Tổng tiền</span>
                  <span className="text-blue-600">{totalPrice.toLocaleString()}₫</span>
                </div>
              </div>
            </div>
            
            {/* Booking form */}
            <form onSubmit={handleSubmit}>
              <h3 className="font-semibold text-gray-800 mb-4">Thông tin người đặt</h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Họ và tên</label>
                  <input
                    type="text"
                    name="fullName"
                    value={bookingData.fullName}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={bookingData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Số điện thoại</label>
                  <input
                    type="tel"
                    name="phone"
                    value={bookingData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Ghi chú đặc biệt</label>
                  <textarea
                    name="note"
                    value={bookingData.note}
                    onChange={handleChange}
                    rows={1}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              
              <div className="border-t border-gray-200 pt-4 mt-4">
                <div className="mb-4 text-sm text-gray-500">
                  <p>Bằng việc nhấn nút đặt phòng, bạn đồng ý với:</p>
                  <ul className="list-disc list-inside mt-1">
                    <li>Điều khoản dịch vụ</li>
                    <li>Chính sách hủy phòng và hoàn tiền</li>
                  </ul>
                </div>
                
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 mr-2"
                  >
                    Hủy
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                  >
                    Đặt phòng ngay
                  </button>
                </div>
              </div>
            </form>
          </div>
        ) : (
          <div className="p-6 text-center">
            <div className="flex justify-center mb-4">
              <CheckCircleIcon className="h-16 w-16 text-green-500" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Đặt phòng thành công!</h3>
            <p className="text-gray-600 mb-6">
              Cảm ơn bạn đã đặt phòng tại {hotelName}. Chúng tôi đã nhận được yêu cầu đặt phòng của bạn và sẽ liên hệ với bạn trong thời gian sớm nhất để xác nhận.
            </p>
            <div className="bg-green-50 rounded-lg p-4 mb-6 text-left">
              <h4 className="font-medium text-green-800 mb-2">Chi tiết đặt phòng</h4>
              <div className="space-y-2 text-sm">
                <p><span className="font-medium">Khách sạn:</span> {hotelName}</p>
                <p><span className="font-medium">Loại phòng:</span> {room.name}</p>
                <p><span className="font-medium">Thời gian:</span> {formatDate(checkInDate)} - {formatDate(checkOutDate)} ({nights} đêm)</p>
                <p><span className="font-medium">Phòng & Khách:</span> {roomCount} phòng, {guestCount} khách</p>
                <p><span className="font-medium">Tổng tiền:</span> {totalPrice.toLocaleString()}₫</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              Đóng
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookingModal;
