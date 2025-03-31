import { DestinationContent } from '@/types/content';

export const destinationData: DestinationContent[] = [
  // Sample destination - Halong Bay
  {
    id: 'dest-001',
    slug: ['diem-den-vinh-ha-long'],
    title: 'Vịnh Hạ Long - Kỳ quan thiên nhiên thế giới',
    description: 'Khám phá vẻ đẹp kỳ vĩ của vịnh Hạ Long với hàng nghìn hòn đảo đá vôi và làn nước xanh trong.',
    contentType: 'destination',
    country: 'Việt Nam',
    region: 'Miền Bắc',
    image: 'https://picsum.photos/800/600?random=20',
    gallery: [
      'https://picsum.photos/800/600?random=21',
      'https://picsum.photos/800/600?random=22',
      'https://picsum.photos/800/600?random=23',
    ],
    rating: 4.8,
    highlights: [
      'Ngắm nhìn hàng nghìn hòn đảo đá vôi',
      'Khám phá các hang động tự nhiên',
      'Tham gia các hoạt động chèo thuyền kayak',
      'Thưởng thức hải sản tươi ngon',
    ],
    pricing: {
      startingFrom: 2500000,
      currency: 'VND',
    },
    travelPeriod: {
      bestTimeToVisit: 'Tháng 9 đến tháng 11 và tháng 3 đến tháng 5',
      seasons: [
        {
          name: 'Mùa xuân',
          months: 'Tháng 3 - 5',
          description: 'Thời tiết dễ chịu, ít mưa, lý tưởng để tham quan và chụp ảnh.'
        },
        {
          name: 'Mùa thu',
          months: 'Tháng 9 - 11',
          description: 'Thời tiết mát mẻ, ít du khách, giá cả hợp lý hơn.'
        }
      ]
    },
    activities: ['Chèo thuyền kayak', 'Thăm hang động', 'Câu mực đêm', 'Leo núi Bài Thơ'],
    createdAt: '2023-01-15',
    updatedAt: '2023-06-20',
    metadata: {
      keywords: ['Hạ Long', 'Vịnh Hạ Long', 'Du lịch Quảng Ninh', 'Kỳ quan thiên nhiên'],
      ogImage: 'https://picsum.photos/800/600?random=20'
    }
  }
];
