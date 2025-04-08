import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FireIcon,
  CalendarIcon,
  EyeIcon,
  ChevronRightIcon,
} from "@heroicons/react/24/outline";
import { NewsCategoryBadge } from "./NewsCard";
import { NewsContentItem } from "@/types/content";

interface HotNewsSectionProps {
  hotNews: NewsContentItem[];
}

const HotNewsSection: React.FC<HotNewsSectionProps> = ({ hotNews }) => {
  if (!hotNews.length) return null;

  // Giới hạn tối đa 3 bài viết
  const limitedHotNews = hotNews.slice(0, 3);

  return (
    <div className="mb-8">
      <div className="flex items-center mb-4 gap-2">
        <FireIcon className="h-[1.25em] w-[1.25em] text-red-600" />
        <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-800">
          Tin Hot
        </h2>
      </div>

      {/* Chỉ hiển thị 2 cột khi màn hình có proporciones height > width */}
      <div className="grid grid-cols-1 sm:grid-cols-2 aspect-[2/1]:sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {limitedHotNews.map((news) => (
          <div
            key={news.id}
            className="relative bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100 group hover:shadow-md transition-all duration-300"
          >
            <div className="absolute top-2 sm:top-3 right-2 sm:right-3 z-10 bg-red-600 text-white px-1.5 py-0.5 sm:px-2 sm:py-1 rounded-full text-[10px] xs:text-xs sm:text-sm font-medium flex items-center gap-0.5 sm:gap-1 shadow-md">
              <FireIcon className="h-2 w-2 sm:h-3 sm:w-3" />
              <span>Hot</span>
            </div>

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

              <div className="flex items-center text-[10px] xs:text-xs sm:text-sm text-gray-500 mb-2 sm:mb-3 gap-2 sm:gap-3 flex-wrap">
                <div className="flex items-center gap-0.5 sm:gap-1">
                  <CalendarIcon className="h-3 w-3 sm:h-3.5 sm:w-3.5 md:h-4 md:w-4" />
                  <span>{news.date}</span>
                </div>
                <div className="flex items-center gap-0.5 sm:gap-1">
                  <EyeIcon className="h-3 w-3 sm:h-3.5 sm:w-3.5 md:h-4 md:w-4" />
                  <span>{news.viewCount?.toLocaleString()} lượt xem</span>
                </div>
              </div>

              <p
                className="text-[10px] xs:text-xs sm:text-sm md:text-base text-gray-600 mb-3 sm:mb-4 line-clamp-2"
                style={{
                  display: "-webkit-box",
                  WebkitBoxOrient: "vertical",
                  WebkitLineClamp: 2,
                }}
              >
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
        ))}
      </div>
    </div>
  );
};

export default HotNewsSection;
