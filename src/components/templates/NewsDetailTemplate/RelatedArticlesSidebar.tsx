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
    <div className="bg-white rounded-lg sm:rounded-xl shadow-sm overflow-hidden z-10 relative border border-gray-200 mb-16">
      <div className="border-b border-gray-200">
        <div className="p-4 sm:p-5 relative z-10">
          <div className="text-xl sm:text-2xl font-semibold text-gray-900">
            Bài viết liên quan
          </div>
        </div>
      </div>
      
      <div className="p-3 sm:p-5">
        {/* Card layout with text overlay on image for all screens */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
          {articles.map(item => {
            const imageUrl = getImageUrl(item) || 'https://picsum.photos/id/' + (Math.floor(Math.random() * 100) + 1) + '/400/250';

            return (
              <div key={item.id} className="relative rounded-lg overflow-hidden group">
                <div className="aspect-[16/9] relative w-full bg-gray-200">
                  {imageUrl ? (
                    <Image
                      src={imageUrl}
                      alt={item.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                      loading="lazy"
                    />
                  ) : (
                    <div className="flex items-center justify-center h-full w-full">
                      <NewspaperIcon className="h-10 w-10 text-gray-400" />
                    </div>
                  )}
                  
                  {/* Dark gradient overlay for better text readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                  
                  {/* Text content overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-3 text-white">
                    <Link
                      href={`/${item.slug}`}
                      className="text-sm font-medium text-white hover:text-blue-200 line-clamp-2 block leading-tight"
                    >
                      {item.title}
                    </Link>
                    <div className="flex flex-wrap items-center gap-2 mt-1.5 text-gray-200 text-xs">
                      <span className="flex items-center">
                        <svg className="w-3 h-3 mr-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                        </svg>
                        {formatDate(item.publishedAt || item.createdAt)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      
      {articles.length > 3 && (
        <div className="px-3 sm:px-5 pb-3 sm:pb-5">
          <Link href={`/tim-kiem?q=${articles[0]?.category?.name || ''}`} 
                className="block w-full text-center text-sm text-blue-600 hover:text-blue-800 py-2.5 border border-blue-200 rounded-md hover:bg-blue-50 transition-colors">
            Xem thêm bài viết
          </Link>
        </div>
      )}
    </div>
  );
};

export default RelatedArticlesSidebar;
