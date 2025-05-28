'use client';
import React, { useState, useRef, useEffect } from 'react';
import { MagnifyingGlassIcon, XMarkIcon } from '@heroicons/react/24/outline';
import { ClockIcon } from '@heroicons/react/24/solid';
import FixedSearchModal from '@/components/atoms/Modal/FixedSearchModal';
import { useRouter } from 'next/navigation';

interface MobileSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const MobileSearchModal: React.FC<MobileSearchModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  const router = useRouter();
  // Focus input when modal opens
  useEffect(() => {
    if (isOpen && inputRef.current) {
      // Delay focus to allow the modal animation to complete
      const timer = setTimeout(() => {
        inputRef.current?.focus();
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  // Handle input blur to prevent keyboard issues
  const handleInputBlur = () => {
    // Small delay to ensure touch events are processed first
    setTimeout(() => {
      if (inputRef.current) {
        inputRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 100);
  };

  // Load recent searches from localStorage
  useEffect(() => {
    if (isOpen) {
      const savedSearches = localStorage.getItem('recentSearches');
      if (savedSearches) {
        setRecentSearches(JSON.parse(savedSearches));
      }
    }
  }, [isOpen]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // Save to recent searches
      const newRecentSearches = [
        searchQuery,
        ...recentSearches.filter(s => s !== searchQuery).slice(0, 4),
      ];
      setRecentSearches(newRecentSearches);
      localStorage.setItem('recentSearches', JSON.stringify(newRecentSearches));

      // Navigate to search results
      router.push(`/tim-kiem?q=${encodeURIComponent(searchQuery)}`);
      onClose(); // Make sure to close the modal
    }
  };

  const handleQuickSearch = (query: string) => {
    setSearchQuery(query);
    setTimeout(() => {
      const newRecentSearches = [
        query,
        ...recentSearches.filter(s => s !== query).slice(0, 4),
      ];
      setRecentSearches(newRecentSearches);
      localStorage.setItem('recentSearches', JSON.stringify(newRecentSearches));

      router.push(`/tim-kiem?q=${encodeURIComponent(query)}`);
      onClose(); // Make sure to close the modal
    }, 150);
  };

  const clearRecentSearches = (e: React.MouseEvent) => {
    e.stopPropagation();
    setRecentSearches([]);
    localStorage.removeItem('recentSearches');
  };
  return (
    <FixedSearchModal
      isOpen={isOpen}
      onClose={onClose}
      title="Tìm kiếm"
    >      <div className="p-4 pb-20">
        {/* Search form - Fixed at the top to avoid keyboard issues */}
        <form onSubmit={handleSearch} className="sticky top-0 mb-4 bg-white pt-2 pb-4 z-10">
          <div className="relative">
            <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input ref={inputRef}
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              onBlur={handleInputBlur}
              placeholder="Tìm kiếm..."
              className="w-full bg-gray-100 text-gray-900 placeholder-gray-500 rounded-lg py-3 pl-10 pr-10 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              autoComplete="off"
              autoCorrect="off"
              spellCheck="false"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <XMarkIcon className="h-5 w-5" />
              </button>
            )}
          </div>
          <button
            type="submit"
            className="mt-3 w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 px-4 rounded-lg transition-colors"
          >
            Tìm kiếm
          </button>
        </form>

        {/* Recent searches */}
        {recentSearches.length > 0 && (
          <div className="mb-20"> {/* Add extra bottom padding to accommodate keyboard */}
            <div className="flex justify-between items-center mb-2">
              <h3 className="text-sm font-medium text-gray-700 flex items-center">
                <ClockIcon className="h-4 w-4 mr-1.5 text-gray-500" />
                Tìm kiếm gần đây
              </h3>
              <button
                onClick={clearRecentSearches}
                className="text-xs text-gray-500 hover:text-gray-700"
              >
                Xóa tất cả
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {recentSearches.map((search, index) => (
                <button
                  key={`recent-${index}`}
                  onClick={() => handleQuickSearch(search)}
                  className="bg-gray-100 hover:bg-gray-200 text-gray-800 text-sm py-1.5 px-3 rounded-md flex items-center transition-colors mb-2"
                >
                  <ClockIcon className="h-3.5 w-3.5 mr-1.5 text-gray-500" />
                  {search}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </FixedSearchModal>
  );
};

export default MobileSearchModal;
