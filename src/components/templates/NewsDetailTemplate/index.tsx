'use client';
import React, { useEffect, useRef } from 'react';
import MainLayout from '@/components/layouts/MainLayout';
import { NewsItem } from '@/types/news';
// import RelatedArticlesSidebar from './RelatedArticlesSidebar';
// import RelatedToursSection from './RelatedToursSection';
import ArticleHeader from './ArticleHeader';
import ArticleContent from './ArticleContent';
// import ArticleFooter from './ArticleFooter';
import BookingCTA from './BookingCTA';
import MobileNewsDetailBottomNav from '@/components/templates/NewsDetailTemplate/MobileNewsDetailBottomNav';
import useModalStore from '@/store/useModalStore';

interface NewsDetailTemplateProps {
  article: NewsItem;
}

const NewsDetailTemplate: React.FC<NewsDetailTemplateProps> = ({ article }) => {
  // For related articles, we'd need a proper implementation, but for now we'll comment this
  // const { prevArticle, nextArticle } = getAdjacentArticles(article.id);
  const prevArticle = null; // Placeholder until we implement related articles
  const nextArticle = null; // Placeholder until we implement related articles

  const contentInitialized = useRef(false);
  const articleContentRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [contentHeight, setContentHeight] = React.useState(0);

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

  // Initialize article content
  useEffect(() => {
    if (
      typeof window !== 'undefined' &&
      article.content &&
      !contentInitialized.current &&
      articleContentRef.current
    ) {
      contentInitialized.current = true;

      // Process the content
      const parser = new DOMParser();
      const doc = parser.parseFromString(article.content, 'text/html');

      // Update the article content with the processed DOM
      if (articleContentRef.current) {
        articleContentRef.current.innerHTML = doc.body.innerHTML;
      }
    }
  }, [article.content]);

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
      <div className="bg-white pt-2 sm:pt-3 md:pt-5">
        <div className="container mx-auto px-3 sm:px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 lg:gap-6">
            {/* Main content area - Comes first in HTML for SEO */}
            <div
              className="lg:col-span-8 xl:col-span-9 order-1"
              ref={contentRef}
            >
              <div className="bg-white rounded-lg sm:rounded-xl shadow-sm overflow-hidden">
                <ArticleHeader article={article} />

                <div className="p-3 sm:p-4 md:p-5">
                  {/* Article excerpt */}
                  <div className="border-l-4 border-blue-600 pl-3 md:pl-4 italic mb-4 md:mb-6 text-gray-700 text-sm md:text-base">
                    {article.excerpt}
                  </div>

                  {/* Article content */}
                  <ArticleContent
                    content={article.content}
                    ref={articleContentRef}
                  />

                  {/* Booking CTA in middle of article */}
                  {/* <div className="my-5 md:my-8">
                    <BookingCTA
                      title="Đặt vé cho chuyến đi tiếp theo của bạn"
                      subtitle="Khám phá ngay những điểm đến tuyệt vời được đề cập trong bài viết"
                    />
                  </div> */}

                  {/* Related Tours Section */}
                  {/* <RelatedToursSection
                    location={article.location || 'Việt Nam'}
                    tags={article.tags ? article.tags.map(tag => tag.name) : []}
                  /> */}

                  {/* Article footer with author info */}
                  {/* <ArticleFooter
                    article={article}
                    prevArticle={prevArticle}
                    nextArticle={nextArticle}
                    showAuthor={true}
                  /> */}
                </div>
              </div>
            </div>

            {/* Right sidebar */}
            <div className="lg:col-span-4 xl:col-span-3 order-2">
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
                }}
              >
                <div className="space-y-4 md:space-y-6">
                  <BookingCTA
                    title="Đặt vé du lịch ngay"
                    subtitle="Tìm vé tham quan, tour du lịch và vé máy bay giá tốt"
                    compact={true}
                  />
                  {/* We would need to implement fetching related articles */}
                  {/* <RelatedArticlesSidebar articles={relatedArticles} /> */}
                  {/* <RelatedArticlesSidebar articles={[]} /> */}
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
