// Define types for all config items
export interface SiteConfig {
  name: string;
  description: string;
  url: string;
  ogImage: string;
  logo: string;
  colors: {
    primary: ColorPalette;
    secondary: ColorPalette;
  };
  contact: {
    phone: string;
    email: string;
    address: string;
  };
  social: {
    facebook: string;
    twitter: string;
    instagram: string;
  };
}

interface ColorPalette {
  50: string;
  100: string;
  200: string;
  300: string;
  400: string;
  500: string;
  600: string;
  700: string;
  800: string;
  900: string;
}

export interface NavItemSubmenu {
  title: string;
  href: string; // Added href for submenu sections
  items: NavItemSubmenuItem[];
  type: string; // Type for submenu items
}

export interface NavItemSubmenuItem {
  title: string;
  href: string;
  type: string; // Added type property to match the parent type
}

export interface NavItem {
  title: string;
  href: string;
  submenu?: NavItemSubmenu[];
  type: string;
}

export interface Airline {
  id: string;
  name: string;
  logo: string;
}

export interface Airport {
  code: string;
  name: string;
  city: string;
  country: string;
}

// New type for accommodation type data
export interface AccommodationType {
  id: string;
  name: string;
  icon?: string; // Optional icon reference
}

// Category color mapping for consistent UI
export interface CategoryColorMap {
  background: string;
  text: string;
  gradient: string;
}

// Shared category color mapping for the entire site
export const categoryColors: Record<string, CategoryColorMap> = {
  'Tin hot': {
    background: 'bg-red-600',
    text: 'text-red-600',
    gradient: 'from-red-500 to-red-600',
  },
  'Du lịch': {
    background: 'bg-green-600',
    text: 'text-green-600',
    gradient: 'from-green-500 to-green-600',
  },
  'Khuyến mãi': {
    background: 'bg-purple-600',
    text: 'text-purple-600',
    gradient: 'from-purple-500 to-purple-600',
  },
  'Điểm đến': {
    background: 'bg-blue-600',
    text: 'text-blue-600',
    gradient: 'from-blue-500 to-blue-600',
  },
  'Khách sạn': {
    background: 'bg-orange-600',
    text: 'text-orange-600',
    gradient: 'from-orange-500 to-orange-600',
  },
  'Vé máy bay': {
    background: 'bg-yellow-600',
    text: 'text-yellow-600',
    gradient: 'from-yellow-500 to-yellow-600',
  },
  Tour: {
    background: 'bg-teal-600',
    text: 'text-teal-600',
    gradient: 'from-teal-500 to-teal-600',
  },
  'Văn hóa': {
    background: 'bg-pink-600',
    text: 'text-pink-600',
    gradient: 'from-pink-500 to-pink-600',
  },
  'Tin tức': {
    background: 'bg-blue-600',
    text: 'text-blue-600',
    gradient: 'from-blue-500 to-blue-600',
  },
  'Ẩm thực': {
    background: 'bg-indigo-600',
    text: 'text-indigo-600',
    gradient: 'from-indigo-500 to-indigo-600',
  },
  'Hướng dẫn': {
    background: 'bg-purple-600',
    text: 'text-purple-600',
    gradient: 'from-purple-500 to-purple-600',
  },
  'Cẩm nang': {
    background: 'bg-cyan-600',
    text: 'text-cyan-600',
    gradient: 'from-cyan-500 to-cyan-600',
  },
  'Xu hướng': {
    background: 'bg-pink-600',
    text: 'text-pink-600',
    gradient: 'from-pink-500 to-pink-600',
  },
};

// Helper functions to get category colors
export const getCategoryBgColor = (category: string): string => {
  return categoryColors[category]?.background || 'bg-blue-600';
};

export const getCategoryTextColor = (category: string): string => {
  return categoryColors[category]?.text || 'text-blue-600';
};

export const getCategoryGradient = (category: string): string => {
  return categoryColors[category]?.gradient || 'from-blue-500 to-blue-600';
};

// Define global accommodation types
export const accommodationTypes: AccommodationType[] = [
  { id: 'hotel', name: 'Khách sạn' },
  { id: 'resort', name: 'Resort' },
  { id: 'villa', name: 'Biệt thự' },
  { id: 'homestay', name: 'Homestay' },
  { id: 'apartment', name: 'Căn hộ' },
  { id: 'hostel', name: 'Nhà nghỉ' },
  { id: 'motel', name: 'Nhà trọ' },
  { id: 'guesthouse', name: 'Nhà khách' },
];

export const siteConfig: SiteConfig = {
  name: 'Vietnam Tickets',
  description:
    'Hệ thống đặt vé máy bay, khách sạn và tour du lịch hàng đầu Việt Nam.',
  url: 'https://vietnamtickets.com',
  ogImage: 'https://picsum.photos/1200/630?random=1',
  logo: '/images/vietnam-tickets-logo.webp',

  // Cấu hình màu sắc chủ đạo dựa trên logo
  colors: {
    primary: {
      // Blue
      50: '#e6f0fd',
      100: '#cce0fb',
      200: '#99c1f7',
      300: '#66a3f3',
      400: '#3384ef',
      500: '#0066eb',
      600: '#0052bc',
      700: '#003d8d',
      800: '#00295e',
      900: '#00142f',
    },
    secondary: {
      // Changed from Orange to Light Blue
      50: '#e1f5fe',
      100: '#b3e5fc',
      200: '#81d4fa',
      300: '#4fc3f7',
      400: '#29b6f6',
      500: '#03a9f4',
      600: '#039be5',
      700: '#0288d1',
      800: '#0277bd',
      900: '#01579b',
    },
  },

  // Cấu hình liên hệ
  contact: {
    phone: '(+84) 123 456 789',
    email: 'contact@vietnamtickets.com',
    address: '123 Đường Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh',
  },

  // Cấu hình mạng xã hội
  social: {
    facebook: 'https://facebook.com/vietnamtickets',
    twitter: 'https://twitter.com/vietnamtickets',
    instagram: 'https://instagram.com/vietnamtickets',
  },
};

