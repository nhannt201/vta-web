import React from 'react';
import { ChevronRightIcon, CalendarDaysIcon, UserGroupIcon } from '@heroicons/react/24/outline';
import DateRangePicker from '@/components/molecules/DateRangePicker';
import CounterSelect from '@/components/molecules/CounterSelect';

interface BookingFormProps {
  priceRange: { min: number; max: number };
  checkInDate: string;
  setCheckInDate: (date: string) => void;
  checkOutDate: string;
  setCheckOutDate: (date: string) => void;
  guestCount: number;
  setGuestCount: (count: number) => void;
  roomCount: number;
  setRoomCount: (count: number) => void;
}

const BookingForm: React.FC<BookingFormProps> = ({
  priceRange,
  checkInDate,
  setCheckInDate,
  checkOutDate,
  setCheckOutDate,
  guestCount,
  setGuestCount,
  roomCount,
  setRoomCount
}) => {
  // Hàm chuyển đổi format ngày từ ISO string sang Date object
  const parseDate = (dateString: string): Date => {
    return dateString ? new Date(dateString) : new Date();
  };
  
  // Format dates for display
  const formatDate = (dateString: string): string => {
    if (!dateString) return 'Chọn ngày';
    const date = new Date(dateString);
    return date.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' });
  };

  // Handler cho DateRangePicker
  const handleDateChange = (startDate: Date, endDate?: Date) => {
    setCheckInDate(startDate.toISOString().split('T')[0]);
    if (endDate) {
      setCheckOutDate(endDate.toISOString().split('T')[0]);
    }
  };
  
  // Calculate number of nights
  const calculateNights = (): number => {
    if (!checkInDate || !checkOutDate) return 0;
    
    const start = new Date(checkInDate);
    const end = new Date(checkOutDate);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    return diffDays || 0;
  };
  
  const nights = calculateNights();

  return (
    <div className="h-full flex flex-col w-full">
      {/* Pricing overview */}
      <div className="bg-white rounded-lg shadow-sm p-6 mb-6 flex-grow flex flex-col">
        <h2 className="text-xl font-semibold mb-2">Giá phòng</h2>
        <p className="text-gray-600 mb-4">Giá từ</p>
        <div className="flex items-baseline mb-4">
          <span className="text-3xl font-bold text-blue-600">{priceRange.min.toLocaleString()}₫</span>
          <span className="text-gray-600 ml-1">/đêm</span>
        </div>
        
        <div className="border-t border-gray-200 pt-4 flex-grow">
          <div className="space-y-4">
            {/* Date selection */}
            <div>
              <h3 className="text-sm font-medium text-gray-700 mb-2">Thời gian</h3>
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
            
            {/* Guest & room selection */}
            <div>
              <h3 className="text-sm font-medium text-gray-700 mb-2">Phòng & Khách</h3>
              <CounterSelect 
                rooms={roomCount}
                guests={guestCount}
                onRoomsChange={setRoomCount}
                onGuestsChange={setGuestCount}
              />
            </div>
          </div>
          
          {/* Calculate total price if dates are selected */}
          {checkInDate && checkOutDate && nights > 0 && (
            <div className="mt-4 pt-4 border-t border-gray-200">
              <div className="flex justify-between mb-1">
                <span className="text-gray-600">Giá phòng × {nights} đêm</span>
                <span>{priceRange.min.toLocaleString()}₫ × {nights}</span>
              </div>
              <div className="flex justify-between font-bold text-lg">
                <span>Tổng cộng</span>
                <span className="text-blue-600">{(priceRange.min * nights).toLocaleString()}₫</span>
              </div>
            </div>
          )}
        </div>
      </div>
      
      {/* Scroll down link */}
      <div className="text-center mb-6">
        <a 
          href="#rooms" 
          className="text-blue-600 hover:text-blue-800 font-medium flex items-center justify-center"
        >
          Xem danh sách phòng
          <ChevronRightIcon className="h-5 w-5 ml-1" />
        </a>
      </div>
    </div>
  );
};

export default BookingForm;
