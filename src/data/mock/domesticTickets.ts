import { DomesticTicketsContent, SpecialOffersContent } from '@/types/content';

export const domesticTicketsData: DomesticTicketsContent[] = [
  // Main Domestic Tickets Page
  {
    id: 'dom-tickets-001',
    slug: ['dat-ve-trong-nuoc'],
    title: 'Đặt vé máy bay trong nước - Bay nội địa cùng Vietnam Tickets',
    description: 'Đặt vé máy bay nội địa đi khắp Việt Nam với giá tốt nhất. Khám phá các điểm đến tuyệt vời từ Bắc vào Nam.',
    contentType: 'domestic_tickets',
    bannerImage: 'https://picsum.photos/1200/400?random=400',
    regions: [
      {
        name: 'Miền Bắc',
        image: 'https://picsum.photos/600/400?random=401',
        description: 'Khám phá vẻ đẹp hùng vĩ của miền Bắc Việt Nam với những dãy núi trùng điệp, thung lũng xanh tươi và văn hóa đa dạng của các dân tộc.',
        featuredCities: ['Hà Nội', 'Hải Phòng', 'Điện Biên', 'Lào Cai', 'Quảng Ninh']
      },
      {
        name: 'Miền Trung',
        image: 'https://picsum.photos/600/400?random=402',
        description: 'Trải nghiệm nét đẹp truyền thống và hiện đại của miền Trung với những bãi biển tuyệt đẹp, di sản văn hóa phong phú và ẩm thực đặc sắc.',
        featuredCities: ['Đà Nẵng', 'Huế', 'Nha Trang', 'Quy Nhơn', 'Buôn Ma Thuột']
      },
      {
        name: 'Miền Nam',
        image: 'https://picsum.photos/600/400?random=403',
        description: 'Khám phá nhịp sống sôi động của miền Nam với thành phố hiện đại, miền Tây sông nước và các hòn đảo xinh đẹp phía Nam.',
        featuredCities: ['TP Hồ Chí Minh', 'Cần Thơ', 'Phú Quốc', 'Vũng Tàu', 'Côn Đảo']
      }
    ],
    featuredDestinations: [
      {
        city: 'Hà Nội',
        region: 'Miền Bắc',
        image: 'https://picsum.photos/400/300?random=405',
        price: 1500000,
        currency: 'VND',
        slug: ['ve-trong-nuoc-di-ha-noi']
      },
      {
        city: 'TP Hồ Chí Minh',
        region: 'Miền Nam',
        image: 'https://picsum.photos/400/300?random=406',
        price: 1800000,
        currency: 'VND',
        slug: ['ve-trong-nuoc-di-tp-ho-chi-minh']
      },
      {
        city: 'Đà Nẵng',
        region: 'Miền Trung',
        image: 'https://picsum.photos/400/300?random=407',
        price: 1400000,
        currency: 'VND',
        slug: ['ve-trong-nuoc-di-da-nang']
      },
      {
        city: 'Phú Quốc',
        region: 'Miền Nam',
        image: 'https://picsum.photos/400/300?random=408',
        price: 2200000,
        currency: 'VND',
        slug: ['ve-trong-nuoc-di-phu-quoc']
      },
      {
        city: 'Nha Trang',
        region: 'Miền Trung',
        image: 'https://picsum.photos/400/300?random=409',
        price: 1600000,
        currency: 'VND',
        slug: ['ve-trong-nuoc-di-nha-trang']
      },
      {
        city: 'Huế',
        region: 'Miền Trung',
        image: 'https://picsum.photos/400/300?random=410',
        price: 1500000,
        currency: 'VND',
        slug: ['ve-trong-nuoc-di-hue']
      }
    ],
    specialOffers: [
      {
        title: 'Ưu đãi mùa hè - Bay nội địa',
        description: 'Giảm đến 25% cho các chuyến bay nội địa trong mùa hè. Áp dụng cho tất cả các đường bay nội địa.',
        validUntil: '2023-09-30',
        image: 'https://picsum.photos/600/300?random=411',
        discount: '25%',
        code: 'SUMMER25'
      },
      {
        title: 'Khuyến mãi cuối tuần',
        description: 'Đặt vé vào cuối tuần và nhận ngay ưu đãi lên đến 15%.',
        validUntil: '2023-12-31',
        image: 'https://picsum.photos/600/300?random=412',
        discount: '15%',
        code: 'WEEKEND15'
      }
    ],
    relatedArticles: [
      {
        title: 'Top 10 điểm du lịch nổi tiếng tại Việt Nam',
        description: 'Khám phá những điểm đến du lịch hàng đầu trên mọi miền tổ quốc.',
        image: 'https://picsum.photos/400/200?random=413',
        slug: ['tin-tuc', 'diem-den-noi-tieng-viet-nam']
      },
      {
        title: 'Kinh nghiệm du lịch tiết kiệm trong mùa cao điểm',
        description: 'Mẹo hay giúp bạn tiết kiệm chi phí khi đi du lịch vào mùa cao điểm.',
        image: 'https://picsum.photos/400/200?random=414',
        slug: ['tin-tuc', 'kinh-nghiem-du-lich-tiet-kiem']
      },
      {
        title: 'Lịch trình du lịch 3 ngày 2 đêm tại Đà Nẵng',
        description: 'Gợi ý lịch trình chi tiết để khám phá trọn vẹn Đà Nẵng trong 3 ngày 2 đêm.',
        image: 'https://picsum.photos/400/200?random=415',
        slug: ['tin-tuc', 'lich-trinh-da-nang-3-ngay-2-dem']
      }
    ],
    createdAt: '2023-06-01',
    updatedAt: '2023-08-15',
    metadata: {
      keywords: ['vé máy bay nội địa', 'vé máy bay trong nước', 'du lịch nội địa', 'đặt vé máy bay', 'Vietnam Airlines', 'Vietjet Air', 'Bamboo Airways'],
      ogImage: 'https://picsum.photos/1200/630?random=416'
    }
  }
];

