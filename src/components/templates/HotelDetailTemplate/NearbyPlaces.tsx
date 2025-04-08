import React, { useState } from "react";
import { NearbyPlace } from "@/types/content";
import {
  ArrowPathRoundedSquareIcon,
  BuildingStorefrontIcon,
  BeakerIcon,
  ShoppingBagIcon,
  SparklesIcon,
  GlobeAsiaAustraliaIcon,
} from "@heroicons/react/24/outline";

import { MapPinIcon } from "@heroicons/react/24/solid";

interface NearbyPlacesProps {
  nearbyPlaces: NearbyPlace[];
  coordinates?: { lat: number; lng: number };
}

const NearbyPlaces: React.FC<NearbyPlacesProps> = ({
  nearbyPlaces,
  coordinates,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [isMapVisible, setIsMapVisible] = useState(false);

  // Skip rendering if no nearby places
  if (!nearbyPlaces || nearbyPlaces.length === 0) return null;

  // Get unique categories
  const categories = [
    {
      id: "all",
      name: "Tất cả",
      icon: <GlobeAsiaAustraliaIcon className="h-4 w-4 sm:h-5 sm:w-5" />,
    },
    ...Array.from(new Set(nearbyPlaces.map((place) => place.type))).map(
      (type) => ({
        id: type,
        name: getCategoryName(type),
        icon: getCategoryIcon(type),
      }),
    ),
  ];

  // Filter places by active category
  const filteredPlaces =
    activeCategory === "all"
      ? nearbyPlaces
      : nearbyPlaces.filter((place) => place.type === activeCategory);

  // Helper functions for category display
  function getCategoryName(type: string): string {
    const categoryMap: Record<string, string> = {
      attraction: "Điểm tham quan",
      restaurant: "Nhà hàng",
      shop: "Mua sắm",
      beach: "Bãi biển",
      entertainment: "Giải trí",
      transit: "Giao thông",
    };
    return categoryMap[type] || type;
  }

  function getCategoryIcon(type: string) {
    switch (type) {
      case "attraction":
        return <BuildingStorefrontIcon className="h-4 w-4 sm:h-5 sm:w-5" />;
      case "restaurant":
        return <BuildingStorefrontIcon className="h-4 w-4 sm:h-5 sm:w-5" />;
      case "shop":
        return <ShoppingBagIcon className="h-4 w-4 sm:h-5 sm:w-5" />;
      case "beach":
        return <SparklesIcon className="h-4 w-4 sm:h-5 sm:w-5" />;
      case "entertainment":
        return <BeakerIcon className="h-4 w-4 sm:h-5 sm:w-5" />;
      case "transit":
        return <ArrowPathRoundedSquareIcon className="h-4 w-4 sm:h-5 sm:w-5" />;
      default:
        return <MapPinIcon className="h-4 w-4 sm:h-5 sm:w-5" />;
    }
  }

  // Helper function to get color based on distance
  const getDistanceColor = (distance: string) => {
    // Parse distance assuming format like "0.5 km" or "800 m"
    const value = parseFloat(distance.split(" ")[0]);
    const unit = distance.split(" ")[1];

    // Convert to meters for comparison
    const meters = unit === "km" ? value * 1000 : value;

    if (meters <= 300) return "text-green-600 bg-green-50";
    if (meters <= 1000) return "text-blue-600 bg-blue-50";
    return "text-gray-600 bg-gray-50";
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 mb-6">
      <div className="flex justify-between items-center mb-4 sm:mb-6">
        <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 flex items-center">
          <MapPinIcon className="h-5 w-5 sm:h-6 sm:w-6 text-red-500 mr-2" />
          Địa điểm lân cận
        </h2>

        {/* Toggle map button (simplified) */}
        {coordinates && (
          <button
            onClick={() => setIsMapVisible(!isMapVisible)}
            className="text-xs sm:text-sm text-blue-600 hover:text-blue-800 flex items-center"
          >
            {isMapVisible ? "Ẩn bản đồ" : "Xem bản đồ"}
          </button>
        )}
      </div>

      {/* Category tabs - horizontally scrollable on small screens */}
      <div className="mb-4 overflow-x-auto hide-scrollbar">
        <div className="flex space-x-1 sm:space-x-2 min-w-max pb-1">
          {categories.map((category) => (
            <button
              key={category.id}
              className={`px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg text-xs sm:text-sm flex items-center whitespace-nowrap ${
                activeCategory === category.id
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-800 hover:bg-gray-200"
              }`}
              onClick={() => setActiveCategory(category.id)}
            >
              <span className="mr-1">{category.icon}</span>
              {category.name}
            </button>
          ))}
        </div>
      </div>

      {/* Map view (placeholder) */}
      {isMapVisible && coordinates && (
        <div className="h-60 sm:h-72 lg:h-80 bg-gray-100 rounded-lg mb-4 flex items-center justify-center">
          {/* Map would be implemented here with actual coordinates */}
          <div className="text-center p-4">
            <p className="text-gray-500 text-xs sm:text-sm">
              Bản đồ hiện chưa khả dụng - Tọa độ: {coordinates.lat},{" "}
              {coordinates.lng}
            </p>
          </div>
        </div>
      )}

      {/* Places grid - adjust columns based on screen size */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
        {filteredPlaces.map((place, index) => (
          <div
            key={index}
            className="border border-gray-100 rounded-lg overflow-hidden hover:shadow-md transition-shadow"
          >
            <div className="flex items-start p-3 sm:p-4">
              <div className="mr-3 mt-1">{getCategoryIcon(place.type)}</div>

              <div className="flex-1 min-w-0">
                <h3 className="font-medium text-sm sm:text-base mb-1 text-gray-900 truncate">
                  {place.name}
                </h3>

                {place.description && (
                  <p className="text-xs sm:text-sm text-gray-600 line-clamp-2 mb-1">
                    {place.description}
                  </p>
                )}

                <div className="flex items-center">
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full ${getDistanceColor(
                      place.distance,
                    )}`}
                  >
                    {place.distance}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty state if no places match the filter */}
      {filteredPlaces.length === 0 && (
        <div className="bg-gray-50 rounded-lg p-4 sm:p-6 text-center">
          <p className="text-gray-500 text-sm sm:text-base">
            Không tìm thấy địa điểm nào cho danh mục này
          </p>
        </div>
      )}

      {/* Mobile view note */}
      <div className="mt-4 pt-3 border-t border-gray-100">
        <p className="text-xs sm:text-sm text-gray-500">
          Khoảng cách được tính theo đường chim bay từ khách sạn
        </p>
      </div>
    </div>
  );
};

export default NearbyPlaces;
