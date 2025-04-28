import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { FireIcon, CalendarIcon } from '@heroicons/react/24/outline';
import { NewsItem } from '@/types/news';
import { formatDate } from '@/utils/dateUtils';

interface NewsCardProps {
  news: NewsItem;
}

// Extract NewsCategoryBadge as a separate component for reuse
export const NewsCategoryBadge: React.FC<{ 
  category: string; 
  color?: string | null;
}> = ({ category, color }) => (
  <div className="flex items-center">
    <span 
      className={`inline-block px-1.5 py-0.5 rounded-sm text-xs font-medium text-white ${!color ? 'bg-blue-600' : ''}`}
      style={color ? { backgroundColor: color } : {}}
    >
      {category}
    </span>
  </div>
);

const NewsCard: React.FC<NewsCardProps> = ({ news }) => {
  return (
    <Link href={`/${news.slug}`} className="block h-full">
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden h-full flex flex-col group">
        <div className="relative aspect-[16/9] lg:aspect-[16/10]">
          <Image
            src={news.image?.url || '/images/placeholder.jpg'}
            alt={news.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-70"></div>

          <div className="absolute top-3 right-3 z-10">
            {news.isHot && (
              <div className="bg-red-600 text-white px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1 shadow-md">
                <FireIcon className="h-3 w-3" />
                <span>Hot</span>
              </div>
            )}
          </div>

          <div className="absolute bottom-3 left-3">
            <NewsCategoryBadge 
              category={news.category?.name || 'Tin tức'} 
              color={news.category?.color} 
            />
          </div>
        </div>

        <div className="p-3 sm:p-4 flex flex-col flex-grow">
          <h3 className="text-sm sm:text-base md:text-lg font-bold mb-2 line-clamp-2 group-hover:text-blue-700 transition-colors">
            {news.title}
          </h3>

          <p className="text-xs sm:text-sm text-gray-600 mb-3 line-clamp-2 flex-grow">
            {news.excerpt}
          </p>

          <div className="flex items-center justify-between pt-2 border-t border-gray-100 text-xs text-gray-500">
            <div className="flex items-center gap-1">
              <CalendarIcon className="h-3.5 w-3.5" />
              <span>{formatDate(news.publishedAt || news.updatedAt)}</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default NewsCard;
