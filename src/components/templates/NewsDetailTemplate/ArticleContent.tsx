'use client';
import React, { forwardRef } from 'react';
import TipTapView from '@/components/molecules/TipTapEditor/TipTapView';

interface ArticleContentProps {
  content: string;
}

const ArticleContent = forwardRef<HTMLDivElement, ArticleContentProps>(
  ({ content }, ref) => {
    return (
      <div ref={ref}>
        <TipTapView content={content} />
      </div>
    );
  },
);

ArticleContent.displayName = 'ArticleContent';

export default ArticleContent;