export const specialOffersData: SpecialOffersContent[] = [
  // Special Offers Page
  {
    id: 'special-offers-001',
    slug: ['khuyen-mai'],
    title: 'Ưu đãi đặc biệt & Khuyến mãi - Vietnam Tickets',
    description: 'Tổng hợp các ưu đãi, khuyến mãi vé máy bay hấp dẫn nhất. Cập nhật liên tục các chương trình giảm giá từ các hãng hàng không.',
    contentType: 'special_offers',
    bannerImage: 'https://picsum.photos/1200/400?random=500',
    offers: [
      {
        title: 'Khuyến mãi vé khứ hồi - Giảm 30%',
        description: 'Ưu đãi vé khứ hồi cho tất cả các chặng bay quốc tế. Áp dụng cho đặt vé ít nhất 30 ngày trước ngày khởi hành.',
        validUntil: '2023-12-31',
        image: 'https://picsum.photos/600/300?random=501',
        discount: '30%',
        code: 'RETURN30',
        terms: 'Áp dụng cho vé hạng phổ thông. Không áp dụng trong các ngày lễ, Tết.',
        destinations: ['Nhật Bản', 'Hàn Quốc', 'Singapore', 'Thái Lan', 'Úc']
      },
      {
        title: 'Flash Sale thứ 5 hàng tuần',
        description: 'Giảm sốc đến 50% cho các chuyến bay nội địa khi đặt vé vào thứ 5 hàng tuần từ 12h-14h.',
        validUntil: '2023-10-31',
        image: 'https://picsum.photos/600/300?random=502',
        discount: '50%',
        code: 'THURSDAY50',
        terms: 'Áp dụng cho 100 vé đầu tiên mỗi tuần. Thời gian bay: 30 ngày kể từ ngày đặt vé.',
        destinations: ['Hà Nội', 'TP Hồ Chí Minh', 'Đà Nẵng', 'Phú Quốc', 'Nha Trang']
      },
      {
        title: 'Ưu đãi đặc biệt cho Hội viên',
        description: 'Tặng thêm 10% giảm giá cho tất cả các thành viên của Vietnam Tickets khi đặt vé qua ứng dụng di động.',
        validUntil: '2023-12-31',
        image: 'https://picsum.photos/600/300?random=503',
        discount: '+10%',
        code: 'MEMBER10',
        terms: 'Áp dụng cho tất cả các thành viên đã đăng ký. Có thể kết hợp với các khuyến mãi khác.'
      },
      {
        title: 'Combo tiết kiệm - Vé máy bay + Khách sạn',
        description: 'Tiết kiệm đến 20% khi đặt cùng lúc vé máy bay và khách sạn.',
        validUntil: '2023-11-30',
        image: 'https://picsum.photos/600/300?random=504',
        discount: '20%',
        terms: 'Áp dụng cho các combo có thời gian lưu trú từ 3 ngày trở lên.'
      }
    ],
    featuredDestinations: [
      {
        name: 'Tokyo, Nhật Bản',
        image: 'https://picsum.photos/400/300?random=505',
        price: 9500000,
        discount: 30,
        currency: 'VND',
        slug: ['ve-quoc-te-di-nhat-ban']
      },
      {
        name: 'Đà Nẵng, Việt Nam',
        image: 'https://picsum.photos/400/300?random=506',
        price: 1400000,
        discount: 45,
        currency: 'VND',
        slug: ['ve-trong-nuoc-di-da-nang']
      },
      {
        name: 'Bangkok, Thái Lan',
        image: 'https://picsum.photos/400/300?random=507',
        price: 3800000,
        discount: 25,
        currency: 'VND',
        slug: ['ve-quoc-te-di-thai-lan']
      },
      {
        name: 'Phú Quốc, Việt Nam',
        image: 'https://picsum.photos/400/300?random=508',
        price: 2200000,
        discount: 35,
        currency: 'VND',
        slug: ['ve-trong-nuoc-di-phu-quoc']
      }
    ],
    createdAt: '2023-06-01',
    updatedAt: '2023-08-20',
    metadata: {
      keywords: ['khuyến mãi vé máy bay', 'ưu đãi', 'giảm giá', 'flash sale', 'vé máy bay giá rẻ', 'combo tiết kiệm'],
      ogImage: 'https://picsum.photos/1200/630?random=510'
    }
  }
];
