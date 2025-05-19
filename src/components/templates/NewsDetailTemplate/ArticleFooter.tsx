'use client';
import React from 'react';
import Link from 'next/link';
import { TagIcon, ShareIcon } from '@heroicons/react/24/outline';
import { NewsItem } from '@/types/news';
import ShareButtons from './ShareButtons';
import AuthorInfo from './AuthorInfo';
import ArticleNavigation from './ArticleNavigation';

interface ArticleFooterProps {
  article: NewsItem;
  prevArticle?: NewsItem | null;
  nextArticle?: NewsItem | null;
  showAuthor?: boolean;
}

const ArticleFooter: React.FC<ArticleFooterProps> = ({
  article,
  prevArticle,
  nextArticle,
  showAuthor = true,
}) => {
  return (
    <>
      {/* Author info */}
      {showAuthor && !article.hideAuthor && <AuthorInfo article={article} />}      {/* Tags */}
      {article.tags && article.tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-8 md:mt-10 pt-5 md:pt-7 border-t border-gray-100 mb-6">
          <span className="text-gray-700 font-medium flex items-center mb-1 mr-2">
            <TagIcon className="h-4 w-4 mr-1.5" />
            Thẻ:
          </span>
          <div className="flex flex-wrap gap-2">
            {article.tags.map(tag => (
              <Link
                key={tag.id}
                href={`/tim-kiem?q=${encodeURIComponent(tag.name)}`}
                className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-3 py-1.5 rounded-full text-sm font-medium transition-colors"
                rel="noopener noreferrer"
              >
                {tag.name}
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Share buttons - hidden on mobile and tablet, visible on lg screens and up */}
      <div className="hidden lg:flex flex-row items-center mt-8 md:mt-10 pt-5 md:pt-7 border-t border-gray-100">
        <span className="text-gray-700 font-medium flex items-center mr-4">
          <ShareIcon className="h-4 w-4 mr-1.5" />
          Chia sẻ bài viết:
        </span>
        <ShareButtons />
      </div>

      {/* Article Navigation Component */}
      {(prevArticle || nextArticle) && (
        <div className="mt-10 md:mt-12">
          <ArticleNavigation
            prevArticle={prevArticle || null}
            nextArticle={nextArticle || null}
          />
        </div>
      )}
    </>
  );
};

export default ArticleFooter;
