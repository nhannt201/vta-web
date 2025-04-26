'use client';
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { NewsItem } from '@/types/news';
import { formatDate } from '@/utils/dateUtils';
import { NewspaperIcon } from '@heroicons/react/24/outline';

interface RelatedArticlesSidebarProps {
  articles: NewsItem[];
}

const RelatedArticlesSidebar: React.FC<RelatedArticlesSidebarProps> = ({
  articles,
}) => {
  // Function to get image URL with fallback
  const getImageUrl = (article: NewsItem) => {
    return article.image?.url || null;
  };

  // Function to estimate read time (roughly 200 words per minute)
  const getReadTime = (content: string) => {
    const words = content.split(/\s+/).length;
    const minutes = Math.ceil(words / 200);
    return `${minutes} phút đọc`;
  };

  return (
    <div className="bg-white rounded-lg sm:rounded-xl shadow-sm overflow-hidden z-10 relative border border-gray-200">
      <div className="p-4">
        <h3 className="text-base font-semibold mb-3 text-gray-800">
          Bài viết liên quan
        </h3>

        {/* Mobile view: vertical list */}
        <div className="lg:hidden space-y-4">
          {articles.map(item => (
            <div key={item.id} className="flex items-start gap-3">
              <div className="relative h-16 w-16 rounded-md overflow-hidden flex-shrink-0 bg-gray-100">
                {getImageUrl(item) ? (
                  <Image
                    src={getImageUrl(item)!}
                    alt={item.title}
                    fill
                    sizes="64px"
                    className="object-cover"
                    loading="lazy"
                  />
                ) : (
                  <div className="flex items-center justify-center h-full w-full">
                    <NewspaperIcon className="h-8 w-8 text-gray-400" />
                  </div>
                )}
              </div>
              <div className="flex-1">
                <Link
                  href={`/${item.slug}`}
                  className="text-sm font-medium text-gray-900 hover:text-blue-600 line-clamp-2 block"
                >
                  {item.title}
                </Link>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs text-gray-500">
                    {formatDate(item.publishedAt || item.createdAt)}
                  </span>
                  <span className="text-xs text-gray-500">•</span>
                  <span className="text-xs text-gray-500">{getReadTime(item.content)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop view: vertical list */}
        <div className="hidden lg:block space-y-4">
          {articles.map(item => (
            <div key={item.id} className="flex items-start gap-3">
              <div className="relative h-14 w-14 sm:h-16 sm:w-16 rounded-md overflow-hidden flex-shrink-0 bg-gray-100">
                {getImageUrl(item) ? (
                  <Image
                    src={getImageUrl(item)!}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 56px, 64px"
                    className="object-cover"
                  />
                ) : (
                  <div className="flex items-center justify-center h-full w-full">
                    <NewspaperIcon className="h-8 w-8 text-gray-400" />
                  </div>
                )}
              </div>
              <div>
                <Link
                  href={`/${item.slug}`}
                  className="text-xs sm:text-sm font-medium text-gray-900 hover:text-blue-600 line-clamp-2"
                >
                  {item.title}
                </Link>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs text-gray-500">
                    {formatDate(item.publishedAt || item.createdAt)}
                  </span>
                  <span className="text-xs text-gray-500">•</span>
                  <span className="text-xs text-gray-500">{getReadTime(item.content)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RelatedArticlesSidebar;
