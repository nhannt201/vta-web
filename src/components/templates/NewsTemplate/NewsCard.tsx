import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  CalendarIcon,
  FireIcon,
  EyeIcon
} from "@heroicons/react/24/outline";
import { NewsContentItem } from "@/types/content";
import { getCategoryBgColor } from "@/config/site";

interface NewsCategoryBadgeProps {
  category: string;
}

export const NewsCategoryBadge: React.FC<NewsCategoryBadgeProps> = ({
  category,
}) => {
  return (
    <span
      className={`${
        getCategoryBgColor(category)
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

  const responsiveTitleClass = isCompact
    ? "text-sm sm:text-base font-medium"
    : "text-base sm:text-lg font-bold";


  const linkUrl = `/${news.slug.join("/")}`;

  // Compact version of card
  if (isCompact) {
    return (
      <Link href={linkUrl} className="block h-full">
        <div className="bg-white rounded-lg overflow-hidden shadow-sm border border-gray-100 transition-all duration-300 hover:shadow-md h-full flex flex-col group">
          <div className="relative aspect-[16/10]">
            <Image
              src={news.image}
              alt={news.title}
              fill
              className="object-cover"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
            <div className="absolute top-0 left-0 w-full p-2 flex justify-between">
              <NewsCategoryBadge category={news.category} />
              
              {news.isHot && (
                <div className="bg-red-600 text-white px-1.5 py-0.5 rounded-sm text-[9px] font-medium flex items-center gap-0.5">
                  <FireIcon className="h-2 w-2" />
                  <span>Hot</span>
                </div>
              )}
            </div>
          </div>
          
          <div className="p-3 flex flex-col flex-grow">
            <h4 className={`${responsiveTitleClass} text-gray-800 overflow-hidden line-clamp-2 mb-2 group-hover:text-blue-700 transition-colors`}>
              {news.title}
            </h4>
            
            <div className="flex items-center justify-between text-gray-500 text-[9px] xs:text-xs gap-1 mt-auto pt-2 border-t border-gray-100">
              <span>{news.date}</span>
              <div className="flex items-center">
                <EyeIcon className="h-3 w-3 mr-0.5" />
                <span>{news.viewCount?.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  // Full version of card with content clearly separated from image
  return (
    <Link href={linkUrl} className="block h-full">
      <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100 hover:shadow-md transition-all duration-300 flex flex-col h-full group">
        <div className="relative aspect-[16/9] lg:aspect-[16/10]">
          <Image
            src={news.image}
            alt={news.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
          
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-70"></div>
          
          <div className="absolute top-3 right-3 z-10">
            {news.isHot && (
              <div className="bg-red-600 text-white px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1 shadow-md">
                <FireIcon className="h-3 w-3" />
                <span>Hot</span>
              </div>
            )}
          </div>
          
          <div className="absolute bottom-3 left-3">
            <NewsCategoryBadge category={news.category} />
          </div>
        </div>

        <div className="p-3 sm:p-4 flex flex-col flex-grow">
          <h3 className="text-sm sm:text-base md:text-lg font-bold mb-2 line-clamp-2 group-hover:text-blue-700 transition-colors">
            {news.title}
          </h3>

          <p className="text-xs sm:text-sm text-gray-600 mb-3 line-clamp-2 flex-grow">
            {news.excerpt}
          </p>

          <div className="flex items-center justify-between pt-2 border-t border-gray-100 text-xs text-gray-500">
            <div className="flex items-center gap-1">
              <CalendarIcon className="h-3.5 w-3.5" />
              <span>{news.date}</span>
            </div>
            
            <div className="flex items-center gap-1">
              <EyeIcon className="h-3.5 w-3.5" />
              <span>{news.viewCount?.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default NewsCard;
