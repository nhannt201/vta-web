'use client';
import React from 'react';
import { formStyles } from '@/styles/formStyles';

interface SuggestionItem {
  id: string;
  title: string;
  subtitle?: string;
}

interface DropdownSuggestionsProps {
  items: SuggestionItem[];
  isVisible: boolean;
  onSelect: (item: SuggestionItem) => void;
  isItemSelected: (item: SuggestionItem) => boolean;
  className?: string;
  maxHeight?: number;
  containerClassName?: string;
}

const DropdownSuggestions: React.FC<DropdownSuggestionsProps> = ({
  items,
  isVisible,
  onSelect,
  isItemSelected,
  className = '',
  maxHeight = 250,
  containerClassName = '',
}) => {
  if (!isVisible) return null;

  return (
    <div className={`${formStyles.dropdownContainer} ${containerClassName}`}>
      <div
        className={`overflow-y-auto ${className}`}
        style={{ maxHeight: `${maxHeight}px` }}
      >
        {items.map(item => (
          <div
            key={item.id}
            className={`p-2 sm:p-3 hover:bg-gray-100 cursor-pointer ${
              isItemSelected(item) ? 'bg-blue-50' : ''
            }`}
            onClick={() => onSelect(item)}
          >
            <div className="font-medium text-xs sm:text-sm">{item.title}</div>
            {item.subtitle && (
              <div className="text-xxs sm:text-xs text-gray-500">
                {item.subtitle}
              </div>
            )}
          </div>
        ))}

        {items.length === 0 && (
          <div className="p-3 text-center text-gray-500 text-xs sm:text-sm">
            Không tìm thấy kết quả phù hợp
          </div>
        )}
      </div>
    </div>
  );
};

export default DropdownSuggestions;
