import React from "react";
import { Subtitle } from "@/components/atoms/Typography";
import clsx from "clsx";

interface TOCItem {
  id: string;
  text: string | null;
  level: number;
  children: TOCItem[];
}

interface TableOfContentsProps {
  items: TOCItem[];
  activeHeading: string | null;
}

const TableOfContents: React.FC<TableOfContentsProps> = ({
  items,
  activeHeading,
}) => {
  // Direct approach for scrolling to heading
  const handleScrollToHeading = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      // Simple approach matching PrivacyPolicyTemplate
      window.scrollTo({
        top: element.offsetTop - 100,
        behavior: "smooth",
      });

      // Update URL with hash
      history.pushState(null, "", `#${id}`);
    }
  };

  // Render TOC items recursively to handle hierarchy
  const renderTocItem = (item: TOCItem, depth: number = 0) => (
    <li key={item.id} className="mb-1">
      <button
        onClick={() => handleScrollToHeading(item.id)}
        className={clsx(
          "text-left w-full px-2 py-1.5 rounded text-sm transition-colors hover:bg-blue-50 hover:text-blue-700 flex items-start",
          activeHeading === item.id
            ? "text-blue-600 font-medium bg-blue-50 font-semibold border-l-2 border-blue-500"
            : "text-gray-700",
          depth > 0 && "ml-3",
        )}
        style={{ paddingLeft: `${depth * 8 + 8}px` }}
      >
        <span className="inline-block break-words leading-tight">
          {item.text}
        </span>
      </button>

      {item.children && item.children.length > 0 && (
        <ul className="mt-1 space-y-1">
          {item.children.map((child: TOCItem) =>
            renderTocItem(child, depth + 1),
          )}
        </ul>
      )}
    </li>
  );

  return (
    <div className="sticky top-24 bg-white rounded-xl shadow-sm overflow-hidden mb-6 z-30">
      <div className="p-6">
        <Subtitle className="mb-4">Mục lục</Subtitle>
        <div className="space-y-1 max-h-[calc(100vh-200px)] overflow-y-auto hide-scrollbar">
          {items.length > 0 ? (
            <ul className="space-y-2">
              {items.map((item) => renderTocItem(item))}
            </ul>
          ) : (
            <p className="text-gray-500 text-sm">
              Không có mục lục cho bài viết này.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default TableOfContents;