// Cấu hình menu đa cấp
export const mainNavItems: NavItem[] = [
  {
    title: 'Trang chủ',
    href: '/',
    type: 'home',
  },
  {
    title: 'Vé máy bay',
    href: '/ve-may-bay',
    type: 'flight',
  },
  // {
  //   title: 'Khách sạn',
  //   href: '/khach-san',
  //   type: 'hotel',
  // },
  // {
  //   title: 'Tour du lịch',
  //   href: '/tour-du-lich',
  //   type: 'tour',
  // },
  // {
  //   title: 'Khuyến mãi',
  //   href: '/khuyen-mai',
  //   type: 'promotion',
  // },
  {
    title: 'Tin tức',
    href: '/tin-tuc',
    type: 'news',
  },
];

// Dữ liệu hãng hàng không
export const airlines: Airline[] = [
  {
    id: 'VN',
    name: 'Vietnam Airlines',
    logo: '/images/airlines/vietnam-airlines.png',
  },
  { id: 'VJ', name: 'Vietjet Air', logo: '/images/airlines/vietjet.png' },
  { id: 'QH', name: 'Bamboo Airways', logo: '/images/airlines/bamboo.png' },
  { id: 'BL', name: 'Pacific Airlines', logo: '/images/airlines/pacific.png' },
  {
    id: 'VU',
    name: 'Vietravel Airlines',
    logo: '/images/airlines/vietravel.png',
  },
  {
    id: 'SQ',
    name: 'Singapore Airlines',
    logo: '/images/airlines/singapore.png',
  },
  { id: 'TG', name: 'Thai Airways', logo: '/images/airlines/thai.png' },
  { id: 'JL', name: 'Japan Airlines', logo: '/images/airlines/japan.png' },
  { id: 'KE', name: 'Korean Air', logo: '/images/airlines/korean.png' },
];

// Dữ liệu các sân bay phổ biến
export const airports: Airport[] = [
  // Sân bay nội địa
  { code: 'HAN', name: 'Sân bay Nội Bài', city: 'Hà Nội', country: 'Việt Nam' },
  {
    code: 'SGN',
    name: 'Sân bay Tân Sơn Nhất',
    city: 'TP. Hồ Chí Minh',
    country: 'Việt Nam',
  },
  {
    code: 'DAD',
    name: 'Sân bay Đà Nẵng',
    city: 'Đà Nẵng',
    country: 'Việt Nam',
  },
  {
    code: 'CXR',
    name: 'Sân bay Cam Ranh',
    city: 'Nha Trang',
    country: 'Việt Nam',
  },
  {
    code: 'PQC',
    name: 'Sân bay Phú Quốc',
    city: 'Phú Quốc',
    country: 'Việt Nam',
  },
  {
    code: 'HPH',
    name: 'Sân bay Cát Bi',
    city: 'Hải Phòng',
    country: 'Việt Nam',
  },
  { code: 'HUI', name: 'Sân bay Phú Bài', city: 'Huế', country: 'Việt Nam' },
  {
    code: 'UIH',
    name: 'Sân bay Phù Cát',
    city: 'Quy Nhơn',
    country: 'Việt Nam',
  },
  {
    code: 'VCA',
    name: 'Sân bay Cần Thơ',
    city: 'Cần Thơ',
    country: 'Việt Nam',
  },
  {
    code: 'VCS',
    name: 'Sân bay Côn Đảo',
    city: 'Côn Đảo',
    country: 'Việt Nam',
  },

  // Sân bay quốc tế
  {
    code: 'SIN',
    name: 'Sân bay Changi',
    city: 'Singapore',
    country: 'Singapore',
  },
  {
    code: 'BKK',
    name: 'Sân bay Suvarnabhumi',
    city: 'Bangkok',
    country: 'Thái Lan',
  },
  {
    code: 'SYD',
    name: 'Sân bay Kingsford Smith',
    city: 'Sydney',
    country: 'Úc',
  },
  { code: 'LHR', name: 'Sân bay Heathrow', city: 'London', country: 'Anh' },
  {
    code: 'CDG',
    name: 'Sân bay Charles de Gaulle',
    city: 'Paris',
    country: 'Pháp',
  },
  {
    code: 'LAX',
    name: 'Sân bay Quốc tế Los Angeles',
    city: 'Los Angeles',
    country: 'Mỹ',
  },
  {
    code: 'PEK',
    name: 'Sân bay Quốc tế Bắc Kinh',
    city: 'Bắc Kinh',
    country: 'Trung Quốc',
  },
  { code: 'HND', name: 'Sân bay Haneda', city: 'Tokyo', country: 'Nhật Bản' },
  { code: 'ICN', name: 'Sân bay Incheon', city: 'Seoul', country: 'Hàn Quốc' },
];
