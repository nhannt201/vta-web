import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { FireIcon, CalendarIcon } from '@heroicons/react/24/outline';
import NewsCard from './NewsCard';
import { NewsCategoryBadge } from './NewsCard';
import { Category, NewsItem } from '@/types/news';
import { formatDate } from '@/utils/dateUtils';

interface NewsByCategorySectionProps {
  category: Category;
  news: NewsItem[];
}

const NewsByCategorySection: React.FC<NewsByCategorySectionProps> = ({
  category,
  news,
}) => {
  // Ensure we have news to display
  if (!news.length) return null;

  // Get featured article and remaining articles
  const featuredArticle = news[0];
  const secondaryArticles = news.slice(1, 7); // Take up to 6 more articles for the grid

  // Get category color or default to blue
  const categoryColor = category.color || '#2563eb'; // Default to blue-600

  return (
    <section className="mb-12">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-800 flex items-center relative pb-2">
          <span
            className="inline-block w-5 h-5 sm:w-6 sm:h-6 rounded-full mr-3"
            style={{ backgroundColor: categoryColor }}
          ></span>
          {category.name}
          <motion.div
            className={`absolute bottom-0 left-0 h-1 rounded-full ${
              !category.color
                ? 'bg-gradient-to-r from-blue-500 to-blue-600'
                : ''
            }`}
            style={
              category.color
                ? {
                    background: `linear-gradient(to right, ${categoryColor}, ${categoryColor})`,
                  }
                : {}
            }
            initial={{ width: 0 }}
            animate={{ width: '100%' }}
            transition={{ duration: 0.5 }}
          />
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6">
        {/* Featured article - 5 columns on large screens */}
        <div className="lg:col-span-5 relative">
          <Link href={`/${featuredArticle.slug}`} className="block h-full">
            <div className="bg-white rounded-xl shadow-sm overflow-hidden h-full border border-gray-100 flex flex-col group">
              <div className="relative h-64 sm:h-72 md:h-80 lg:h-96">
                <Image
                  src={featuredArticle.image?.url || '/images/placeholder.jpg'}
                  alt={featuredArticle.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 42vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent"></div>

                {featuredArticle.isHot && (
                  <div className="absolute top-3 right-3 bg-red-600 text-white px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1 shadow-md">
                    <FireIcon className="h-3 w-3" />
                    <span>Hot</span>
                  </div>
                )}

                <div className="absolute bottom-3 left-3">
                  <div className="flex items-center text-white/90 text-xs gap-3">
                    {/* Fix: Pass the color from category to badge */}
                    <NewsCategoryBadge
                      category={featuredArticle.category?.name || 'Tin tức'}
                      color={featuredArticle.category?.color}
                    />
                    <div className="flex items-center gap-1">
                      <CalendarIcon className="h-3.5 w-3.5" />
                      <span>
                        {formatDate(
                          featuredArticle.publishedAt ||
                            featuredArticle.updatedAt,
                        )}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 md:p-5 flex flex-col flex-grow">
                <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-3 line-clamp-2 group-hover:text-blue-700 transition-colors">
                  {featuredArticle.title}
                </h3>

                <p className="text-sm text-gray-600 mb-3 line-clamp-3 flex-grow">
                  {featuredArticle.excerpt}
                </p>
              </div>
            </div>
          </Link>
        </div>

        {/* Secondary articles grid - 7 columns on large screens */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {secondaryArticles.map(article => (
            <NewsCard key={article.id} news={article} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewsByCategorySection;
