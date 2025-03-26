import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { Title, Subtitle, Paragraph } from '../../atoms/Typography';
import Button from '../../atoms/Button';
import SectionDivider from '@/components/atoms/SectionDivider';

// Mock data cho news
const newsItems = [
  {
    id: 1,
    image: 'https://picsum.photos/800/400?random=30',
    title: 'Việt Nam mở cửa đón khách du lịch quốc tế',
    excerpt: 'Từ ngày 15/3, Việt Nam chính thức mở cửa đón khách du lịch quốc tế, không yêu cầu cách ly với những người đáp ứng điều kiện.',
    date: '15/03/2023',
    category: 'Tin tức',
    url: '/news/1',
  },
  {
    id: 2,
    image: 'https://picsum.photos/800/400?random=31',
    title: 'Top 10 bãi biển đẹp nhất Việt Nam 2023',
    excerpt: 'Mùa hè này, hãy cùng VietName Tickets khám phá những bãi biển tuyệt vời nhất Việt Nam, từ Vân Đồn tới Phú Quốc.',
    date: '01/06/2023',
    category: 'Du lịch',
    url: '/news/2',
  },
  {
    id: 3,
    image: 'https://picsum.photos/800/400?random=32',
    title: 'Hướng dẫn đặt vé máy bay giá rẻ mùa cao điểm',
    excerpt: 'Những bí quyết để săn vé máy bay giá rẻ trong mùa du lịch cao điểm từ các chuyên gia du lịch hàng đầu.',
    date: '10/05/2023',
    category: 'Hướng dẫn',
    url: '/news/3',
  }
];

const NewsSection = () => {
  const lightBlue = "rgba(230, 245, 255, 0.85)";

  return (
    <div className="relative" style={{ backgroundColor: lightBlue }}>
      <section id="news" className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Subtitle className="text-blue-600 mb-2">Tin tức & Cập nhật</Subtitle>
            <Title variant="h2" className="mb-4">Tin tức du lịch mới nhất</Title>
            <Paragraph className="max-w-2xl mx-auto text-gray-600">
              Cập nhật những tin tức mới nhất về du lịch, hàng không và những xu hướng du lịch hàng đầu từ Việt Name Tickets.
            </Paragraph>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {newsItems.map((item, index) => (
              <motion.article 
                key={item.id} 
                className="bg-white rounded-xl overflow-hidden shadow-md"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="relative h-48">
                  <Image 
                    src={item.image} 
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover"
                  />
                  <div className="absolute top-0 right-0 bg-blue-600 text-white px-3 py-1 m-2 text-sm rounded">
                    {item.category}
                  </div>
                </div>
                <div className="p-6">
                  <time className="text-sm text-gray-500 mb-2 block">{item.date}</time>
                  <h3 className="text-xl font-bold mb-2 hover:text-blue-600 transition-colors">
                    <a href={item.url}>{item.title}</a>
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-3">{item.excerpt}</p>
                  <a 
                    href={item.url}
                    className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium"
                  >
                    Đọc tiếp
                    <svg 
                      className="w-4 h-4 ml-1" 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Button variant="outline" size="lg" href="/news">
              Xem tất cả tin tức
            </Button>
          </div>
        </div>
      </section>
      
      <SectionDivider 
        topColor={lightBlue}
        bottomColor="white"
        type="clouds" 
        height={70}
        reversed
      />
    </div>
  );
};

export default NewsSection;
