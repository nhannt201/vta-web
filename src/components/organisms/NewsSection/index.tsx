import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import {
  CalendarIcon,
  ClockIcon,
  ChevronRightIcon,
} from '@heroicons/react/24/outline';
import { Title, Subtitle, Paragraph } from '../../atoms/Typography';
import Button from '../../atoms/Button';
import { NewsItem, CategoryWithNews } from '@/types/news';
import { format } from 'date-fns';
import { vi } from 'date-fns/locale';

const NewsCard = ({ news }: { news: NewsItem }) => {
  // Tính toán thời gian đọc dựa trên độ dài của nội dung
  const calculateReadTime = (content: string) => {
    // Trung bình người đọc đọc khoảng 200 từ/phút
    const wordsPerMinute = 200;
    const wordCount = content.split(/\s+/).length;
    const readTimeMinutes = Math.max(1, Math.ceil(wordCount / wordsPerMinute));
    return `${readTimeMinutes} phút đọc`;
  };

  // Format ngày từ định dạng ISO sang dd/MM/yyyy
  const formatDate = (dateString: string | null) => {
    if (!dateString) return '';
    return format(new Date(dateString), 'dd/MM/yyyy', { locale: vi });
  };

  // Lấy URL hình ảnh, sử dụng hình ảnh mặc định nếu không có
  const imageUrl = news.image?.url || 'https://picsum.photos/800/400?random=1';

  // Lấy tên danh mục và màu danh mục
  const categoryName = news.category?.name || 'Tin tức';
  const categoryColor = news.category?.color || '#2563eb'; // Default to blue-600 if no color

  // Tạo URL cho bài viết
  const articleUrl = `/${news.slug}`;

  // Tính toán thời gian đọc
  const readTime = calculateReadTime(news.content);

  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-md transition-all duration-300 hover:shadow-lg hover:-translate-y-1 h-full flex flex-col">
      <div className="relative h-48">
        <Image
          src={imageUrl}
          alt={news.title}
          fill
          className="object-cover"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
        <div className="absolute top-3 left-3">
          <span
            className="text-white px-3 py-1.5 text-sm font-medium rounded-md shadow-sm"
            style={{ backgroundColor: categoryColor }}
          >
            {categoryName}
          </span>
        </div>
      </div>

      <div className="p-5 flex flex-col flex-grow">
        <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
          <div className="flex items-center gap-1">
            <CalendarIcon className="h-3.5 w-3.5" />
            <span>{formatDate(news.publishedAt || news.createdAt)}</span>
          </div>
          <div className="flex items-center gap-1">
            <ClockIcon className="h-3.5 w-3.5" />
            <span>{readTime}</span>
          </div>
        </div>

        <h3 className="text-lg font-bold mb-2 line-clamp-2 min-h-[3.5rem]">
          <Link
            href={articleUrl}
            className="text-gray-800 hover:text-blue-600 transition-colors block"
            prefetch
          >
            {news.title}
          </Link>
        </h3>

        <p className="text-sm text-gray-600 mb-4 line-clamp-2 h-[2.5rem]">
          {news.excerpt}
        </p>

        <div className="flex justify-between items-center pt-3 border-t border-gray-100 mt-auto">
          <span className="text-xs text-gray-500">
            {news.createdByUser?.fullName
              ? `${news.createdByUser?.fullName}`
              : 'Vietnam Tickets'}
          </span>
          <Link
            href={articleUrl}
            className="flex items-center gap-1 text-blue-600 text-sm font-medium hover:text-blue-800"
            prefetch
          >
            Đọc tiếp
            <ChevronRightIcon className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};

interface NewsSectionProps {
  newsData?: {
    categories: CategoryWithNews[];
    hotNews: NewsItem[];
  } | null;
}

