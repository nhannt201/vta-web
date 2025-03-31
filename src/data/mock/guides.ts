import { GuideContent } from '@/types/content';

export const guideData: GuideContent[] = [
  // Sample travel guide - Halong Bay
  {
    id: 'guide-001',
    slug: ['cam-nang-du-lich-vinh-ha-long'],
    title: 'Cẩm nang du lịch Vịnh Hạ Long: Mọi điều bạn cần biết',
    description: 'Hướng dẫn chi tiết để có chuyến đi hoàn hảo đến Vịnh Hạ Long, từ cách di chuyển, chỗ ở đến các hoạt động không thể bỏ qua.',
    contentType: 'guide',
    destination: 'Vịnh Hạ Long, Việt Nam',
    author: {
      name: 'Nguyễn Thị Mai',
      avatar: 'https://picsum.photos/100/100?random=1'
    },
    coverImage: 'https://picsum.photos/800/400?random=24',
    sections: [
      {
        title: 'Cách đến Vịnh Hạ Long',
        content: 'Có nhiều cách để đến Vịnh Hạ Long từ Hà Nội. Bạn có thể đi xe bus, ô tô riêng, hoặc thậm chí là thủy phi cơ nếu muốn trải nghiệm sang trọng.',
        image: 'https://picsum.photos/800/400?random=25'
      },
      {
        title: 'Nên ở đâu tại Hạ Long',
        content: 'Hạ Long có nhiều lựa chọn lưu trú từ homestay giá rẻ đến khách sạn 5 sao. Tuy nhiên, trải nghiệm đáng giá nhất là ngủ đêm trên vịnh trong một tour du thuyền.',
        image: 'https://picsum.photos/800/400?random=26'
      },
      {
        title: 'Các hoạt động không thể bỏ lỡ',
        content: 'Ngoài việc ngắm cảnh vịnh từ tàu, bạn nên trải nghiệm chèo thuyền kayak để khám phá các hang động và vùng nước ẩn khuất, tham quan các làng chài nổi và thưởng thức hải sản tươi ngon.',
        image: 'https://picsum.photos/800/400?random=27'
      },
      {
        title: 'Lời khuyên cho người lần đầu đến Hạ Long',
        content: 'Nên đặt tour trước để có giá tốt, mang theo áo khoác nhẹ vì trên vịnh khá lạnh vào buổi tối, và luôn mang theo tiền mặt vì nhiều nơi không chấp nhận thẻ tín dụng.'
      }
    ],
    tags: ['Hạ Long', 'Du lịch', 'Cẩm nang', 'Việt Nam'],
    readingTime: 8,
    createdAt: '2023-02-10',
    updatedAt: '2023-07-15',
    metadata: {
      keywords: ['Hạ Long', 'Cẩm nang du lịch', 'Kinh nghiệm du lịch Hạ Long', 'Tour Hạ Long'],
      ogImage: 'https://picsum.photos/800/400?random=24'
    }
  }
];
