import { GenericContent } from '@/types/content';

export const genericPageData: GenericContent[] = [
  // Sample Generic Page - About Us
  {
    id: 'generic-001',
    slug: ['ve-chung-toi'],
    title: 'Về chúng tôi',
    description: 'Tìm hiểu về Vietnam Tickets - đơn vị hàng đầu trong lĩnh vực đặt vé máy bay, tour du lịch, khách sạn trong và ngoài nước.',
    contentType: 'generic',
    template: 'default',
    content: '<p>Vietnam Tickets tự hào là đơn vị tiên phong trong lĩnh vực cung cấp dịch vụ đặt vé máy bay và dịch vụ du lịch trực tuyến tại Việt Nam. Với hơn 15 năm kinh nghiệm, chúng tôi đã và đang không ngừng phát triển để mang đến cho khách hàng những trải nghiệm đặt vé và du lịch tốt nhất.</p><p>Đội ngũ nhân viên chuyên nghiệp và giàu kinh nghiệm của chúng tôi luôn sẵn sàng hỗ trợ bạn 24/7, từ việc tư vấn chọn điểm đến, đặt vé máy bay, khách sạn đến các dịch vụ đưa đón sân bay và tour du lịch.</p><p>Vietnam Tickets là đối tác tin cậy của hơn 25 hãng hàng không và hơn 500 khách sạn trong và ngoài nước. Chúng tôi cam kết mang đến cho khách hàng giá vé tốt nhất cùng với chính sách đảm bảo giá linh hoạt.</p>',
    sections: [
      {
        title: 'Tầm nhìn & Sứ mệnh',
        content: 'Trở thành đơn vị hàng đầu trong lĩnh vực du lịch trực tuyến tại Việt Nam và khu vực Đông Nam Á. Sứ mệnh của chúng tôi là kết nối mọi người đến với những trải nghiệm du lịch tuyệt vời, đồng thời tạo ra một nền tảng đáng tin cậy với giá cả hợp lý cho tất cả khách hàng.'
      },
      {
        title: 'Giá trị cốt lõi',
        content: 'Khách hàng là trọng tâm - Chúng tôi luôn đặt nhu cầu và sự hài lòng của khách hàng lên hàng đầu.\nCung cấp dịch vụ chất lượng - Chất lượng dịch vụ là ưu tiên hàng đầu của chúng tôi.\nĐổi mới liên tục - Chúng tôi không ngừng cải tiến để mang đến trải nghiệm tốt nhất.\nLàm việc với niềm đam mê - Chúng tôi yêu thích những gì chúng tôi làm và muốn truyền tải niềm đam mê ấy đến khách hàng.'
      },
      {
        title: 'Lịch sử phát triển',
        content: 'Vietnam Tickets được thành lập vào năm 2008 với đội ngũ chỉ 5 nhân viên. Ngày nay, chúng tôi đã phát triển thành công ty có hơn 200 nhân viên với các văn phòng tại Hà Nội, TP.HCM, Đà Nẵng và đối tác tại nhiều quốc gia trong khu vực.'
      }
    ],
    createdAt: '2023-01-01',
    updatedAt: '2023-07-30',
    metadata: {
      keywords: ['Vietnam Tickets', 'Về chúng tôi', 'Đặt vé máy bay', 'Du lịch'],
      ogImage: 'https://picsum.photos/1200/630?random=50'
    }
  },
  
  // Main Flight Tickets Page
  {
    id: 'generic-002',
    slug: ['dat-ve-may-bay'],
    title: 'Đặt vé máy bay - Vietnam Tickets',
    description: 'Đặt vé máy bay trực tuyến với nhiều lựa chọn từ các hãng hàng không trong nước và quốc tế. Giá tốt nhất và dịch vụ đặt vé thuận tiện.',
    contentType: 'generic',
    template: 'flight-tickets',
    content: '<p>Vietnam Tickets cung cấp dịch vụ đặt vé máy bay trực tuyến với nhiều lựa chọn đa dạng từ hơn 25 hãng hàng không trong nước và quốc tế. Chúng tôi cam kết mang đến cho bạn trải nghiệm đặt vé thuận tiện, nhanh chóng với mức giá cạnh tranh nhất.</p><p>Dù bạn cần đặt vé cho chuyến công tác hay kỳ nghỉ cùng gia đình, Vietnam Tickets luôn sẵn sàng phục vụ với đội ngũ tư vấn viên giàu kinh nghiệm, sẵn sàng hỗ trợ bạn 24/7.</p>',
    sections: [
      {
        title: 'Đặt vé máy bay dễ dàng',
        content: 'Với giao diện thân thiện và quy trình đặt vé đơn giản, bạn chỉ cần vài thao tác để hoàn tất việc đặt vé. Hệ thống tìm kiếm thông minh của chúng tôi sẽ giúp bạn tìm được chuyến bay phù hợp nhất với lịch trình và ngân sách của mình.'
      },
      {
        title: 'Đa dạng phương thức thanh toán',
        content: 'Vietnam Tickets hỗ trợ nhiều phương thức thanh toán khác nhau như thẻ tín dụng, thẻ ghi nợ, ví điện tử, chuyển khoản ngân hàng và thanh toán tại văn phòng, giúp bạn có thể lựa chọn phương thức thanh toán thuận tiện nhất.'
      },
      {
        title: 'Chính sách hỗ trợ và hoàn hủy',
        content: 'Chúng tôi hiểu rằng kế hoạch có thể thay đổi, vì vậy Vietnam Tickets cung cấp chính sách hỗ trợ đổi vé, hoàn vé linh hoạt theo quy định của từng hãng hàng không. Đội ngũ chăm sóc khách hàng của chúng tôi luôn sẵn sàng hỗ trợ bạn trong mọi tình huống.'
      }
    ],
    createdAt: '2023-02-15',
    updatedAt: '2023-09-05',
    metadata: {
      keywords: ['Đặt vé máy bay', 'Vé máy bay giá rẻ', 'Vé máy bay trong nước', 'Vé máy bay quốc tế', 'Vietnam Tickets'],
      ogImage: 'https://picsum.photos/1200/630?random=700'
    }
  },
  
  // More standard generic pages can be added here
];
