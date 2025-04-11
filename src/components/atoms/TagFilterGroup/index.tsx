'use client';
import React from 'react';

interface TagFilterGroupProps {
    options: string[];
    selectedOptions: string[];
    onChange: (option: string) => void;
}

const TagFilterGroup: React.FC<TagFilterGroupProps> = ({
    options,
    selectedOptions,
    onChange,
}) => {
    return (
        <div className="flex flex-wrap gap-2">
            {options.map(option => (
                <button
                    key={option}
                    onClick={() => onChange(option)}
                    className={`flex items-center px-2.5 py-1.5 rounded-lg border text-xs ${selectedOptions.includes(option)
                        ? 'bg-blue-50 border-blue-500 text-blue-700'
                        : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
                        }`}
                >
                    {option}
                </button>
            ))}
        </div>
    );
};

export default TagFilterGroup;
