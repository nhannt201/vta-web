'use client';
import React, { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import {
  UserGroupIcon,
  ArrowRightIcon,
  ArrowsPointingOutIcon,
  HomeModernIcon,
  CheckBadgeIcon,
} from '@heroicons/react/24/outline';
import { RoomContent } from '@/types/content';
import HotelBookingModal from './HotelBookingModal';
import { AnimatePresence } from 'framer-motion';
import RoomDetailModal from '@/components/molecules/RoomDetailModal';
import { format, addDays } from 'date-fns';

interface RoomListProps {
  rooms: RoomContent[];
  hotelName: string;
}

// Default search params
const DEFAULT_SEARCH_PARAMS = {
  checkInDate: format(new Date(), 'yyyy-MM-dd'),
  checkOutDate: format(addDays(new Date(), 1), 'yyyy-MM-dd'),
  roomCount: 1,
  guestCount: 1,
};

const RoomList: React.FC<RoomListProps> = ({ rooms, hotelName }) => {
  const urlSearchParams = useSearchParams();

  // Lấy params trực tiếp từ URL
  const [roomCount, setRoomCount] = useState(
    urlSearchParams.get('rooms')
      ? parseInt(urlSearchParams.get('rooms')!)
      : DEFAULT_SEARCH_PARAMS.roomCount,
  );

  const [guestCount, setGuestCount] = useState(
    urlSearchParams.get('guests')
      ? parseInt(urlSearchParams.get('guests')!)
      : DEFAULT_SEARCH_PARAMS.guestCount,
  );

  const [selectedRoom, setSelectedRoom] = useState<RoomContent | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [optimalRoomId, setOptimalRoomId] = useState<string | null>(null);

  // Reference to optimal room element for scrolling
  const optimalRoomRef = useRef<HTMLDivElement>(null);

  // Add a reference to the rooms section
  const roomsSectionRef = useRef<HTMLDivElement>(null);

  // Add state to track if we've completed the initial scroll
  const [hasScrolledToOptimal, setHasScrolledToOptimal] = useState(false);

  // States for detail modal
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [activeRoomForDetail, setActiveRoomForDetail] =
    useState<RoomContent | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const detailModalRef = useRef<HTMLDivElement>(null);

  // Check if we're on mobile - change threshold to 1024px
  useEffect(() => {
    const checkIfMobile = () => {
      setIsMobile(window.innerWidth <= 1024); // Changed from 768 to 1024
    };

    checkIfMobile();
    window.addEventListener('resize', checkIfMobile);

    return () => {
      window.removeEventListener('resize', checkIfMobile);
    };
  }, []);

  // Add state for very small screens
  const [isExtraSmallScreen, setIsExtraSmallScreen] = useState(false);

  // Check for extra small screens (under 500px)
  useEffect(() => {
    const checkExtraSmallScreen = () => {
      setIsExtraSmallScreen(window.innerWidth < 500);
    };

    checkExtraSmallScreen();
    window.addEventListener('resize', checkExtraSmallScreen);

    return () => {
      window.removeEventListener('resize', checkExtraSmallScreen);
    };
  }, []);

  // Cập nhật từ URL khi URL thay đổi
  useEffect(() => {
    const roomsParam = urlSearchParams.get('rooms');
    const guestsParam = urlSearchParams.get('guests');

    if (roomsParam && !isNaN(parseInt(roomsParam))) {
      setRoomCount(parseInt(roomsParam));
    }

    if (guestsParam && !isNaN(parseInt(guestsParam))) {
      setGuestCount(parseInt(guestsParam));
    }
  }, [urlSearchParams]);

  // Tính tỷ lệ khách/phòng mong muốn
  const desiredGuestsPerRoom = guestCount / roomCount;

  // Phân tích khả năng phục vụ của mỗi loại phòng
  const analyzeRoomCapacity = useCallback(
    (
      room: RoomContent,
    ): {
      isSuitable: boolean;
      roomsNeeded: number;
      message: string;
      suitabilityScore: number;
      capacityMatch: number; // điểm số đánh giá mức độ match về công suất
    } => {
      // Số khách tối đa cho loại phòng này với số phòng hiện tại
      const maxCapacity = room.maxGuests * roomCount;

      // Phòng có đáp ứng đủ số khách không
      const isSuitable = maxCapacity >= guestCount;

      // Số phòng loại này cần để đáp ứng đủ số khách
      const roomsNeeded = Math.ceil(guestCount / room.maxGuests);

      // Chuẩn hóa thành điểm suitabilityScore (thang điểm 0-100)
      // Trong đó 100 là phù hợp nhất
      let suitabilityScore = 0;

      if (isSuitable) {
        // Tỷ lệ giữa số chỗ cần và số chỗ có
        const capacityUtilization = guestCount / maxCapacity;

        // Điểm càng cao khi tỷ lệ càng gần 1 (đủ chỗ mà không lãng phí)
        // Tối đa 100 điểm khi sử dụng 80-100% công suất
        suitabilityScore = 100 - Math.abs(0.9 - capacityUtilization) * 100;

        // Trừ điểm nếu cần nhiều phòng hơn hoặc ít phòng hơn
        if (roomsNeeded !== roomCount) {
          suitabilityScore -= Math.abs(roomsNeeded - roomCount) * 15;
        }

        // Đảm bảo điểm không âm
        suitabilityScore = Math.max(0, suitabilityScore);
      }

      // Tính điểm match về capacity (số càng nhỏ càng tốt)
      // Mức độ phù hợp giữa khách/phòng người dùng muốn và khách/phòng thực tế
      const capacityMatch = Math.abs(room.maxGuests - desiredGuestsPerRoom);

      // Tạo thông báo dựa trên phân tích
      let message = '';
      if (isSuitable) {
        if (roomsNeeded < roomCount) {
          message = `Bạn có thể đặt ít hơn ${
            roomCount - roomsNeeded
          } phòng cho ${guestCount} khách`;
        } else if (roomsNeeded > roomCount) {
          message = `Cần thêm ${
            roomsNeeded - roomCount
          } phòng cho ${guestCount} khách`;
        } else {
          message = `Phù hợp cho ${guestCount} khách với ${roomCount} phòng`;
        }
      } else {
        message = `Không đủ chỗ cho ${guestCount} khách với ${roomCount} phòng`;
      }

      return {
        isSuitable,
        roomsNeeded,
        message,
        suitabilityScore,
        capacityMatch,
      };
    },
    [roomCount, guestCount, desiredGuestsPerRoom],
  );

  // Handle clicks outside the detail modal
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        detailModalRef.current &&
        !detailModalRef.current.contains(event.target as Node)
      ) {
        // Only close on outside click for desktop modal
        if (!isMobile) {
          closeDetailModal();
        }
      }
    };

    if (isDetailModalOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      // Lock body scroll when modal is open
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      if (isDetailModalOpen) {
        document.body.style.overflow = '';
      }
    };
  }, [isDetailModalOpen, isMobile]);

  // Open the detail modal
  const openDetailModal = (room: RoomContent) => {
    setActiveRoomForDetail(room);
    setIsDetailModalOpen(true);
  };

  // Close the detail modal
  const closeDetailModal = () => {
    setIsDetailModalOpen(false);
    // Small delay before resetting the active room to allow animation to complete
    setTimeout(() => {
      setActiveRoomForDetail(null);
    }, 300);
  };

  // Đánh giá và tìm phòng tối ưu nhất khi inputs thay đổi
  useEffect(() => {
    // Mảng phòng đủ điều kiện và điểm phù hợp
    const analyzedRooms = rooms.map(room => ({
      room,
      analysis: analyzeRoomCapacity(room),
    }));

    // Lọc các phòng phù hợp
    const suitableRooms = analyzedRooms.filter(
      item => item.analysis.isSuitable,
    );

    if (suitableRooms.length > 0) {
      // Sort by suitability but keep indices for reference
      const sortedRooms = [...suitableRooms].sort((a, b) => {
        // Ưu tiên theo capacityMatch trước (càng nhỏ càng match)
        if (a.analysis.capacityMatch !== b.analysis.capacityMatch) {
          return a.analysis.capacityMatch - b.analysis.capacityMatch;
        }

        // Nếu cùng mức match về capacity, xét đến điểm phù hợp tổng thể
        return b.analysis.suitabilityScore - a.analysis.suitabilityScore;
      });

      // Nếu các phòng có điểm gần tương đương, ưu tiên giá rẻ hơn
      if (
        sortedRooms.length > 1 &&
        Math.abs(
          sortedRooms[0].analysis.suitabilityScore -
            sortedRooms[1].analysis.suitabilityScore,
        ) < 10
      ) {
        // Tính giá sau khi giảm giá
        const getDiscountedPrice = (room: RoomContent) => {
          return room.price * (1 - (room.discount || 0) / 100);
        };

        // Sắp xếp lại theo giá nếu điểm gần bằng nhau
        sortedRooms.sort((a, b) => {
          // Nếu điểm chênh lệch ít
          if (
            Math.abs(a.analysis.capacityMatch - b.analysis.capacityMatch) < 0.5
          ) {
            return getDiscountedPrice(a.room) - getDiscountedPrice(b.room);
          }
          return a.analysis.capacityMatch - b.analysis.capacityMatch;
        });
      }

      // Set the most optimal room ID
      setOptimalRoomId(sortedRooms[0].room.id);
    } else {
      setOptimalRoomId(null);

      // If no suitable rooms found, scroll back to the rooms section
      // with a slight delay to ensure the UI is updated
      setTimeout(() => {
        if (roomsSectionRef.current) {
          roomsSectionRef.current.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
          });
        }
      }, 100);
    }
  }, [rooms, roomCount, guestCount, desiredGuestsPerRoom, analyzeRoomCapacity]);

  // Check if there are search parameters in the URL that would trigger scrolling
  const hasSearchParams = useCallback(() => {
    return !!(
      urlSearchParams.get('checkIn') ||
      urlSearchParams.get('checkOut') ||
      urlSearchParams.get('rooms') ||
      urlSearchParams.get('guests')
    );
  }, [urlSearchParams]);

  // Scroll to optimal room when identified - reduce delays and only scroll with URL params
  useEffect(() => {
    if (optimalRoomId && optimalRoomRef.current && hasSearchParams()) {
      // Cut the delay from 300ms to 100ms for faster response
      setTimeout(() => {
        if (!optimalRoomRef.current) return;

        // Always update URL with fragment identifier for the optimal room
        const url = new URL(window.location.href);
        url.hash = `room-${optimalRoomId}`;

        // Use history.replaceState to avoid adding a new entry in browser history
        window.history.replaceState({}, '', url.toString());

        // Force scroll without checking visibility - always scroll
        const yOffset = -100; // Offset to ensure room is visible
        const element = optimalRoomRef.current;
        const y =
          element.getBoundingClientRect().top + window.pageYOffset + yOffset;

        window.scrollTo({
          top: y,
          behavior: 'smooth',
        });

        // Set flag that we've scrolled
        setHasScrolledToOptimal(true);
      }, 100); // Reduced from 300ms to 100ms
    }
  }, [optimalRoomId, hasSearchParams]);

  // Simplify and combine scrolling approaches into a single, faster method
  useEffect(() => {
    if (optimalRoomId && !hasScrolledToOptimal && hasSearchParams()) {
      // Use a single, direct approach with minimal delay
      setTimeout(() => {
        const roomElement = document.getElementById(`room-${optimalRoomId}`);
        if (roomElement) {
          const yOffset = -100;
          const y =
            roomElement.getBoundingClientRect().top +
            window.pageYOffset +
            yOffset;

          window.scrollTo({
            top: y,
            behavior: 'smooth',
          });
          setHasScrolledToOptimal(true);
        }
      }, 150); // Only a short delay to ensure the DOM is ready
    }
  }, [optimalRoomId, hasScrolledToOptimal, hasSearchParams]);

  // Check for URL hash on initial load - only if it has search params
  useEffect(() => {
    const handleHashBasedScrolling = () => {
      // Kiểm tra xem URL có chứa hash và có search params không
      if (window.location.hash && hasSearchParams()) {
        const hash = window.location.hash.substring(1); // Loại bỏ dấu #
        if (hash && hash.startsWith('room-')) {
          // Chỉ sử dụng delay tối thiểu
          setTimeout(() => {
            const roomElement = document.getElementById(hash);
            if (roomElement) {
              const yOffset = -100;
              const y =
                roomElement.getBoundingClientRect().top +
                window.pageYOffset +
                yOffset;
              window.scrollTo({
                top: y,
                behavior: 'smooth',
              });
            }
          }, 100);
        }
      }
    };

    handleHashBasedScrolling();
  }, [hasSearchParams, urlSearchParams]);

  // Reset scroll state when search params change
  useEffect(() => {
    setHasScrolledToOptimal(false);
  }, [roomCount, guestCount]);

  // Handle booking a room
  const handleBookRoom = (room: RoomContent) => {
    setSelectedRoom(room);
    setIsModalOpen(true);
    // Close detail modal if it's open
    if (isDetailModalOpen) {
      closeDetailModal();
    }
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedRoom(null);
  };

  // Chuẩn bị search params cho modal booking
  const getSearchParamsForModal = () => {
    return {
      checkInDate:
        urlSearchParams.get('checkIn') || DEFAULT_SEARCH_PARAMS.checkInDate,
      checkOutDate:
        urlSearchParams.get('checkOut') || DEFAULT_SEARCH_PARAMS.checkOutDate,
      roomCount: roomCount,
      guestCount: guestCount,
    };
  };

  // Check if there are any suitable rooms
  const hasSuitableRooms = rooms.some(
    room => analyzeRoomCapacity(room).isSuitable,
  );

  // Update NoSuitableRoomsMessage to have a consistent UI
  const NoSuitableRoomsMessage = () => (
    <div className="bg-yellow-50 border border-yellow-100 rounded-xl p-5 mb-6 shadow-sm">
      <div className="flex items-start">
        <div className="flex-shrink-0 mt-0.5">
          <svg
            className="h-5 w-5 text-yellow-500"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M8.485 2.495c.673-1.167 2.357-1.167 3.03 0l6.28 10.875c.673 1.167-.17 2.625-1.516 2.625H3.72c-1.347 0-2.189-1.458-1.515-2.625L8.485 2.495zM10 5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z"
              clipRule="evenodd"
            />
          </svg>
        </div>
        <div className="ml-3">
          <h3 className="text-sm font-medium text-yellow-800">
            Không tìm thấy phòng phù hợp
          </h3>
          <div className="mt-1 text-sm text-yellow-700">
            <p>
              Với {guestCount} khách và {roomCount} phòng, không có phòng nào
              phù hợp.
            </p>
            <div className="mt-3 pt-3 border-t border-yellow-100">
              <p className="font-medium">Bạn cần trợ giúp?</p>
              <a
                href="tel:19003173"
                className="inline-flex items-center mt-1 text-blue-600 hover:text-blue-800"
              >
                Gọi ngay 1900 3173
                <ArrowRightIcon className="h-3 w-3 ml-1" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Return null if no rooms to display
  if (!rooms.length) return null;

  return (
    <div id="rooms" className="mt-8 scroll-mt-24" ref={roomsSectionRef}>
      {/* Section Header with improved responsiveness */}
      <div className="flex justify-between items-center mb-4 sm:mb-6">
        <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900">
          Phòng ở {hotelName}
        </h2>
        <span className="text-xs sm:text-sm text-gray-500">
          {rooms.length} loại phòng
        </span>
      </div>

      {/* Display message if no suitable rooms */}
      {!hasSuitableRooms && <NoSuitableRoomsMessage />}

      {/* Room List with better spacing and responsive layout */}
      <div className="space-y-4 sm:space-y-6">
        {rooms.map(room => {
          // Calculate room suitability for display
          const roomAnalysis = analyzeRoomCapacity(room);
          const isSuitable = roomAnalysis.isSuitable;

          return (
            <div
              key={room.id}
              id={`room-${room.id}`}
              className={`bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 transition-shadow hover:shadow-lg ${
                optimalRoomId === room.id ? 'ring-2 ring-blue-400' : ''
              } ${!isSuitable ? 'opacity-70' : ''}`}
              ref={optimalRoomId === room.id ? optimalRoomRef : null}
            >
              {/* Optimal room indicator */}
              {optimalRoomId === room.id && (
                <div className="bg-blue-50 border-b border-blue-100 px-4 py-2 flex items-center">
                  <CheckBadgeIcon className="h-4 w-4 sm:h-5 sm:w-5 text-blue-500 mr-2 flex-shrink-0" />
                  <p className="text-xs sm:text-sm text-blue-700">
                    {roomAnalysis.message}
                  </p>
                </div>
              )}

              {/* Main room content */}
              <div className="flex flex-col md:flex-row">
                {/* Room image container with consistent ratio */}
                <div className="md:w-1/3 relative">
                  <div className="relative h-48 sm:h-60 md:h-full w-full">
                    <Image
                      src={room.image}
                      alt={room.name}
                      className="object-cover"
                      fill
                      sizes="(max-width: 500px) 100vw, (max-width: 640px) 100vw, (max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />

                    {/* Discount badge */}
                    {room.discount && room.discount > 0 && (
                      <div className="absolute top-3 right-3 bg-red-600 text-white text-xs sm:text-sm px-2 py-1 rounded-md font-semibold shadow-sm">
                        -{room.discount}%
                      </div>
                    )}

                    {/* View details button - opens modal */}
                    <button
                      className="absolute bottom-3 right-3 bg-black/70 text-white text-xs sm:text-sm px-2 py-1 rounded-md flex items-center hover:bg-black/80 transition-colors"
                      onClick={() => openDetailModal(room)}
                    >
                      <ArrowsPointingOutIcon className="h-3 w-3 sm:h-3.5 sm:w-3.5 mr-1 text-white" />
                      {isExtraSmallScreen ? 'Chi tiết' : 'Xem chi tiết'}
                    </button>
                  </div>
                </div>

                {/* Room details container */}
                <div className="p-4 sm:p-5 md:p-6 flex flex-col flex-grow md:w-2/3">
                  {/* Room details section */}
                  <div>
                    <div className="flex items-start justify-between mb-2 flex-wrap gap-1">
                      <h3 className="text-base sm:text-lg font-bold text-gray-900">
                        {room.name}
                      </h3>
                    </div>

                    {/* Room capacity and size info */}
                    <div className="flex flex-wrap items-center text-xs sm:text-sm text-gray-600 gap-x-4 gap-y-1 mb-3">
                      <div className="flex items-center">
                        <UserGroupIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4 mr-1 text-gray-500" />
                        <span>
                          {isExtraSmallScreen
                            ? room.maxGuests
                            : `Tối đa ${room.maxGuests} khách`}
                        </span>
                      </div>
                      {room.squareMeters > 0 && (
                        <div className="flex items-center">
                          <HomeModernIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4 mr-1 text-gray-500" />
                          <span>{room.squareMeters} m²</span>
                        </div>
                      )}
                      {room.bedType && (
                        <div className="flex items-center">
                          <span className="text-gray-500">
                            {room.bedCount} {room.bedType}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Room description - truncated on small screens */}
                    <div className="text-xs sm:text-sm text-gray-600 mb-3">
                      <p className="line-clamp-2 sm:line-clamp-3">
                        {room.description}
                      </p>
                    </div>

                    {/* Just show a few amenities */}
                    <div className="mb-3">
                      <div className="flex flex-wrap gap-2">
                        {room.amenities.slice(0, 3).map((amenity, index) => (
                          <span
                            key={index}
                            className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-md"
                          >
                            {amenity}
                          </span>
                        ))}
                        {room.amenities.length > 3 && (
                          <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-md">
                            +{room.amenities.length - 3}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Dedicated row for price and booking button - will always appear below description */}
                  <div className="mt-auto pt-3 border-t border-gray-100">
                    <div className="flex flex-wrap gap-2 items-center justify-between">
                      {/* Price section */}
                      <div>
                        <div className="flex items-baseline flex-wrap">
                          {room.discount && room.discount > 0 ? (
                            <>
                              <span className="line-through text-gray-400 text-xs sm:text-sm mr-1">
                                {room.price.toLocaleString()}₫
                              </span>
                              <span className="text-lg sm:text-xl font-bold text-red-600">
                                {Math.round(
                                  room.price * (1 - room.discount / 100),
                                ).toLocaleString()}
                                ₫
                              </span>
                            </>
                          ) : (
                            <span className="text-lg sm:text-xl font-bold text-gray-900">
                              {room.price.toLocaleString()}₫
                            </span>
                          )}
                          <span className="text-xs sm:text-sm text-gray-500 ml-1">
                            / đêm
                          </span>
                          {room.discount &&
                            room.discount > 0 &&
                            !isExtraSmallScreen && (
                              <span className="ml-2 hidden sm:inline-block bg-red-100 text-red-600 text-xs px-2 py-0.5 rounded-full">
                                Tiết kiệm {room.discount}%
                              </span>
                            )}
                        </div>
                        <p className="text-xs text-gray-500 mt-1">
                          Giá cho 1 phòng, 1 đêm
                        </p>
                      </div>

                      {/* Booking button */}
                      <button
                        onClick={() => handleBookRoom(room)}
                        className={`py-2.5 px-4 text-white text-xs sm:text-sm font-medium rounded-lg flex items-center justify-center shadow-sm transition-colors
                      ${
                        isSuitable
                          ? 'bg-blue-600 hover:bg-blue-700'
                          : 'bg-gray-400 cursor-not-allowed'
                      }`}
                        disabled={!isSuitable}
                      >
                        {isSuitable ? (
                          <>
                            {isExtraSmallScreen ? 'Đặt' : 'Đặt ngay'}
                            <ArrowRightIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4 ml-1" />
                          </>
                        ) : isExtraSmallScreen ? (
                          'Không đủ chỗ'
                        ) : (
                          'Không đủ chỗ'
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Booking modal */}
      {selectedRoom && (
        <HotelBookingModal
          isOpen={isModalOpen}
          onClose={closeModal}
          room={selectedRoom}
          hotelName={hotelName}
          searchParams={getSearchParamsForModal()}
        />
      )}

      {/* Room Detail Modal - use new component */}
      <AnimatePresence>
        {isDetailModalOpen && (
          <RoomDetailModal
            isOpen={isDetailModalOpen}
            onClose={closeDetailModal}
            room={activeRoomForDetail}
            onBookRoom={handleBookRoom}
            isMobile={isMobile}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default RoomList;
