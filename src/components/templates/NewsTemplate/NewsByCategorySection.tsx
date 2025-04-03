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
      <div className="flex justify-between items-center mb-4 sm:mb-6">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-800">
          {category}
        </h2>
        <Link
          href={`/tim-kiem?q=${encodeURIComponent(category)}`}
          className="text-blue-600 hover:text-blue-800 flex items-center gap-1 text-sm sm:text-base font-medium"
        >
          <span className="hidden xs:inline">Xem tất cả</span>
          <span className="xs:hidden">Xem thêm</span>
          <ArrowRightIcon className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {news.slice(0, 6).map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
          >
            <NewsCard news={item} />
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default NewsByCategorySection;
