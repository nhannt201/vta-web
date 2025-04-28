'use client';
import React, { useEffect, useRef } from 'react';
import MainLayout from '@/components/layouts/MainLayout';
import { NewsItem } from '@/types/news';
import RelatedArticlesSidebar from './RelatedArticlesSidebar';
import ArticleHeader from './ArticleHeader';
import ArticleFooter from './ArticleFooter';
import BookingCTA from './BookingCTA';
import MobileNewsDetailBottomNav from '@/components/templates/NewsDetailTemplate/MobileNewsDetailBottomNav';
import useModalStore from '@/store/useModalStore';
import useActiveMenuStore from '@/store/useActiveMenuStore';

interface NewsDetailTemplateProps {
  article: NewsItem;
  children?: React.ReactNode;
  relatedArticles?: NewsItem[];
  prevArticle?: NewsItem | null;
  nextArticle?: NewsItem | null;
}

const NewsDetailTemplate: React.FC<NewsDetailTemplateProps> = ({
  article,
  children,
  relatedArticles = [],
  prevArticle = null,
  nextArticle = null,
}) => {
  const contentRef = useRef<HTMLDivElement>(null);
  const [contentHeight, setContentHeight] = React.useState(0);

  const setActiveMenu = useActiveMenuStore(state => state.setActiveMenu);

  // Set news as active menu when this template is used
  useEffect(() => {
    // Set 'news' as active menu type
    setActiveMenu('news');

    // Clear the active menu when unmounting
    return () => {
      useActiveMenuStore.getState().clearActiveMenu();
    };
  }, [setActiveMenu]);

  // Set hide fixed buttons in page through modalStore
  const setHideFixedButtonsInPage = useModalStore(
    state => state.setHideFixedButtonsInPage,
  );

  // No longer need to hide fixed buttons completely, MobileNewsDetailBottomNav handles the visibility
  useEffect(() => {
    // Reset when unmounted to ensure buttons are visible on other pages
    return () => {
      setHideFixedButtonsInPage(false);
    };
  }, [setHideFixedButtonsInPage]);

  // Calculate content height for sticky sidebar
  useEffect(() => {
    const updateContentHeight = () => {
      if (contentRef.current) {
        setContentHeight(contentRef.current.scrollHeight);
      }
    };

    updateContentHeight();
    // Update after images and content are fully loaded
    window.addEventListener('load', updateContentHeight);
    const resizeObserver = new ResizeObserver(updateContentHeight);

    if (contentRef.current) {
      resizeObserver.observe(contentRef.current);
    }

    return () => {
      window.removeEventListener('load', updateContentHeight);
      resizeObserver.disconnect();
    };
  }, []);
  return (
    <MainLayout>
      <div className="bg-white pt-2 sm:pt-3 md:pt-5 lg:mb-5">        <div className="container mx-auto px-4 md:px-8 lg:px-12 xl:px-16 max-w-screen-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 lg:gap-8">
            {/* Main content area - Comes first in HTML for SEO */}
            <div
              className="lg:col-span-8 order-1"
              ref={contentRef}
            ><div className="bg-white rounded-lg sm:rounded-xl shadow-sm overflow-hidden">
                <ArticleHeader article={article} />

                <div className="p-4 sm:p-5 md:p-6 lg:p-8">                  {/* Article excerpt */}
                  <div className="border-l-4 border-blue-600 pl-4 md:pl-5 italic mb-5 md:mb-7 text-gray-700 text-sm md:text-base">
                    {article.excerpt}
                  </div>

                  {/* Article content */}
                 
                {children}
                 

                  {/* Inline BookingCTA */}
                  <div className="my-8 md:my-10">
                    <BookingCTA
                      title="Đặt vé máy bay ngay"
                      subtitle="Tìm chuyến bay phù hợp với giá tốt nhất"
                      compact={false}
                    />
                  </div>

                

                  <ArticleFooter
                    article={article}
                    prevArticle={prevArticle}
                    nextArticle={nextArticle}
                    showAuthor={true}
                  />
                </div>
              </div>            </div>

            {/* Right sidebar */}
            <div className="lg:col-span-4 order-2">
              <div
                className="lg:sticky lg:top-24"
                style={{
                  maxHeight: `calc(100vh - 6rem)`,
                  height:
                    contentHeight > 0
                      ? `min(${contentHeight}px, calc(100vh - 6rem))`
                      : 'auto',
                  overflowY:
                    contentHeight >
                    (typeof window !== 'undefined' ? window.innerHeight : 0)
                      ? 'auto'
                      : 'visible',
                }}              >
                <div className="space-y-5 md:space-y-7">
                  {/* Related Articles Sidebar */}
                  {relatedArticles && relatedArticles.length > 0 && (
                    <RelatedArticlesSidebar articles={relatedArticles} />
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile bottom navigation */}
      <MobileNewsDetailBottomNav title={article.title} />
    </MainLayout>
  );
};

export default NewsDetailTemplate;
