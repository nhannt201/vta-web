import { CountryTicketsContent } from '@/types/content';

export const countryTicketsData: CountryTicketsContent[] = [
  // Country page - Japan
  {
    id: 'country-001',
    slug: ['ve-quoc-te-di-nhat-ban'],
    title: 'Vé máy bay đi Nhật Bản - Khám phá xứ sở hoa anh đào',
    description: 'Đặt vé máy bay đi Nhật Bản với giá tốt nhất. Khám phá Tokyo, Osaka, Kyoto và nhiều điểm đến hấp dẫn khác tại xứ sở hoa anh đào.',
    contentType: 'country_tickets',
    country: 'Nhật Bản',
    continent: 'Châu Á',
    heroImage: 'https://picsum.photos/1200/500?random=340',
    gallery: [
      'https://picsum.photos/800/600?random=341',
      'https://picsum.photos/800/600?random=342',
      'https://picsum.photos/800/600?random=343',
      'https://picsum.photos/800/600?random=344',
      'https://picsum.photos/800/600?random=345'
    ],
    videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    highlightFeatures: [
      'Bay thẳng từ Hà Nội và TP.HCM đến Tokyo, Osaka',
      'Nhiều lựa chọn hãng bay chất lượng: Vietnam Airlines, Japan Airlines, ANA',
      'Đa dạng giá vé phù hợp mọi ngân sách',
      'Hỗ trợ làm thủ tục visa Nhật Bản',
      'Tư vấn lịch trình và điểm tham quan miễn phí'
    ],
    ticketOptions: [
      {
        id: 'JPN-ECO',
        title: 'Vé Tiết Kiệm',
        description: 'Lựa chọn tiết kiệm với đầy đủ tiện nghi cơ bản',
        price: 9500000,
        currency: 'VND',
        duration: '~5 tiếng (bay thẳng)',
        includedServices: [
          'Hành lý xách tay 7kg',
          'Bữa ăn cơ bản',
          'Giải trí trên máy bay'
        ],
        excludedServices: [
          'Hành lý ký gửi',
          'Lựa chọn chỗ ngồi',
          'Thay đổi lịch bay'
        ],
        availableSeats: 45
      },
      {
        id: 'JPN-STD',
        title: 'Vé Tiêu Chuẩn',
        description: 'Cân bằng giữa giá cả và tiện nghi',
        price: 12500000,
        currency: 'VND',
        duration: '~5 tiếng (bay thẳng)',
        includedServices: [
          'Hành lý xách tay 7kg',
          'Hành lý ký gửi 20kg',
          'Bữa ăn đầy đủ',
          'Giải trí trên máy bay',
          'Lựa chọn chỗ ngồi tiêu chuẩn'
        ],
        excludedServices: [
          'Thay đổi lịch bay miễn phí',
          'Nâng hạng chỗ ngồi'
        ],
        availableSeats: 30
      },
      {
        id: 'JPN-FLEX',
        title: 'Vé Linh Hoạt',
        description: 'Thoải mái và linh hoạt tối đa cho chuyến đi',
        price: 16500000,
        currency: 'VND',
        duration: '~5 tiếng (bay thẳng)',
        includedServices: [
          'Hành lý xách tay 7kg',
          'Hành lý ký gửi 30kg',
          'Bữa ăn đặc biệt',
          'Giải trí trên máy bay',
          'Ưu tiên lựa chọn chỗ ngồi',
          'Thay đổi lịch bay miễn phí 1 lần',
          'Ưu tiên lên máy bay',
          'Quầy check-in riêng'
        ],
        excludedServices: [],
        availableSeats: 15
      }
    ],
    itinerary: [
      {
        day: 1,
        title: 'Khởi hành từ Việt Nam đến Nhật Bản',
        description: 'Làm thủ tục tại sân bay, khởi hành đến Nhật Bản. Nghỉ đêm trên máy bay.',
        activities: ['Check-in tại sân bay', 'Khởi hành đến Nhật Bản'],
        meals: ['Bữa ăn trên máy bay']
      },
      {
        day: 2,
        title: 'Đến Tokyo - Khám phá thành phố',
        description: 'Đến sân bay Narita/Haneda, làm thủ tục nhập cảnh và bắt đầu khám phá Tokyo.',
        activities: ['Nhập cảnh tại sân bay', 'Di chuyển đến khách sạn', 'Tham quan khu phố Shinjuku'],
        meals: ['Bữa trưa', 'Bữa tối'],
        accommodation: 'Khách sạn tại Tokyo'
      },
      {
        day: 3,
        title: 'Tokyo - Tham quan các điểm nổi tiếng',
        description: 'Khám phá các điểm tham quan nổi tiếng tại Tokyo như chùa Asakusa, Tokyo Skytree, khu mua sắm Ginza.',
        activities: ['Tham quan chùa Asakusa', 'Lên đài quan sát Tokyo Skytree', 'Mua sắm tại khu phố Ginza'],
        meals: ['Bữa sáng', 'Bữa trưa', 'Bữa tối'],
        accommodation: 'Khách sạn tại Tokyo'
      }
    ],
    faqs: [
      {
        question: 'Người Việt Nam có cần visa để đi Nhật Bản không?',
        answer: 'Có, công dân Việt Nam cần phải xin visa trước khi đến Nhật Bản. Vietnam Tickets có thể hỗ trợ bạn trong quy trình xin visa với chi phí dịch vụ phù hợp.'
      },
      {
        question: 'Có bao nhiêu chuyến bay từ Việt Nam đến Nhật Bản mỗi ngày?',
        answer: 'Hiện tại có khoảng 2-3 chuyến bay thẳng mỗi ngày từ Hà Nội và TP.HCM đến Tokyo hoặc Osaka, được khai thác bởi Vietnam Airlines, Japan Airlines và ANA. Ngoài ra còn có các chuyến bay quá cảnh qua Hàn Quốc, Đài Loan hoặc Hồng Kông.'
      },
      {
        question: 'Thời gian bay từ Việt Nam đến Nhật Bản mất bao lâu?',
        answer: 'Thời gian bay trực tiếp từ Việt Nam đến Nhật Bản khoảng 5-6 giờ tùy điểm đến (Tokyo hay Osaka). Nếu là chuyến bay có điểm dừng, thời gian có thể từ 8-12 giờ tùy hãng và lịch bay.'
      },
      {
        question: 'Tôi nên đặt vé trước bao lâu để có giá tốt nhất?',
        answer: 'Để có được giá vé tốt nhất, bạn nên đặt vé trước khoảng 2-3 tháng. Tuy nhiên, Vietnam Tickets thường xuyên có các chương trình khuyến mãi đặc biệt, bạn có thể đăng ký nhận thông báo để không bỏ lỡ các ưu đãi này.'
      },
      {
        question: 'Mùa nào là thời điểm đẹp nhất để đi Nhật Bản?',
        answer: 'Nhật Bản đẹp quanh năm, nhưng mỗi mùa có một vẻ đẹp riêng. Mùa xuân (tháng 3-5) nổi tiếng với hoa anh đào. Mùa thu (tháng 9-11) lãng mạn với lá phong đỏ. Mùa hè có nhiều lễ hội, và mùa đông lý tưởng cho trượt tuyết và ngắm tuyết rơi.'
      }
    ],
    relatedDestinations: [
      {
        country: 'Hàn Quốc',
        image: 'https://picsum.photos/400/300?random=346',
        slug: ['ve-quoc-te-di-han-quoc']
      },
      {
        country: 'Đài Loan',
        image: 'https://picsum.photos/400/300?random=347',
        slug: ['ve-quoc-te-di-dai-loan']
      },
      {
        country: 'Hồng Kông',
        image: 'https://picsum.photos/400/300?random=348',
        slug: ['ve-quoc-te-di-hong-kong']
      }
    ],
    visaRequirements: 'Công dân Việt Nam cần visa để nhập cảnh vào Nhật Bản. Hộ chiếu phải còn hiệu lực ít nhất 6 tháng tính từ ngày nhập cảnh. Thời gian xét duyệt visa khoảng 5-7 ngày làm việc.',
    bestTimeToVisit: 'Thời điểm lý tưởng để thăm Nhật Bản là mùa xuân (tháng 3-5) để ngắm hoa anh đào và mùa thu (tháng 9-11) để ngắm lá phong.',
    currencyInfo: 'Đơn vị tiền tệ của Nhật Bản là Yên (JPY). 1 USD ≈ 110 JPY, 1 VND ≈ 0,0048 JPY (tỷ giá có thể thay đổi).',
    createdAt: '2023-10-10',
    updatedAt: '2023-10-20',
    metadata: {
      keywords: ['vé máy bay đi Nhật Bản', 'du lịch Nhật Bản', 'Tokyo', 'Osaka', 'Kyoto', 'hoa anh đào', 'vé rẻ đi Nhật'],
      ogImage: 'https://picsum.photos/1200/630?random=349'
    }
  },
  
  // Country example - Korea
  {
    id: 'country-002',
    slug: ['ve-quoc-te-di-han-quoc'],
    title: 'Vé máy bay đi Hàn Quốc - Du lịch xứ sở Kim Chi',
    description: 'Đặt vé máy bay đi Hàn Quốc với giá tốt nhất. Khám phá Seoul, Busan, Jeju và nhiều điểm đến hấp dẫn khác tại xứ sở Kim Chi.',
    contentType: 'country_tickets',
    country: 'Hàn Quốc',
    continent: 'Châu Á',
    heroImage: 'https://picsum.photos/1200/500?random=350',
    gallery: [
      'https://picsum.photos/800/600?random=351',
      'https://picsum.photos/800/600?random=352',
      'https://picsum.photos/800/600?random=353',
      'https://picsum.photos/800/600?random=354',
      'https://picsum.photos/800/600?random=355'
    ],
    videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    highlightFeatures: [
      'Bay thẳng từ Hà Nội và TP.HCM đến Seoul, Busan',
      'Nhiều lựa chọn hãng bay: Vietnam Airlines, Korean Air, Asiana Airlines',
      'Vé máy bay khứ hồi với giá cạnh tranh',
      'Hỗ trợ làm thủ tục visa Hàn Quốc',
      'Tư vấn lịch trình du lịch miễn phí'
    ],
    ticketOptions: [
      {
        id: 'KR-ECO',
        title: 'Vé Tiết Kiệm',
        description: 'Lựa chọn tiết kiệm chi phí với các tiện ích cơ bản',
        price: 7800000,
        currency: 'VND',
        duration: '~4.5 tiếng (bay thẳng)',
        includedServices: [
          'Hành lý xách tay 7kg',
          'Bữa ăn cơ bản',
          'Giải trí trên máy bay'
        ],
        excludedServices: [
          'Hành lý ký gửi',
          'Lựa chọn chỗ ngồi',
          'Thay đổi lịch bay'
        ],
        availableSeats: 50
      },
      {
        id: 'KR-STD',
        title: 'Vé Tiêu Chuẩn',
        description: 'Cân bằng giữa chi phí và tiện nghi',
        price: 10500000,
        currency: 'VND',
        duration: '~4.5 tiếng (bay thẳng)',
        includedServices: [
          'Hành lý xách tay 7kg',
          'Hành lý ký gửi 20kg',
          'Bữa ăn đầy đủ',
          'Giải trí trên máy bay',
          'Lựa chọn chỗ ngồi tiêu chuẩn'
        ],
        excludedServices: [
          'Thay đổi lịch bay miễn phí',
          'Nâng hạng chỗ ngồi'
        ],
        availableSeats: 35
      },
      {
        id: 'KR-FLEX',
        title: 'Vé Linh Hoạt',
        description: 'Trải nghiệm bay thoải mái và linh hoạt',
        price: 14500000,
        currency: 'VND',
        duration: '~4.5 tiếng (bay thẳng)',
        includedServices: [
          'Hành lý xách tay 7kg',
          'Hành lý ký gửi 30kg',
          'Bữa ăn đặc biệt',
          'Giải trí trên máy bay',
          'Ưu tiên lựa chọn chỗ ngồi',
          'Thay đổi lịch bay miễn phí 1 lần',
          'Ưu tiên lên máy bay',
          'Quầy check-in riêng'
        ],
        excludedServices: [],
        availableSeats: 20
      }
    ],
    itinerary: [
      {
        day: 1,
        title: 'Khởi hành từ Việt Nam đến Hàn Quốc',
        description: 'Làm thủ tục tại sân bay, khởi hành đến Seoul. Đến nơi vào buổi chiều.',
        activities: ['Check-in tại sân bay', 'Khởi hành đến Seoul'],
        meals: ['Bữa ăn trên máy bay']
      },
      {
        day: 2,
        title: 'Seoul - Khám phá thành phố',
        description: 'Khám phá trung tâm Seoul với các địa điểm nổi tiếng.',
        activities: ['Tham quan cung điện Gyeongbokgung', 'Đi dạo phố cổ Bukchon Hanok', 'Mua sắm tại Myeongdong'],
        meals: ['Bữa sáng', 'Bữa trưa', 'Bữa tối'],
        accommodation: 'Khách sạn tại Seoul'
      },
      {
        day: 3,
        title: 'Seoul - Trải nghiệm văn hóa',
        description: 'Trải nghiệm văn hóa truyền thống và hiện đại của Hàn Quốc.',
        activities: ['Thử trang phục truyền thống Hanbok', 'Tham quan bảo tàng K-Pop', 'Khám phá làng văn hóa Namsan'],
        meals: ['Bữa sáng', 'Bữa trưa', 'Bữa tối'],
        accommodation: 'Khách sạn tại Seoul'
      }
    ],
    faqs: [
      {
        question: 'Công dân Việt Nam có cần visa để đi Hàn Quốc không?',
        answer: 'Có, công dân Việt Nam cần phải xin visa trước khi đến Hàn Quốc. Vietnam Tickets có thể hỗ trợ bạn trong quy trình xin visa Hàn Quốc với đội ngũ tư vấn viên giàu kinh nghiệm.'
      },
      {
        question: 'Thời gian bay từ Việt Nam đến Hàn Quốc mất bao lâu?',
        answer: 'Thời gian bay trực tiếp từ Việt Nam đến Hàn Quốc khoảng 4,5-5 giờ. Chuyến bay từ Hà Nội hoặc TP.HCM đến Seoul đều có các chuyến bay thẳng hàng ngày.'
      },
      {
        question: 'Thời điểm nào là lý tưởng để đi Hàn Quốc?',
        answer: 'Hàn Quốc đẹp quanh năm, mỗi mùa có vẻ đẹp riêng. Mùa xuân (tháng 3-5) có hoa anh đào nở. Mùa thu (tháng 9-11) có lá phong đỏ. Mùa hè thích hợp cho các hoạt động ngoài trời và lễ hội. Mùa đông có tuyết rơi và các hoạt động trượt tuyết.'
      },
      {
        question: 'Tiền tệ ở Hàn Quốc là gì và có thể đổi tiền ở đâu?',
        answer: 'Đơn vị tiền tệ của Hàn Quốc là Won (KRW). Bạn có thể đổi tiền tại các ngân hàng, sân bay, hoặc các điểm đổi tiền tại các khu du lịch. Ngoài ra, thẻ tín dụng quốc tế cũng được chấp nhận rộng rãi tại Hàn Quốc.'
      },
      {
        question: 'Internet và Wi-Fi ở Hàn Quốc như thế nào?',
        answer: 'Hàn Quốc có hệ thống Internet tốc độ cao và phủ sóng rộng rãi. Nhiều nơi công cộng như nhà hàng, quán cà phê, trung tâm mua sắm đều cung cấp Wi-Fi miễn phí. Bạn cũng có thể thuê bộ phát Wi-Fi di động hoặc mua SIM du lịch tại sân bay.'
      }
    ],
    relatedDestinations: [
      {
        country: 'Nhật Bản',
        image: 'https://picsum.photos/400/300?random=356',
        slug: ['ve-quoc-te-di-nhat-ban']
      },
      {
        country: 'Đài Loan',
        image: 'https://picsum.photos/400/300?random=357',
        slug: ['ve-quoc-te-di-dai-loan']
      },
      {
        country: 'Trung Quốc',
        image: 'https://picsum.photos/400/300?random=358',
        slug: ['ve-quoc-te-di-trung-quoc']
      }
    ],
    visaRequirements: 'Công dân Việt Nam cần visa để nhập cảnh vào Hàn Quốc. Hộ chiếu phải còn hiệu lực ít nhất 6 tháng tính từ ngày nhập cảnh. Thời gian xét duyệt visa khoảng 5-10 ngày làm việc.',
    bestTimeToVisit: 'Thời điểm lý tưởng để thăm Hàn Quốc là mùa xuân (tháng 3-5) để ngắm hoa anh đào và mùa thu (tháng 9-11) để ngắm lá phong.',
    currencyInfo: 'Đơn vị tiền tệ của Hàn Quốc là Won (KRW). 1 USD ≈ 1,200 KRW, 1 VND ≈ 0,05 KRW (tỷ giá có thể thay đổi).',
    createdAt: '2023-10-12',
    updatedAt: '2023-10-22',
    metadata: {
      keywords: ['vé máy bay đi Hàn Quốc', 'du lịch Hàn Quốc', 'Seoul', 'Busan', 'Jeju', 'K-pop', 'vé rẻ đi Hàn Quốc'],
      ogImage: 'https://picsum.photos/1200/630?random=359'
    }
  }
];
