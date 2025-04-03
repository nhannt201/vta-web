import React from "react";

interface CategorySidebarProps {
  categories: string[];
  activeCategory: string;
  onCategoryClick: (category: string) => void;
}

const CategorySidebar: React.FC<CategorySidebarProps> = ({
  categories,
  activeCategory,
  onCategoryClick,
}) => {
  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
      <h3 className="text-lg font-bold text-gray-800 mb-4">Danh mục</h3>
      <div className="flex flex-col space-y-2">
        {categories.map((category) => (
          <button
            key={category}
            className={`text-left px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
              activeCategory === category
                ? "bg-blue-600 text-white"
                : "text-gray-700 hover:bg-gray-50 hover:text-blue-600"
            }`}
            onClick={() => onCategoryClick(category)}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
};

export default CategorySidebar;
