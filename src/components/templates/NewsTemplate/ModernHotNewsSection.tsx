import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FireIcon, CalendarIcon } from '@heroicons/react/24/outline';
import { NewsCategoryBadge } from './NewsCard';
import { NewsItem } from '@/types/news';
import { formatDate } from '@/utils/dateUtils';

interface ModernHotNewsSectionProps {
  hotNews: NewsItem[];
}

const ModernHotNewsSection: React.FC<ModernHotNewsSectionProps> = ({
  hotNews,
}) => {
  if (!hotNews.length) return null;

  // Only display the first 4 news items
  const displayedNews = hotNews.slice(0, 4);
  const hasMoreNews = hotNews.length > 4;

  return (
    <div className="mt-6 mb-12">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <motion.div
            initial={{ scale: 1 }}
            animate={{ scale: [1, 1.15, 1] }}
            transition={{
              repeat: Infinity,
              repeatType: 'reverse',
              duration: 2.5,
            }}
            className="mr-3"
          >
            <FireIcon className="h-6 w-6 sm:h-7 sm:w-7 text-red-600" />
          </motion.div>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 relative pb-2">
            Tin Nổi Bật
            <motion.div
              className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-red-500 to-orange-500 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: '100%' }}
              transition={{ duration: 0.5 }}
            />
          </h2>
        </div>

        {/* Changed to a Link component that goes to search page with "hot" query */}
        {hasMoreNews && (
          <Link
            href="/tim-kiem?q=hot"
            className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center gap-1 transition-colors duration-200"
          >
            Xem thêm
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
          </Link>
        )}
      </div>

      {/* Grid layout for hot news */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {displayedNews.map(news => (
          <Link key={news.id} href={`/${news.slug}`} className="block h-full" prefetch>
            <div className="bg-white rounded-2xl shadow-md overflow-hidden flex flex-col h-full group hover:shadow-lg transition-shadow duration-300">
              <div className="relative aspect-[4/3]">
                <Image
                  src={news.image?.url || '/images/placeholder.jpg'}
                  alt={news.title}
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent"></div>

                {news.isHot && (
                  <div className="absolute top-3 right-3 bg-red-600 text-white px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1 shadow-md">
                    <FireIcon className="h-3 w-3" />
                    <span>Hot</span>
                  </div>
                )}

                <div className="absolute bottom-3 left-3">
                  <div className="flex items-center text-white/90 text-xs gap-3">
                    <NewsCategoryBadge
                      category={news.category?.name || 'Tin tức'}
                      color={news.category?.color}
                    />
                    <div className="flex items-center gap-1">
                      <CalendarIcon className="h-3.5 w-3.5" />
                      <span>
                        {formatDate(news.publishedAt || news.updatedAt)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 flex flex-col flex-grow">
                <h3 className="text-sm sm:text-base font-bold text-gray-800 mb-2 line-clamp-2 group-hover:text-blue-700 transition-colors min-h-[2.5rem] sm:min-h-[3rem] flex items-start">
                  {news.title}
                </h3>

                <p className="text-xs sm:text-sm text-gray-600 mb-3 line-clamp-3 flex-grow min-h-[3em] sm:min-h-[4.5em]">
                  {news.excerpt}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default ModernHotNewsSection;
