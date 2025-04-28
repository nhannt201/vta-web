'use client';
import React from 'react';
import dynamic from 'next/dynamic';

interface ItemCountTextProps {
  count: number;
  searchTerm: string;
  activeFilterCount: number;
  itemNoun?: string; // Optional parameter for the item noun
  isLoading?: boolean; // New prop for loading state
}

// Create the base component
const ItemCountTextBase = ({
  count,
  searchTerm,
  activeFilterCount,
  itemNoun = 'khách sạn', // Default value if not provided
  isLoading = false, // Default to not loading
}: ItemCountTextProps) => {
  if (isLoading) {
    return (
      <div className="flex items-center">
        <div className="h-5 w-5 mr-2">
          <svg
            className="animate-spin h-5 w-5 text-blue-600"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            ></circle>
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            ></path>
          </svg>
        </div>
        <p className="text-base font-medium text-gray-700">
          Đang tìm kiếm {itemNoun} phù hợp...
        </p>
      </div>
    );
  }

  return (
    <p className="text-base font-medium text-gray-700">
      {searchTerm
        ? `${searchTerm}: tìm thấy ${count} ${itemNoun}`
        : activeFilterCount > 0
          ? `Đã lọc: tìm thấy ${count} ${itemNoun} phù hợp`
          : `Có ${count} ${itemNoun} mới cập nhật`}
    </p>
  );
};

// Create the dynamic version with skeleton loading
const ItemCountText = dynamic(() => Promise.resolve(ItemCountTextBase), {
  loading: () => (
    <div className="h-6 bg-gray-200 rounded w-64 animate-pulse"></div>
  ),
  ssr: false,
});

export default ItemCountText;
