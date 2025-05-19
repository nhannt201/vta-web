'use client';
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { NewsItem, Category } from '@/types/news';
import { formatDate } from '@/utils/dateUtils';
import {
  NewspaperIcon,
  TagIcon,
  ClockIcon
} from '@heroicons/react/24/outline';

interface RelatedArticlesSidebarProps {
  articles: NewsItem[];
  recentArticles?: NewsItem[];
  categories?: Category[];
}

const RelatedArticlesSidebar: React.FC<RelatedArticlesSidebarProps> = ({
  recentArticles = [],
  categories = [],
}) => {

  // Helper function to check if image URL is valid and has thumbnail
  const hasValidThumbnail = (item: NewsItem) => {
    return (
      item.image &&
      item.image.formats &&
      item.image.formats.thumbnail &&
      item.image.formats.thumbnail.url
    );
  };

  // Helper function to check if image URL is valid
  const hasValidImage = (item: NewsItem) => {
    return item.image && item.image.url && item.image.url.trim() !== '';
  };

  // Get the appropriate image URL - prefer thumbnail, fallback to original
  const getImageUrl = (item: NewsItem) => {
    if (hasValidThumbnail(item)) {
      return item.image!.formats!.thumbnail!.url;
    } else if (hasValidImage(item)) {
      return item.image!.url;
    }
    return null;
  };

  return (
    <div className="space-y-6">
      {/* Related Articles */}
      <div className="bg-white rounded-2xl shadow-md overflow-hidden p-4 sm:p-5 md:p-6 z-10 relative border border-gray-100">
        {/* Recent Articles Header */}
        <div className="border-b border-gray-200 pb-3 mb-4">
          <div className="flex items-center">
            <div className="text-base sm:text-lg font-semibold text-gray-900">Bài viết gần đây</div>
          </div>
        </div>

        <div className="space-y-4">
          {/* Recent Articles */}
          {recentArticles && recentArticles.length > 0 ? (
            <div className="space-y-3">
              {recentArticles.slice(0, 3).map(item => {
                const imageUrl = getImageUrl(item);

                return (
                  <Link
                    key={item.id}
                    href={`/${item.slug}`}
                    className="flex items-start hover:bg-gray-50 rounded-lg transition-colors p-2 cursor-pointer"
                  >
                    {/* Thumbnail */}
                    <div className="flex-shrink-0 w-16 h-16 sm:w-20 sm:h-20 rounded overflow-hidden relative bg-gray-100 mr-3">
                      {imageUrl ? (
                        <Image
                          src={imageUrl}
                          alt={item.title}
                          fill
                          sizes="(max-width: 640px) 64px, 80px"
                          className="object-cover"
                          loading="lazy"
                        />
                      ) : (
                        <div className="flex items-center justify-center h-full w-full">
                          <NewspaperIcon className="h-5 w-5 sm:h-6 sm:w-6 text-gray-400" />
                        </div>
                      )}
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm sm:text-base font-medium text-gray-900 line-clamp-2 mb-1">
                        {item.title}
                      </h3>
                      <div className="flex items-center text-xs text-gray-500">
                        <span className="flex items-center">
                          <ClockIcon className="w-3 h-3 mr-0.5 flex-shrink-0" />
                          {formatDate(item.publishedAt || item.createdAt)}
                        </span>
                      </div>
                    </div>
                  </Link>
                );
              })}
              <Link
                href="/tin-tuc"
                className="block w-full text-center text-sm text-blue-600 hover:text-blue-800 py-2 border border-blue-200 rounded-md hover:bg-blue-50 transition-colors mt-3 cursor-pointer"
              >
                Xem tất cả tin tức
              </Link>
            </div>
          ) : (
            <div className="py-4 text-center text-gray-500">
              <NewspaperIcon className="h-8 w-8 sm:h-10 sm:w-10 mx-auto mb-2 text-gray-300" />
              <p className="text-sm">Không có bài viết gần đây</p>
            </div>
          )}

          {/* Categories Section */}
          {categories && categories.length > 0 && (
            <div className="mt-6 pt-4 border-t border-gray-200">
              <div className="flex items-center mb-3">
                <TagIcon className="h-4 w-4 sm:h-5 sm:w-5 mr-2 text-blue-600 flex-shrink-0" />
                <div className="text-base sm:text-lg font-semibold text-gray-900">Danh mục</div>
              </div>

              <ul className="space-y-1.5">
                {categories.map(category => (
                  <li key={category.id}>
                    <Link
                      href={`/tin-tuc?category=${category.slug}`}
                      className="flex items-center justify-between py-1.5 px-3 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
                    >
                      <span
                        className={`text-sm font-medium ${!category.color ? 'text-blue-700' : ''}`}
                        style={category.color ? { color: category.color } : {}}
                      >
                        {category.name}
                      </span>
                      <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full">
                        {category.news_articles?.count || 0} bài viết
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RelatedArticlesSidebar;
