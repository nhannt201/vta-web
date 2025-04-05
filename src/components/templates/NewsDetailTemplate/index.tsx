import React, { useEffect, useRef } from "react";
import MainLayout from "@/components/layouts/MainLayout";
import { newsItems } from "@/data/mock/news";
import { getAdjacentArticles } from "@/utils/article";
import RelatedArticlesSidebar from "./RelatedArticlesSidebar";
import RelatedToursSection from "./RelatedToursSection";
import ArticleHeader from "./ArticleHeader";
import ArticleContent from "./ArticleContent";
import ArticleFooter from "./ArticleFooter";
import BookingCTA from "./BookingCTA";

const NewsDetailTemplate: React.FC = () => {
  // For demo purposes, we're using the first news item
  const article = newsItems[0];
  const { prevArticle, nextArticle } = getAdjacentArticles(article.id);
  const contentInitialized = useRef(false);
  const articleContentRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [contentHeight, setContentHeight] = React.useState(0);

  // Initialize article content
  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      article.content &&
      !contentInitialized.current &&
      articleContentRef.current
    ) {
      contentInitialized.current = true;

      // Process the content
      const parser = new DOMParser();
      const doc = parser.parseFromString(article.content, "text/html");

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
    window.addEventListener("load", updateContentHeight);
    const resizeObserver = new ResizeObserver(updateContentHeight);

    if (contentRef.current) {
      resizeObserver.observe(contentRef.current);
    }

    return () => {
      window.removeEventListener("load", updateContentHeight);
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <MainLayout>
      <div className="bg-white pt-4 md:pt-8 pb-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
            {/* Main content area - Comes first in HTML for SEO */}
            <div className="lg:col-span-9 order-1" ref={contentRef}>
              <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                <ArticleHeader article={article} />

                <div className="p-4 sm:p-6">
                  {/* Article excerpt */}
                  <div className="border-l-4 border-blue-600 pl-4 italic mb-6 md:mb-8 text-gray-700 text-sm sm:text-base">
                    {article.excerpt}
                  </div>

                  {/* Article content */}
                  <ArticleContent
                    content={article.content}
                    ref={articleContentRef}
                  />

                  {/* Booking CTA in middle of article */}
                  <div className="my-8">
                    <BookingCTA
                      title="Đặt vé cho chuyến đi tiếp theo của bạn"
                      subtitle="Khám phá ngay những điểm đến tuyệt vời được đề cập trong bài viết"
                    />
                  </div>

                  {/* Related Tours Section */}
                  <RelatedToursSection
                    location={article.location || "Việt Nam"}
                    tags={article.tags}
                  />

                  {/* Article footer with author info */}
                  <ArticleFooter
                    article={article}
                    prevArticle={prevArticle}
                    nextArticle={nextArticle}
                    showAuthor={true}
                  />
                </div>
              </div>
            </div>

            {/* Right sidebar */}
            <div className="lg:col-span-3 order-2">
              <div
                className="lg:sticky lg:top-24"
                style={{
                  maxHeight: `calc(100vh - 6rem)`,
                  height:
                    contentHeight > 0
                      ? `min(${contentHeight}px, calc(100vh - 6rem))`
                      : "auto",
                  overflowY:
                    contentHeight > window.innerHeight ? "auto" : "visible",
                }}
              >
                <div className="space-y-6">
                  <BookingCTA
                    title="Đặt vé du lịch ngay"
                    subtitle="Tìm vé tham quan, tour du lịch và vé máy bay giá tốt"
                    compact={true}
                  />
                  <RelatedArticlesSidebar articles={newsItems.slice(1, 4)} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default NewsDetailTemplate;
