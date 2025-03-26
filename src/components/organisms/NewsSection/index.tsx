import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { CalendarIcon, UserIcon, ClockIcon, ChevronRightIcon } from '@heroicons/react/24/outline';
import { Title, Subtitle, Paragraph } from '../../atoms/Typography';
import Button from '../../atoms/Button';

// Enhanced mock data for news
const newsItems = [
  {
    id: 1,
    image: 'https://picsum.photos/800/400?random=30',
    title: 'Việt Nam mở cửa đón khách du lịch quốc tế',
    excerpt: 'Từ ngày 15/3, Việt Nam chính thức mở cửa đón khách du lịch quốc tế, không yêu cầu cách ly với những người đáp ứng điều kiện.',
    date: '15/03/2023',
    category: 'Tin tức',
    url: '/news/1',
    author: 'Nguyễn Văn An',
    readTime: '4 phút đọc',
    isFeatured: true
  },
  {
    id: 2,
    image: 'https://picsum.photos/800/400?random=31',
    title: 'Top 10 bãi biển đẹp nhất Việt Nam 2023',
    excerpt: 'Mùa hè này, hãy cùng VietName Tickets khám phá những bãi biển tuyệt vời nhất Việt Nam, từ Vân Đồn tới Phú Quốc.',
    date: '01/06/2023',
    category: 'Du lịch',
    url: '/news/2',
    author: 'Trần Minh Đức',
    readTime: '6 phút đọc'
  },
  {
    id: 3,
    image: 'https://picsum.photos/800/400?random=32',
    title: 'Hướng dẫn đặt vé máy bay giá rẻ mùa cao điểm',
    excerpt: 'Những bí quyết để săn vé máy bay giá rẻ trong mùa du lịch cao điểm từ các chuyên gia du lịch hàng đầu.',
    date: '10/05/2023',
    category: 'Hướng dẫn',
    url: '/news/3',
    author: 'Lê Thị Hương',
    readTime: '5 phút đọc'
  },
  {
    id: 4,
    image: 'https://picsum.photos/800/400?random=33',
    title: 'Các quốc gia miễn visa cho du khách Việt Nam 2023',
    excerpt: 'Cập nhật danh sách các quốc gia miễn visa và thủ tục đơn giản cho hộ chiếu Việt Nam trong năm 2023.',
    date: '03/04/2023',
    category: 'Cẩm nang',
    url: '/news/4',
    author: 'Phạm Quốc Việt',
    readTime: '7 phút đọc'
  },
  {
    id: 5,
    image: 'https://picsum.photos/800/400?random=34',
    title: 'Xu hướng du lịch bền vững đang phát triển tại Việt Nam',
    excerpt: 'Du lịch xanh và bền vững đang trở thành xu hướng lớn, thu hút nhiều du khách có ý thức về môi trường.',
    date: '22/07/2023',
    category: 'Xu hướng',
    url: '/news/5',
    author: 'Hoàng Thị Mai',
    readTime: '5 phút đọc'
  }
];

// Get categories from news items
const categories = ['Tất cả', ...Array.from(new Set(newsItems.map(item => item.category)))];

// News category badge with dynamic colors
const NewsCategoryBadge = ({ category }: { category: string }) => {
  const colorMap: Record<string, string> = {
    'Tin tức': 'bg-blue-600',
    'Du lịch': 'bg-green-600',
    'Hướng dẫn': 'bg-purple-600',
    'Cẩm nang': 'bg-orange-600',
    'Xu hướng': 'bg-pink-600',
    'Khuyến mãi': 'bg-red-600'
  };
  
  return (
    <span className={`${colorMap[category] || 'bg-blue-600'} text-white px-3 py-1.5 text-sm font-medium rounded-md shadow-sm`}>
      {category}
    </span>
  );
};

