import { TourContent } from '@/types/content';

export const mockTourData: TourContent[] = [
  {
    id: 'tour-001',
    slug: ['tour-ha-noi-ha-long-ninh-binh-3-ngay'],
    title: 'Tour Hà Nội - Hạ Long - Ninh Bình 3 Ngày 2 Đêm',
    keywords: [
      'Hà Nội',
      'Hạ Long',
      'Ninh Bình',
      'Tour miền Bắc',
      'Du lịch Việt Nam',
    ],
    description:
      'Khám phá nét đẹp miền Bắc qua hành trình 3 ngày đến với Hà Nội, vịnh Hạ Long và Ninh Bình với trải nghiệm văn hóa và thiên nhiên độc đáo.',
    location: 'Miền Bắc, Việt Nam',
    contentType: 'tour',
    createdAt: '2023-12-01',
    updatedAt: '2023-12-15',
    starRating: 4,
    tourType: ['Văn hóa', 'Thiên nhiên', 'Tham quan'],
    transportationType: ['Xe buýt', 'Thuyền'],
    duration: {
      days: 3,
      nights: 2,
    },
    departureLocations: ['Hà Nội'],
    tourCapacity: 30,
    departureDates: [
      '2024-01-15',
      '2024-01-22',
      '2024-01-29',
      '2024-02-05',
      '2024-02-12',
    ],
    returnDates: [
      '2024-01-17',
      '2024-01-24',
      '2024-01-31',
      '2024-02-07',
      '2024-02-14',
    ],
    price: 3950000,
    childCategories: [
      {
        ageFrom: 0,
        ageTo: 2,
        pricePercent: 0,
        description:
          'Miễn phí vé tour, ăn chung, ngủ chung với bố mẹ, không có giường riêng',
      },
      {
        ageFrom: 3,
        ageTo: 5,
        pricePercent: 30,
        description: 'Ăn chung, ngủ chung với bố mẹ, không có giường riêng',
      },
      {
        ageFrom: 6,
        ageTo: 10,
        pricePercent: 70,
        price: 2765000,
        description:
          'Có xuất ăn và chỗ ngồi riêng trên xe, ngủ chung với bố mẹ',
      },
      {
        ageFrom: 11,
        ageTo: 15,
        pricePercent: 90,
        description: 'Có xuất ăn, chỗ ngồi riêng và giường riêng',
      },
    ],
    discount: 10,
    priceIncludes: [
      'Xe du lịch đời mới máy lạnh theo hành trình',
      'Khách sạn 3 sao (2 người/phòng, phụ thu phòng đơn nếu lẻ người)',
      'Các bữa ăn theo chương trình',
      'Vé thăm quan các điểm trong chương trình',
      'Hướng dẫn viên tiếng Việt nhiệt tình, kinh nghiệm',
      'Bảo hiểm du lịch (mức bồi thường tối đa 20 triệu đồng/người/vụ)',
    ],
    priceExcludes: [
      'Chi phí cá nhân: giặt ủi, điện thoại, minibar...',
      'Đồ uống trong các bữa ăn',
      'Thuế VAT',
      'Tiền tip cho hướng dẫn viên và tài xế',
      'Các chi phí không được đề cập trong phần bao gồm',
    ],
    itinerary: [
      {
        day: 1,
        title: 'HÀ NỘI - HẠ LONG',
        description:
          'Khởi hành từ Hà Nội đi Hạ Long, tham quan vịnh Hạ Long với các hoạt động thú vị trên vịnh.',
        meals: {
          breakfast: false,
          lunch: true,
          dinner: true,
        },
        activities: [
          'Đón khách tại điểm hẹn ở Hà Nội',
          'Di chuyển đến Hạ Long',
          'Du thuyền tham quan vịnh Hạ Long',
          'Khám phá hang Sửng Sốt',
          'Tham gia hoạt động chèo thuyền kayak (tùy chọn)',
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
        `,
      },
      {
        day: 2,
        title: 'HẠ LONG - NINH BÌNH',
        description:
          'Di chuyển từ Hạ Long đến Ninh Bình, tham quan danh thắng Tràng An và Hang Múa.',
        meals: {
          breakfast: true,
          lunch: true,
          dinner: true,
        },
        activities: [
          'Ngắm bình minh trên vịnh Hạ Long (tùy chọn)',
          'Di chuyển đến Ninh Bình',
          'Đi thuyền tham quan khu du lịch Tràng An',
          'Leo núi Hang Múa ngắm toàn cảnh Tam Cốc',
          'Thăm cố đô Hoa Lư',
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
        `,
      },
      {
        day: 3,
        title: 'NINH BÌNH - HÀ NỘI',
        description:
          'Tham quan chùa Bái Đính, trở về Hà Nội và tham quan các điểm du lịch nổi tiếng tại thủ đô.',
        meals: {
          breakfast: true,
          lunch: true,
          dinner: false,
        },
        activities: [
          'Tham quan chùa Bái Đính',
          'Di chuyển về Hà Nội',
          'Tham quan Văn Miếu - Quốc Tử Giám',
          'Dạo quanh phố cổ Hà Nội',
          'Thưởng thức cà phê trứng',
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
        `,
      },
    ],
    highlights: [
      'Chiêm ngưỡng vẻ đẹp kỳ vĩ của vịnh Hạ Long - Di sản thiên nhiên thế giới',
      'Khám phá Tràng An - Di sản văn hóa và thiên nhiên thế giới',
      'Chinh phục 486 bậc thang đá để ngắm toàn cảnh Tam Cốc từ đỉnh Hang Múa',
      'Tham quan chùa Bái Đính - quần thể chùa lớn nhất Việt Nam',
      'Trải nghiệm văn hóa và ẩm thực đặc trưng của miền Bắc Việt Nam',
    ],
    additionalFees: [
      {
        name: 'Phòng đơn',
        description: 'Phụ thu khi khách ở phòng đơn',
        amount: 600000,
        isOptional: true,
        currency: 'VND',
      },
      {
        name: 'Kayaking Hạ Long',
        description: 'Hoạt động chèo thuyền kayak tại vịnh Hạ Long',
        amount: 200000,
        isOptional: true,
        currency: 'VND',
      },
      {
        name: 'Thuế VAT',
        description: 'Thuế giá trị gia tăng',
        amount: 395000,
        isOptional: false,
        currency: 'VND',
      },
    ],
    regulations: [
      {
        name: 'Chính sách hủy tour',
        items: [
          'Hủy tour trước 7 ngày: hoàn 80% tổng giá tour.',
          'Hủy tour từ 3-6 ngày: hoàn 50% tổng giá tour.',
          'Hủy tour trong vòng 48h: không hoàn tiền.',
        ],
      },
      {
        name: 'Chính sách thanh toán',
        items: [
          'Đặt cọc 50% khi đăng ký tour, thanh toán số tiền còn lại trước 7 ngày khởi hành.',
        ],
      },
      {
        name: 'Quy định khác',
        items: [
          'Đề nghị quý khách mang theo hành lý gọn nhẹ và giấy tờ tùy thân.',
          'Chương trình tour có thể thay đổi thứ tự các điểm tham quan để phù hợp với tình hình thực tế nhưng vẫn đảm bảo đầy đủ các điểm tham quan.',
        ],
      },
    ],
    overview: `
      <p>Hành trình 3 ngày 2 đêm đưa quý khách khám phá vẻ đẹp miền Bắc Việt Nam với những điểm đến nổi tiếng: Hạ Long - Ninh Bình - Hà Nội.</p>
      <p>Quý khách sẽ được chiêm ngưỡng vẻ đẹp kỳ vĩ của vịnh Hạ Long - kỳ quan thiên nhiên thế giới với hàng nghìn hòn đảo đá vôi sừng sững giữa biển khơi. Tiếp đến là Ninh Bình - "Hạ Long trên cạn" với danh thắng Tràng An, núi Hang Múa và cố đô Hoa Lư đầy dấu ấn lịch sử.</p>
      <p>Kết thúc hành trình là những trải nghiệm văn hóa tại thủ đô Hà Nội nghìn năm văn hiến với Văn Miếu - Quốc Tử Giám, phố cổ Hà Nội và ẩm thực đặc sắc.</p>
    `,
    groupSize: {
      min: 10,
      max: 30,
    },
    pickupLocations: [
      'Nhà hát lớn Hà Nội',
      'Khách sạn khu vực phố cổ và Hoàn Kiếm',
      'Khách sạn khu vực Ba Đình',
    ],
    tourGuide: {
      language: ['Tiếng Việt', 'Tiếng Anh (có phụ thu)'],
      included: true,
    },
    isPromoted: true,
    images: [
      'https://picsum.photos/800/500?random=201',
      'https://picsum.photos/800/500?random=202',
      'https://picsum.photos/800/500?random=203',
      'https://picsum.photos/800/500?random=204',
    ],
  },
  {
    id: 'tour-002',
    slug: ['tour-mien-tay-song-nuoc-2-ngay'],
    title: 'Tour Miền Tây Sông Nước 2 Ngày 1 Đêm: Cần Thơ - Bến Tre',
    keywords: [
      'Miền Tây',
      'Sông nước',
      'Cần Thơ',
      'Bến Tre',
      'Chợ nổi',
      'Du lịch sinh thái',
    ],
    description:
      'Khám phá vẻ đẹp miền Tây sông nước với chợ nổi Cái Răng, làng nghề truyền thống và vườn trái cây trong hành trình 2 ngày.',
    location: 'Đồng bằng sông Cửu Long, Việt Nam',
    contentType: 'tour',
    createdAt: '2023-12-07',
    updatedAt: '2023-12-19',
    starRating: 4,
    tourType: ['Văn hóa', 'Du lịch sinh thái', 'Sông nước'],
    transportationType: ['Xe buýt', 'Thuyền'],
    duration: {
      days: 2,
      nights: 1,
    },
    departureLocations: ['TP. Hồ Chí Minh'],
    tourCapacity: 20,
    departureDates: [
      '2024-02-03',
      '2024-02-10',
      '2024-02-17',
      '2024-02-24',
      '2024-03-02',
    ],
    returnDates: [
      '2024-02-04',
      '2024-02-11',
      '2024-02-18',
      '2024-02-25',
      '2024-03-03',
    ],
    price: 1950000,
    childCategories: [
      {
        ageFrom: 0,
        ageTo: 3,
        pricePercent: 0,
        description: 'Miễn phí vé tour, ăn chung, ngủ chung với bố mẹ',
      },
      {
        ageFrom: 4,
        ageTo: 6,
        pricePercent: 35,
        description: 'Ăn chung, ngủ chung với bố mẹ, không có giường riêng',
      },
      {
        ageFrom: 7,
        ageTo: 11,
        pricePercent: 65,
        price: 1267500,
        description:
          'Có xuất ăn và chỗ ngồi riêng trên xe, ngủ chung với bố mẹ',
      },
      {
        ageFrom: 12,
        ageTo: 15,
        pricePercent: 85,
        description: 'Có xuất ăn, chỗ ngồi riêng và giường riêng',
      },
    ],
    discount: 8,
    priceIncludes: [
      'Xe du lịch đời mới máy lạnh theo hành trình',
      'Khách sạn 3 sao (2 người/phòng, phụ thu phòng đơn nếu lẻ người)',
      'Các bữa ăn theo chương trình',
      'Vé thăm quan các điểm trong chương trình',
      'Thuyền đưa đón tham quan chợ nổi và các điểm theo lịch trình',
    ],
    priceExcludes: [
      'Chi phí cá nhân: giặt ủi, điện thoại, minibar...',
      'Đồ uống trong các bữa ăn',
      'Thuế VAT',
      'Tiền tip cho hướng dẫn viên và tài xế',
    ],
    itinerary: [
      {
        day: 1,
        title: 'TP. HỒ CHÍ MINH - CẦN THƠ - CHỢ NỔI CÁI RĂNG',
        description:
          'Khởi hành từ TP.HCM đi Cần Thơ, tham quan chợ nổi Cái Răng và các địa điểm nổi tiếng của Cần Thơ.',
        meals: {
          breakfast: false,
          lunch: true,
          dinner: true,
        },
        activities: [
          'Di chuyển từ TP.HCM đến Cần Thơ',
          'Tham quan Thiền viện Trúc Lâm Phương Nam',
          'Dạo quanh bến Ninh Kiều',
          'Thưởng thức ẩm thực đặc sản miền Tây',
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
        `,
      },
      {
        day: 2,
        title: 'CẦN THƠ - CHỢ NỔI CÁI RĂNG - BẾN TRE - TP. HỒ CHÍ MINH',
        description:
          'Tham quan chợ nổi Cái Răng, khám phá miệt vườn Bến Tre và trở về TP.HCM.',
        meals: {
          breakfast: true,
          lunch: true,
          dinner: false,
        },
        activities: [
          'Tham quan chợ nổi Cái Răng',
          'Thăm làng nghề truyền thống ở Bến Tre',
          'Đi xuồng ba lá trong rạch dừa',
          'Thưởng thức trái cây theo mùa',
          'Trở về TP.HCM',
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
        `,
      },
    ],
    highlights: [
      'Trải nghiệm không khí nhộn nhịp của chợ nổi Cái Răng buổi sáng sớm',
      'Thưởng thức ẩm thực đặc trưng miền Tây Nam Bộ',
      'Khám phá cuộc sống của người dân miền sông nước',
      'Tham quan các làng nghề truyền thống tại Bến Tre',
    ],
    additionalFees: [
      {
        name: 'Phòng đơn',
        description: 'Phụ thu khi khách ở phòng đơn',
        amount: 400000,
        isOptional: true,
        currency: 'VND',
      },
      {
        name: 'Đờn ca tài tử',
        description: 'Thưởng thức đờn ca tài tử Nam Bộ (30 phút)',
        amount: 300000,
        isOptional: true,
        currency: 'VND',
      },
      {
        name: 'Thuế VAT',
        description: 'Thuế giá trị gia tăng',
        amount: 195000,
        isOptional: false,
        currency: 'VND',
      },
    ],
    regulations: [
      {
        name: 'Chính sách hủy tour',
        items: [
          'Hủy tour trước 7 ngày: hoàn 80% tổng giá tour.',
          'Hủy tour từ 3-6 ngày: hoàn 50% tổng giá tour.',
          'Hủy tour trong vòng 48h: không hoàn tiền.',
        ],
      },
      {
        name: 'Chính sách thanh toán',
        items: [
          'Đặt cọc 50% khi đăng ký tour, thanh toán số tiền còn lại trước 3 ngày khởi hành.',
        ],
      },
      {
        name: 'Quy định khác',
        items: [
          'Quý khách nên mang theo quần áo gọn nhẹ, mũ nón, kem chống nắng...',
          'Nên chuẩn bị một ít đồ ăn nhẹ, thuốc chống say xe, thuốc chống côn trùng...',
        ],
      },
    ],
    overview: `
      <p>Tour Miền Tây Sông Nước 2 ngày 1 đêm sẽ đưa quý khách đến với vùng đất trù phú của đồng bằng sông Cửu Long. Quý khách sẽ có cơ hội tham quan chợ nổi Cái Răng - một nét văn hóa đặc trưng của miền Tây Nam Bộ, tìm hiểu về các làng nghề truyền thống và thưởng thức ẩm thực độc đáo của vùng sông nước.</p>
      <p>Hành trình còn đưa quý khách đến Bến Tre - vùng đất của dừa, để khám phá cuộc sống bình dị của người dân miệt vườn, đi xuồng ba lá len lỏi trong những con rạch nhỏ và thưởng thức trái cây tươi ngon theo mùa.</p>
    `,
    groupSize: {
      min: 8,
      max: 20,
    },
    pickupLocations: [
      'Nhà Văn hóa Thanh Niên TP.HCM',
      'Công viên 23/9',
      'Khách sạn khu vực trung tâm',
    ],
    tourGuide: {
      language: ['Tiếng Việt'],
      included: true,
    },
    isPromoted: false,
    images: [
      'https://picsum.photos/800/500?random=205',
      'https://picsum.photos/800/500?random=206',
      'https://picsum.photos/800/500?random=207',
    ],
  },
  // --- Các tour mock bổ sung ---
  {
    id: 'tour-003',
    slug: ['tour-da-nang-hoi-an-hue-4-ngay'],
    title: 'Tour Đà Nẵng - Hội An - Huế 4 Ngày 3 Đêm',
    keywords: [
      'Đà Nẵng',
      'Hội An',
      'Huế',
      'Tour miền Trung',
      'Du lịch Việt Nam',
    ],
    description:
      'Trải nghiệm văn hóa và lịch sử miền Trung qua hành trình 4 ngày thăm quan Đà Nẵng, Hội An cổ kính và Huế tráng lệ.',
    location: 'Miền Trung, Việt Nam',
    contentType: 'tour',
    createdAt: '2023-12-10',
    updatedAt: '2023-12-20',
    starRating: 5,
    tourType: ['Văn hóa', 'Lịch sử', 'Tham quan'],
    transportationType: ['Xe du lịch'],
    duration: {
      days: 4,
      nights: 3,
    },
    departureLocations: ['Đà Nẵng'],
    tourCapacity: 25,
    departureDates: ['2024-03-05', '2024-03-12', '2024-03-19', '2024-03-26'],
    returnDates: ['2024-03-08', '2024-03-15', '2024-03-22', '2024-03-29'],
    price: 5250000,
    childCategories: [
      {
        ageFrom: 0,
        ageTo: 2,
        pricePercent: 0,
        description: 'Miễn phí vé tour, ngủ chung với bố mẹ',
      },
      {
        ageFrom: 3,
        ageTo: 5,
        pricePercent: 30,
        description: 'Ăn chung, ngủ chung với bố mẹ',
      },
      {
        ageFrom: 6,
        ageTo: 10,
        pricePercent: 70,
        price: 3675000,
        description: 'Có xuất ăn, chỗ ngồi riêng trên xe',
      },
      {
        ageFrom: 11,
        ageTo: 15,
        pricePercent: 90,
        description: 'Có xuất ăn, chỗ ngồi riêng và giường riêng',
      },
    ],
    discount: 12,
    priceIncludes: [
      'Xe du lịch đời mới máy lạnh theo hành trình',
      'Khách sạn 3 sao tại Đà Nẵng, Hội An và Huế (2 người/phòng, phụ thu phòng đơn)',
      'Các bữa ăn theo chương trình',
      'Vé tham quan các điểm du lịch nổi tiếng',
      'Hướng dẫn viên chuyên nghiệp và bảo hiểm du lịch',
    ],
    priceExcludes: [
      'Chi phí cá nhân, đồ uống, giặt ủi',
      'Thuế VAT và tiền tip cho hướng dẫn viên, tài xế',
      'Các chi phí không có trong chương trình',
    ],
    itinerary: [
      {
        day: 1,
        title: 'ĐÀ NẴNG - KHÁM PHÁ THÀNH PHỐ',
        description:
          'Đón khách và tham quan thành phố Đà Nẵng với các điểm du lịch nổi tiếng như cầu Rồng, chợ Hàn.',
        meals: {
          breakfast: false,
          lunch: true,
          dinner: true,
        },
        activities: [
          'Đón khách tại điểm hẹn ở Đà Nẵng',
          'Tham quan cầu Rồng và bán đảo Sơn Trà',
          'Ghé thăm chợ Hàn và thưởng thức ẩm thực đường phố',
        ],
        accommodation: 'Khách sạn 3 sao tại Đà Nẵng',
        transportInfo: 'Xe du lịch',
        detailedContent: `
          <h3>Hành trình ngày 1 tại Đà Nẵng</h3>
          <p>08:00: Xe và hướng dẫn viên đón quý khách tại điểm hẹn ở Đà Nẵng.</p>
          <p>09:00: Tham quan cầu Rồng và khu vực Biển Mỹ Khê.</p>
          <p>12:00: Dùng bữa trưa tại nhà hàng địa phương.</p>
          <p>14:00: Thăm bán đảo Sơn Trà, ngắm nhìn toàn cảnh thành phố.</p>
          <p>18:00: Nhận phòng khách sạn, nghỉ ngơi và dùng bữa tối.</p>
        `,
      },
      {
        day: 2,
        title: 'ĐÀ NẴNG - HỘI AN',
        description:
          'Di chuyển đến Hội An cổ kính, tham quan phố cổ và thưởng thức ẩm thực độc đáo.',
        meals: {
          breakfast: true,
          lunch: true,
          dinner: true,
        },
        activities: [
          'Khởi hành đến Hội An',
          'Tham quan phố cổ Hội An',
          'Chuyến tham quan làng gốm và làng mộc',
        ],
        accommodation: 'Khách sạn 3 sao tại Hội An',
        transportInfo: 'Xe du lịch',
        detailedContent: `
          <h3>Khám phá Hội An</h3>
          <p>07:00: Dùng bữa sáng tại khách sạn ở Đà Nẵng và làm thủ tục trả phòng.</p>
          <p>08:00: Di chuyển đến Hội An, nghỉ trưa tại nhà hàng địa phương.</p>
          <p>13:00: Tham quan phố cổ, các cửa hàng thủ công mỹ nghệ và chùa Cầu.</p>
          <p>17:00: Tự do khám phá ẩm thực đường phố Hội An và mua sắm.</p>
          <p>19:00: Dùng bữa tối tại nhà hàng địa phương.</p>
        `,
      },
      {
        day: 3,
        title: 'HỘI AN - HUẾ',
        description:
          'Di chuyển đến Huế, tham quan Đại Nội và các lăng tẩm tráng lệ.',
        meals: {
          breakfast: true,
          lunch: true,
          dinner: true,
        },
        activities: [
          'Khởi hành từ Hội An đến Huế',
          'Tham quan Đại Nội Huế',
          'Khám phá các lăng tẩm của vua chúa Nguyễn',
        ],
        accommodation: 'Khách sạn 3 sao tại Huế',
        transportInfo: 'Xe du lịch',
        detailedContent: `
          <h3>Trải nghiệm Huế cổ kính</h3>
          <p>06:30: Dùng bữa sáng tại Hội An, sau đó khởi hành đi Huế.</p>
          <p>11:00: Đến Huế, dùng bữa trưa với các món đặc sản cung đình.</p>
          <p>13:00: Tham quan Đại Nội và các khu vực lịch sử của Huế.</p>
          <p>16:00: Thăm quan một số lăng tẩm nổi tiếng.</p>
          <p>18:00: Nhận phòng khách sạn và dùng bữa tối tại địa phương.</p>
        `,
      },
      {
        day: 4,
        title: 'HUẾ - ĐÀ NẴNG',
        description: 'Hoàn tất chuyến tham quan Huế và di chuyển về Đà Nẵng.',
        meals: {
          breakfast: true,
          lunch: true,
          dinner: false,
        },
        activities: [
          'Dùng bữa sáng tại khách sạn',
          'Tham quan chợ Đông Ba Huế',
          'Di chuyển về Đà Nẵng, ghé qua bảo tàng Chăm',
        ],
        accommodation: 'Không bao gồm',
        transportInfo: 'Xe du lịch',
        detailedContent: `
          <h3>Kết thúc hành trình tại Huế</h3>
          <p>07:00: Dùng bữa sáng tại khách sạn và làm thủ tục trả phòng.</p>
          <p>08:00: Tham quan chợ Đông Ba Huế và mua sắm quà lưu niệm.</p>
          <p>10:00: Khởi hành về Đà Nẵng.</p>
          <p>12:00: Dừng nghỉ và dùng bữa trưa tại nhà hàng địa phương trên đường về.</p>
          <p>15:00: Về đến Đà Nẵng, kết thúc chương trình tour.</p>
        `,
      },
    ],
    highlights: [
      'Tham quan thành phố Đà Nẵng hiện đại cùng thiên nhiên hùng vĩ',
      'Khám phá phố cổ Hội An đầy màu sắc và văn hóa độc đáo',
      'Trải nghiệm lịch sử cung đình Huế qua Đại Nội và các lăng tẩm',
      'Ẩm thực miền Trung phong phú và tinh tế',
    ],
    additionalFees: [
      {
        name: 'Phòng đơn',
        description: 'Phụ thu nếu khách ở phòng đơn',
        amount: 700000,
        isOptional: true,
        currency: 'VND',
      },
      {
        name: 'Bảo hiểm du lịch bổ sung',
        description: 'Mức bồi thường thêm nếu có sự cố ngoài dự kiến',
        amount: 250000,
        isOptional: true,
        currency: 'VND',
      },
      {
        name: 'Thuế VAT',
        description: 'Thuế giá trị gia tăng',
        amount: 525000,
        isOptional: false,
        currency: 'VND',
      },
    ],
    regulations: [
      {
        name: 'Chính sách hủy tour',
        items: [
          'Hủy tour trước 7 ngày: hoàn 80% tổng giá tour.',
          'Hủy tour từ 3-6 ngày: hoàn 50% tổng giá tour.',
          'Hủy tour trong vòng 48h: không hoàn tiền.',
        ],
      },
      {
        name: 'Chính sách thanh toán',
        items: [
          'Đặt cọc 50% khi đăng ký tour, thanh toán số tiền còn lại trước 5 ngày khởi hành.',
        ],
      },
      {
        name: 'Quy định khác',
        items: [
          'Quý khách nên mang theo quần áo gọn nhẹ và đồ dùng cá nhân cần thiết.',
          'Chương trình tour có thể thay đổi lịch trình theo điều kiện thời tiết.',
        ],
      },
    ],
    overview: `
      <p>Tour Đà Nẵng - Hội An - Huế 4 Ngày 3 Đêm là cơ hội để quý khách khám phá tâm hồn miền Trung với sự giao thoa giữa hiện đại và truyền thống. Hành trình đưa du khách từ bãi biển Đà Nẵng, qua phố cổ Hội An lãng mạn và kết thúc tại Huế cổ kính với những dấu ấn lịch sử đặc sắc.</p>
      <p>Mỗi điểm đến mang đến những trải nghiệm khác biệt, từ những tòa nhà hiện đại, cảnh quan thiên nhiên tuyệt đẹp đến những di sản văn hóa đậm đà bản sắc Việt.</p>
    `,
    groupSize: {
      min: 10,
      max: 25,
    },
    pickupLocations: ['Sân bay Đà Nẵng', 'Khách sạn trung tâm Đà Nẵng'],
    tourGuide: {
      language: ['Tiếng Việt', 'Tiếng Anh (có phụ thu)'],
      included: true,
    },
    isPromoted: true,
    images: [
      'https://picsum.photos/800/500?random=208',
      'https://picsum.photos/800/500?random=209',
      'https://picsum.photos/800/500?random=210',
    ],
  },
  {
    id: 'tour-004',
    slug: ['tour-sai-gon-cu-chi-mekong-3-ngay'],
    title: 'Tour Sài Gòn - Củ Chi - Mekong 3 Ngày 2 Đêm',
    keywords: [
      'Sài Gòn',
      'Củ Chi',
      'Mekong',
      'Tour miền Nam',
      'Du lịch Việt Nam',
    ],
    description:
      'Hành trình khám phá Sài Gòn sôi động, địa đạo Củ Chi lịch sử và vùng Đồng bằng sông Cửu Long thơ mộng qua tour 3 ngày 2 đêm.',
    location: 'Miền Nam, Việt Nam',
    contentType: 'tour',
    createdAt: '2023-12-12',
    updatedAt: '2023-12-22',
    starRating: 4,
    tourType: ['Lịch sử', 'Văn hóa', 'Tham quan'],
    transportationType: ['Xe buýt', 'Tàu/Feribot', 'Xuồng ba lá'],
    duration: {
      days: 3,
      nights: 2,
    },
    departureLocations: ['TP. Hồ Chí Minh'],
    tourCapacity: 20,
    departureDates: ['2024-04-05', '2024-04-12', '2024-04-19', '2024-04-26'],
    returnDates: ['2024-04-07', '2024-04-14', '2024-04-21', '2024-04-28'],
    price: 3150000,
    childCategories: [
      {
        ageFrom: 0,
        ageTo: 2,
        pricePercent: 0,
        description: 'Miễn phí vé tour, ăn chung, ngủ chung với bố mẹ',
      },
      {
        ageFrom: 3,
        ageTo: 5,
        pricePercent: 30,
        description: 'Ăn chung, ngủ chung với bố mẹ',
      },
      {
        ageFrom: 6,
        ageTo: 10,
        pricePercent: 70,
        price: 2205000,
        description: 'Có xuất ăn và chỗ ngồi riêng trên xe',
      },
      {
        ageFrom: 11,
        ageTo: 15,
        pricePercent: 90,
        description: 'Có xuất ăn, chỗ ngồi riêng và giường riêng',
      },
    ],
    discount: 10,
    priceIncludes: [
      'Xe du lịch máy lạnh theo hành trình',
      'Khách sạn 3 sao (2 người/phòng, phụ thu phòng đơn nếu lẻ người)',
      'Các bữa ăn theo chương trình',
      'Vé tham quan địa đạo Củ Chi và tour Mekong',
      'Hướng dẫn viên tiếng Việt nhiệt tình',
    ],
    priceExcludes: [
      'Chi phí cá nhân: đồ uống, giặt ủi, minibar',
      'Thuế VAT và tiền tip cho hướng dẫn viên, tài xế',
      'Các chi phí ngoài chương trình',
    ],
    itinerary: [
      {
        day: 1,
        title: 'SÀI GÒN - KHỞI HÀNH VÀ THAM QUAN ĐỊA ĐẠO',
        description:
          'Bắt đầu hành trình tại Sài Gòn với tham quan các địa điểm nổi tiếng và di tích lịch sử của thành phố.',
        meals: {
          breakfast: false,
          lunch: true,
          dinner: true,
        },
        activities: [
          'Đón khách tại điểm hẹn ở Sài Gòn',
          'Tham quan Dinh Độc Lập và Nhà thờ Đức Bà',
          'Trải nghiệm ẩm thực đường phố Sài Gòn',
        ],
        accommodation: 'Khách sạn 3 sao tại Sài Gòn',
        transportInfo: 'Xe du lịch',
        detailedContent: `
          <h3>Bắt đầu hành trình Sài Gòn</h3>
          <p>07:30: Xe và hướng dẫn viên đón quý khách tại trung tâm Sài Gòn.</p>
          <p>08:30: Tham quan Dinh Độc Lập và Nhà thờ Đức Bà.</p>
          <p>12:00: Dùng bữa trưa tại nhà hàng địa phương.</p>
          <p>14:00: Tham quan các khu chợ và trải nghiệm văn hóa sống động của Sài Gòn.</p>
          <p>18:30: Nhận phòng khách sạn và dùng bữa tối tại Sài Gòn.</p>
        `,
      },
      {
        day: 2,
        title: 'CỦ CHI - KHÁM PHÁ ĐỊA ĐẠO LỊCH SỬ',
        description:
          'Tham quan địa đạo Củ Chi, tìm hiểu lịch sử và khám phá những câu chuyện anh hùng của miền Nam.',
        meals: {
          breakfast: true,
          lunch: true,
          dinner: true,
        },
        activities: [
          'Di chuyển đến Củ Chi',
          'Tham quan địa đạo Củ Chi',
          'Trải nghiệm các hoạt động tìm hiểu lịch sử',
        ],
        accommodation: 'Khách sạn tại Củ Chi hoặc Sài Gòn',
        transportInfo: 'Xe du lịch',
        detailedContent: `
          <h3>Khám phá địa đạo Củ Chi</h3>
          <p>06:30: Dùng bữa sáng tại khách sạn, sau đó khởi hành đi Củ Chi.</p>
          <p>08:30: Tham quan địa đạo Củ Chi, trải nghiệm cuộc sống và lịch sử hào hùng của người Việt.</p>
          <p>12:00: Dùng bữa trưa tại địa phương.</p>
          <p>14:00: Tham gia các hoạt động trải nghiệm như bắn súng trường và chạy xe jeep (tùy chọn).</p>
          <p>18:00: Về lại khách sạn, dùng bữa tối và nghỉ ngơi.</p>
        `,
      },
      {
        day: 3,
        title: 'MÈKONG - CHIÊM NGƯNG CẢNH SẮC THIÊN NHIÊN',
        description:
          'Trải nghiệm cuộc sống ven sông tại Đồng bằng sông Cửu Long với tour Mekong đặc sắc và di chuyển về Sài Gòn.',
        meals: {
          breakfast: true,
          lunch: true,
          dinner: false,
        },
        activities: [
          'Khởi hành đi tour Mekong',
          'Tham quan các vườn trái cây và làng nghề truyền thống',
          'Trải nghiệm du thuyền trên sông Mekong',
          'Di chuyển về Sài Gòn',
        ],
        accommodation: 'Không bao gồm',
        transportInfo: 'Xe du lịch, tàu/ferry, xuồng ba lá',
        detailedContent: `
          <h3>Hành trình trên sông Mekong</h3>
          <p>06:30: Dùng bữa sáng tại khách sạn và khởi hành đi tour Mekong.</p>
          <p>08:30: Đưa quý khách đi tham quan khu vườn trái cây, làng nghề truyền thống và cảm nhận nhịp sống ven sông.</p>
          <p>12:00: Dùng bữa trưa tại nhà hàng địa phương trên sông.</p>
          <p>14:00: Du thuyền trên sông Mekong, thưởng ngoạn khung cảnh thiên nhiên thơ mộng.</p>
          <p>16:30: Khởi hành về Sài Gòn.</p>
          <p>18:00: Về đến Sài Gòn, kết thúc hành trình tour.</p>
        `,
      },
    ],
    highlights: [
      'Khám phá Sài Gòn năng động với nét lịch sử pha trộn hiện đại',
      'Trải nghiệm địa đạo Củ Chi độc đáo và cảm nhận lịch sử anh hùng',
      'Du thuyền trên sông Mekong, thưởng ngoạn cảnh sắc thiên nhiên tuyệt đẹp',
    ],
    additionalFees: [
      {
        name: 'Phòng đơn',
        description: 'Phụ thu nếu khách ở phòng đơn',
        amount: 500000,
        isOptional: true,
        currency: 'VND',
      },
      {
        name: 'Bảo hiểm du lịch',
        description: 'Bảo hiểm rủi ro với mức bồi thường tối đa',
        amount: 200000,
        isOptional: true,
        currency: 'VND',
      },
      {
        name: 'Thuế VAT',
        description: 'Thuế giá trị gia tăng',
        amount: 315000,
        isOptional: false,
        currency: 'VND',
      },
    ],
    regulations: [
      {
        name: 'Chính sách hủy tour',
        items: [
          'Hủy tour trước 7 ngày: hoàn 80% tổng giá tour.',
          'Hủy tour từ 3-6 ngày: hoàn 50% tổng giá tour.',
          'Hủy tour trong vòng 48h: không hoàn tiền.',
        ],
      },
      {
        name: 'Chính sách thanh toán',
        items: [
          'Đặt cọc 50% khi đăng ký tour, thanh toán số tiền còn lại trước 3 ngày khởi hành.',
        ],
      },
      {
        name: 'Quy định khác',
        items: [
          'Khuyến khích mang theo nước uống và đồ ăn nhẹ.',
          'Chương trình tour có thể thay đổi theo điều kiện thời tiết.',
        ],
      },
    ],
    overview: `
      <p>Tour Sài Gòn - Củ Chi - Mekong 3 Ngày 2 Đêm mang đến trải nghiệm đa dạng từ nhịp sống sôi động của thành phố, những di tích lịch sử của địa đạo Củ Chi cho đến khung cảnh hữu tình của sông Mekong.</p>
      <p>Hành trình không chỉ giúp quý khách hiểu hơn về lịch sử và văn hóa miền Nam mà còn là dịp thư giãn bên bờ sông và thưởng thức đặc sản địa phương.</p>
    `,
    groupSize: {
      min: 8,
      max: 20,
    },
    pickupLocations: ['Trung tâm Sài Gòn', 'Các khách sạn lớn tại Quận 1'],
    tourGuide: {
      language: ['Tiếng Việt', 'Tiếng Anh (có phụ thu)'],
      included: true,
    },
    isPromoted: true,
    images: [
      'https://picsum.photos/800/500?random=211',
      'https://picsum.photos/800/500?random=212',
      'https://picsum.photos/800/500?random=213',
    ],
  },
];
