import React from 'react';
import Link from 'next/link';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline';
import { NewsItem } from '@/types/news';

interface ArticleNavigationProps {
    prevArticle: NewsItem | null;
    nextArticle: NewsItem | null;
}

const ArticleNavigation: React.FC<ArticleNavigationProps> = ({ prevArticle, nextArticle }) => {
    if (!prevArticle && !nextArticle) return null;

    return (
        <div className="border-t border-gray-100 pt-4 mt-6">
            <div className="flex justify-between">
                {prevArticle ? (
                    <Link
                        href={`/${prevArticle.slug}`}
                        className="flex items-center px-3 py-2 text-sm font-medium text-gray-700 hover:text-primary-600 transition-colors"
                        title={prevArticle.title}
                        prefetch
                    >
                        <ChevronLeftIcon className="h-4 w-4 mr-1.5" />
                        <span>Bài trước</span>
                    </Link>
                ) : (
                    <div className="w-24"></div> /* Placeholder to maintain layout */
                )}

                {nextArticle ? (
                    <Link
                        href={`/${nextArticle.slug}`}
                        className="flex items-center px-3 py-2 text-sm font-medium text-gray-700 hover:text-primary-600 transition-colors"
                        title={nextArticle.title}
                        prefetch
                    >
                        <span>Bài tiếp</span>
                        <ChevronRightIcon className="h-4 w-4 ml-1.5" />
                    </Link>
                ) : (
                    <div className="w-24"></div> /* Placeholder to maintain layout */
                )}
            </div>
        </div>
    );
};

export default ArticleNavigation;


