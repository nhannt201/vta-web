import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import NewsCard from './NewsCard';
import { Category, NewsItem } from '@/types/news';

interface NewsByCategorySectionProps {
  category: Category;
  news: NewsItem[];
}

const NewsByCategorySection: React.FC<NewsByCategorySectionProps> = ({
  category,
  news,
}) => {
  // Get category color or default to blue
  const categoryColor = category.color || '#2563eb'; // Default to blue-600

  // Define how many articles to display in the grid
  const displayedArticlesCount = 8; // We display up to 8 articles in the grid
  const hasMoreArticles = news.length >= displayedArticlesCount;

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
            className={`absolute bottom-0 left-0 h-1 rounded-full ${!category.color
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
            transition={{ duration: 0.5 }} />
        </h2>

        {hasMoreArticles && (
          <Link
            href={`/tim-kiem?q=${category.name}`}
            prefetch
            className="text-blue-600 hover:text-blue-800 flex items-center gap-1 text-sm font-medium transition-colors"
          >
            <span>Xem thêm</span>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
            </svg>
          </Link>
        )}
      </div>      <div className="grid grid-cols-1 gap-6">
        {/* Display message when no articles in category */}
        {!news.length ? (
          <div className="bg-gray-50 rounded-lg p-8 text-center border border-gray-100 animate-fadeIn">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-12 w-12 mx-auto text-gray-400 mb-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              style={{ color: `${categoryColor}40` }} // Using the category color with transparency
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"
              />
            </svg>
            <h3 className="text-lg font-medium text-gray-700 mb-2">Chưa có bài viết</h3>
            <p className="text-gray-500 max-w-md mx-auto mb-4">
              Hiện tại chưa có bài viết nào trong danh mục <span className="font-medium" style={{ color: categoryColor }}>{category.name}</span>.
              Chúng tôi sẽ cập nhật nội dung mới sớm.
            </p>

          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {news.slice(0, displayedArticlesCount).map(article => (
              <NewsCard key={article.id} news={article} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default NewsByCategorySection;
