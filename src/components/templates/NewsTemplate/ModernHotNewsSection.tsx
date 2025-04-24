import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FireIcon, CalendarIcon, EyeIcon } from '@heroicons/react/24/outline';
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

  // Get featured article and remaining articles
  const featuredArticle = hotNews[0];
  const secondaryArticles = hotNews.slice(1, 5); // Take up to 4 more articles

  return (
    <div className="mt-6 mb-12">
      <div className="flex items-center mb-6">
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

      {/* Main grid layout - modifying for tablet support */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-8 lg:grid-cols-12 gap-5">
        {/* Featured Article - adjusted for tablet layout */}
        <div className="sm:col-span-2 md:col-span-8 lg:col-span-7 relative h-full">
          <Link
            href={`/tin-tuc/${featuredArticle.slug}`}
            className="block h-full"
          >
            <div className="relative h-full rounded-xl shadow-md overflow-hidden bg-white flex flex-col group">
              <div className="relative aspect-[16/9] md:aspect-video lg:aspect-[16/8]">
                <Image
                  src={featuredArticle.image?.url || '/images/placeholder.jpg'}
                  alt={featuredArticle.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 768px) 100vw, (max-width: 1024px) 65vw, 50vw"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-75"></div>

                <div className="absolute top-3 right-3 bg-red-600 text-white px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1 shadow-md">
                  <FireIcon className="h-3 w-3" />
                  <span>Hot</span>
                </div>

                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center text-white/90 text-xs mb-2 gap-4">
                    <NewsCategoryBadge category={featuredArticle.category?.name || 'Tin tức'} />
                    <div className="flex items-center gap-1">
                      <CalendarIcon className="h-3.5 w-3.5" />
                      <span>{formatDate(featuredArticle.publishedAt || featuredArticle.updatedAt)}</span>
                    </div>
                    {/* <div className="flex items-center gap-1">
                      <EyeIcon className="h-3.5 w-3.5" />
                      <span>
                        {Math.floor(Math.random() * 1000)} lượt xem
                      </span>
                    </div> */}
                  </div>
                </div>
              </div>

              <div className="p-4 md:p-5 flex flex-col flex-grow">
                <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-3 line-clamp-2 group-hover:text-blue-700 transition-colors">
                  {featuredArticle.title}
                </h3>

                <p className="text-gray-600 text-sm md:text-base line-clamp-3 mb-4 flex-grow">
                  {featuredArticle.excerpt}
                </p>
              </div>
            </div>
          </Link>
        </div>

        {/* Secondary Articles - reordering for tablet */}
        <div className="sm:col-span-2 md:col-span-8 lg:col-span-5">
          {/* Tablet-specific layout: horizontal layout on tablet, grid on desktop */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-2 gap-4 h-full">
            {secondaryArticles.slice(0, 4).map(article => (
              <Link
                key={article.id}
                href={`/tin-tuc/${article.slug}`}
                className="block h-full md:col-span-2 lg:col-span-1"
              >
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col h-full group">
                  <div className="relative h-18 sm:h-24 md:h-32 lg:h-30 xl:h-42">
                    <Image
                      src={article.image?.url || '/images/placeholder.jpg'}
                      alt={article.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 25vw, 20vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-60"></div>

                    {article.isHot && (
                      <div className="absolute top-2 right-2 bg-red-600 text-white px-1.5 py-0.5 rounded-sm text-[10px] font-medium flex items-center gap-0.5">
                        <FireIcon className="h-2 w-2" />
                        <span>Hot</span>
                      </div>
                    )}

                    <div className="absolute bottom-2 left-2">
                      <NewsCategoryBadge category={article.category?.name || 'Tin tức'} />
                    </div>
                  </div>

                  <div className="p-3 flex flex-col flex-grow">
                    <h4 className="font-bold text-gray-800 mb-auto line-clamp-2 text-sm group-hover:text-blue-700 transition-colors">
                      {article.title}
                    </h4>

                    <div className="flex items-center justify-between text-gray-500 text-xs mt-3 pt-2 border-t border-gray-100">
                      <span>{formatDate(article.publishedAt || article.updatedAt)}</span>
                      {/* <div className="flex items-center">
                        <EyeIcon className="h-3 w-3 mr-1" />
                        <span>{Math.floor(Math.random() * 1000)}</span>
                      </div> */}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModernHotNewsSection;
