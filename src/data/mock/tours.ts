import { TourContent } from '@/types/content';

export const mockTourData: TourContent[] = [
  {
    id: 'tour-001',
    slug: ['tour-ha-noi-ha-long-ninh-binh-3-ngay'],
    title: 'Tour Hà Nội - Hạ Long - Ninh Bình 3 Ngày 2 Đêm',
    keywords: ['Hà Nội', 'Hạ Long', 'Ninh Bình', 'Tour miền Bắc', 'Du lịch Việt Nam'],
    description: 'Khám phá nét đẹp miền Bắc qua hành trình 3 ngày đến với Hà Nội, vịnh Hạ Long và Ninh Bình với trải nghiệm văn hóa và thiên nhiên độc đáo.',
    location: 'Miền Bắc, Việt Nam',
    contentType: 'tour',
    createdAt: '2023-12-01',
    updatedAt: '2023-12-15',
    starRating: 4,
    tourType: ['Văn hóa', 'Thiên nhiên', 'Tham quan'],
    transportationType: ['Xe buýt', 'Thuyền'],
    duration: {
      days: 3,
      nights: 2
    },
    departureLocations: ['Hà Nội'],
    tourCapacity: 30,
    departureDates: ['2024-01-15', '2024-01-22', '2024-01-29', '2024-02-05', '2024-02-12'],
    returnDates: ['2024-01-17', '2024-01-24', '2024-01-31', '2024-02-07', '2024-02-14'],
    price: 3950000,
    childCategories: [
      {
        ageFrom: 0,
        ageTo: 2,
        pricePercent: 0,
        description: 'Miễn phí vé tour, ăn chung, ngủ chung với bố mẹ, không có giường riêng'
      },
      {
        ageFrom: 3,
        ageTo: 5,
        pricePercent: 30,
        description: 'Ăn chung, ngủ chung với bố mẹ, không có giường riêng'
      },
      {
        ageFrom: 6,
        ageTo: 10,
        pricePercent: 70,
        price: 2765000,
        description: 'Có xuất ăn và chỗ ngồi riêng trên xe, ngủ chung với bố mẹ'
      },
      {
        ageFrom: 11,
        ageTo: 15,
        pricePercent: 90,
        description: 'Có xuất ăn, chỗ ngồi riêng và giường riêng'
      }
    ],
    discount: 10,
    priceIncludes: [
      'Xe du lịch đời mới máy lạnh theo hành trình',
      'Khách sạn 3 sao (2 người/phòng, phụ thu phòng đơn nếu lẻ người)',
      'Các bữa ăn theo chương trình',
      'Vé thăm quan các điểm trong chương trình',
      'Hướng dẫn viên tiếng Việt nhiệt tình, kinh nghiệm',
      'Bảo hiểm du lịch (mức bồi thường tối đa 20 triệu đồng/người/vụ)'
    ],
    priceExcludes: [
      'Chi phí cá nhân: giặt ủi, điện thoại, minibar...',
      'Đồ uống trong các bữa ăn',
      'Thuế VAT',
      'Tiền tip cho hướng dẫn viên và tài xế',
      'Các chi phí không được đề cập trong phần bao gồm'
    ],
    itinerary: [
      {
        day: 1,
        title: 'HÀ NỘI - HẠ LONG',
        description: 'Khởi hành từ Hà Nội đi Hạ Long, tham quan vịnh Hạ Long với các hoạt động thú vị trên vịnh.',
        meals: {
          breakfast: false,
          lunch: true,
          dinner: true
        },
        activities: [
          'Đón khách tại điểm hẹn ở Hà Nội',
          'Di chuyển đến Hạ Long',
          'Du thuyền tham quan vịnh Hạ Long',
          'Khám phá hang Sửng Sốt',
          'Tham gia hoạt động chèo thuyền kayak (tùy chọn)'
        ],
        accommodation: 'Khách sạn 3 sao tại Hạ Long',
        transportInfo: 'Xe du lịch và tàu thăm vịnh',
        detailedContent: `
          <h3>Hành trình khám phá Vịnh Hạ Long</h3>
          <p>07:30 - 08:00: Xe và hướng dẫn viên đón quý khách tại điểm hẹn ở Hà Nội, khởi hành đi Hạ Long.</p>
          <p>10:30: Dừng chân nghỉ ngơi tại Hải Dương.</p>
          <p>12:00: Đến Hạ Long, quý khách làm thủ tục lên tàu, bắt đầu hành trình khám phá kỳ quan thiên nhiên thế giới.</p>
          <p>13:00: Dùng bữa trưa trên tàu với các món hải sản tươi ngon trong khi tàu đưa quý khách đi qua những địa danh nổi tiếng như hòn Chó Đá, hòn Đỉnh Hương, hòn Gà Chọi...</p>
          <p>15:00: Thăm hang Sửng Sốt - một trong những hang động đẹp nhất vịnh Hạ Long với nhiều thạch nhũ có hình thù kỳ thú.</p>
          <p>16:30: Quý khách có thể tham gia hoạt động chèo thuyền kayak khám phá vịnh (chi phí tự túc) hoặc tắm biển tại bãi biển Titop (tùy theo điều kiện thời tiết).</p>
          <p>18:00: Quay về bến tàu, trở về khách sạn nhận phòng và nghỉ ngơi.</p>
          <p>19:00: Dùng bữa tối tại nhà hàng địa phương. Tự do khám phá thành phố Hạ Long về đêm.</p>
        `
      },
      {
        day: 2,
        title: 'HẠ LONG - NINH BÌNH',
        description: 'Di chuyển từ Hạ Long đến Ninh Bình, tham quan danh thắng Tràng An và Hang Múa.',
        meals: {
          breakfast: true,
          lunch: true,
          dinner: true
        },
        activities: [
          'Ngắm bình minh trên vịnh Hạ Long (tùy chọn)',
          'Di chuyển đến Ninh Bình',
          'Đi thuyền tham quan khu du lịch Tràng An',
          'Leo núi Hang Múa ngắm toàn cảnh Tam Cốc',
          'Thăm cố đô Hoa Lư'
        ],
        accommodation: 'Khách sạn 3 sao tại Ninh Bình',
        transportInfo: 'Xe du lịch',
        detailedContent: `
          <h3>Khám phá Ninh Bình - "Hạ Long trên cạn"</h3>
          <p>06:00: Quý khách có thể dậy sớm ngắm bình minh trên vịnh Hạ Long (hoạt động tự do).</p>
          <p>07:00: Dùng bữa sáng tại khách sạn, làm thủ tục trả phòng.</p>
          <p>08:00: Khởi hành đi Ninh Bình - được mệnh danh là "Hạ Long trên cạn".</p>
          <p>11:30: Đến Ninh Bình, dùng bữa trưa tại nhà hàng địa phương với các món đặc sản như cơm cháy, dê núi...</p>
          <p>13:00: Đến khu du lịch sinh thái Tràng An, quý khách lên thuyền tham quan danh thắng được UNESCO công nhận là Di sản Văn hóa và Thiên nhiên Thế giới.</p>
          <p>15:30: Tham quan Hang Múa - leo 486 bậc đá để lên đến đỉnh núi ngắm toàn cảnh Tam Cốc tuyệt đẹp.</p>
          <p>17:00: Thăm cố đô Hoa Lư - kinh đô đầu tiên của nước Việt Nam thống nhất.</p>
          <p>18:30: Nhận phòng khách sạn, nghỉ ngơi.</p>
          <p>19:30: Dùng bữa tối tại nhà hàng. Tự do khám phá Ninh Bình về đêm.</p>
        `
      },
      {
        day: 3,
        title: 'NINH BÌNH - HÀ NỘI',
        description: 'Tham quan chùa Bái Đính, trở về Hà Nội và tham quan các điểm du lịch nổi tiếng tại thủ đô.',
        meals: {
          breakfast: true,
          lunch: true,
          dinner: false
        },
        activities: [
          'Tham quan chùa Bái Đính',
          'Di chuyển về Hà Nội',
          'Tham quan Văn Miếu - Quốc Tử Giám',
          'Dạo quanh phố cổ Hà Nội',
          'Thưởng thức cà phê trứng'
        ],
        accommodation: 'Không bao gồm',
        transportInfo: 'Xe du lịch',
        detailedContent: `
          <h3>Về lại Hà Nội - Kết thúc hành trình</h3>
          <p>07:00: Dùng bữa sáng tại khách sạn, làm thủ tục trả phòng.</p>
          <p>08:00: Tham quan chùa Bái Đính - quần thể chùa lớn nhất Việt Nam với nhiều kỷ lục châu Á và Việt Nam.</p>
          <p>11:00: Khởi hành về Hà Nội.</p>
          <p>13:00: Đến Hà Nội, dùng bữa trưa tại nhà hàng địa phương.</p>
          <p>14:30: Tham quan Văn Miếu - Quốc Tử Giám, trường đại học đầu tiên của Việt Nam với lịch sử hơn 900 năm.</p>
          <p>16:00: Dạo quanh khu phố cổ Hà Nội, thưởng thức cà phê trứng - thức uống đặc trưng của Hà Nội.</p>
          <p>17:30: Kết thúc chương trình tour, chia tay và hẹn gặp lại quý khách.</p>
        `
      }
    ],
    highlights: [
      'Chiêm ngưỡng vẻ đẹp kỳ vĩ của vịnh Hạ Long - Di sản thiên nhiên thế giới',
      'Khám phá Tràng An - Di sản văn hóa và thiên nhiên thế giới',
      'Chinh phục 486 bậc thang đá để ngắm toàn cảnh Tam Cốc từ đỉnh Hang Múa',
      'Tham quan chùa Bái Đính - quần thể chùa lớn nhất Việt Nam',
      'Trải nghiệm văn hóa và ẩm thực đặc trưng của miền Bắc Việt Nam'
    ],
    additionalFees: [
      {
        name: 'Phòng đơn',
        description: 'Phụ thu khi khách ở phòng đơn',
        amount: 600000,
        isOptional: true,
        currency: 'VND'
      },
      {
        name: 'Kayaking Hạ Long',
        description: 'Hoạt động chèo thuyền kayak tại vịnh Hạ Long',
        amount: 200000,
        isOptional: true,
        currency: 'VND'
      },
      {
        name: 'Thuế VAT',
        description: 'Thuế giá trị gia tăng',
        amount: 395000,
        isOptional: false,
        currency: 'VND'
      }
    ],
    regulations: [
      {
        name: 'Chính sách hủy tour',
        items: [
          'Hủy tour trước 7 ngày: hoàn 80% tổng giá tour.',
          'Hủy tour từ 3-6 ngày: hoàn 50% tổng giá tour.',
          'Hủy tour trong vòng 48h: không hoàn tiền.'
        ]
      },
      {
        name: 'Chính sách thanh toán',
        items: [
          'Đặt cọc 50% khi đăng ký tour, thanh toán số tiền còn lại trước 7 ngày khởi hành.'
        ]
      },
      {
        name: 'Quy định khác',
        items: [
          'Đề nghị quý khách mang theo hành lý gọn nhẹ và giấy tờ tùy thân.',
          'Chương trình tour có thể thay đổi thứ tự các điểm tham quan để phù hợp với tình hình thực tế nhưng vẫn đảm bảo đầy đủ các điểm tham quan.'
        ]
      }
    ],
    overview: `
      <p>Hành trình 3 ngày 2 đêm đưa quý khách khám phá vẻ đẹp miền Bắc Việt Nam với những điểm đến nổi tiếng: Hạ Long - Ninh Bình - Hà Nội.</p>
      <p>Quý khách sẽ được chiêm ngưỡng vẻ đẹp kỳ vĩ của vịnh Hạ Long - kỳ quan thiên nhiên thế giới với hàng nghìn hòn đảo đá vôi sừng sững giữa biển khơi. Tiếp đến là Ninh Bình - "Hạ Long trên cạn" với danh thắng Tràng An, núi Hang Múa và cố đô Hoa Lư đầy dấu ấn lịch sử.</p>
      <p>Kết thúc hành trình là những trải nghiệm văn hóa tại thủ đô Hà Nội nghìn năm văn hiến với Văn Miếu - Quốc Tử Giám, phố cổ Hà Nội và ẩm thực đặc sắc.</p>
    `,
    groupSize: {
      min: 10,
      max: 30
    },
    pickupLocations: [
      'Nhà hát lớn Hà Nội',
      'Khách sạn khu vực phố cổ và Hoàn Kiếm',
      'Khách sạn khu vực Ba Đình'
    ],
    tourGuide: {
      language: ['Tiếng Việt', 'Tiếng Anh (có phụ thu)'],
      included: true
    },
    isPromoted: true,
    images: [
      'https://picsum.photos/800/500?random=201',
      'https://picsum.photos/800/500?random=202',
      'https://picsum.photos/800/500?random=203',
      'https://picsum.photos/800/500?random=204'
    ]
  },
  {
    id: 'tour-002',
    slug: ['tour-mien-tay-song-nuoc-2-ngay'],
    title: 'Tour Miền Tây Sông Nước 2 Ngày 1 Đêm: Cần Thơ - Bến Tre',
    keywords: ['Miền Tây', 'Sông nước', 'Cần Thơ', 'Bến Tre', 'Chợ nổi', 'Du lịch sinh thái'],
    description: 'Khám phá vẻ đẹp miền Tây sông nước với chợ nổi Cái Răng, làng nghề truyền thống và vườn trái cây trong hành trình 2 ngày.',
    location: 'Đồng bằng sông Cửu Long, Việt Nam',
    contentType: 'tour',
    createdAt: '2023-12-07',
    updatedAt: '2023-12-19',
    starRating: 4,
    tourType: ['Văn hóa', 'Du lịch sinh thái', 'Sông nước'],
    transportationType: ['Xe buýt', 'Thuyền'],
    duration: {
      days: 2,
      nights: 1
    },
    departureLocations: ['TP. Hồ Chí Minh'],
    tourCapacity: 20,
    departureDates: ['2024-02-03', '2024-02-10', '2024-02-17', '2024-02-24', '2024-03-02'],
    returnDates: ['2024-02-04', '2024-02-11', '2024-02-18', '2024-02-25', '2024-03-03'],
    price: 1950000,
    childCategories: [
      {
        ageFrom: 0,
        ageTo: 3,
        pricePercent: 0,
        description: 'Miễn phí vé tour, ăn chung, ngủ chung với bố mẹ'
      },
      {
        ageFrom: 4,
        ageTo: 6,
        pricePercent: 35,
        description: 'Ăn chung, ngủ chung với bố mẹ, không có giường riêng'
      },
      {
        ageFrom: 7,
        ageTo: 11,
        pricePercent: 65,
        price: 1267500,
        description: 'Có xuất ăn và chỗ ngồi riêng trên xe, ngủ chung với bố mẹ'
      },
      {
        ageFrom: 12,
        ageTo: 15,
        pricePercent: 85,
        description: 'Có xuất ăn, chỗ ngồi riêng và giường riêng'
      }
    ],
    discount: 8,
    priceIncludes: [
      'Xe du lịch đời mới máy lạnh theo hành trình',
      'Khách sạn 3 sao (2 người/phòng, phụ thu phòng đơn nếu lẻ người)',
      'Các bữa ăn theo chương trình',
      'Vé thăm quan các điểm trong chương trình',
      'Thuyền đưa đón tham quan chợ nổi và các điểm theo lịch trình'
    ],
    priceExcludes: [
      'Chi phí cá nhân: giặt ủi, điện thoại, minibar...',
      'Đồ uống trong các bữa ăn',
      'Thuế VAT',
      'Tiền tip cho hướng dẫn viên và tài xế'
    ],
    itinerary: [
      {
        day: 1,
        title: 'TP. HỒ CHÍ MINH - CẦN THƠ - CHỢ NỔI CÁI RĂNG',
        description: 'Khởi hành từ TP.HCM đi Cần Thơ, tham quan chợ nổi Cái Răng và các địa điểm nổi tiếng của Cần Thơ.',
        meals: {
          breakfast: false,
          lunch: true,
          dinner: true
        },
        activities: [
          'Di chuyển từ TP.HCM đến Cần Thơ',
          'Tham quan Thiền viện Trúc Lâm Phương Nam',
          'Dạo quanh bến Ninh Kiều',
          'Thưởng thức ẩm thực đặc sản miền Tây'
        ],
        accommodation: 'Khách sạn 3 sao tại Cần Thơ',
        transportInfo: 'Xe du lịch',
        detailedContent: `
          <h3>Khám phá Cần Thơ - Thủ phủ miền Tây</h3>
          <p>05:30: Xe và hướng dẫn viên đón quý khách tại điểm hẹn ở TP.HCM, khởi hành đi Cần Thơ.</p>
          <p>09:30: Dừng chân nghỉ ngơi tại Mỹ Tho, Tiền Giang.</p>
          <p>11:30: Đến Cần Thơ, dùng bữa trưa tại nhà hàng địa phương với các món đặc sản như: bún cá, lẩu mắm, cá lóc nướng trui...</p>
          <p>14:00: Tham quan Thiền viện Trúc Lâm Phương Nam - ngôi thiền viện lớn nhất miền Tây Nam Bộ.</p>
          <p>16:00: Tham quan Bến Ninh Kiều - biểu tượng của Cần Thơ, dạo quanh ngắm cảnh sông nước.</p>
          <p>18:30: Dùng bữa tối tại nhà hàng với các món đặc sản miền Tây Nam Bộ.</p>
        `
      },
      {
        day: 2,
        title: 'CẦN THƠ - CHỢ NỔI CÁI RĂNG - BẾN TRE - TP. HỒ CHÍ MINH',
        description: 'Tham quan chợ nổi Cái Răng, khám phá miệt vườn Bến Tre và trở về TP.HCM.',
        meals: {
          breakfast: true,
          lunch: true,
          dinner: false
        },
        activities: [
          'Tham quan chợ nổi Cái Răng',
          'Thăm làng nghề truyền thống ở Bến Tre',
          'Đi xuồng ba lá trong rạch dừa',
          'Thưởng thức trái cây theo mùa',
          'Trở về TP.HCM'
        ],
        accommodation: 'Không bao gồm',
        transportInfo: 'Xe du lịch, thuyền, xuồng ba lá',
        detailedContent: `
          <h3>Trải nghiệm chợ nổi và khám phá miệt vườn</h3>
          <p>06:00: Xuống thuyền tham quan chợ nổi Cái Răng - một trong những chợ nổi lớn nhất vùng đồng bằng sông Cửu Long.</p>
          <p>08:30: Rời chợ nổi, quay lại bến.</p>
          <p>09:00: Khởi hành đi Bến Tre - xứ sở dừa của miền Tây.</p>
          <p>10:30: Đến Bến Tre, bắt đầu hành trình khám phá miệt vườn.</p>
          <p>12:30: Dùng bữa trưa tại nhà vườn với các món đặc sản miền Tây.</p>
          <p>14:00: Khởi hành về TP.HCM.</p>
          <p>17:30: Về đến TP.HCM, kết thúc chương trình tour.</p>
        `
      }
    ],
    highlights: [
      'Trải nghiệm không khí nhộn nhịp của chợ nổi Cái Răng buổi sáng sớm',
      'Thưởng thức ẩm thực đặc trưng miền Tây Nam Bộ',
      'Khám phá cuộc sống của người dân miền sông nước',
      'Tham quan các làng nghề truyền thống tại Bến Tre'
    ],
    additionalFees: [
      {
        name: 'Phòng đơn',
        description: 'Phụ thu khi khách ở phòng đơn',
        amount: 400000,
        isOptional: true,
        currency: 'VND'
      },
      {
        name: 'Đờn ca tài tử',
        description: 'Thưởng thức đờn ca tài tử Nam Bộ (30 phút)',
        amount: 300000,
        isOptional: true,
        currency: 'VND'
      },
      {
        name: 'Thuế VAT',
        description: 'Thuế giá trị gia tăng',
        amount: 195000,
        isOptional: false,
        currency: 'VND'
      }
    ],
    regulations: [
      {
        name: 'Chính sách hủy tour',
        items: [
          'Hủy tour trước 7 ngày: hoàn 80% tổng giá tour.',
          'Hủy tour từ 3-6 ngày: hoàn 50% tổng giá tour.',
          'Hủy tour trong vòng 48h: không hoàn tiền.'
        ]
      },
      {
        name: 'Chính sách thanh toán',
        items: [
          'Đặt cọc 50% khi đăng ký tour, thanh toán số tiền còn lại trước 3 ngày khởi hành.'
        ]
      },
      {
        name: 'Quy định khác',
        items: [
          'Quý khách nên mang theo quần áo gọn nhẹ, mũ nón, kem chống nắng...',
          'Nên chuẩn bị một ít đồ ăn nhẹ, thuốc chống say xe, thuốc chống côn trùng...'
        ]
      }
    ],
    overview: `
      <p>Tour Miền Tây Sông Nước 2 ngày 1 đêm sẽ đưa quý khách đến với vùng đất trù phú của đồng bằng sông Cửu Long. Quý khách sẽ có cơ hội tham quan chợ nổi Cái Răng - một nét văn hóa đặc trưng của miền Tây Nam Bộ, tìm hiểu về các làng nghề truyền thống và thưởng thức ẩm thực độc đáo của vùng sông nước.</p>
      <p>Hành trình còn đưa quý khách đến Bến Tre - vùng đất của dừa, để khám phá cuộc sống bình dị của người dân miệt vườn, đi xuồng ba lá len lỏi trong những con rạch nhỏ và thưởng thức trái cây tươi ngon theo mùa.</p>
    `,
    groupSize: {
      min: 8,
      max: 20
    },
    pickupLocations: [
      'Nhà Văn hóa Thanh Niên TP.HCM',
      'Công viên 23/9',
      'Khách sạn khu vực trung tâm'
    ],
    tourGuide: {
      language: ['Tiếng Việt'],
      included: true
    },
    isPromoted: false,
    images: [
      'https://picsum.photos/800/500?random=205',
      'https://picsum.photos/800/500?random=206',
      'https://picsum.photos/800/500?random=207'
    ]
  }
];
