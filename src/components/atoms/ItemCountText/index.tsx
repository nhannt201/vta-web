'use client';
import React from 'react';
import dynamic from 'next/dynamic';

interface ItemCountTextProps {
    count: number;
    searchTerm: string;
    activeFilterCount: number;
    itemNoun?: string; // Optional parameter for the item noun
}

// Create the base component
const ItemCountTextBase = ({
    count,
    searchTerm,
    activeFilterCount,
    itemNoun = 'khách sạn' // Default value if not provided
}: ItemCountTextProps) => (
    <p className="text-base font-medium text-gray-700">
        {searchTerm
            ? `${searchTerm}: tìm thấy ${count} ${itemNoun}`
            : activeFilterCount > 0
                ? `Đã lọc: tìm thấy ${count} ${itemNoun} phù hợp`
                : `Có ${count} ${itemNoun} mới cập nhật`}
    </p>
);

// Create the dynamic version with skeleton loading
const ItemCountText = dynamic(() => Promise.resolve(ItemCountTextBase), {
    loading: () => <div className="h-6 bg-gray-200 rounded w-64 animate-pulse"></div>,
    ssr: false,
});

export default ItemCountText;