const FeaturedNewsArticle = ({ news }: { news: typeof newsItems[0] }) => {
  return (
    <div className="relative rounded-2xl overflow-hidden shadow-xl h-[500px] group">
      <Image 
        src={news.image}
        alt={news.title}
        fill
        className="object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent"></div>
      
      <div className="absolute top-4 left-4 z-10">
        <NewsCategoryBadge category={news.category} />
      </div>
      
      <div className="absolute bottom-0 left-0 p-8 w-full">
        <div className="flex items-center space-x-2 text-white/80 mb-3 text-sm">
          <CalendarIcon className="h-4 w-4" />
          <span>{news.date}</span>
          <span>•</span>
          <ClockIcon className="h-4 w-4" />
          <span>{news.readTime}</span>
        </div>
        
        <h3 className="text-2xl font-bold text-white mb-4">
          <a href={news.url} className="hover:underline">{news.title}</a>
        </h3>
        
        <p className="text-white/90 mb-6 line-clamp-3">{news.excerpt}</p>
        
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-2 text-white/80 text-sm">
            <UserIcon className="h-4 w-4" />
            <span>{news.author}</span>
          </div>
          
          <Button 
            variant="primary" 
            href={news.url}
            className="bg-blue-500 hover:bg-blue-600 text-sm py-2"
          >
            Đọc tiếp
          </Button>
        </div>
      </div>
    </div>
  );
};

const NewsCard = ({ news }: { news: typeof newsItems[0] }) => {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-md transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      <div className="relative h-48">
        <Image 
          src={news.image} 
          alt={news.title}
          fill
          className="object-cover"
        />
        <div className="absolute top-3 left-3">
          <NewsCategoryBadge category={news.category} />
        </div>
      </div>
      
      <div className="p-5">
        <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
          <div className="flex items-center gap-1">
            <CalendarIcon className="h-3.5 w-3.5" />
            <span>{news.date}</span>
          </div>
          <div className="flex items-center gap-1">
            <ClockIcon className="h-3.5 w-3.5" />
            <span>{news.readTime}</span>
          </div>
        </div>
        
        <h3 className="text-lg font-bold mb-2 line-clamp-2 h-14">
          <a href={news.url} className="text-gray-800 hover:text-blue-600 transition-colors">{news.title}</a>
        </h3>
        
        <p className="text-sm text-gray-600 mb-4 line-clamp-3 h-[4.5rem]">{news.excerpt}</p>
        
        <div className="flex justify-between items-center pt-3 border-t border-gray-100">
          <span className="text-xs text-gray-500">Bởi {news.author}</span>
          <a 
            href={news.url}
            className="flex items-center gap-1 text-blue-600 text-sm font-medium hover:text-blue-800"
          >
            Đọc tiếp
            <ChevronRightIcon className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
};

const NewsSection = () => {
  const [activeCategory, setActiveCategory] = useState('Tất cả');
  const featuredNews = newsItems.find(item => item.isFeatured) || newsItems[0];
  
  // Filter news items by category
  const filteredNews = activeCategory === 'Tất cả' 
    ? newsItems.filter(item => item.id !== featuredNews.id)
    : newsItems.filter(item => item.category === activeCategory && item.id !== featuredNews.id);
  
  return (
    <div className="relative bg-gradient-to-b from-blue-50 to-white py-16">
      <div className="absolute top-0 right-0 w-full h-40 bg-blue-500/5 -skew-y-3 transform-gpu"></div>
      
      <section className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
          <div>
            <Subtitle className="text-blue-600 mb-2">Tin tức & Cập nhật</Subtitle>
            <Title variant="h2" className="mb-2">Tin tức du lịch mới nhất</Title>
            <Paragraph className="max-w-2xl text-gray-600">
              Cập nhật những tin tức mới nhất về du lịch, hàng không và những xu hướng du lịch hàng đầu.
            </Paragraph>
          </div>
          
          <div className="mt-6 md:mt-0">
            <Button
              variant="outline"
              href="/news"
              className="border-blue-500 text-blue-600 hover:bg-blue-50"
            >
              Xem tất cả tin tức
            </Button>
          </div>
        </div>
        
        {/* Category filter buttons */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          {categories.map(category => (
            <button
              key={category}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                activeCategory === category 
                  ? 'bg-blue-600 text-white shadow-md' 
                  : 'bg-white text-gray-700 border border-gray-200 hover:bg-blue-50 hover:text-blue-600'
              }`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Featured news article - takes up 5 columns on large screens */}
          <motion.div 
            className="lg:col-span-5"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <FeaturedNewsArticle news={featuredNews} />
          </motion.div>
          
          {/* News grid - takes up 7 columns on large screens */}
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredNews.map((news, index) => (
              <motion.div
                key={news.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <NewsCard news={news} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default NewsSection;
