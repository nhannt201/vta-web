import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  CalendarIcon,
  ClockIcon,
  ChevronRightIcon,
} from "@heroicons/react/24/outline";
import { NewsContentItem } from "@/types/content";

interface NewsCategoryBadgeProps {
  category: string;
}

export const NewsCategoryBadge: React.FC<NewsCategoryBadgeProps> = ({
  category,
}) => {
  const colorMap: Record<string, string> = {
    "Tin tức": "bg-blue-600",
    "Du lịch": "bg-green-600",
    "Hướng dẫn": "bg-purple-600",
    "Cẩm nang": "bg-orange-600",
    "Xu hướng": "bg-pink-600",
    "Khuyến mãi": "bg-red-600",
    "Ẩm thực": "bg-yellow-600",
  };

  return (
    <span
      className={`${
        colorMap[category] || "bg-blue-600"
      } text-white px-3 py-1.5 text-sm font-medium rounded-md shadow-sm`}
    >
      {category}
    </span>
  );
};

interface NewsCardProps {
  news: NewsContentItem;
}

const NewsCard: React.FC<NewsCardProps> = ({ news }) => {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 transition-all duration-300 hover:shadow-md hover:-translate-y-1">
      <div className="relative h-52">
        <Image
          src={news.image}
          alt={news.title}
          fill
          className="object-cover"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
        <div className="absolute top-3 left-3">
          <NewsCategoryBadge category={news.category} />
        </div>
      </div>

      <div className="p-5">
        <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
          <div className="flex items-center gap-1">
            <CalendarIcon className="h-3.5 w-3.5" />
            <span>{news.date}</span>
          </div>
          <div className="flex items-center gap-1">
            <ClockIcon className="h-3.5 w-3.5" />
            <span>{news.readTime}</span>
          </div>
        </div>

        <h3 className="text-lg font-bold mb-2 line-clamp-2 h-14">
          <Link
            href={`/${news.slug.join("/")}`}
            className="text-gray-800 hover:text-blue-600 transition-colors"
          >
            {news.title}
          </Link>
        </h3>

        <p className="text-sm text-gray-600 mb-4 line-clamp-3 h-[4.5rem]">
          {news.excerpt}
        </p>

        <div className="flex justify-end items-center pt-3 border-t border-gray-100">
          <Link
            href={`/${news.slug.join("/")}`}
            className="flex items-center gap-1 text-blue-600 text-sm font-medium hover:text-blue-800"
          >
            Đọc tiếp
            <ChevronRightIcon className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
