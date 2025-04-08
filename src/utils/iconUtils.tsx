import React from "react";
import {
  WifiIcon,
  TvIcon,
  HomeModernIcon,
  SparklesIcon,
  CakeIcon,
  ShieldCheckIcon,
  StarIcon,
  BuildingStorefrontIcon,
  KeyIcon,
  TruckIcon,
} from "@heroicons/react/24/outline";

// Define type for amenity icon details
interface AmenityIconDetails {
  icon: React.ReactElement;
  bgColor: string;
  textColor: string;
}

// Map amenity names to their appropriate Heroicon and color
export const getAmenityDetails = (
  amenity: string,
  useConsistentColors = false,
): AmenityIconDetails => {
  const amenityLower = amenity.toLowerCase();

  // Set consistent colors if requested
  if (useConsistentColors) {
    // Return icon with consistent blue color scheme
    const getIcon = () => {
      if (amenityLower.includes("wifi") || amenityLower.includes("internet")) {
        return <WifiIcon className="h-4 w-4" />;
      }

      if (
        amenityLower.includes("tv") ||
        amenityLower.includes("tivi") ||
        amenityLower.includes("television")
      ) {
        return <TvIcon className="h-4 w-4" />;
      }

      if (
        amenityLower.includes("điều hòa") ||
        amenityLower.includes("máy lạnh") ||
        amenityLower.includes("air") ||
        amenityLower.includes("ac")
      ) {
        return <HomeModernIcon className="h-4 w-4" />;
      }

      if (
        amenityLower.includes("hồ bơi") ||
        amenityLower.includes("pool") ||
        amenityLower.includes("swimming")
      ) {
        return <SparklesIcon className="h-4 w-4" />;
      }

      if (
        amenityLower.includes("bữa sáng") ||
        amenityLower.includes("breakfast") ||
        amenityLower.includes("ăn sáng")
      ) {
        return <CakeIcon className="h-4 w-4" />;
      }

      if (
        amenityLower.includes("bảo vệ") ||
        amenityLower.includes("an ninh") ||
        amenityLower.includes("security")
      ) {
        return <ShieldCheckIcon className="h-4 w-4" />;
      }

      if (
        amenityLower.includes("nhà hàng") ||
        amenityLower.includes("restaurant")
      ) {
        return <BuildingStorefrontIcon className="h-4 w-4" />;
      }

      if (
        amenityLower.includes("đỗ xe") ||
        amenityLower.includes("parking") ||
        amenityLower.includes("bãi xe")
      ) {
        return <TruckIcon className="h-4 w-4" />;
      }

      if (
        amenityLower.includes("lễ tân") ||
        amenityLower.includes("reception")
      ) {
        return <KeyIcon className="h-4 w-4" />;
      }

      // Default icon for unmatched amenities
      return <StarIcon className="h-4 w-4" />;
    };

    return {
      icon: getIcon(),
      bgColor: "bg-blue-50",
      textColor: "text-blue-600",
    };
  }

  // Original varied color implementation
  if (amenityLower.includes("wifi") || amenityLower.includes("internet")) {
    return {
      icon: <WifiIcon className="h-4 w-4" />,
      bgColor: "bg-blue-50",
      textColor: "text-blue-600",
    };
  }

  if (
    amenityLower.includes("tv") ||
    amenityLower.includes("tivi") ||
    amenityLower.includes("television")
  ) {
    return {
      icon: <TvIcon className="h-4 w-4" />,
      bgColor: "bg-purple-50",
      textColor: "text-purple-600",
    };
  }

  if (
    amenityLower.includes("điều hòa") ||
    amenityLower.includes("máy lạnh") ||
    amenityLower.includes("air") ||
    amenityLower.includes("ac")
  ) {
    return {
      icon: <HomeModernIcon className="h-4 w-4" />,
      bgColor: "bg-green-50",
      textColor: "text-green-600",
    };
  }

  if (
    amenityLower.includes("hồ bơi") ||
    amenityLower.includes("pool") ||
    amenityLower.includes("swimming")
  ) {
    return {
      icon: <SparklesIcon className="h-4 w-4" />,
      bgColor: "bg-cyan-50",
      textColor: "text-cyan-600",
    };
  }

  if (
    amenityLower.includes("bữa sáng") ||
    amenityLower.includes("breakfast") ||
    amenityLower.includes("ăn sáng")
  ) {
    return {
      icon: <CakeIcon className="h-4 w-4" />,
      bgColor: "bg-amber-50",
      textColor: "text-amber-600",
    };
  }

  if (
    amenityLower.includes("bảo vệ") ||
    amenityLower.includes("an ninh") ||
    amenityLower.includes("security")
  ) {
    return {
      icon: <ShieldCheckIcon className="h-4 w-4" />,
      bgColor: "bg-red-50",
      textColor: "text-red-600",
    };
  }

  if (
    amenityLower.includes("nhà hàng") ||
    amenityLower.includes("restaurant")
  ) {
    return {
      icon: <BuildingStorefrontIcon className="h-4 w-4" />,
      bgColor: "bg-orange-50",
      textColor: "text-orange-600",
    };
  }

  if (
    amenityLower.includes("đỗ xe") ||
    amenityLower.includes("parking") ||
    amenityLower.includes("bãi xe")
  ) {
    return {
      icon: <TruckIcon className="h-4 w-4" />,
      bgColor: "bg-gray-50",
      textColor: "text-gray-600",
    };
  }

  if (amenityLower.includes("lễ tân") || amenityLower.includes("reception")) {
    return {
      icon: <KeyIcon className="h-4 w-4" />,
      bgColor: "bg-pink-50",
      textColor: "text-pink-600",
    };
  }

  // Default icon and color for unmatched amenities
  return {
    icon: <StarIcon className="h-4 w-4" />,
    bgColor: "bg-gray-50",
    textColor: "text-gray-600",
  };
};

// Updated to use consistent colors option
export const getAmenityIcon = (
  amenity: string,
  size: "sm" | "md" | "lg" = "md",
  useConsistentColors = false,
) => {
  const { icon, bgColor, textColor } = getAmenityDetails(
    amenity,
    useConsistentColors,
  );

  // Size classes based on parameter
  let containerClasses = "";
  let iconSize = "";

  switch (size) {
    case "sm":
      containerClasses = "h-6 w-6 mr-2";
      iconSize = "h-3 w-3";
      break;
    case "lg":
      containerClasses = "h-10 w-10 mr-3";
      iconSize = "h-5 w-5";
      break;
    case "md":
    default:
      containerClasses = "h-8 w-8 mr-3";
      iconSize = "h-4 w-4";
      break;
  }

  // Return JSX directly with a new instance of the icon instead of cloning
  return (
    <div
      className={`${bgColor} ${containerClasses} rounded-full flex items-center justify-center flex-shrink-0`}
    >
      <div className={textColor}>
        {/* Recreate the icon based on type rather than cloning */}
        {React.isValidElement(icon) &&
          React.createElement(icon.type, {
            className: iconSize,
          })}
      </div>
    </div>
  );
};
