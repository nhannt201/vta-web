import React from "react";
import { TableOfContentsItem } from "./types";

interface TableOfContentsSidebarProps {
  items: TableOfContentsItem[];
  activeHeading: string | null;
  onHeadingClick: (headingId: string) => void;
  className?: string;
  hideHeading?: boolean; // Add prop to optionally hide the heading
  isMobileDropdown?: boolean; // Add flag for mobile dropdown mode
}

const TableOfContentsSidebar: React.FC<TableOfContentsSidebarProps> = ({
  items,
  activeHeading,
  onHeadingClick,
  className = "",
  hideHeading = false, // Default to showing the heading
  isMobileDropdown = false, // Default to false
}) => {
  if (items.length === 0) {
    return null;
  }

  return (
    <div
      className={`${
        isMobileDropdown
          ? ""
          : "bg-white rounded-xl shadow-sm overflow-hidden border border-gray-200"
      } ${className}`}
    >
      {/* Completely removed padding when in mobile dropdown mode */}
      <div className={isMobileDropdown ? "" : "p-4 sm:p-5"}>
        {!hideHeading && (
          <h3 className="text-base font-semibold mb-2 text-gray-800">
            Mục lục
          </h3>
        )}
        {/* Increased max height and added padding only to the sides */}
        <nav
          className={
            isMobileDropdown
              ? "max-h-[50vh] overflow-y-auto px-1 py-2 hide-scrollbar"
              : ""
          }
        >
          <TOCItemsList
            items={items}
            activeHeading={activeHeading}
            onHeadingClick={onHeadingClick}
          />
        </nav>
      </div>
    </div>
  );
};

interface TOCItemsListProps {
  items: TableOfContentsItem[];
  activeHeading: string | null;
  onHeadingClick: (headingId: string) => void;
  level?: number;
}

const TOCItemsList: React.FC<TOCItemsListProps> = ({
  items,
  activeHeading,
  onHeadingClick,
  level = 0,
}) => {
  return (
    <ul className={`space-y-1 ${level > 0 ? "ml-3 mt-1" : ""}`}>
      {items.map((item) => (
        <li key={item.id}>
          <button
            onClick={() => onHeadingClick(item.id)}
            className={`text-left text-sm block w-full rounded px-2 py-1.5 break-words
              ${
                activeHeading === item.id
                  ? "bg-blue-50 text-blue-700 font-medium"
                  : "text-gray-700 hover:bg-gray-50"
              }
            `}
            style={{ wordBreak: "break-word", hyphens: "auto" }}
          >
            {item.text}
          </button>
          {item.children && item.children.length > 0 && (
            <TOCItemsList
              items={item.children}
              activeHeading={activeHeading}
              onHeadingClick={onHeadingClick}
              level={level + 1}
            />
          )}
        </li>
      ))}
    </ul>
  );
};

export default TableOfContentsSidebar;
