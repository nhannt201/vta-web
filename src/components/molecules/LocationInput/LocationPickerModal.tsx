import React, { useState, useEffect, useRef } from 'react';
import { SlideUpModal } from '@/components/atoms/Modal';
import {
  MagnifyingGlassIcon,
  MapPinIcon,
  HomeIcon,
  GlobeAsiaAustraliaIcon,
  BuildingOffice2Icon,
  LanguageIcon,
  TagIcon,
  XMarkIcon,
  CheckCircleIcon,
} from '@heroicons/react/24/outline';
import {
  LocationItem,
  continents,
  countries,
  cities,
  hotels,
  categories,
  searchLocations,
} from './locationData';

interface LocationPickerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (item: LocationItem) => void;
  onUseCustomValue?: (value: string) => void; // New prop for custom value
  initialValue?: string;
  allowCustomInput?: boolean; // New prop to allow custom input
  currentSelection?: LocationItem | null; // Add this prop
}

const LocationPickerModal: React.FC<LocationPickerModalProps> = ({
  isOpen,
  onClose,
  onSelect,
  onUseCustomValue,
  initialValue = '',
  allowCustomInput = true,
  currentSelection = null,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState<string>('all');
  const [searchResults, setSearchResults] = useState<LocationItem[]>([]);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Initialize search term from initialValue
  useEffect(() => {
    if (isOpen && initialValue) {
      setSearchTerm(initialValue);
    }
  }, [isOpen, initialValue]);

  // Focus search input when modal opens
  useEffect(() => {
    if (isOpen && searchInputRef.current) {
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 300);
    }
  }, [isOpen]);

  // Handle search
  useEffect(() => {
    if (searchTerm.trim()) {
      setSearchResults(searchLocations(searchTerm));
      setActiveTab('results');
    } else {
      setSearchResults([]);
      setActiveTab('all');
    }
  }, [searchTerm]);

  const handleSelectItem = (item: LocationItem) => {
    onSelect(item);
    onClose();
  };

  // Handle custom value selection
  const handleUseCustomValue = () => {
    if (onUseCustomValue && searchTerm.trim()) {
      onUseCustomValue(searchTerm.trim());
      onClose();
    }
  };

  const getIconForItem = (item: LocationItem) => {
    switch (item.type) {
      case 'continent':
        return <GlobeAsiaAustraliaIcon className="h-5 w-5 text-blue-600" />;
      case 'country':
        return <LanguageIcon className="h-5 w-5 text-green-600" />;
      case 'region':
        return <MapPinIcon className="h-5 w-5 text-orange-600" />;
      case 'city':
        return <BuildingOffice2Icon className="h-5 w-5 text-purple-600" />;
      case 'hotel':
        return <HomeIcon className="h-5 w-5 text-red-600" />;
      case 'category':
        return <TagIcon className="h-5 w-5 text-yellow-600" />;
      default:
        return <MapPinIcon className="h-5 w-5 text-gray-600" />;
    }
  };

  const getTypeLabel = (type: string): string => {
    switch (type) {
      case 'continent':
        return 'Châu lục';
      case 'country':
        return 'Quốc gia';
      case 'region':
        return 'Vùng miền';
      case 'city':
        return 'Thành phố';
      case 'hotel':
        return 'Khách sạn';
      case 'category':
        return 'Thể loại';
      default:
        return type;
    }
  };

  const renderLocationList = (items: LocationItem[], sectionTitle?: string) => (
    <>
      {sectionTitle && (
        <div className="sticky top-0 z-10 bg-gray-50 px-4 py-2 text-sm font-medium text-gray-500">
          {sectionTitle}
        </div>
      )}
      <div className="divide-y divide-gray-100">
        {items.map(item => (
          <div
            key={`${item.type}-${item.id}`}
            className="flex items-center p-4 hover:bg-gray-50 cursor-pointer"
            onClick={() => handleSelectItem(item)}
          >
            <div className="mr-3 flex-shrink-0">{getIconForItem(item)}</div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">
                {item.name}
              </p>
              <p className="text-xs text-gray-500 truncate">
                {getTypeLabel(item.type)}
              </p>
            </div>
          </div>
        ))}
      </div>
    </>
  );

  // Add a function to render the currently selected item at the top
  const renderCurrentSelection = () => {
    if (!currentSelection) return null;

    return (
      <div className="bg-blue-50 border-b border-blue-100">
        <div className="px-4 py-2 text-sm font-medium text-blue-700">
          Lựa chọn hiện tại
        </div>
        <div
          className="flex items-center p-4 hover:bg-blue-100 cursor-pointer"
          onClick={() => handleSelectItem(currentSelection)}
        >
          <div className="mr-3 flex-shrink-0">
            {getIconForItem(currentSelection)}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-900 truncate flex items-center">
              {currentSelection.name}
              <CheckCircleIcon className="ml-2 h-4 w-4 text-blue-600" />
            </p>
            <p className="text-xs text-gray-500 truncate">
              {getTypeLabel(currentSelection.type)}
            </p>
          </div>
        </div>
      </div>
    );
  };

  // Modify renderContent to include current selection
  const renderContent = () => {
    // Add current selection at the top if we're in results tab or all tab
    const shouldShowCurrentSelection =
      currentSelection && (activeTab === 'results' || activeTab === 'all');

    if (activeTab === 'results' && searchResults.length > 0) {
      return (
        <>
          {shouldShowCurrentSelection && renderCurrentSelection()}
          {renderLocationList(searchResults, 'Kết quả tìm kiếm')}
        </>
      );
    }

    switch (activeTab) {
      case 'continents':
        return renderLocationList(continents, 'Châu lục');
      case 'countries':
        return renderLocationList(countries, 'Quốc gia');
      case 'cities':
        return renderLocationList(cities, 'Thành phố');
      case 'hotels':
        return renderLocationList(hotels, 'Khách sạn');
      case 'categories':
        return renderLocationList(categories, 'Thể loại');
      default:
        // Show featured/popular items from each category
        return (
          <div className="divide-y divide-gray-200">
            {shouldShowCurrentSelection && renderCurrentSelection()}
            {renderLocationList(
              categories.slice(0, 2),
              'Thể loại du lịch phổ biến',
            )}
            {renderLocationList(cities.slice(0, 3), 'Thành phố nổi bật')}
            {renderLocationList(hotels.slice(0, 3), 'Khách sạn nổi bật')}
          </div>
        );
    }
  };

  return (
    <SlideUpModal
      isOpen={isOpen}
      onClose={onClose}
      title="Chọn địa điểm"
      height="tall"
    >
      <div className="flex flex-col h-full">
        {/* Search bar */}
        <div className="px-4 py-3 bg-white sticky top-0 z-20 border-b border-gray-200">
          <div className="relative rounded-md shadow-sm">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
            </div>
            <input
              ref={searchInputRef}
              type="text"
              className="block w-full pl-10 pr-10 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              placeholder="Tìm kiếm địa điểm, khách sạn..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />
            {searchTerm && (
              <button
                type="button"
                className="absolute inset-y-0 right-0 flex items-center justify-center w-10"
                onClick={() => setSearchTerm('')}
              >
                <XMarkIcon className="h-5 w-5 text-gray-400" />
              </button>
            )}
          </div>

          {/* Show current selection as a chip if exists and search is empty */}
          {currentSelection && !searchTerm && (
            <div className="mt-2 flex">
              <button
                className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-medium flex items-center mr-2"
                onClick={() => setSearchTerm(currentSelection.name)}
              >
                {currentSelection.name}
                <XMarkIcon className="ml-1 h-3 w-3" />
              </button>
            </div>
          )}
        </div>

        {/* Category tabs */}
        <div className="px-4 py-2 bg-white border-b border-gray-200">
          <div className="flex space-x-3 overflow-x-auto scrollbar-hide">
            <button
              onClick={() => setActiveTab('all')}
              className={`whitespace-nowrap px-3 py-1.5 text-sm font-medium rounded-full ${
                activeTab === 'all'
                  ? 'bg-blue-100 text-blue-800'
                  : 'bg-gray-100 text-gray-700'
              }`}
            >
              Tất cả
            </button>
            <button
              onClick={() => setActiveTab('cities')}
              className={`whitespace-nowrap px-3 py-1.5 text-sm font-medium rounded-full ${
                activeTab === 'cities'
                  ? 'bg-blue-100 text-blue-800'
                  : 'bg-gray-100 text-gray-700'
              }`}
            >
              Thành phố
            </button>
            <button
              onClick={() => setActiveTab('hotels')}
              className={`whitespace-nowrap px-3 py-1.5 text-sm font-medium rounded-full ${
                activeTab === 'hotels'
                  ? 'bg-blue-100 text-blue-800'
                  : 'bg-gray-100 text-gray-700'
              }`}
            >
              Khách sạn
            </button>
            <button
              onClick={() => setActiveTab('categories')}
              className={`whitespace-nowrap px-3 py-1.5 text-sm font-medium rounded-full ${
                activeTab === 'categories'
                  ? 'bg-blue-100 text-blue-800'
                  : 'bg-gray-100 text-gray-700'
              }`}
            >
              Thể loại
            </button>
          </div>
        </div>

        {/* Content area */}
        <div className="flex-1 overflow-y-auto">
          {searchResults.length === 0 && searchTerm.trim() !== '' ? (
            <div className="p-8 text-center text-gray-500">
              <p>Không tìm thấy kết quả phù hợp</p>

              {/* Add button to use custom input */}
              {allowCustomInput && searchTerm.trim() && (
                <button
                  className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-md font-medium hover:bg-blue-700 transition-colors"
                  onClick={handleUseCustomValue}
                >
                  Sử dụng &quot;{searchTerm.trim()}&quot;
                </button>
              )}
            </div>
          ) : (
            renderContent()
          )}
        </div>

        {/* Footer with custom value button */}
        {allowCustomInput && searchTerm.trim() && searchResults.length > 0 && (
          <div className="px-4 py-4 border-t border-gray-200 bg-gray-50">
            <button
              className="w-full py-2.5 px-4 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center"
              onClick={handleUseCustomValue}
            >
              <MapPinIcon className="h-5 w-5 mr-2" />
              Sử dụng &quot;{searchTerm.trim()}&quot;
            </button>
          </div>
        )}
      </div>
    </SlideUpModal>
  );
};

export default LocationPickerModal;
