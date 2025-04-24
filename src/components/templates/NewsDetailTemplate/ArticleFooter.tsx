'use client';
import React from 'react';
import Link from 'next/link';
import { TagIcon, ShareIcon } from '@heroicons/react/24/outline';
import ArticleNavigation from '@/components/organisms/ArticleNavigation';
import { NewsItem } from '@/types/news';
import ShareButtons from './ShareButtons';
import AuthorInfo from './AuthorInfo';

interface ArticleFooterProps {
  article: NewsItem;
  prevArticle: NewsItem | null;
  nextArticle: NewsItem | null;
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
      {showAuthor && <AuthorInfo article={article} />}

      {/* Tags */}
      {article.tags && article.tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-6 md:mt-8 pt-4 md:pt-6 border-t border-gray-100">
          <span className="text-gray-700 font-medium flex items-center mb-1 mr-2">
            <TagIcon className="h-4 w-4 mr-1" />
            Tags:
          </span>
          <div className="flex flex-wrap gap-2">
            {article.tags.map(tag => (
              <Link
                key={tag.id}
                href={`/tin-tuc/tag/${encodeURIComponent(tag.slug)}`}
                className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-3 py-1 rounded-full text-sm transition-colors"
              >
                {tag.name}
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Share buttons */}
      <div className="flex flex-col sm:flex-row sm:items-center mt-6 md:mt-8 pt-4 md:pt-6 border-t border-gray-100">
        <span className="text-gray-700 font-medium flex items-center mb-3 sm:mb-0 sm:mr-4">
          <ShareIcon className="h-4 w-4 mr-1.5" />
          Chia sẻ bài viết:
        </span>
        <ShareButtons url={`${process.env.NEXT_PUBLIC_SITE_URL}/tin-tuc/${article.slug}`} title={article.title} />
      </div>

      {/* Article Navigation Component */}
      {/* {(prevArticle || nextArticle) && (
        <div className="mt-8">
          <ArticleNavigation
            prevArticle={prevArticle ? {
              id: prevArticle.id.toString(),
              title: prevArticle.title,
              slug: prevArticle.slug,
              image: prevArticle.image?.url || '/images/placeholder-news.jpg'
            } : null}
            nextArticle={nextArticle ? {
              id: nextArticle.id.toString(),
              title: nextArticle.title,
              slug: nextArticle.slug,
              image: nextArticle.image?.url || '/images/placeholder-news.jpg'
            } : null}
          />
        </div>
      )} */}
    </>
  );
};

export default ArticleFooter;
