import React, { useState, useEffect, useRef } from "react";
import { MapPinIcon, XMarkIcon, HomeIcon } from "@heroicons/react/24/outline";

// Define a proper interface for location items
interface LocationItem {
  id: string;
  name: string;
  type: "city" | "category"; // Union type to restrict possible values
}

// Dữ liệu cho các địa điểm phổ biến - giữ nguyên như đã có
const popularLocations: LocationItem[] = [
  { id: "hanoi", name: "Hà Nội", type: "city" },
  { id: "hochiminh", name: "TP. Hồ Chí Minh", type: "city" },
  { id: "danang", name: "Đà Nẵng", type: "city" },
  { id: "nhatrang", name: "Nha Trang", type: "city" },
  { id: "phuquoc", name: "Phú Quốc", type: "city" },
  { id: "dalat", name: "Đà Lạt", type: "city" },
  { id: "halong", name: "Hạ Long", type: "city" },
  { id: "hoian", name: "Hội An", type: "city" },
];

// Dữ liệu cho các loại hình du lịch - giữ nguyên như đã có
const travelTypes: LocationItem[] = [
  { id: "beach", name: "Biển", type: "category" },
  { id: "mountain", name: "Núi", type: "category" },
  { id: "countryside", name: "Nông thôn", type: "category" },
  { id: "city", name: "Thành phố", type: "category" },
];

interface LocationInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  id?: string;
  labelText?: string;
}

const LocationInput: React.FC<LocationInputProps> = ({
  value,
  onChange,
  placeholder = "Địa điểm, khách sạn hoặc từ khóa...",
  className = "",
  id = "location-input",
  labelText = "Điểm đến",
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [searchResults, setSearchResults] = useState<LocationItem[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Mô phỏng xử lý tìm kiếm
  useEffect(() => {
    if (value.length > 0) {
      // Lọc kết quả từ cả địa điểm và loại hình
      const filtered = [
        ...popularLocations.filter((loc) =>
          loc.name.toLowerCase().includes(value.toLowerCase())
        ),
        ...travelTypes.filter((type) =>
          type.name.toLowerCase().includes(value.toLowerCase())
        ),
      ];
      setSearchResults(filtered);
    } else {
      // Nếu không có giá trị tìm kiếm, hiển thị tất cả các địa điểm phổ biến
      setSearchResults([...popularLocations]);
    }
  }, [value]);

  // Xử lý click bên ngoài để đóng dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node) &&
        inputRef.current &&
        !inputRef.current.contains(event.target as Node)
      ) {
        setIsFocused(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleFocus = () => {
    setIsFocused(true);
  };

  const handleClear = () => {
    onChange("");
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  const handleSelect = (location: LocationItem) => {
    onChange(location.name);
    setIsFocused(false);
  };

  return (
    <div className={`relative ${className}`}>
      <div className="relative">
        {/* Icon */}
        <div className="absolute left-2 sm:left-3 top-1/2 transform -translate-y-1/2 flex items-center justify-center w-4 h-4 sm:w-5 sm:h-5 bg-blue-100 rounded-full">
          <HomeIcon className="h-2 w-2 sm:h-2.5 sm:w-2.5 text-blue-700" />
        </div>

        {/* Standardized Floating Label - align precisely with the top border */}
        <div className="absolute left-10 sm:left-12 top-0 transform -translate-y-[50%] z-20 pointer-events-none">
          <span className="bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded-sm text-[8px] sm:text-[10px] font-medium whitespace-nowrap">
            {labelText}
          </span>
        </div>

        <input
          id={id}
          ref={inputRef}
          type="text"
          className="w-full pl-8 sm:pl-10 pr-8 sm:pr-10 py-2 sm:py-3 text-xs sm:text-sm border border-gray-300 focus:border-gray-500 rounded-lg focus:outline-none focus:ring-1 focus:ring-gray-500 transition-all"
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={handleFocus}
        />

        {/* Clear button - fixed positioning for mobile */}
        {value && (
          <button
            type="button"
            className="absolute right-2 sm:right-3 top-1/2 transform -translate-y-1/2 flex items-center justify-center w-6 h-6"
            onClick={handleClear}
            aria-label="Xóa tìm kiếm"
          >
            <XMarkIcon className="h-4 w-4 sm:h-5 sm:w-5 text-gray-400" />
          </button>
        )}
      </div>

      {/* Dropdown kết quả tìm kiếm */}
      {isFocused && (
        <div
          ref={dropdownRef}
          className="absolute z-50 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-y-auto"
        >
          {/* Phần tiêu đề */}
          {value.length === 0 && (
            <div className="px-4 py-2 text-xs font-medium text-gray-500 bg-gray-50 border-b border-gray-100">
              Địa điểm phổ biến
            </div>
          )}

          {/* Danh sách kết quả */}
          <div className="py-1">
            {searchResults.length > 0 ? (
              searchResults.map((item) => (
                <div
                  key={`${item.type}-${item.id}`}
                  className="px-4 py-2 hover:bg-gray-50 cursor-pointer flex items-center"
                  onClick={() => handleSelect(item)}
                >
                  {item.type === "city" ? (
                    <MapPinIcon className="h-5 w-5 text-gray-400 mr-2" />
                  ) : (
                    <HomeIcon className="h-5 w-5 text-gray-400 mr-2" />
                  )}
                  <div>
                    <div className="text-sm text-gray-700">{item.name}</div>
                    <div className="text-xs text-gray-500">
                      {item.type === "city" ? "Thành phố" : "Loại hình du lịch"}
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="px-4 py-2 text-sm text-gray-500">
                Không tìm thấy kết quả phù hợp
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default LocationInput;
