import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  CalendarIcon,
  ClockIcon,
  ChevronRightIcon,
} from "@heroicons/react/24/outline";
import { NewsContentItem } from "@/types/content";
import { NewsCategoryBadge } from "./NewsCard";

interface FeaturedArticleProps {
  article: NewsContentItem;
}

const FeaturedArticle: React.FC<FeaturedArticleProps> = ({ article }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="md:flex">
        <div className="md:w-1/2 relative h-72 md:h-auto">
          <Image
            src={article.image}
            alt={article.title}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute top-4 left-4">
            <NewsCategoryBadge category={article.category} />
          </div>
        </div>
        <div className="md:w-1/2 p-6 md:p-10 flex flex-col justify-center">
          <div className="flex items-center gap-3 text-sm text-gray-500 mb-3">
            <div className="flex items-center gap-1">
              <CalendarIcon className="h-4 w-4" />
              <span>{article.date}</span>
            </div>
            <div className="flex items-center gap-1">
              <ClockIcon className="h-4 w-4" />
              <span>{article.readTime}</span>
            </div>
          </div>

          <h2 className="text-2xl md:text-3xl font-bold mb-4 text-gray-800">
            <Link
              href={`/${article.slug.join("/")}`}
              className="hover:text-blue-600 transition-colors"
            >
              {article.title}
            </Link>
          </h2>

          <p className="text-gray-600 mb-8">{article.excerpt}</p>

          <div className="flex justify-end items-center mt-auto">
            <Link
              href={`/${article.slug.join("/")}`}
              className="inline-flex items-center gap-1 px-5 py-2.5 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors"
            >
              Đọc bài viết
              <ChevronRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeaturedArticle;
