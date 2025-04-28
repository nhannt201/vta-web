'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import {
  CalendarIcon,
  ClockIcon,
  ArrowPathIcon,
} from '@heroicons/react/24/outline';
import { NewsItem } from '@/types/news';
import ImageGalleryViewer from '@/components/molecules/ImageGalleryViewer';
import { formatDate, formatDateTime } from '@/utils/dateUtils';

interface ArticleHeaderProps {
  article: NewsItem;
}

const ArticleHeader: React.FC<ArticleHeaderProps> = ({ article }) => {
  const [showGallery, setShowGallery] = useState(false);

  // Calculate estimated read time based on content length
  const calculateReadTime = (content: string): string => {
    const wordsPerMinute = 200; // Average reading speed
    const wordCount = content.trim().split(/\s+/).length;
    const readTimeMinutes = Math.max(1, Math.ceil(wordCount / wordsPerMinute));
    return `${readTimeMinutes} phút đọc`;
  };

  // Get the read time
  const readTime = calculateReadTime(article.content);

  // Format the publication date
  const formattedDate = article.publishedAt
    ? formatDate(article.publishedAt)
    : 'Chưa xuất bản';

  // Format the last updated date with time
  const formattedUpdateTime = formatDateTime(article.updatedAt);

  // Helper function to check if image exists and has valid URL
  const hasValidImage = () => {
    return (
      article.image && article.image.url && article.image.url.trim() !== ''
    );
  };

  // For gallery, use the article image if available and valid
  const galleryImages = hasValidImage() ? [article.image!.url] : [];

  return (
    <>
      {!article.hideImage && hasValidImage() ? (
        <div
          className="relative h-[200px] xs:h-[250px] sm:h-[300px] md:h-[350px] lg:h-[400px] w-full overflow-hidden cursor-pointer"
          onClick={() => setShowGallery(true)}
        >
          <Image
            src={article.image!.url}
            alt={article.image!.alternativeText || article.title}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 640px) 100vw, (max-width: 768px) 100vw, (max-width: 1024px) 100vw, 1024px"
          />

          {/* Overlay with gradient and text */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent flex flex-col justify-end p-4 sm:p-5 md:p-6 lg:p-8">
            {article.category && (
              <div
                className={`text-white px-2.5 py-1 text-xs sm:text-sm font-medium rounded-md inline-block mb-2 md:mb-3 max-w-max ${!article.category.color ? 'bg-blue-600' : ''}`}
                style={
                  article.category.color
                    ? { backgroundColor: article.category.color }
                    : {}
                }
              >
                {article.category.name}
              </div>
            )}

            <h1 className="text-xl xs:text-2xl sm:text-3xl md:text-3xl lg:text-4xl font-bold text-white mb-2 line-clamp-3 sm:line-clamp-2">
              {article.title}
            </h1>
            <div className="flex flex-wrap items-center gap-2 text-xs text-white/90">
              <span className="flex items-center gap-1">
                <CalendarIcon className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                {formattedDate}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <ClockIcon className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                {readTime}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <ArrowPathIcon className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                Cập nhật lúc {formattedUpdateTime}
              </span>
            </div>
          </div>
        </div>
      ) : (
        // Display article header information without the image (for hideImage=true or no image)
        <div className="py-5 sm:py-6 px-4 sm:px-5 md:px-6 lg:px-8 border-b border-gray-200">
          {article.category && (
            <div
              className={`text-white px-2.5 py-1 text-xs sm:text-sm font-medium rounded-md inline-block mb-3 md:mb-4 max-w-max ${!article.category.color ? 'bg-blue-600' : ''}`}
              style={
                article.category.color
                  ? { backgroundColor: article.category.color }
                  : {}
              }
            >
              {article.category.name}
            </div>
          )}

          <h1 className="text-xl xs:text-2xl sm:text-3xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-3">
            {article.title}
          </h1>
          <div className="flex flex-wrap items-center gap-2 text-xs text-gray-600">
            <span className="flex items-center gap-1">
              <CalendarIcon className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
              {formattedDate}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <ClockIcon className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
              {readTime}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <ArrowPathIcon className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
              Cập nhật lúc {formattedUpdateTime}
            </span>
          </div>
        </div>
      )}

      {/* Image Gallery Viewer */}
      {!article.hideImage && hasValidImage() && showGallery && (
        <ImageGalleryViewer
          images={galleryImages}
          title={article.title}
          isFullscreenModal={true}
          onClose={() => setShowGallery(false)}
        />
      )}
    </>
  );
};

export default ArticleHeader;
