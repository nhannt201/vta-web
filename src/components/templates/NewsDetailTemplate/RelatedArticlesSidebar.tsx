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
      <div className="relative overflow-hidden h-20 bg-gradient-to-r from-blue-700 via-blue-600 to-blue-500">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#fff_1px,transparent_1px)]" style={{backgroundSize: '8px 8px'}}></div>
        <div className="p-4 sm:p-5 relative z-10">
          <div className="text-base sm:text-lg font-semibold text-white flex items-center">
            <NewspaperIcon className="h-5 w-5 mr-2 text-white" />
            Bài viết cùng chuyên mục
          </div>
        </div>
      </div>
      
      <div className="p-4 sm:p-5">

        {/* Mobile view: Horizontal layout with larger images */}
        <div className="lg:hidden divide-y divide-gray-100">
          {articles.map(item => {
            const imageUrl = getImageUrl(item) || 'https://picsum.photos/id/' + (Math.floor(Math.random() * 100) + 1) + '/200/200';

            return (
              <div key={item.id} className="flex items-start gap-3 sm:gap-4 py-3 first:pt-0 last:pb-0">
                <div
                  className="relative w-20 h-20 sm:w-24 sm:h-24 flex-shrink-0 rounded-md overflow-hidden bg-gray-100"
                >
                >
                  {imageUrl ? (
                    <Image
                      src={imageUrl}
                      alt={item.title}
                      fill
                      sizes="(max-width: 640px) 80px, 96px"
                      className="object-cover hover:scale-110 transition-transform duration-300"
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
                    className="text-sm sm:text-base font-medium text-gray-900 hover:text-blue-600 line-clamp-2 block"
                  >
                    {item.title}
                  </Link>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-xs text-gray-500 flex items-center">
                      <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                      </svg>
                      {formatDate(item.publishedAt || item.createdAt)}
                    </span>
                    <span className="text-xs text-gray-500">•</span>
                    <span className="text-xs text-gray-500 flex items-center">
                      <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                      </svg>
                      {getReadTime(item.content)}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Desktop view: Horizontal layout with larger images */}
        <div className="hidden lg:block divide-y divide-gray-100">
          {articles.map(item => {
            const imageUrl = getImageUrl(item) || 'https://picsum.photos/id/' + (Math.floor(Math.random() * 100) + 1) + '/200/200';

            return (
              <div key={item.id} className="flex items-start gap-3 py-3 first:pt-0 last:pb-0 group">
                <div className="relative w-16 h-16 flex-shrink-0 rounded-md overflow-hidden bg-gray-100">
                  {imageUrl ? (
                    <Image
                      src={imageUrl}
                      alt={item.title}
                      fill
                      sizes="64px"
                      className="object-cover group-hover:scale-110 transition-transform duration-300"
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
                    className="text-sm font-medium text-gray-900 hover:text-blue-600 line-clamp-2 block group-hover:underline"
                  >
                    {item.title}
                  </Link>
                  <div className="flex items-center gap-1 mt-1.5">
                    <span className="text-xs text-gray-500 flex items-center">
                      <svg className="w-3 h-3 mr-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                      </svg>
                      {formatDate(item.publishedAt || item.createdAt)}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      
      {articles.length > 3 && (
        <div className="px-4 sm:px-5 pb-4 sm:pb-5">
          <Link href={`/tin-tuc/${articles[0]?.category?.slug || ''}`} 
                className="block w-full text-center text-sm text-blue-600 hover:text-blue-800 py-2 border border-blue-200 rounded-md hover:bg-blue-50 transition-colors">
            Xem thêm bài viết
          </Link>
        </div>
      )}
    </div>
  );
};

export default RelatedArticlesSidebar;
