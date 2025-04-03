import React, { useEffect, useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { TagIcon, EyeIcon, ShareIcon } from "@heroicons/react/24/outline";
import { Subtitle } from "@/components/atoms/Typography";
import MainLayout from "@/components/layouts/MainLayout";
import PromotionsInNews from "@/components/organisms/PromotionsInNews";
import ArticleNavigation from "@/components/organisms/ArticleNavigation";
import TableOfContents from "@/components/organisms/TableOfContents";
import { newsItems } from "@/data/mock/news";
import { getAdjacentArticles, buildTableOfContentsTree } from "@/utils/article";

import "@/styles/article-content.css"; // Import global styles

const NewsDetailTemplate: React.FC = () => {
  // For demo purposes, we're using the first news item
  const article = newsItems[0];
  const { prevArticle, nextArticle } = getAdjacentArticles(article.id);

  // State for table of contents
  const [tableOfContents, setTableOfContents] = useState<Array<any>>([]);
  const [activeHeading, setActiveHeading] = useState<string | null>(null);
  const contentInitialized = useRef(false);

  // Simple function to scroll to heading - similar to PrivacyPolicyTemplate approach
  const scrollToHeading = (headingId: string) => {
    const element = document.getElementById(headingId);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 100, // Same offset as in PrivacyPolicyTemplate
        behavior: "smooth",
      });
      setActiveHeading(headingId);
    }
  };

  // Extract table of contents on component mount
  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      article.content &&
      !contentInitialized.current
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
        const headingId = `heading-${index}`; // Simple, consistent ID format
        heading.id = headingId;
      });

      // Extract TOC items from the processed content
      const headings = headingsElements.map((heading, index) => ({
        id: heading.id,
        text: heading.textContent,
        level: parseInt(heading.tagName.substring(1)),
      }));

      const tocTree = buildTableOfContentsTree(headings);
      setTableOfContents(tocTree);

      // Update the article content with the modified DOM that has IDs
      const articleContentElement = document.querySelector(".article-content");
      if (articleContentElement) {
        articleContentElement.innerHTML = doc.body.innerHTML;
      }

      // Handle scroll and update active heading - similar to PrivacyPolicyTemplate
      const handleScroll = () => {
        const headings = document.querySelectorAll(
          ".article-content h1, .article-content h2, .article-content h3, .article-content h4, .article-content h5, .article-content h6"
        );

        headings.forEach((heading) => {
          const headingTop = heading.getBoundingClientRect().top;

          if (headingTop < 200) {
            // Using the same threshold as PrivacyPolicyTemplate
            setActiveHeading(heading.id);
          }
        });
      };

      window.addEventListener("scroll", handleScroll);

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
    }
  }, [article.content]);

  return (
    <MainLayout>
      <div className="bg-white pt-8 pb-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Table of Contents - Left sidebar */}
            <div className="lg:col-span-3 order-2 lg:order-1">
              <TableOfContents
                items={tableOfContents}
                activeHeading={activeHeading}
              />

              {/* Related articles */}
              <div className="bg-white rounded-xl shadow-sm overflow-hidden mb-6 z-10 relative">
                <div className="p-6">
                  <Subtitle className="mb-4">Bài viết liên quan</Subtitle>
                  <div className="space-y-4">
                    {newsItems.slice(1, 4).map((item) => (
                      <div key={item.id} className="flex items-start gap-3">
                        <div className="relative h-16 w-16 rounded-md overflow-hidden flex-shrink-0">
                          <Image
                            src={item.image}
                            alt={item.title}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div>
                          <Link
                            href={`/tin-tuc/${item.slug}`}
                            className="text-sm font-medium text-gray-900 hover:text-blue-600 line-clamp-2"
                          >
                            {item.title}
                          </Link>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-xs text-gray-500">
                              {item.date}
                            </span>
                            <span className="text-xs text-gray-500">•</span>
                            <span className="text-xs text-gray-500">
                              {item.readTime}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Popular tags */}
              <div className="bg-white rounded-xl shadow-sm overflow-hidden z-10 relative">
                <div className="p-6">
                  <Subtitle className="mb-4">Tags phổ biến</Subtitle>
                  <div className="flex flex-wrap gap-2">
                    {Array.from(new Set(newsItems.flatMap((item) => item.tags)))
                      .slice(0, 10)
                      .map((tag) => (
                        <Link
                          key={tag}
                          href={`/tin-tuc/tag/${encodeURIComponent(tag)}`}
                          className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-3 py-1 rounded-full text-sm transition-colors"
                        >
                          {tag}
                        </Link>
                      ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Main content area */}
            <div className="lg:col-span-9 order-1 lg:order-2 z-10 relative">
              <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                {/* Article header */}
                <div className="relative aspect-[16/9] w-full overflow-hidden">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    className="object-cover"
                  />

                  {/* Overlay with gradient and text */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent flex flex-col justify-end p-6">
                    <div className="bg-blue-600 text-white px-3 py-1 text-sm font-medium rounded-md inline-block mb-4 max-w-max">
                      {article.category}
                    </div>
                    <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
                      {article.title}
                    </h1>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-white/90">
                      <span>{article.date}</span>
                      <span>•</span>
                      <span>{article.readTime}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <EyeIcon className="h-4 w-4" />
                        <span>{article.viewCount} lượt xem</span>
                      </span>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  {/* Article excerpt */}
                  <div className="border-l-4 border-blue-600 pl-4 italic mb-8 text-gray-700">
                    {article.excerpt}
                  </div>

                  {/* Article content */}
                  <div
                    className="article-content prose max-w-none"
                    dangerouslySetInnerHTML={{ __html: article.content }}
                  />

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mt-8 pt-6 border-t border-gray-100">
                    <span className="text-gray-700 font-medium flex items-center">
                      <TagIcon className="h-4 w-4 mr-1" />
                      Tags:
                    </span>
                    {article.tags.map((tag) => (
                      <Link
                        key={tag}
                        href={`/tin-tuc/tag/${encodeURIComponent(tag)}`}
                        className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-3 py-1 rounded-full text-sm transition-colors"
                      >
                        {tag}
                      </Link>
                    ))}
                  </div>

                  {/* Share buttons */}
                  <div className="flex items-center mt-8 pt-6 border-t border-gray-100">
                    <span className="text-gray-700 font-medium flex items-center mr-4">
                      <ShareIcon className="h-4 w-4 mr-1" />
                      Chia sẻ:
                    </span>
                    <div className="flex gap-2">
                      <button className="bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700 transition-colors">
                        <svg
                          className="h-4 w-4"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path
                            fillRule="evenodd"
                            d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </button>
                      <button className="bg-sky-500 text-white p-2 rounded-full hover:bg-sky-600 transition-colors">
                        <svg
                          className="h-4 w-4"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                        </svg>
                      </button>
                      <button className="bg-green-600 text-white p-2 rounded-full hover:bg-green-700 transition-colors">
                        <svg
                          className="h-4 w-4"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path
                            fillRule="evenodd"
                            d="M3.00977 5.83789C3.00977 5.28561 3.45748 4.83789 4.00977 4.83789H20C20.5523 4.83789 21 5.28561 21 5.83789V17.1621C21 17.7144 20.5523 18.1621 20 18.1621H4.00977C3.45748 18.1621 3.00977 17.7144 3.00977 17.1621V5.83789ZM5.00977 6.83789V16.1621H19V6.83789H5.00977Z"
                            clipRule="evenodd"
                          />
                          <path d="M9.09184 7.48528L13.5 12L9.09184 16.5147L8.39158 15.8284L12.0858 12L8.39158 8.17157L9.09184 7.48528Z" />
                        </svg>
                      </button>
                    </div>
                  </div>

                  {/* Article Navigation Component */}
                  <ArticleNavigation
                    prevArticle={prevArticle}
                    nextArticle={nextArticle}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Special promotions section */}
          <div className="mt-12">
            <PromotionsInNews />
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default NewsDetailTemplate;
