export type ContentType =  'hotel';

export interface BaseContent {
  id: string;
  slug: string[];
  title: string;
  description: string;
  keywords: string[];
  contentType: ContentType;
  createdAt: string;
  updatedAt: string;
}

export interface RoomContent {
  id: string;
  name: string;
  description: string;
  amenities: string[];
  price: number;
  image: string;
  // Thông tin bổ sung
  squareMeters: number; // Diện tích phòng (m²)
  maxGuests: number; // Số khách tối đa
  bedCount: number; // Số giường
  bedType: string; // Loại giường (đơn, đôi, queen, king...)
}

export interface HotelContent extends BaseContent {
  starHotel: number;
  amenities: string[];
  priceRange: { min: number; max: number };
  rooms: RoomContent[];
  location: string;
}

export type ContentItem = HotelContent