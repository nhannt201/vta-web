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
  // Function to estimate read time (roughly 200 words per minute)
  const getReadTime = (content: string) => {
    const words = content.split(/\s+/).length;
    const minutes = Math.ceil(words / 200);
    return `${minutes} phút đọc`;
  };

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

  // Helper to get aspect ratio based on image dimensions
  const getAspectRatio = (item: NewsItem) => {
    if (
      hasValidThumbnail(item) &&
      item.image!.formats!.thumbnail!.width &&
      item.image!.formats!.thumbnail!.height
    ) {
      const thumbnail = item.image!.formats!.thumbnail!;
      return `${thumbnail.width} / ${thumbnail.height}`;
    } else if (hasValidImage(item) && item.image!.width && item.image!.height) {
      return `${item.image!.width} / ${item.image!.height}`;
    }

    // Default square aspect ratio if dimensions are not available
    return '1 / 1';
  };

  return (
    <div className="bg-white rounded-lg sm:rounded-xl shadow-sm overflow-hidden z-10 relative border border-gray-200">
      <div className="p-4">
        <div className="text-base font-semibold mb-3 text-gray-800">
          Bài viết cùng chuyên mục
        </div>

        {/* Mobile view: Horizontal layout with larger images */}
        <div className="lg:hidden space-y-4">
          {articles.map(item => {
            const imageUrl = getImageUrl(item);

            return (
              <div key={item.id} className="flex items-start gap-3">
                <div
                  className="relative w-24 flex-shrink-0 rounded-md overflow-hidden bg-gray-100"
                  style={{
                    aspectRatio: getAspectRatio(item),
                    maxHeight: '80px',
                  }}
                >
                  {imageUrl ? (
                    <Image
                      src={imageUrl}
                      alt={item.title}
                      fill
                      sizes="96px"
                      className="object-cover"
                      loading="lazy"
                    />
                  ) : (
                    <div className="flex items-center justify-center h-full w-full">
                      <NewspaperIcon className="h-8 w-8 text-gray-400" />
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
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
                    <span className="text-xs text-gray-500">
                      {getReadTime(item.content)}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Desktop view: Horizontal layout with larger images */}
        <div className="hidden lg:block space-y-4">
          {articles.map(item => {
            const imageUrl = getImageUrl(item);

            return (
              <div key={item.id} className="flex items-start gap-3">
                <div
                  className="relative w-20 flex-shrink-0 rounded-md overflow-hidden bg-gray-100"
                  style={{
                    aspectRatio: getAspectRatio(item),
                    maxHeight: '70px',
                  }}
                >
                  {imageUrl ? (
                    <Image
                      src={imageUrl}
                      alt={item.title}
                      fill
                      sizes="80px"
                      className="object-cover"
                      loading="lazy"
                    />
                  ) : (
                    <div className="flex items-center justify-center h-full w-full">
                      <NewspaperIcon className="h-6 w-6 text-gray-400" />
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <Link
                    href={`/${item.slug}`}
                    className="text-xs font-medium text-gray-900 hover:text-blue-600 line-clamp-2 block"
                  >
                    {item.title}
                  </Link>
                  <div className="flex items-center gap-1 mt-1">
                    <span className="text-xs text-gray-500">
                      {formatDate(item.publishedAt || item.createdAt)}
                    </span>
                    <span className="text-xs text-gray-500">•</span>
                    <span className="text-xs text-gray-500">
                      {getReadTime(item.content)}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default RelatedArticlesSidebar;
