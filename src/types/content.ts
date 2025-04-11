export type ContentType = 'hotel' | 'news' | 'tour';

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

export interface TourItineraryDay {
  day: number;
  title: string;
  description: string;
  meals: {
    breakfast: boolean;
    lunch: boolean;
    dinner: boolean;
  };
  activities: string[];
  accommodation: string;
  transportInfo?: string;
  detailedContent?: string; // Can contain HTML for rich formatting
}

export interface TourAdditionalFee {
  name: string;
  description: string;
  amount: number;
  isOptional: boolean;
  currency: string;
}

export interface ChildPriceCategory {
  ageFrom: number;  // Starting age (inclusive)
  ageTo: number;    // Ending age (inclusive)
  price?: number;   // Fixed price for this age range
  pricePercent?: number; // Percentage of adult price (e.g., 70 means 70% of adult price)
  description?: string; // Description of what's included/excluded for this age category
}

export interface TourContent extends BaseContent {
  starRating: number; // Quality rating of the tour (not the same as hotel stars)
  tourType: string[]; // City tour, Adventure, Cultural, Beach, etc.
  transportationType: string[]; // Plane, Bus, Train, Boat, etc.
  duration: {
    days: number;
    nights: number;
  };
  departureLocations: string[]; // Where the tour starts from
  tourCapacity: number; // Number of available seats
  departureDates: string[]; // List of departure dates
  returnDates: string[]; // List of return dates
  price: number;
  childCategories: ChildPriceCategory[]; // Structured way to handle different child age ranges
  priceIncludes: string[];
  priceExcludes: string[];
  itinerary: TourItineraryDay[];
  highlights: string[];
  additionalFees: TourAdditionalFee[];
  regulations: {
    cancellationPolicy: string;
    paymentPolicy: string;
    otherPolicies?: string[];
  };
  discount?: number; // Percentage discount if applicable
  overview: string; // Tour overview can contain HTML
  groupSize: {
    min: number;
    max: number;
  };
  pickupLocations?: string[]; // Specific pickup points
  tourGuide: {
    language: string[];
    included: boolean;
  };
  isPromoted?: boolean; // Featured tour
  images: string[]; // Array of image URLs for the tour
}

export type ContentItem = HotelContent | NewsContentItem | TourContent;
