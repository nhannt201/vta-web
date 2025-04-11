'use client';
import React from 'react';

interface DurationOption {
    label: string;
    value: number | null;
}

interface DurationFilterProps {
    options: DurationOption[];
    value: number | null;
    onChange: (value: number | null) => void;
}

const DurationFilter: React.FC<DurationFilterProps> = ({
    options,
    value,
    onChange,
}) => {
    return (
        <div className="inline-flex flex-wrap items-center gap-1.5 border border-gray-200 rounded-lg p-1 bg-gray-50">
            {options.map(option => (
                <button
                    key={option.label}
                    onClick={() => onChange(option.value)}
                    className={`px-2 py-1 text-xs font-medium rounded ${value === option.value
                        ? 'bg-blue-600 text-white shadow-sm'
                        : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                        }`}
                >
                    {option.label}
                </button>
            ))}
        </div>
    );
};

export default DurationFilter;
