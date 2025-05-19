'use client';
import React, { useEffect, useRef } from 'react';
import MainLayout from '@/components/layouts/MainLayout';
import { Category, NewsItem } from '@/types/news';
import RelatedArticlesSidebar from './RelatedArticlesSidebar';
import ArticleHeader from './ArticleHeader';
import ArticleFooter from './ArticleFooter';
import MobileNewsDetailBottomNav from '@/components/templates/NewsDetailTemplate/MobileNewsDetailBottomNav';
import BreadcrumbNavigation from './BreadcrumbNavigation';
import CategoryNewsGrid from './CategoryNewsGrid';
import EmailSubscription from '@/components/organisms/EmailSubscription';
import useModalStore from '@/store/useModalStore';
import useActiveMenuStore from '@/store/useActiveMenuStore';

interface NewsDetailTemplateProps {
  article: NewsItem;
  children?: React.ReactNode;
  relatedArticles?: NewsItem[];
  prevArticle?: NewsItem | null;
  nextArticle?: NewsItem | null;
  recentArticles?: NewsItem[];
  categories?: Category[];
  sameCategoryArticles?: NewsItem[];
}

const NewsDetailTemplate: React.FC<NewsDetailTemplateProps> = ({
  article,
  children,
  relatedArticles = [],
  prevArticle = null,
  nextArticle = null,
  recentArticles = [],
  categories = [],
  sameCategoryArticles = [],
}) => {
  const contentRef = useRef<HTMLDivElement>(null);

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
  return (
    <MainLayout>
      <div className="bg-white pt-2 sm:pt-3 md:pt-4 lg:mb-4">
        <div className="container mx-auto px-4 md:px-8 lg:px-12 xl:px-16 max-w-screen-xl">
          {/* Breadcrumb Navigation */}
          <BreadcrumbNavigation article={article} />          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 lg:gap-8">
            {/* Main content area - Comes first in HTML for SEO */}
            <div
              className="lg:col-span-8 order-1"
              ref={contentRef}
            >
              <div className="bg-white rounded-2xl shadow-md overflow-hidden">
                <ArticleHeader article={article} />

                <div className="p-4 sm:p-5 md:p-6 lg:p-8">                  {/* Article excerpt */}
                  <div className="border-l-4 border-blue-600 pl-4 md:pl-5 italic mb-5 md:mb-7 text-gray-700 text-sm md:text-base">
                    {article.excerpt}
                  </div>

                  {/* Article content */}

                  {children}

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
              <div>
                <div className="space-y-5 md:space-y-7">
                  {/* Related Articles Sidebar */}
                  {relatedArticles && relatedArticles.length > 0 && (
                    <RelatedArticlesSidebar
                      articles={relatedArticles}
                      recentArticles={recentArticles}
                      categories={categories}
                    />
                  )}

                  {/* Email Subscription */}
                  <div className="bg-white rounded-2xl shadow-md overflow-hidden">
                    <EmailSubscription variant="news" />
                  </div>
                </div>
              </div>
            </div></div>        </div>
      </div>

      {/* Same Category Articles Grid */}
      {article.category && sameCategoryArticles && sameCategoryArticles.length > 0 && (
        <div className="container mx-auto px-4 md:px-8 lg:px-12 xl:px-16 max-w-screen-xl">
          <CategoryNewsGrid
            category={article.category}
            articles={sameCategoryArticles}
          />
        </div>
      )}

      {/* Mobile bottom navigation */}
      <MobileNewsDetailBottomNav title={article.title} />
    </MainLayout>
  );
};

export default NewsDetailTemplate;
