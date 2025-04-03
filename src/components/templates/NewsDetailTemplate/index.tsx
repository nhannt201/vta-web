import React, { useEffect, useState, useRef } from "react";
import MainLayout from "@/components/layouts/MainLayout";
import { newsItems } from "@/data/mock/news";
import { getAdjacentArticles, buildTableOfContentsTree } from "@/utils/article";
import TableOfContentsSidebar from "./TableOfContentsSidebar";
import RelatedArticlesSidebar from "./RelatedArticlesSidebar";
import PopularTagsSidebar from "./PopularTagsSidebar";
import ArticleHeader from "./ArticleHeader";
import ArticleContent from "./ArticleContent";
import ArticleFooter from "./ArticleFooter";
import { TableOfContentsItem } from "./types";
import { ChevronUpIcon } from "@heroicons/react/24/outline";

const NewsDetailTemplate: React.FC = () => {
  // For demo purposes, we're using the first news item
  const article = newsItems[0];
  const { prevArticle, nextArticle } = getAdjacentArticles(article.id);

  // State for table of contents
  const [tableOfContents, setTableOfContents] = useState<TableOfContentsItem[]>(
    []
  );
  const [activeHeading, setActiveHeading] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const contentInitialized = useRef(false);
  const articleContentRef = useRef<HTMLDivElement>(null);

  // Simple function to scroll to heading
  const scrollToHeading = (headingId: string) => {
    const element = document.getElementById(headingId);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 100,
        behavior: "smooth",
      });
      setActiveHeading(headingId);
      // Close mobile menu after clicking
      setMobileMenuOpen(false);
    }
  };

  // Extract table of contents on component mount
  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      article.content &&
      !contentInitialized.current &&
      articleContentRef.current
    ) {
      contentInitialized.current = true;

      // Process the content to add IDs to headings
      const parser = new DOMParser();
      const doc = parser.parseFromString(article.content, "text/html");

      // Find all headings
      const headingsElements = Array.from(
        doc.querySelectorAll("h1, h2, h3, h4, h5, h6")
      );

      // Add IDs to all headings in the content
      headingsElements.forEach((heading, index) => {
        const headingId = `heading-${index}`;
        heading.id = headingId;
      });

      // Extract TOC items from the processed content
      const headings = headingsElements.map((heading) => ({
        id: heading.id,
        text: heading.textContent || "",
        level: parseInt(heading.tagName.substring(1)),
      }));

      const tocTree = buildTableOfContentsTree(headings);
      setTableOfContents(tocTree);

      // Update the article content with the modified DOM that has IDs
      if (articleContentRef.current) {
        articleContentRef.current.innerHTML = doc.body.innerHTML;
      }
    }
  }, [article.content]);

  // Handle scroll and update active heading
  useEffect(() => {
    const handleScroll = () => {
      if (!articleContentRef.current) return;

      const headings = articleContentRef.current.querySelectorAll(
        "h1, h2, h3, h4, h5, h6"
      );

      // Find the heading that is currently in view
      let currentHeadingId = null;
      const scrollPosition = window.scrollY + 150;

      headings.forEach((heading) => {
        const headingTop = heading.getBoundingClientRect().top + window.scrollY;

        if (headingTop <= scrollPosition) {
          currentHeadingId = heading.id;
        }
      });

      if (currentHeadingId) {
        setActiveHeading(currentHeadingId);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Initial check

    // Handle direct navigation from URL hash
    if (window.location.hash) {
      const id = window.location.hash.substring(1);
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          scrollToHeading(id);
        }, 300);
      }
    }

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [tableOfContents]);

  return (
    <MainLayout>
      {/* Mobile Table of Contents Toggle Button - Positioned right below header */}
      {tableOfContents.length > 0 && (
        <div className="lg:hidden sticky top-16 md:top-20 z-40 bg-white shadow-sm border-b border-gray-200 border border-gray-200">
          <div className="container mx-auto px-4">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`flex items-center justify-between w-full bg-white p-3 font-medium text-gray-700 ${
                mobileMenuOpen ? "border-b-0" : ""
              }`}
            >
              <span>Mục lục</span>
              <ChevronUpIcon
                className={`h-5 w-5 transform transition-transform ${
                  mobileMenuOpen ? "" : "rotate-180"
                }`}
              />
            </button>
          </div>

          {mobileMenuOpen && (
            <div className="container mx-auto px-4 bg-white">
              {/* Removed the padding div that was causing the extra spacing */}
              <TableOfContentsSidebar
                items={tableOfContents}
                activeHeading={activeHeading}
                onHeadingClick={scrollToHeading}
                className="shadow-none rounded-none border-0"
                hideHeading={true}
                isMobileDropdown={true}
              />
            </div>
          )}
        </div>
      )}

      <div className="bg-white pt-4 md:pt-8 pb-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
            {/* Main content area - Comes first in HTML for SEO */}
            <div className="lg:col-span-9 order-1 lg:order-2">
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

                  {/* Article footer */}
                  <ArticleFooter
                    article={article}
                    prevArticle={prevArticle}
                    nextArticle={nextArticle}
                  />
                </div>
              </div>
            </div>

            {/* Left sidebar with Table of Contents - Comes second in HTML */}
            <div className="lg:col-span-3 order-2 lg:order-1">
              <div className="lg:sticky lg:top-24 space-y-6">
                <TableOfContentsSidebar
                  items={tableOfContents}
                  activeHeading={activeHeading}
                  onHeadingClick={scrollToHeading}
                />
                <RelatedArticlesSidebar articles={newsItems.slice(1, 4)} />
                <PopularTagsSidebar
                  tags={Array.from(
                    new Set(newsItems.flatMap((item) => item.tags))
                  ).slice(0, 10)}
                />
              </div>

              {/* Mobile-only related articles and tags - displayed at the bottom on mobile */}
              <div className="lg:hidden mt-6 space-y-6">
                <RelatedArticlesSidebar articles={newsItems.slice(1, 4)} />
                <PopularTagsSidebar
                  tags={Array.from(
                    new Set(newsItems.flatMap((item) => item.tags))
                  ).slice(0, 10)}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default NewsDetailTemplate;
