'use client';
import React from 'react';
import Link from 'next/link';
import {
  ArrowLongLeftIcon,
  ArrowLongRightIcon,
} from '@heroicons/react/24/outline';
import { NewsContentItem } from '@/types/content';

interface ArticleNavigationProps {
  prevArticle: NewsContentItem | null;
  nextArticle: NewsContentItem | null;
}

const ArticleNavigation: React.FC<ArticleNavigationProps> = ({
  prevArticle,
  nextArticle,
}) => {
  if (!prevArticle && !nextArticle) return null;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-gray-100">
      {/* Previous Article */}
      {prevArticle ? (
        <Link
          href={`/${prevArticle.slug.join('/')}`}
          className="bg-gray-50 hover:bg-gray-100 p-4 rounded-lg flex items-center gap-3 transition-colors"
        >
          <ArrowLongLeftIcon className="h-5 w-5 text-gray-500 flex-shrink-0" />
          <div>
            <div className="text-xs text-gray-500 mb-1">Bài trước</div>
            <h3 className="text-sm font-medium text-gray-900 line-clamp-1">
              {prevArticle.title}
            </h3>
          </div>
        </Link>
      ) : (
        <div className="hidden sm:block" /> // Empty space for grid alignment on desktop
      )}

      {/* Next Article */}
      {nextArticle ? (
        <Link
          href={`/${nextArticle.slug.join('/')}`}
          className="bg-gray-50 hover:bg-gray-100 p-4 rounded-lg flex items-center gap-3 transition-colors sm:justify-end"
        >
          <div className="text-right">
            <div className="text-xs text-gray-500 mb-1">Bài tiếp theo</div>
            <h3 className="text-sm font-medium text-gray-900 line-clamp-1">
              {nextArticle.title}
            </h3>
          </div>
          <ArrowLongRightIcon className="h-5 w-5 text-gray-500 flex-shrink-0" />
        </Link>
      ) : (
        <div className="hidden sm:block" /> // Empty space for grid alignment on desktop
      )}
    </div>
  );
};

export default ArticleNavigation;
