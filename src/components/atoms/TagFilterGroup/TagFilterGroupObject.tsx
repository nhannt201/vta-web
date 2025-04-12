'use client';
import React from 'react';

interface FilterOption {
    value: string;
    label: string;
}

interface TagFilterGroupObjectProps {
    options: FilterOption[];
    selectedValues: string[];
    onChange: (value: string) => void;
}

const TagFilterGroupObject: React.FC<TagFilterGroupObjectProps> = ({
    options,
    selectedValues,
    onChange,
}) => {
    return (
        <div className="flex flex-wrap gap-2">
            {options.map(option => (
                <button
                    key={option.value}
                    onClick={() => onChange(option.value)}
                    className={`flex items-center px-2.5 py-1.5 rounded-lg border text-xs ${selectedValues?.includes(option.value)
                        ? 'bg-blue-50 border-blue-500 text-blue-700'
                        : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
                        }`}
                >
                    {option.label}
                </button>
            ))}
        </div>
    );
};

export default TagFilterGroupObject;
