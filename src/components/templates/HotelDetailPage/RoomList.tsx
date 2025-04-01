import React, { useState, useEffect, useCallback, useRef } from "react";
import {
  WifiIcon,
  TvIcon,
  HomeModernIcon,
  SparklesIcon,
  PhoneIcon,
  ExclamationTriangleIcon,
  UserIcon,
  InformationCircleIcon,
} from "@heroicons/react/24/outline";
import Image from "next/image";
import { RoomContent } from "@/types/content";
import { calculateNights } from "@/utils/dateUtils";
import BookingModal from "@/components/molecules/BookingModal";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/router";

interface SearchParamsType {
  checkInDate: string;
  checkOutDate: string;
  roomCount: number;
  guestCount: number;
}

interface RoomListProps {
  rooms: RoomContent[];
  hotelName: string;
  searchParams: SearchParamsType;
}

const RoomList: React.FC<RoomListProps> = ({
  rooms,
  hotelName,
  searchParams,
}) => {
  const router = useRouter();
  // State for search parameters retrieved from URL
  const [checkInDate, setCheckInDate] = useState(searchParams.checkInDate);
  const [checkOutDate, setCheckOutDate] = useState(searchParams.checkOutDate);
  const [roomCount, setRoomCount] = useState(searchParams.roomCount);
  const [guestCount, setGuestCount] = useState(searchParams.guestCount);

  const [selectedRoom, setSelectedRoom] = useState<RoomContent | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [optimalRoomId, setOptimalRoomId] = useState<string | null>(null);

  // Reference to optimal room element for scrolling
  const optimalRoomRef = useRef<HTMLDivElement>(null);

  // Add a reference to the rooms section
  const roomsSectionRef = useRef<HTMLDivElement>(null);

  // Add state to track if we've completed the initial scroll
  const [hasScrolledToOptimal, setHasScrolledToOptimal] = useState(false);

  // Update local state when searchParams changes
  useEffect(() => {
    setCheckInDate(searchParams.checkInDate);
    setCheckOutDate(searchParams.checkOutDate);
    setRoomCount(searchParams.roomCount);
    setGuestCount(searchParams.guestCount);
  }, [searchParams]);

  // Tính số đêm lưu trú
  const nights = calculateNights(checkInDate, checkOutDate);

  // Tính tỷ lệ khách/phòng mong muốn
  const desiredGuestsPerRoom = guestCount / roomCount;

  // Phân tích khả năng phục vụ của mỗi loại phòng
  const analyzeRoomCapacity = useCallback(
    (
      room: RoomContent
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
      let message = "";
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
    [roomCount, guestCount, desiredGuestsPerRoom]
  );

  // Đánh giá và tìm phòng tối ưu nhất khi inputs thay đổi
  useEffect(() => {
    // Mảng phòng đủ điều kiện và điểm phù hợp
    const analyzedRooms = rooms.map((room) => ({
      room,
      analysis: analyzeRoomCapacity(room),
    }));

    // Lọc các phòng phù hợp
    const suitableRooms = analyzedRooms.filter(
      (item) => item.analysis.isSuitable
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
            sortedRooms[1].analysis.suitabilityScore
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
            behavior: "smooth",
            block: "start",
          });
        }
      }, 300);
    }
  }, [rooms, roomCount, guestCount, desiredGuestsPerRoom, analyzeRoomCapacity]);

  // Check if there are search parameters in the URL that would trigger scrolling
  const hasSearchParams = useCallback(() => {
    const { query } = router;
    return !!(query.checkIn || query.checkOut || query.rooms || query.guests);
  }, [router]);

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
        window.history.replaceState({}, "", url.toString());

        // Force scroll without checking visibility - always scroll
        const yOffset = -100; // Offset to ensure room is visible
        const element = optimalRoomRef.current;
        const y =
          element.getBoundingClientRect().top + window.pageYOffset + yOffset;

        window.scrollTo({
          top: y,
          behavior: "smooth",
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
            behavior: "smooth",
          });
          setHasScrolledToOptimal(true);
        }
      }, 150); // Only a short delay to ensure the DOM is ready
    }
  }, [optimalRoomId, hasScrolledToOptimal, hasSearchParams]);

  // Check for URL hash on initial load - only if it has search params
  useEffect(() => {
    if (router.isReady && router.asPath.includes("#") && hasSearchParams()) {
      const hash = router.asPath.split("#")[1];
      if (hash && hash.startsWith("room-")) {
        // Use a minimal delay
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
              behavior: "smooth",
            });
          }
        }, 100);
      }
    }
  }, [router.isReady, router.asPath, hasSearchParams]);

  // Reset scroll state when search params change
  useEffect(() => {
    setHasScrolledToOptimal(false);
  }, [searchParams]);

  const handleBookRoom = (room: RoomContent) => {
    setSelectedRoom(room);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedRoom(null);
  };

  // Hiển thị amenity icon
  const getAmenityIcon = (amenity: string) => {
    switch (amenity.toLowerCase()) {
      case "wifi miễn phí":
        return <WifiIcon className="h-4 w-4" />;
      case "tv màn hình phẳng":
        return <TvIcon className="h-4 w-4" />;
      default:
        return <HomeModernIcon className="h-4 w-4" />;
    }
  };

  // We don't sort the rooms here anymore - keep original order
  // We'll just highlight the optimal room in place

  // Kiểm tra xem có phòng nào phù hợp không
  const hasAnySuitableRoom = rooms.some(
    (room) => analyzeRoomCapacity(room).isSuitable
  );

  return (
    <div id="rooms" className="mt-12 pt-8" ref={roomsSectionRef}>
      <h2 className="text-2xl font-bold mb-6">Các loại phòng</h2>

      {/* Thông tin về lựa chọn đặt phòng */}
      <div className="mb-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-start">
          <InformationCircleIcon className="h-5 w-5 text-blue-500 mt-0.5 mr-3 flex-shrink-0" />
          <div>
            <h3 className="font-medium text-blue-800">Thông tin đặt phòng</h3>
            <p className="text-blue-700 text-sm mt-1">
              Bạn đang tìm {roomCount} phòng cho {guestCount} khách (
              {(guestCount / roomCount).toFixed(0)} khách/phòng)
            </p>
          </div>
        </div>
      </div>

      {/* Thông báo không tìm thấy phòng phù hợp */}
      {!hasAnySuitableRoom && (
        <div className="mb-6 bg-yellow-50 border border-yellow-200 rounded-lg p-4 flex items-start">
          <ExclamationTriangleIcon className="h-5 w-5 text-yellow-500 mt-0.5 mr-3 flex-shrink-0" />
          <div>
            <h3 className="font-medium text-yellow-800">
              Không tìm thấy phòng phù hợp
            </h3>
            <p className="text-yellow-700 text-sm mt-1">
              Với yêu cầu {guestCount} khách cho {roomCount} phòng, hiện tại
              không có loại phòng nào có thể đáp ứng đủ. Vui lòng điều chỉnh số
              khách hoặc số phòng, hoặc liên hệ với chúng tôi để được hỗ trợ.
            </p>
            <a
              href="tel:19003173"
              className="mt-3 inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-800"
            >
              <PhoneIcon className="h-4 w-4 mr-1" />
              Gọi ngay để được hỗ trợ
            </a>
          </div>
        </div>
      )}

      <div className="space-y-6">
        <AnimatePresence>
          {rooms.map((room) => {
            const analysis = analyzeRoomCapacity(room);
            const isOptimal = room.id === optimalRoomId;

            // Tính giá hiển thị với discount
            const originalPrice = room.price;
            const discountedPrice = room.discount
              ? originalPrice * (1 - room.discount / 100)
              : originalPrice;
            const hasDiscount = discountedPrice < originalPrice;

            return (
              <motion.div
                key={room.id}
                id={`room-${room.id}`}
                layout
                initial={{ opacity: 0.8, y: 10 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: isOptimal ? 1.01 : 1,
                  transition: { duration: 0.3 },
                }}
                exit={{ opacity: 0, y: -10 }}
                className={`bg-white rounded-xl shadow-md overflow-hidden border transition-all duration-300 ${
                  isOptimal
                    ? "border-blue-300 ring-2 ring-blue-100"
                    : analysis.isSuitable
                    ? "border-gray-200"
                    : "border-gray-200 opacity-75"
                }`}
                ref={isOptimal ? optimalRoomRef : null}
              >
                {/* Recommended badge for optimal room with enhanced visibility */}
                {isOptimal && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      boxShadow: [
                        "0 0 0px rgba(37, 99, 235, 0)",
                        "0 0 15px rgba(37, 99, 235, 0.6)",
                        "0 0 0px rgba(37, 99, 235, 0)",
                      ],
                    }}
                    transition={{
                      boxShadow: { repeat: 2, duration: 2 },
                    }}
                    className="bg-blue-600 text-white px-4 py-1.5 flex items-center justify-center"
                  >
                    <SparklesIcon className="h-4 w-4 mr-1.5" />
                    <span className="font-medium text-sm">
                      Phòng phù hợp nhất cho bạn
                    </span>
                  </motion.div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-3">
                  {/* Room image - replace with Next.js Image */}
                  <div className="relative h-48 md:h-full md:col-span-1">
                    <Image
                      src={room.image}
                      alt={room.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                      priority={isOptimal}
                    />
                  </div>

                  {/* Room info */}
                  <div className="p-4 md:p-6 md:col-span-2">
                    <div className="flex justify-between items-start mb-4">
                      <div className="w-full">
                        <h3 className="text-lg font-bold mb-1">{room.name}</h3>
                        <div className="flex flex-wrap items-center text-sm text-gray-600 mb-2 gap-y-1">
                          <span className="mr-4 flex items-center">
                            <UserIcon className="h-4 w-4 mr-1" />
                            Tối đa {room.maxGuests} khách/phòng
                          </span>
                          <span className="flex items-center">
                            <HomeModernIcon className="h-4 w-4 mr-1" />
                            {room.squareMeters}m²
                          </span>
                        </div>

                        {/* Phần hiển thị thông tin phân tích về khả năng đáp ứng */}
                        <div
                          className={`text-sm font-medium mb-2 ${
                            analysis.isSuitable
                              ? "text-blue-600"
                              : "text-amber-600"
                          }`}
                        >
                          {analysis.message}
                        </div>

                        <p className="text-gray-600 text-sm mb-4">
                          {room.description}
                        </p>
                        <div className="flex flex-wrap gap-2 mb-4">
                          {room.amenities.slice(0, 4).map((amenity, index) => (
                            <div
                              key={index}
                              className="bg-gray-100 text-gray-700 px-2 py-1 rounded-md text-xs flex items-center"
                            >
                              {getAmenityIcon(amenity)}
                              <span className="ml-1">{amenity}</span>
                            </div>
                          ))}
                          {room.amenities.length > 4 && (
                            <div className="bg-gray-100 text-gray-700 px-2 py-1 rounded-md text-xs">
                              +{room.amenities.length - 4} tiện ích khác
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="border-t border-gray-100 pt-4 mt-auto">
                      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                        <div>
                          <div className="mb-1 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                            {hasDiscount && (
                              <span className="line-through text-gray-400 text-sm">
                                {originalPrice.toLocaleString()}₫
                              </span>
                            )}
                            <span className="font-bold text-lg text-blue-600">
                              {discountedPrice.toLocaleString()}₫
                            </span>
                            <span className="text-gray-500 text-sm">/đêm</span>
                            {hasDiscount && (
                              <span className="inline-block whitespace-nowrap bg-red-100 text-red-600 text-xs px-2 py-0.5 rounded-full">
                                Tiết kiệm {room.discount}%
                              </span>
                            )}
                          </div>
                          <div className="text-xs text-gray-500">
                            Tổng {roomCount} phòng × {nights} đêm:{" "}
                            {(
                              discountedPrice *
                              roomCount *
                              nights
                            ).toLocaleString()}
                            ₫
                          </div>
                        </div>
                        <button
                          onClick={() => handleBookRoom(room)}
                          disabled={!analysis.isSuitable}
                          className={`px-6 py-2 rounded-lg font-medium ${
                            analysis.isSuitable
                              ? "bg-blue-600 text-white hover:bg-blue-700"
                              : "bg-gray-300 text-gray-500 cursor-not-allowed"
                          } transition-colors whitespace-nowrap`}
                        >
                          {analysis.isSuitable ? "Chọn phòng" : "Không đủ chỗ"}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Booking Modal */}
      {selectedRoom && (
        <BookingModal
          isOpen={isModalOpen}
          onClose={closeModal}
          room={selectedRoom}
          hotelName={hotelName}
          searchParams={searchParams}
        />
      )}
    </div>
  );
};

export default RoomList;
