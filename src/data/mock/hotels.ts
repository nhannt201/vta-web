import { ContentItem } from "@/types/content";

export const mockHotelData: ContentItem[] = [
  {
    id: "hotel-001",
    slug: ["khach-san-vinpearl-ha-long"],
    title: "Vinpearl Resort & Spa Ha Long",
    keywords: ["Vinpearl", "Hạ Long", "Resort"],
    location: "Hạ Long, Quảng Ninh",
    description:
      "Khu nghỉ dưỡng 5 sao nằm trên bán đảo Rều, tầm nhìn tuyệt đẹp ra vịnh Hạ Long.",
    contentType: "hotel",
    createdAt: "2023-10-01",
    updatedAt: "2023-10-15",
    starHotel: 5,
    amenities: ["Hồ bơi", "Spa", "Phòng gym", "Nhà hàng", "Bar"],
    priceRange: { min: 3500000, max: 4650000 },
    discount: 15, // Giảm giá 15% cho toàn khách sạn
    checkInTime: "14:00", // Thêm giờ check-in
    checkOutTime: "12:00", // Thêm giờ check-out
    nearbyPlaces: [
      {
        name: "Vịnh Hạ Long",
        distance: "500m",
        type: "attraction",
        description: "Di sản thiên nhiên thế giới UNESCO",
      },
      {
        name: "Chợ Hạ Long",
        distance: "2km",
        type: "shop",
        description: "Khu chợ địa phương với nhiều đặc sản",
      },
      {
        name: "Bảo tàng Quảng Ninh",
        distance: "3.5km",
        type: "attraction",
        description: "Bảo tàng hiện đại về lịch sử vùng đất",
      },
      {
        name: "Cáp treo Nữ Hoàng",
        distance: "4km",
        type: "attraction",
        description: "Ngắm nhìn vịnh Hạ Long từ trên cao",
      },
      {
        name: "Sunworld Hạ Long",
        distance: "4.2km",
        type: "attraction",
        description: "Khu vui chơi giải trí",
      },
    ],
    coordinates: { lat: 20.9561, lng: 107.0729 },
    rooms: [
      {
        id: "room-001",
        name: "Deluxe Room",
        description:
          "Phòng rộng rãi với tầm nhìn ra vịnh, đầy đủ tiện nghi hiện đại.",
        amenities: [
          "Wifi miễn phí",
          "TV màn hình phẳng",
          "Điều hòa",
          "Mini bar",
        ],
        price: 3500000,
        discount: 20, // Giảm giá 20%
        image: "https://picsum.photos/800/500?random=101",
        squareMeters: 35,
        maxGuests: 2,
        bedCount: 1,
        bedType: "King size",
      },
      {
        id: "room-002",
        name: "Executive Suite",
        description:
          "Phòng suite cao cấp với ban công riêng và dịch vụ đặc biệt.",
        amenities: ["Ban công riêng", "Bồn tắm", "Dịch vụ phòng 24/7"],
        price: 4650000,
        discount: 15, // Giảm giá 15%
        image: "https://picsum.photos/800/500?random=102",
        squareMeters: 55,
        maxGuests: 4,
        bedCount: 2,
        bedType: "King size + Sofa bed",
      },
      {
        id: "room-003",
        name: "Family Room",
        description:
          "Phòng gia đình rộng rãi với không gian sinh hoạt riêng biệt.",
        amenities: [
          "Tầm nhìn biển",
          "Phòng khách riêng",
          "Tủ lạnh lớn",
          "Máy pha cà phê",
        ],
        price: 5200000,
        discount: 10, // Giảm giá 10%
        image: "https://picsum.photos/800/500?random=103",
        squareMeters: 65,
        maxGuests: 6,
        bedCount: 3,
        bedType: "1 King size + 2 Twin beds",
      },
    ],
  },
  {
    id: "hotel-002",
    slug: ["khach-san-intercontinental-da-nang"],
    title: "InterContinental Danang Sun Peninsula Resort",
    keywords: ["InterContinental", "Đà Nẵng", "Luxury Resort"],
    location: "Đà Nẵng",
    description:
      "Khu nghỉ dưỡng sang trọng được thiết kế bởi Bill Bensley, nằm trên Bán đảo Sơn Trà.",
    contentType: "hotel",
    createdAt: "2023-10-01",
    updatedAt: "2023-10-15",
    starHotel: 5,
    amenities: [
      "Bãi biển riêng",
      "Spa",
      "Nhà hàng sao Michelin",
      "Dịch vụ đưa đón sân bay",
    ],
    priceRange: { min: 5600000, max: 12000000 },
    discount: 10, // Giảm giá 10% cho toàn khách sạn
    nearbyPlaces: [
      {
        name: "Bãi Đá Đen",
        distance: "200m",
        type: "beach",
        description: "Bãi biển đẹp với đá đen độc đáo",
      },
      {
        name: "Bán đảo Sơn Trà",
        distance: "1km",
        type: "attraction",
        description: "Khu bảo tồn thiên nhiên",
      },
      {
        name: "Chùa Linh Ứng",
        distance: "5km",
        type: "attraction",
        description: "Ngôi chùa nổi tiếng với tượng Phật lớn",
      },
      {
        name: "Biển Mỹ Khê",
        distance: "8km",
        type: "beach",
        description: "Một trong những bãi biển đẹp nhất thế giới",
      },
      {
        name: "Phố cổ Hội An",
        distance: "25km",
        type: "attraction",
        description: "Di sản văn hóa thế giới UNESCO",
      },
    ],
    coordinates: { lat: 16.1039, lng: 108.2482 },
    rooms: [
      {
        id: "room-004",
        name: "Ocean View Room",
        description: "Phòng với tầm nhìn ra biển, nội thất sang trọng.",
        amenities: ["Tầm nhìn ra biển", "Wifi miễn phí", "Mini bar"],
        price: 5600000,
        discount: 5, // Giảm giá 5%
        image: "https://picsum.photos/800/500?random=104",
        squareMeters: 40,
        maxGuests: 2,
        bedCount: 1,
        bedType: "King size",
      },
      {
        id: "room-005",
        name: "Panoramic Suite",
        description: "Phòng suite với tầm nhìn toàn cảnh, thiết kế độc đáo.",
        amenities: [
          "Tầm nhìn panorama",
          "Bồn tắm hướng biển",
          "Phòng khách riêng",
        ],
        price: 8500000,
        discount: 8, // Giảm giá 8%
        image: "https://picsum.photos/800/500?random=105",
        squareMeters: 70,
        maxGuests: 3,
        bedCount: 1,
        bedType: "Super King size",
      },
      {
        id: "room-006",
        name: "Beachfront Villa",
        description:
          "Biệt thự hướng biển với hồ bơi riêng và dịch vụ quản gia.",
        amenities: ["Hồ bơi riêng", "Quản gia riêng", "Phòng ăn", "Nhà bếp"],
        price: 12000000,
        discount: 12, // Giảm giá 12%
        image: "https://picsum.photos/800/500?random=106",
        squareMeters: 120,
        maxGuests: 8,
        bedCount: 4,
        bedType: "2 King size + 2 Queen size",
      },
    ],
  },
  {
    id: "hotel-003",
    slug: ["khach-san-the-reverie-saigon"],
    title: "The Reverie Saigon",
    keywords: ["The Reverie", "Saigon", "Luxury"],
    location: "TP. Hồ Chí Minh",
    description:
      "Khách sạn sang trọng tại trung tâm TP. Hồ Chí Minh với thiết kế độc đáo và dịch vụ đẳng cấp.",
    contentType: "hotel",
    createdAt: "2023-10-05",
    updatedAt: "2023-10-20",
    starHotel: 5,
    amenities: [
      "Hồ bơi vô cực",
      "Spa cao cấp",
      "Nhà hàng quốc tế",
      "Bar sang trọng",
    ],
    priceRange: { min: 6000000, max: 7500000 },
    discount: 7, // Giảm giá 7% cho toàn khách sạn
    rooms: [
      {
        id: "room-007",
        name: "Deluxe Suite",
        description:
          "Phòng suite với không gian mở và tầm nhìn toàn cảnh thành phố.",
        amenities: [
          "Wifi miễn phí",
          "TV màn hình phẳng",
          "Minibar",
          "Ban công riêng",
        ],
        price: 6000000,
        discount: 5, // Giảm giá 5%
        image: "https://picsum.photos/800/500?random=107",
        squareMeters: 48,
        maxGuests: 2,
        bedCount: 1,
        bedType: "King size",
      },
      {
        id: "room-008",
        name: "Presidential Suite",
        description:
          "Phòng cao cấp nhất với đầy đủ tiện nghi và dịch vụ riêng.",
        amenities: ["Ban công riêng", "Bồn tắm Jacuzzi", "Dịch vụ phòng 24/7"],
        price: 7500000,
        discount: 10, // Giảm giá 10%
        image: "https://picsum.photos/800/500?random=108",
        squareMeters: 85,
        maxGuests: 4,
        bedCount: 2,
        bedType: "King size + Queen size",
      },
    ],
    nearbyPlaces: [
      {
        name: "Bãi Đá Đen",
        distance: "200m",
        type: "beach",
        description: "Bãi biển đẹp với đá đen độc đáo",
      },
      {
        name: "Bán đảo Sơn Trà",
        distance: "1km",
        type: "attraction",
        description: "Khu bảo tồn thiên nhiên",
      },
      {
        name: "Chùa Linh Ứng",
        distance: "5km",
        type: "attraction",
        description: "Ngôi chùa nổi tiếng với tượng Phật lớn",
      },
      {
        name: "Biển Mỹ Khê",
        distance: "8km",
        type: "beach",
        description: "Một trong những bãi biển đẹp nhất thế giới",
      },
      {
        name: "Phố cổ Hội An",
        distance: "25km",
        type: "attraction",
        description: "Di sản văn hóa thế giới UNESCO",
      },
    ],
  },
  {
    id: "hotel-004",
    slug: ["khach-san-sofitel-saigon-plaza"],
    title: "Sofitel Saigon Plaza",
    keywords: ["Sofitel", "Saigon", "Luxury"],
    location: "TP. Hồ Chí Minh",
    description:
      "Khách sạn sang trọng kết hợp phong cách Pháp và Việt, tọa lạc tại trung tâm thành phố.",
    contentType: "hotel",
    createdAt: "2023-10-07",
    updatedAt: "2023-10-18",
    starHotel: 5,
    amenities: [
      "Hồ bơi trên tầng thượng",
      "Spa và trung tâm thể dục",
      "Nhà hàng ẩm thực Pháp",
      "Phòng hội nghị",
    ],
    priceRange: { min: 5000000, max: 6800000 },
    discount: 5, // Giảm giá 5% cho toàn khách sạn
    rooms: [
      {
        id: "room-009",
        name: "Superior Room",
        description: "Phòng rộng rãi với thiết kế tinh tế và đầy đủ tiện nghi.",
        amenities: ["Wifi miễn phí", "TV màn hình phẳng", "Mini bar"],
        price: 5000000,
        discount: 3, // Giảm giá 3%
        image: "https://picsum.photos/800/500?random=109",
        squareMeters: 32,
        maxGuests: 2,
        bedCount: 1,
        bedType: "Queen size",
      },
      {
        id: "room-010",
        name: "Executive Suite",
        description: "Phòng suite hiện đại với không gian làm việc riêng biệt.",
        amenities: ["Ban công riêng", "Máy pha cà phê", "Dịch vụ giặt là"],
        price: 6800000,
        discount: 7, // Giảm giá 7%
        image: "https://picsum.photos/800/500?random=110",
        squareMeters: 60,
        maxGuests: 3,
        bedCount: 1,
        bedType: "King size",
      },
    ],
    nearbyPlaces: [
      {
        name: "Bãi Đá Đen",
        distance: "200m",
        type: "beach",
        description: "Bãi biển đẹp với đá đen độc đáo",
      },
      {
        name: "Bán đảo Sơn Trà",
        distance: "1km",
        type: "attraction",
        description: "Khu bảo tồn thiên nhiên",
      },
      {
        name: "Chùa Linh Ứng",
        distance: "5km",
        type: "attraction",
        description: "Ngôi chùa nổi tiếng với tượng Phật lớn",
      },
      {
        name: "Biển Mỹ Khê",
        distance: "8km",
        type: "beach",
        description: "Một trong những bãi biển đẹp nhất thế giới",
      },
      {
        name: "Phố cổ Hội An",
        distance: "25km",
        type: "attraction",
        description: "Di sản văn hóa thế giới UNESCO",
      },
    ],
  },
];
