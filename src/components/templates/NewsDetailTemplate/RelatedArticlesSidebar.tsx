import React from "react";
import Image from "next/image";
import Link from "next/link";
import { NewsContentItem } from "@/types/content";

interface RelatedArticlesSidebarProps {
  articles: NewsContentItem[];
}

const RelatedArticlesSidebar: React.FC<RelatedArticlesSidebarProps> = ({
  articles,
}) => {
  return (
    <div className="bg-white rounded-lg sm:rounded-xl shadow-sm overflow-hidden z-10 relative border border-gray-200">
      <div className="p-3 sm:p-4">
        <h3 className="text-base font-semibold mb-2 text-gray-800">
          Bài viết liên quan
        </h3>
        
        {/* Mobile view: horizontal scrolling cards */}
        <div className="flex lg:hidden overflow-x-auto pb-3 -mx-3 px-3 space-x-3 scrollbar-hide">
          {articles.map((item) => (
            <div key={item.id} className="flex-shrink-0 w-[250px]">
              <div className="relative h-32 w-full rounded-md overflow-hidden mb-2">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="250px"
                  className="object-cover"
                />
              </div>
              <Link
                href={`/${item.slug.join("/")}`}
                className="text-sm font-medium text-gray-900 hover:text-blue-600 line-clamp-2 block mb-1"
              >
                {item.title}
              </Link>
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-500">{item.date}</span>
                <span className="text-xs text-gray-500">•</span>
                <span className="text-xs text-gray-500">{item.readTime}</span>
              </div>
            </div>
          ))}
        </div>
        
        {/* Desktop view: vertical list */}
        <div className="hidden lg:block space-y-3">
          {articles.map((item) => (
            <div key={item.id} className="flex items-start gap-3">
              <div className="relative h-14 w-14 sm:h-16 sm:w-16 rounded-md overflow-hidden flex-shrink-0">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 56px, 64px"
                  className="object-cover"
                />
              </div>
              <div>
                <Link
                  href={`/${item.slug.join("/")}`}
                  className="text-xs sm:text-sm font-medium text-gray-900 hover:text-blue-600 line-clamp-2"
                >
                  {item.title}
                </Link>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs text-gray-500">{item.date}</span>
                  <span className="text-xs text-gray-500">•</span>
                  <span className="text-xs text-gray-500">{item.readTime}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RelatedArticlesSidebar;