const NewsSection = ({ newsData: propNewsData }: NewsSectionProps) => {
  // State để lưu trữ dữ liệu tin tức từ API
  const [newsData, setNewsData] = useState<{
    categories: CategoryWithNews[];
    hotNews: NewsItem[];
  } | null>(propNewsData || null);

  const [loading, setLoading] = useState(!propNewsData);
  const [activeCategory, setActiveCategory] = useState('Tất cả');
  const [filteredNews, setFilteredNews] = useState<NewsItem[]>([]);

  // Cập nhật state khi props thay đổi
  useEffect(() => {
    if (propNewsData) {
      setNewsData(propNewsData);
      // Set initial filtered news to all news
      const allNews: NewsItem[] = [];
      propNewsData.categories.forEach(cat => {
        allNews.push(...cat.articles);
      });
      const sortedNews = allNews.sort((a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
      setFilteredNews(sortedNews.slice(0, 4));
      setLoading(false);
    }
  }, [propNewsData]);

  // Lọc tin tức khi danh mục được chọn thay đổi
  useEffect(() => {
    if (!newsData) return;

    if (activeCategory === 'Tất cả') {
      // Nếu người dùng chọn "Tất cả", hiển thị tất cả tin tức từ các danh mục
      const allNews: NewsItem[] = [];
      newsData.categories.forEach(cat => {
        allNews.push(...cat.articles);
      });
      // Sắp xếp theo ngày tạo mới nhất và lấy 4 bài đầu
      const sortedNews = allNews.sort((a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
      setFilteredNews(sortedNews.slice(0, 4));
    } else {
      // Nếu chọn danh mục cụ thể, tìm danh mục đó trong dữ liệu
      const categoryData = newsData.categories.find(
        cat => cat.category.name === activeCategory,
      );

      if (categoryData && categoryData.articles.length > 0) {
        setFilteredNews(categoryData.articles.slice(0, 4));
      } else {
        setFilteredNews([]);
      }
    }
  }, [activeCategory, newsData]);

  // Tạo danh sách các danh mục từ dữ liệu API với thông tin màu sắc
  const allCategories = [
    { name: 'Tất cả', color: '#2563eb' }, // Blue color for all news
    ...(newsData?.categories.map(cat => ({
      name: cat.category.name,
      color: cat.category.color || '#2563eb', // Default to blue if no color
    })) || []),
  ];

  // Current active category color
  const activeColor =
    activeCategory === 'Tất cả'
      ? '#2563eb' // Blue for all news
      : allCategories.find(cat => cat.name === activeCategory)?.color ||
      '#2563eb';

  // Hiển thị trạng thái loading hoặc có lỗi
  if (loading) {
    return <div className="py-16 text-center">Đang tải dữ liệu tin tức...</div>;
  }

  if (!newsData) {
    return (
      <div className="py-16 text-center">Không thể tải dữ liệu tin tức.</div>
    );
  }

  return (
    <div className="relative bg-gradient-to-b from-blue-50 to-white py-16">
      <div
        className="absolute top-0 right-0 w-full h-40 -skew-y-3 transform-gpu"
        style={{ backgroundColor: `${activeColor}10` }} // Use active color with 10% opacity
      ></div>

      <section className="container px-4 md:px-8 lg:px-12 xl:px-16 max-w-screen-xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
          <div>
            <Subtitle className="text-blue-600 mb-2">
              Tin tức & Cập nhật
            </Subtitle>
            <Title variant="h2" className="mb-2">
              Tin tức du lịch mới nhất
            </Title>
            <Paragraph className="max-w-2xl text-gray-600">
              Cập nhật những tin tức mới nhất về du lịch, hàng không và những xu
              hướng du lịch hàng đầu.
            </Paragraph>
          </div>

          <div className="mt-6 md:mt-0">
            <Button
              variant="outline"
              href="/tin-tuc"
              className="border-blue-500 text-blue-600 hover:bg-blue-50"
            >
              Xem tất cả tin tức
            </Button>
          </div>
        </div>

        {/* Category filter buttons */}
        <div className="flex overflow-x-auto pb-3 px-1 -mx-1 mb-6 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent">
          <div className="flex flex-nowrap gap-2 min-w-full px-1">
            {allCategories.map(category => (
              <button
                key={category.name}
                className={`cursor-pointer px-4 py-2 rounded-full text-sm font-medium transition-colors flex-shrink-0 ${activeCategory === category.name
                  ? 'text-white shadow-md'
                  : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
                  }`}
                style={
                  activeCategory === category.name
                    ? { backgroundColor: category.color }
                    : ({
                      borderColor: '#e5e7eb', // Default gray-200
                      '--hover-bg-color': `${category.color}10`,
                      '--hover-text-color': category.color,
                    } as React.CSSProperties)
                }
                onClick={() => setActiveCategory(category.name)}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        {/* News grid in a single row with max 4 items */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredNews.length > 0 ? (
            filteredNews.map((news, index) => (
              <motion.div
                key={news.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <NewsCard news={news} />
              </motion.div>
            ))
          ) : (
            <div className="col-span-4 py-8 text-center text-gray-500">
              Không có tin tức nào trong danh mục này.
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default NewsSection;
