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
    <div className="bg-white rounded-xl shadow-sm overflow-hidden z-10 relative border border-gray-200">
      <div className="p-4 sm:p-5">
        <h3 className="text-base font-semibold mb-2 text-gray-800">
          Bài viết liên quan
        </h3>
        <div className="space-y-4">
          {articles.map((item) => (
            <div key={item.id} className="flex items-start gap-3">
              <div className="relative h-16 w-16 rounded-md overflow-hidden flex-shrink-0">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="64px" // Add sizes prop to fix the warning
                  className="object-cover"
                />
              </div>
              <div>
                <Link
                  href={`/${item.slug.join("/")}`}
                  className="text-sm font-medium text-gray-900 hover:text-blue-600 line-clamp-2"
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
