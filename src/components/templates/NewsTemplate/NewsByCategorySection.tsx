import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import { NewsContentItem } from "@/types/content";
import NewsCard from "./NewsCard";

interface NewsByCategorySectionProps {
  category: string;
  news: NewsContentItem[];
}

const NewsByCategorySection: React.FC<NewsByCategorySectionProps> = ({
  category,
  news,
}) => {
  return (
    <div>
      <div className="flex justify-between items-center mb-4 gap-2 sm:mb-6">
        <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-800">
          {category}
        </h2>
        <Link
          href={`/tim-kiem?q=${encodeURIComponent(category)}`}
          className="text-blue-600 hover:text-blue-800 flex items-center gap-1 text-xs xs:text-sm sm:text-base md:text-lg font-medium"
        >
          <span className="hidden xs:inline">Xem tất cả</span>
          <span className="xs:hidden">Xem thêm</span>
          <ArrowRightIcon className="h-3 w-3 xs:h-3.5 xs:w-3.5 sm:h-4 sm:w-4 md:h-5 md:w-5" />
        </Link>
      </div>

      {/* Thêm aspect-[2/1] để kiểm tra tỉ lệ và điều chỉnh số cột */}
      <div className="grid grid-cols-1 sm:grid-cols-2 aspect-[2/1]:sm:grid-cols-2 lg:grid-cols-3 aspect-[3/1]:lg:grid-cols-3 gap-4 sm:gap-6">
        {news.slice(0, 6).map((item, index) => (
          <div
            key={item.id}
            className="transition-all duration-300"
          >
            <NewsCard news={item} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default NewsByCategorySection;
