import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeftIcon, ArrowRightIcon } from "@heroicons/react/24/outline";
import { NewsContentItem } from "@/types/content";

interface ArticleNavigationProps {
  prevArticle?: NewsContentItem;
  nextArticle?: NewsContentItem;
}

const ArticleNavigation: React.FC<ArticleNavigationProps> = ({
  prevArticle,
  nextArticle,
}) => {
  return (
    <div className="border-t border-gray-200 pt-8 mt-10">
      <div className="flex flex-col space-y-4 sm:space-y-0 sm:flex-row sm:justify-between">
        {/* Previous Article */}
        <div className="flex-1">
          {prevArticle ? (
            <Link
              href={`/${prevArticle.slug.join("/")}`}
              className="flex items-start hover:bg-gray-50 p-3 rounded-lg transition-colors group"
            >
              <div className="flex items-center mr-3">
                <ArrowLeftIcon className="h-5 w-5 text-gray-400 group-hover:text-blue-600" />
              </div>
              <div className="flex flex-1">
                <div className="relative h-16 w-16 rounded-md overflow-hidden flex-shrink-0">
                  <Image
                    src={prevArticle.image}
                    alt={prevArticle.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="ml-3">
                  <div className="text-xs text-gray-500 mb-1">Bài trước</div>
                  <h4 className="text-sm font-semibold text-gray-800 group-hover:text-blue-600 line-clamp-2">
                    {prevArticle.title}
                  </h4>
                </div>
              </div>
            </Link>
          ) : (
            <Link
              href="/tin-tuc"
              className="flex items-center hover:bg-gray-50 p-3 rounded-lg transition-colors group"
            >
              <ArrowLeftIcon className="h-5 w-5 text-gray-400 group-hover:text-blue-600 mr-2" />
              <span className="text-gray-700 group-hover:text-blue-600">
                Quay lại trang tin tức
              </span>
            </Link>
          )}
        </div>

        {/* Next Article */}
        <div className="flex-1">
          {nextArticle ? (
            <Link
              href={`/${nextArticle.slug.join("/")}`}
              className="flex items-start hover:bg-gray-50 p-3 rounded-lg transition-colors group justify-end text-right"
            >
              <div className="flex flex-1 justify-end">
                <div className="mr-3">
                  <div className="text-xs text-gray-500 mb-1">
                    Bài tiếp theo
                  </div>
                  <h4 className="text-sm font-semibold text-gray-800 group-hover:text-blue-600 line-clamp-2">
                    {nextArticle.title}
                  </h4>
                </div>
                <div className="relative h-16 w-16 rounded-md overflow-hidden flex-shrink-0">
                  <Image
                    src={nextArticle.image}
                    alt={nextArticle.title}
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="flex items-center ml-3">
                <ArrowRightIcon className="h-5 w-5 text-gray-400 group-hover:text-blue-600" />
              </div>
            </Link>
          ) : (
            <Link
              href="/tin-tuc"
              className="flex items-center justify-end hover:bg-gray-50 p-3 rounded-lg transition-colors group"
            >
              <span className="text-gray-700 group-hover:text-blue-600">
                Xem thêm bài viết khác
              </span>
              <ArrowRightIcon className="h-5 w-5 text-gray-400 group-hover:text-blue-600 ml-2" />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default ArticleNavigation;
