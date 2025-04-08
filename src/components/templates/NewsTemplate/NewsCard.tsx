import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  CalendarIcon,
  ClockIcon,
  ChevronRightIcon,
  FireIcon,
  EyeIcon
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
      } text-white px-1.5 py-0.5 sm:px-2 sm:py-1 text-[10px] xs:text-xs sm:text-sm font-medium rounded-md shadow-sm`}
    >
      {category}
    </span>
  );
};

interface NewsCardProps {
  news: NewsContentItem;
  isCompact?: boolean;
}

const NewsCard: React.FC<NewsCardProps> = ({ news, isCompact = false }) => {
  // Responsive adjustments for text and layout
  const responsiveTextClass = isCompact
    ? "text-xs sm:text-sm"
    : "text-sm sm:text-base";

  const responsiveTitleClass = isCompact
    ? "text-sm sm:text-base font-medium"
    : "text-base sm:text-lg font-bold";

  const responsiveExcerptClass = isCompact
    ? "text-xs sm:text-sm line-clamp-2"
    : "text-sm sm:text-base line-clamp-3";

  const responsiveViewCountClass = "flex items-center text-xs sm:text-sm text-gray-500 flex-wrap gap-1";

  // Nếu là chế độ compact, hiển thị phiên bản thu gọn
  if (isCompact) {
    return (
      <div className="bg-white rounded-lg overflow-hidden shadow-sm border border-gray-100 transition-all duration-300 hover:shadow-md h-full">
        <div className="relative h-24">
          <Image
            src={news.image}
            alt={news.title}
            fill
            className="object-cover"
            sizes="160px"
          />
          {news.isHot && (
            <div className="absolute top-1 right-1 bg-red-600 text-white px-1.5 py-0.5 rounded-sm text-[9px] font-medium flex items-center gap-0.5">
              <FireIcon className="h-2 w-2" />
              <span>Hot</span>
            </div>
          )}
          <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/70 to-transparent p-1">
            <div className="flex items-center gap-1 text-white/90 text-[9px]">
              <span className="bg-blue-600 px-1 py-0.5 rounded-sm">{news.category}</span>
              <div className="flex items-center gap-1 flex-wrap">
                <EyeIcon className="h-2 w-2 mr-0.5" />
                <span>{news.viewCount > 1000 ? `${Math.floor(news.viewCount/1000)}k` : news.viewCount}</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="p-2">
          <Link
            href={`/${news.slug.join("/")}`}
            className="block"
          >
            <h4
              className={`${responsiveTitleClass} text-gray-800 overflow-hidden line-clamp-2`}
              style={{
                display: "-webkit-box",
                WebkitBoxOrient: "vertical",
                WebkitLineClamp: 2,
              }}
            >
              {news.title}
            </h4>
          </Link>
          <p className={`${responsiveExcerptClass} text-gray-600 mt-2`}>{news.excerpt}</p>
          <div className={responsiveViewCountClass}>
            <EyeIcon className="h-3 w-3" />
            <span>{news.viewCount?.toLocaleString()} lượt xem</span>
          </div>
        </div>
      </div>
    );
  }

  // Phiên bản đầy đủ - đồng bộ với thiết kế HotNewsSection
  return (
    <div className="relative bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100 group hover:shadow-md transition-all duration-300">
      {news.isHot && (
        <div className="absolute top-2 sm:top-3 right-2 sm:right-3 z-10 bg-red-600 text-white px-1.5 py-0.5 sm:px-2 sm:py-1 rounded-full text-[10px] xs:text-xs sm:text-sm font-medium flex items-center gap-0.5 sm:gap-1 shadow-md">
          <FireIcon className="h-2 w-2 sm:h-3 sm:w-3" />
          <span>Hot</span>
        </div>
      )}

      <div className="relative h-40 sm:h-48 md:h-52">
        <Image
          src={news.image}
          alt={news.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
        <div className="absolute bottom-2 sm:bottom-3 left-2 sm:left-3">
          <NewsCategoryBadge category={news.category} />
        </div>
      </div>

      <div className="p-3 sm:p-4 md:p-5">
        <h3 className="text-sm sm:text-base md:text-lg lg:text-xl font-bold mb-1.5 sm:mb-2 line-clamp-2">
          <Link
            href={`/${news.slug.join("/")}`}
            className="text-gray-800 hover:text-blue-600 transition-colors"
          >
            {news.title}
          </Link>
        </h3>

        <div className="flex items-center text-[10px] xs:text-xs sm:text-sm text-gray-500 mb-2 sm:mb-3 gap-2 sm:gap-3">
          <div className="flex items-center gap-0.5 sm:gap-1">
            <CalendarIcon className="h-3 w-3 sm:h-3.5 sm:w-3.5 md:h-4 md:w-4" />
            <span>{news.date}</span>
          </div>
          <div className="flex items-center gap-0.5 sm:gap-1">
            <EyeIcon className="h-3 w-3 sm:h-3.5 sm:w-3.5 md:h-4 md:w-4" />
            <span>{news.viewCount?.toLocaleString()} lượt xem</span>
          </div>
        </div>

        <p className="text-[10px] xs:text-xs sm:text-sm md:text-base text-gray-600 mb-3 sm:mb-4 line-clamp-2"
          style={{
            display: "-webkit-box",
            WebkitBoxOrient: "vertical",
            WebkitLineClamp: 2,
          }}>
          {news.excerpt}
        </p>

        <div className="flex justify-end items-center pt-2 sm:pt-3 border-t border-gray-100">
          <Link
            href={`/${news.slug.join("/")}`}
            className="flex items-center gap-0.5 sm:gap-1 text-blue-600 text-[10px] xs:text-xs sm:text-sm md:text-base font-medium hover:text-blue-800"
          >
            Đọc tiếp
            <ChevronRightIcon className="h-3 w-3 sm:h-3.5 sm:w-3.5 md:h-4 md:w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
