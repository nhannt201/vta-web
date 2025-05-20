'use client';
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { NewsItem, Category } from '@/types/news';
import { formatDate } from '@/utils/dateUtils';
import {
  NewspaperIcon,
  TagIcon,
  ClockIcon,
  ArrowRightIcon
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

  // Get the best image format based on target dimensions and available formats
  const getBestImageUrl = (item: NewsItem, targetWidth: number) => {
    // If no image available, return null early
    if (!item.image || !item.image.url) {
      return { url: null, blurDataURL: null };
    }

    // Default to original as fallback
    let bestUrl = item.image.url;
    let bestWidth = item.image.width || 1000; // Use a default value if width is null
    let blurDataURL = null;

    // Check if formats exist
    if (item.image.formats) {
      const formats = item.image.formats;

      // Define available formats with their typical dimensions
      const availableFormats = [
        { name: 'thumbnail', size: formats.thumbnail?.width || 100 },
        { name: 'small', size: formats.small?.width || 500 },
        { name: 'medium', size: formats.medium?.width || 750 },
        { name: 'large', size: formats.large?.width || 1000 }
      ];

      // Sort by how close they are to our target size (but not smaller if possible)
      availableFormats.sort((a, b) => {
        // Prefer formats that are larger than or equal to target
        const aIsLargeEnough = a.size >= targetWidth;
        const bIsLargeEnough = b.size >= targetWidth;

        if (aIsLargeEnough && !bIsLargeEnough) return -1;
        if (!aIsLargeEnough && bIsLargeEnough) return 1;

        // If both are large enough or both are too small, take the one closest to target
        return Math.abs(a.size - targetWidth) - Math.abs(b.size - targetWidth);
      });

      // Use the best format that's available
      for (const format of availableFormats) {
        const formatObj = formats[format.name as keyof typeof formats];
        if (formatObj && formatObj.url) {
          bestUrl = formatObj.url;
          bestWidth = formatObj.width;

          // If this is thumbnail, we can also use it as blur placeholder
          if (format.name === 'thumbnail') {
            blurDataURL = formatObj.url;
          }

          break;
        }
      }
    }

    return { url: bestUrl, blurDataURL };
  };

  // Helper function to determine text color based on background color
  const getTextColorForBg = (bgColor: string | null): string => {
    if (!bgColor) return 'text-white';

    // Convert hex to RGB to determine brightness
    let hex = bgColor.replace('#', '');
    if (hex.length === 3) {
      hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2];
    }

    const r = parseInt(hex.substring(0, 2), 16);
    const g = parseInt(hex.substring(2, 4), 16);
    const b = parseInt(hex.substring(4, 6), 16);

    // Calculate perceived brightness using the formula
    // (299*R + 587*G + 114*B) / 1000
    const brightness = (r * 299 + g * 587 + b * 114) / 1000;

    // Return white text for dark backgrounds, dark text for light backgrounds
    return brightness > 128 ? 'text-gray-900' : 'text-white';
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
                // Get best image for card background (use 400px for better quality)
                const { url: imageUrl, blurDataURL } = getBestImageUrl(item, 400);

                // Get category color or default
                const categoryColor = item.category?.color || '#3B82F6'; // default to blue if no color
                const textColor = getTextColorForBg(categoryColor);

                return (
                  <Link
                    key={item.id}
                    href={`/${item.slug}`}
                    className="group block relative h-40 sm:h-44 md:h-48 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all duration-300"
                  >
                    {/* Background Image with Overlay - Reduced opacity */}
                    {imageUrl ? (
                      <>
                        <Image
                          src={imageUrl}
                          alt={item.title}
                          fill
                          sizes="(max-width: 640px) 100vw, 400px"
                          className="object-cover group-hover:scale-105 transition-all duration-500"
                          loading="lazy"
                          placeholder={blurDataURL ? "blur" : "empty"}
                          blurDataURL={blurDataURL || undefined}
                          quality={80}
                        />
                        {/* Gradient overlay with increased opacity */}
                        <div
                          className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent flex flex-col justify-end p-4 sm:p-5 md:p-6 lg:p-8"
                        ></div>
                      </>
                    ) : (
                      <div className="absolute inset-0 bg-gray-700 flex items-center justify-center">
                        <NewspaperIcon className="h-10 w-10 text-gray-300" />
                      </div>
                    )}

                    {/* Category badge - Top left */}
                    {item.category && (
                      <div
                        className={`absolute top-2 left-2 px-2 py-0.5 text-xs font-medium rounded-md shadow-sm ${textColor}`}
                        style={{
                          backgroundColor: categoryColor,
                          boxShadow: '0 1px 2px rgba(0,0,0,0.1), 0 1px 1px rgba(0,0,0,0.06)'
                        }}
                      >
                        {item.category.name}
                      </div>
                    )}

                    {/* Content Overlay - Softer hover color */}
                    <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 text-white">
                      <h3 className="text-sm sm:text-base font-medium line-clamp-2 mb-2 text-white group-hover:text-blue-300 transition-colors duration-300">
                        {item.title}
                      </h3>
                      {/* Add excerpt with line clamp for taller cards */}
                      {item.excerpt && (
                        <p className="text-xs text-gray-200 mb-2 line-clamp-2 hidden sm:block">
                          {item.excerpt}
                        </p>
                      )}
                      <div className="flex items-center text-xs text-gray-200">
                        <span className="flex items-center">
                          <ClockIcon className="w-3 h-3 mr-0.5 flex-shrink-0" />
                          {formatDate(item.publishedAt || item.createdAt)}
                        </span>
                      </div>
                    </div>
                  </Link>
                );
              })}

              {/* Updated "View All" button */}
              <Link
                href="/tin-tuc"
                className="group flex items-center justify-center gap-2 w-full text-center text-sm font-medium text-white py-2.5 px-4 rounded-lg bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 shadow-sm hover:shadow transition-all duration-200 mt-4"
              >
                <span>Xem tất cả tin tức</span>
                <ArrowRightIcon className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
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
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center">
                  <TagIcon className="h-4 w-4 sm:h-5 sm:w-5 mr-2 text-blue-600 flex-shrink-0" />
                  <div className="text-base sm:text-lg font-semibold text-gray-900">Danh mục</div>
                </div>

                {/* Added a "View All Categories" link */}
                <Link
                  href="/danh-muc"
                  className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center gap-1 transition-colors duration-200"
                >
                  Tất cả
                  <ArrowRightIcon className="w-3.5 h-3.5" />
                </Link>
              </div>

              <ul className="space-y-1.5">
                {categories.map(category => {
                  const bgColor = category.color || '#3B82F6';
                  const textColor = getTextColorForBg(bgColor);

                  return (
                    <li key={category.id}>
                      <Link
                        href={`/tin-tuc?category=${category.slug}`}
                        className="group flex items-center justify-between py-1.5 px-3 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
                      >
                        <div
                          className={`text-sm font-medium px-2 py-0.5 rounded ${textColor}`}
                          style={{ backgroundColor: bgColor }}
                        >
                          {category.name}
                        </div>
                        <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full group-hover:bg-gray-200 group-hover:text-blue-500 transition-colors duration-300">
                          {category.news_articles?.count || 0} bài viết
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RelatedArticlesSidebar;
