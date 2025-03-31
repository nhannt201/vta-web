import React, { useState } from 'react';
import { RoomContent } from '@/types/content';
import BookingModal from '@/components/molecules/BookingModal';
import { PhoneIcon, UserGroupIcon, ArrowsPointingOutIcon } from '@heroicons/react/24/outline';

interface RoomListProps {
  rooms: RoomContent[];
  hotelName: string;
  checkInDate: string;
  checkOutDate: string;
  roomCount: number;
  guestCount: number;
}

const RoomList: React.FC<RoomListProps> = ({
  rooms,
  hotelName,
  checkInDate,
  checkOutDate,
  roomCount,
  guestCount
}) => {
  const [selectedRoom, setSelectedRoom] = useState<RoomContent | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleBookRoom = (room: RoomContent) => {
    setSelectedRoom(room);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };
  
  // Kiểm tra xem số người có phù hợp với phòng không
  const isGuestCountValid = (room: RoomContent) => {
    return guestCount <= room.maxGuests * roomCount;
  };
  
  // Mở dialog liên hệ tư vấn
  const handleContactSupport = (room: RoomContent) => {
    // Trong trường hợp thực tế, bạn có thể mở một modal liên hệ tư vấn
    // hoặc chuyển hướng đến trang liên hệ
    alert(`Vui lòng gọi số 1900-1234 để được tư vấn thêm về phòng ${room.name} phù hợp với ${guestCount} khách.`);
  };

  return (
    <div id="rooms" className="pt-8">
      <h2 className="text-2xl font-bold mb-6 border-b pb-2">Danh sách phòng</h2>
      <div className="space-y-6">
        {rooms.map((room) => (
          <div key={room.id} className="bg-white rounded-lg shadow-sm overflow-hidden">
            <div className="flex flex-col md:flex-row">
              {/* Room image */}
              <div className="w-full md:w-1/3">
                <div className="relative h-48 md:h-full">
                  <img 
                    src={room.image} 
                    alt={room.name} 
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </div>
              </div>
              
              {/* Room details */}
              <div className="w-full md:w-2/3 p-6">
                <div className="flex flex-col h-full justify-between">
                  <div>
                    <div className="flex justify-between items-start">
                      <h3 className="text-xl font-bold mb-2">{room.name}</h3>
                      <div className="flex flex-wrap gap-2 ml-2">
                        <span className="bg-blue-50 text-blue-700 px-2 py-1 rounded-full text-xs font-medium flex items-center">
                          <ArrowsPointingOutIcon className="h-3 w-3 mr-1" />
                          {room.squareMeters}m²
                        </span>
                        <span className="bg-green-50 text-green-700 px-2 py-1 rounded-full text-xs font-medium flex items-center">
                          <UserGroupIcon className="h-3 w-3 mr-1" />
                          {room.maxGuests} khách
                        </span>
                        <span className="bg-amber-50 text-amber-700 px-2 py-1 rounded-full text-xs font-medium flex items-center">
                          <UserGroupIcon className="h-3 w-3 mr-1" />
                          {room.bedCount} {room.bedCount > 1 ? 'giường' : 'giường'}
                        </span>
                      </div>
                    </div>
                    
                    <p className="text-sm text-gray-600 mb-1">{room.bedType}</p>
                    <p className="text-gray-700 mb-4">{room.description}</p>
                    
                    <div className="mb-4">
                      <h4 className="font-medium mb-2">Tiện nghi phòng</h4>
                      <div className="flex flex-wrap gap-2">
                        {room.amenities.map((amenity, index) => (
                          <span key={index} className="bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs">
                            {amenity}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap justify-between items-end mt-4">
                    <div>
                      <p className="text-gray-600 text-sm">Giá mỗi đêm</p>
                      <p className="text-2xl font-bold text-blue-600">{room.price.toLocaleString()}₫</p>
                    </div>
                    
                    <div className="mt-4 md:mt-0 flex space-x-2">
                      {isGuestCountValid(room) ? (
                        <button 
                          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded transition"
                          onClick={() => handleBookRoom(room)}
                        >
                          Đặt phòng
                        </button>
                      ) : (
                        <>
                          <button 
                            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded transition opacity-50 cursor-not-allowed"
                            disabled
                          >
                            Đặt phòng
                          </button>
                          <button 
                            className="border border-amber-500 text-amber-500 hover:bg-amber-50 px-4 py-2 rounded transition flex items-center"
                            onClick={() => handleContactSupport(room)}
                          >
                            <PhoneIcon className="h-4 w-4 mr-1" />
                            Liên hệ tư vấn
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                  
                  {!isGuestCountValid(room) && (
                    <div className="mt-2 bg-amber-50 p-2 rounded text-sm text-amber-700">
                      Phòng này chỉ phù hợp cho tối đa {room.maxGuests * roomCount} khách. Bạn đã chọn {guestCount} khách.
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Booking Modal */}
      {selectedRoom && (
        <BookingModal
          isOpen={isModalOpen}
          onClose={closeModal}
          room={selectedRoom}
          hotelName={hotelName}
          checkInDate={checkInDate}
          checkOutDate={checkOutDate}
          roomCount={roomCount}
          guestCount={guestCount}
          isGuestCountEditable={isGuestCountValid(selectedRoom)}
        />
      )}
    </div>
  );
};

export default RoomList;
