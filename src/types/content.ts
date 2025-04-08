export type ContentType = "hotel" | "news";

export interface BaseContent {
  id: string | number;
  slug: string[];
  title: string;
  keywords: string[];
  description: string;
  location: string;
  contentType: ContentType;
  createdAt: string;
  updatedAt: string;
}

export interface NearbyPlace {
  name: string;
  distance: string;
  type: string; // attraction, restaurant, shop, beach, etc.
  description?: string;
}

export interface HotelContent extends BaseContent {
  starHotel: number;
  amenities: string[];
  priceRange: { min: number; max: number };
  rooms: RoomContent[];
  location: string;
  nearbyPlaces: NearbyPlace[]; // Thêm danh sách địa điểm gần khách sạn
  coordinates?: { lat: number; lng: number }; // Tọa độ GPS cho bản đồ
  discount?: number; // Discount cho toàn bộ khách sạn nếu có
  checkInTime?: string; // Giờ nhận phòng
  checkOutTime?: string; // Giờ trả phòng
}

export interface RoomContent {
  id: string;
  name: string;
  description: string;
  amenities: string[];
  price: number;
  discount?: number; // Phần trăm giảm giá, ví dụ: 20 cho 20%
  image: string;
  // Thông tin bổ sung
  squareMeters: number; // Diện tích phòng (m²)
  maxGuests: number; // Số khách tối đa
  bedCount: number; // Số giường
  bedType: string; // Loại giường (đơn, đôi, queen, king...)
  checkInTime?: string; // Giờ nhận phòng cụ thể cho loại phòng (nếu khác với khách sạn)
  checkOutTime?: string; // Giờ trả phòng cụ thể cho loại phòng (nếu khác với khách sạn)
}

export interface NewsContentItem extends BaseContent {
  excerpt: string;
  content: string;
  date: string;
  category: string;
  author: string;
  authorAvatar: string;
  authorPosition: string;
  readTime: string;
  viewCount: number;
  commentCount: number;
  tags: string[];
  relatedNews: number[];
  image: string;
  isHot?: boolean; // New property to mark news as "hot"
}

export type ContentItem = HotelContent | NewsContentItem;
