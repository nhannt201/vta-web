import React, { forwardRef } from "react";

interface ArticleContentProps {
  content: string;
}

const ArticleContent = forwardRef<HTMLDivElement, ArticleContentProps>(
  ({ content }, ref) => {
    return (
      <div
        ref={ref}
        className="prose prose-sm sm:prose lg:prose-lg prose-headings:font-bold prose-headings:text-gray-800 
        prose-p:text-gray-700 prose-a:text-blue-600 prose-a:no-underline hover:prose-a:underline
        prose-img:rounded-lg prose-img:shadow-sm prose-strong:font-semibold
        prose-code:text-gray-800 prose-code:bg-gray-100 prose-code:px-1 prose-code:py-0.5 prose-code:rounded
        prose-pre:bg-gray-800 prose-pre:text-gray-100 prose-li:text-gray-700 max-w-none"
      >
        {content}
      </div>
    );
  }
);

ArticleContent.displayName = "ArticleContent";

export default ArticleContent;
