'use client';
import React, { forwardRef } from 'react';

interface ArticleContentProps {
  content: string;
}

const ArticleContent = forwardRef<HTMLDivElement, ArticleContentProps>(
  ({ content }, ref) => {
    return (
      <div
        ref={ref}
        className="prose prose-sm max-w-none 
        sm:prose-sm md:prose lg:prose-lg 
        prose-headings:font-bold prose-headings:text-gray-800 
        prose-p:text-gray-700 prose-p:text-[15px] md:prose-p:text-base
        prose-a:text-blue-600 prose-a:no-underline hover:prose-a:underline
        prose-img:rounded-lg prose-img:shadow-sm prose-img:w-full prose-img:max-w-full prose-img:mx-auto
        prose-strong:font-semibold
        prose-code:text-gray-800 prose-code:bg-gray-100 prose-code:px-1 prose-code:py-0.5 prose-code:rounded prose-code:text-xs md:prose-code:text-sm
        prose-pre:bg-gray-800 prose-pre:text-gray-100 
        prose-li:text-gray-700 prose-li:text-[15px] md:prose-li:text-base
        prose-h1:text-2xl sm:prose-h1:text-3xl md:prose-h1:text-3xl
        prose-h2:text-xl sm:prose-h2:text-2xl md:prose-h2:text-2xl
        prose-h3:text-lg sm:prose-h3:text-xl md:prose-h3:text-xl
        prose-h4:text-base sm:prose-h4:text-lg"
      >
        {content}
      </div>
    );
  },
);

ArticleContent.displayName = 'ArticleContent';

export default ArticleContent;
