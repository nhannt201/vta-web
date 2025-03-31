import { InternationalTicketsContent } from '@/types/content';

export const internationalTicketsData: InternationalTicketsContent[] = [
  // Main International Tickets Page
  {
    id: 'int-tickets-001',
    slug: ['dat-ve-quoc-te'],
    title: 'Đặt vé máy bay quốc tế - Khám phá thế giới cùng Vietnam Tickets',
    description: 'Đặt vé máy bay quốc tế đi các châu lục với ưu đãi hấp dẫn. Khám phá và trải nghiệm các điểm đến tuyệt vời trên toàn thế giới.',
    contentType: 'international_tickets',
    bannerImage: 'https://picsum.photos/1200/400?random=300',
    continents: [
      {
        name: 'Châu Á',
        image: 'https://picsum.photos/600/400?random=301',
        description: 'Khám phá nền văn hóa đa dạng, ẩm thực phong phú và những cảnh quan tuyệt đẹp tại các quốc gia châu Á.',
        featuredCountries: ['Nhật Bản', 'Hàn Quốc', 'Thái Lan', 'Singapore']
      },
      {
        name: 'Châu Âu',
        image: 'https://picsum.photos/600/400?random=302',
        description: 'Trải nghiệm sự lãng mạn và vẻ đẹp cổ kính của các thành phố châu Âu với kiến trúc độc đáo và lịch sử lâu đời.',
        featuredCountries: ['Pháp', 'Ý', 'Đức', 'Tây Ban Nha']
      },
      {
        name: 'Châu Mỹ',
        image: 'https://picsum.photos/600/400?random=303',
        description: 'Từ những thành phố sôi động đến những danh lam thắng cảnh hùng vĩ, châu Mỹ là điểm đến đầy hấp dẫn cho mọi du khách.',
        featuredCountries: ['Hoa Kỳ', 'Canada', 'Brazil', 'Mexico']
      },
      {
        name: 'Châu Úc',
        image: 'https://picsum.photos/600/400?random=304',
        description: 'Khám phá vẻ đẹp hoang sơ của thiên nhiên cùng với những thành phố hiện đại và năng động tại châu Úc.',
        featuredCountries: ['Úc', 'New Zealand']
      }
    ],
    featuredDestinations: [
      {
        country: 'Nhật Bản',
        city: 'Tokyo',
        image: 'https://picsum.photos/400/300?random=305',
        price: 9500000,
        currency: 'VND',
        slug: ['ve-quoc-te-di-nhat-ban']
      },
      {
        country: 'Pháp',
        city: 'Paris',
        image: 'https://picsum.photos/400/300?random=306',
        price: 16500000,
        currency: 'VND',
        slug: ['ve-quoc-te-di-phap']
      },
      {
        country: 'Hoa Kỳ',
        city: 'New York',
        image: 'https://picsum.photos/400/300?random=307',
        price: 19800000,
        currency: 'VND',
        slug: ['ve-quoc-te-di-my']
      },
      {
        country: 'Úc',
        city: 'Sydney',
        image: 'https://picsum.photos/400/300?random=308',
        price: 18200000,
        currency: 'VND',
        slug: ['ve-quoc-te-di-uc']
      },
      {
        country: 'Singapore',
        city: 'Singapore',
        image: 'https://picsum.photos/400/300?random=309',
        price: 5800000,
        currency: 'VND',
        slug: ['ve-quoc-te-di-singapore']
      },
      {
        country: 'Thái Lan',
        city: 'Bangkok',
        image: 'https://picsum.photos/400/300?random=310',
        price: 3800000,
        currency: 'VND',
        slug: ['ve-quoc-te-di-thai-lan']
      }
    ],
    specialOffers: [
      {
        title: 'Siêu tiết kiệm - Bay châu Á',
        description: 'Giảm đến 30% cho các chuyến bay đến các điểm đến châu Á hot nhất.',
        validUntil: '2023-12-31',
        image: 'https://picsum.photos/600/300?random=311',
        discount: '30%',
        code: 'ASIA30'
      },
      {
        title: 'Ưu đãi mùa hè - Khám phá châu Âu',
        description: 'Đặt vé đi châu Âu sớm và nhận ngay ưu đãi lên đến 25%.',
        validUntil: '2023-11-30',
        image: 'https://picsum.photos/600/300?random=312',
        discount: '25%',
        code: 'EUROPE25'
      }
    ],
    relatedArticles: [
      {
        title: 'Kinh nghiệm du lịch Nhật Bản tự túc',
        description: 'Tất tần tật những điều cần biết khi lần đầu du lịch đất nước mặt trời mọc.',
        image: 'https://picsum.photos/400/200?random=313',
        slug: ['cam-nang-du-lich-nhat-ban']
      },
      {
        title: 'Top 10 điểm đến không thể bỏ lỡ tại châu Âu',
        description: 'Khám phá những điểm đến tuyệt vời nhất tại lục địa già.',
        image: 'https://picsum.photos/400/200?random=314',
        slug: ['diem-den-hap-dan-o-chau-au']
      },
      {
        title: 'Cẩm nang xin visa du lịch Mỹ',
        description: 'Hướng dẫn chi tiết các bước xin visa Mỹ với tỷ lệ đậu cao.',
        image: 'https://picsum.photos/400/200?random=315',
        slug: ['huong-dan-xin-visa-my']
      }
    ],
    createdAt: '2023-10-01',
    updatedAt: '2023-10-15',
    metadata: {
      keywords: ['vé máy bay quốc tế', 'du lịch quốc tế', 'đặt vé đi nước ngoài', 'khuyến mãi vé máy bay'],
      ogImage: 'https://picsum.photos/1200/630?random=316'
    }
  },
  
  // Continent Example - Asia 
  {
    id: 'int-tickets-002',
    slug: ['ve-quoc-te-di-chau-a'],
    title: 'Vé máy bay đi Châu Á - Khám phá nét đẹp văn hóa Á Đông',
    description: 'Đặt vé máy bay đi Châu Á với giá tốt nhất. Khám phá nền văn hóa đa dạng và phong cảnh tuyệt đẹp của các quốc gia Châu Á.',
    contentType: 'international_tickets',
    bannerImage: 'https://picsum.photos/1200/400?random=320',
    continents: [
      {
        name: 'Châu Á',
        image: 'https://picsum.photos/600/400?random=321',
        description: 'Châu Á là điểm đến du lịch tuyệt vời với sự pha trộn độc đáo giữa truyền thống và hiện đại, cùng với ẩm thực đa dạng và cảnh quan thiên nhiên tuyệt đẹp.',
        featuredCountries: ['Nhật Bản', 'Hàn Quốc', 'Thái Lan', 'Singapore', 'Trung Quốc', 'Đài Loan', 'Malaysia']
      }
    ],
    featuredDestinations: [
      {
        country: 'Nhật Bản',
        city: 'Tokyo',
        image: 'https://picsum.photos/400/300?random=322',
        price: 9500000,
        currency: 'VND',
        slug: ['ve-quoc-te-di-nhat-ban']
      },
      {
        country: 'Hàn Quốc',
        city: 'Seoul',
        image: 'https://picsum.photos/400/300?random=323',
        price: 7800000,
        currency: 'VND',
        slug: ['ve-quoc-te-di-han-quoc']
      },
      {
        country: 'Singapore',
        city: 'Singapore',
        image: 'https://picsum.photos/400/300?random=324',
        price: 5800000,
        currency: 'VND',
        slug: ['ve-quoc-te-di-singapore']
      },
      {
        country: 'Thái Lan',
        city: 'Bangkok',
        image: 'https://picsum.photos/400/300?random=325',
        price: 3800000,
        currency: 'VND',
        slug: ['ve-quoc-te-di-thai-lan']
      },
      {
        country: 'Trung Quốc',
        city: 'Bắc Kinh',
        image: 'https://picsum.photos/400/300?random=326',
        price: 8200000,
        currency: 'VND',
        slug: ['ve-quoc-te-di-trung-quoc']
      },
      {
        country: 'Malaysia',
        city: 'Kuala Lumpur',
        image: 'https://picsum.photos/400/300?random=327',
        price: 4500000,
        currency: 'VND',
        slug: ['ve-quoc-te-di-malaysia']
      }
    ],
    specialOffers: [
      {
        title: 'Siêu tiết kiệm - Bay châu Á',
        description: 'Giảm đến 30% cho các chuyến bay đến các điểm đến châu Á hot nhất.',
        validUntil: '2023-12-31',
        image: 'https://picsum.photos/600/300?random=328',
        discount: '30%',
        code: 'ASIA30'
      }
    ],
    relatedArticles: [
      {
        title: 'Kinh nghiệm du lịch Nhật Bản tự túc',
        description: 'Tất tần tật những điều cần biết khi lần đầu du lịch đất nước mặt trời mọc.',
        image: 'https://picsum.photos/400/200?random=329',
        slug: ['cam-nang-du-lich-nhat-ban']
      },
      {
        title: 'Top 5 điểm đến không thể bỏ lỡ tại Hàn Quốc',
        description: 'Khám phá những điểm đến nổi tiếng nhất xứ sở Kim Chi.',
        image: 'https://picsum.photos/400/200?random=330',
        slug: ['diem-den-o-han-quoc']
      }
    ],
    createdAt: '2023-10-05',
    updatedAt: '2023-10-15',
    metadata: {
      keywords: ['vé máy bay châu Á', 'du lịch châu Á', 'đặt vé đi châu Á', 'vé máy bay giá rẻ châu Á'],
      ogImage: 'https://picsum.photos/1200/630?random=331'
    }
  }
];
