import React from "react";
import { TagIcon } from "@heroicons/react/24/solid";

interface TagsProps {
  tags: string[];
  className?: string;
  colorScheme?: "blue" | "gray" | "green" | "orange";
  onClick?: (tag: string) => void;
}

const Tags: React.FC<TagsProps> = ({
  tags,
  className = "",
  colorScheme = "gray",
  onClick,
}) => {
  // Select color scheme
  const getColorClasses = () => {
    switch (colorScheme) {
      case "blue":
        return "bg-blue-100 text-blue-800";
      case "green":
        return "bg-green-100 text-green-800";
      case "orange":
        return "bg-orange-100 text-orange-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const colorClass = getColorClasses();

  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {tags.map((tag, index) => (
        <span
          key={index}
          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${colorClass} ${
            onClick ? "cursor-pointer hover:opacity-80" : ""
          }`}
          onClick={onClick ? () => onClick(tag) : undefined}
        >
          <TagIcon className="h-3 w-3 mr-1" />
          {tag}
        </span>
      ))}
    </div>
  );
};

export default Tags;
