import React from "react";
import Link from "next/link";

interface PopularTagsSidebarProps {
  tags: string[];
}

const PopularTagsSidebar: React.FC<PopularTagsSidebarProps> = ({ tags }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden z-10 relative border border-gray-200">
      <div className="p-4 sm:p-5">
        <h3 className="text-base font-semibold mb-2 text-gray-800">
          Tags phổ biến
        </h3>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <Link
              key={tag}
              href={`/tim-kiem?q=${encodeURIComponent(tag)}`}
              className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-3 py-1 rounded-full text-sm transition-colors"
              rel="noopener noreferrer nofollow"
              target="_blank"
            >
              {tag}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PopularTagsSidebar;
