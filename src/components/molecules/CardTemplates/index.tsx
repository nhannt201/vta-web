import React, { ReactNode } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Button from "../../atoms/Button";
import { MapPinIcon, PlusIcon } from "@heroicons/react/24/solid";
import {
  BaseCardProps,
  ContentRowProps,
  IconContentProps,
} from "@/types/components";

// Base card container that handles animations and layout
export const BaseCard = ({
  image,
  title,
  description,
  index,
  actionLink,
  actionText = "Khám phá ngay",
  className = "",
  imageHeight = "h-40 sm:h-48 lg:h-52",
  contentHeight = "h-[calc(100%-10rem)] sm:h-[calc(100%-12rem)] lg:h-[calc(100%-13rem)]",
  cardHeight = "h-[420px] sm:h-[480px] lg:h-[500px]",
  priority = false,
  children,
}: BaseCardProps & { children: ReactNode }) => {
  // Find the special content slot components
  const childArray = React.Children.toArray(children);
  const bottomImageBar = childArray.find(
    (child) => React.isValidElement(child) && child.type === BottomImageBar,
  );

  const contentElements = childArray.filter(
    (child) =>
      React.isValidElement(child) &&
      child.type !== FeatureBadge &&
      child.type !== DiscountBadge &&
      child.type !== BottomImageBar,
  );

  const featureBadge = childArray.find(
    (child) => React.isValidElement(child) && child.type === FeatureBadge,
  );

  const discountBadge = childArray.find(
    (child) => React.isValidElement(child) && child.type === DiscountBadge,
  );

  return (
    <motion.div
      className={`flex-shrink-0 w-[260px] xs:w-[300px] sm:w-72 md:w-80 lg:w-[340px] ${cardHeight} rounded-xl overflow-hidden shadow-lg bg-white ${className}`}
      initial={{ opacity: 0, x: 50 }}
      whileInView={{
        opacity: 1,
        x: 0,
        transition: {
          duration: 0.7,
          delay: index * 0.1,
          ease: [0.25, 0.1, 0.25, 1],
        },
      }}
      viewport={{ once: true, margin: "-50px" }}
      whileHover={{
        y: -8,
        zIndex: 30,
        boxShadow:
          "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
        transition: { duration: 0.2 },
      }}
    >
      {/* Top image section */}
      <div className={`relative ${imageHeight}`}>
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover"
          sizes="(max-width: 400px) 260px, (max-width: 640px) 300px, (max-width: 768px) 288px, (max-width: 1024px) 320px, 340px"
          priority={priority || index < 2}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>

        {featureBadge}
        {discountBadge}
        {bottomImageBar}
      </div>

      {/* Content section */}
      <div className={`p-3 sm:p-5 flex flex-col ${contentHeight}`}>
        {/* Title - 2 lines */}
        <ContentRow
          fixedHeight="min-h-[2.5rem] sm:min-h-[3rem]"
          className="mb-2 sm:mb-3"
        >
          <h3 className="text-base sm:text-lg lg:text-xl font-bold text-gray-800 line-clamp-2">
            {title}
          </h3>
        </ContentRow>

        {/* Description */}
        <ContentRow
          className="mb-2 sm:mb-4"
          fixedHeight="min-h-[3rem] sm:min-h-[4rem]"
          lineClamp={3}
        >
          <p className="text-xs sm:text-sm lg:text-base text-gray-600">
            {description}
          </p>
        </ContentRow>

        {/* Content slots */}
        <div className="flex-grow space-y-2 sm:space-y-3">
          {contentElements}
        </div>

        {/* Default button if actionLink is provided and no custom action button */}
        {actionLink &&
          actionText &&
          !contentElements.some((elem) => {
            // Check if elem is PriceDisplay or contains a Button
            if (React.isValidElement(elem)) {
              if (elem.type === PriceDisplay) return true;

              // Safely check for children in props using type assertion
              const props = elem.props as Record<string, unknown>;
              if (props && props.children !== undefined) {
                const children = props.children;

                // Check if children is a single element that is a Button
                if (
                  React.isValidElement(children) &&
                  children.type === Button
                ) {
                  return true;
                }

                // Check if children is an array and any element is a Button
                if (
                  Array.isArray(children) &&
                  children.some(
                    (child) =>
                      React.isValidElement(child) && child.type === Button,
                  )
                ) {
                  return true;
                }
              }
            }
            return false;
          }) && (
            <div className="mt-3 sm:mt-4 lg:mt-5">
              <Button
                variant="primary"
                href={actionLink}
                className="w-full text-center justify-center text-xs sm:text-sm lg:text-base py-1.5 sm:py-2 lg:py-2.5"
              >
                {actionText}
              </Button>
            </div>
          )}
      </div>
    </motion.div>
  );
};

// Content row component for organizing card content
export const ContentRow = ({
  children,
  className = "",
  fixedHeight = "",
  lineClamp = 0,
}: ContentRowProps) => {
  const lineClampClass = lineClamp > 0 ? `line-clamp-${lineClamp}` : "";

  return (
    <div className={`${fixedHeight} ${className}`}>
      <div className={lineClampClass}>{children}</div>
    </div>
  );
};

// Badge components
export const FeatureBadge = ({ text = "Nổi bật" }: { text?: string }) => (
  <div className="absolute top-3 sm:top-4 left-3 sm:left-4 bg-blue-500 text-white px-2 py-0.5 sm:py-1 rounded-md text-xs sm:text-sm font-semibold shadow-lg z-10">
    {text}
  </div>
);

export const DiscountBadge = ({ text }: { text: string }) => (
  <div className="absolute top-3 sm:top-4 right-3 sm:right-4 bg-red-500 text-white px-2 py-0.5 sm:py-1 rounded-md text-xs sm:text-sm font-semibold shadow-lg z-10">
    {text}
  </div>
);

// Icon content for time, people, etc.
export const IconContent = ({ icon, text }: IconContentProps) => (
  <div className="flex items-center">
    <div className="flex-shrink-0 mr-1">{icon}</div>
    <span className="text-xs sm:text-sm truncate">{text}</span>
  </div>
);

// Bottom bar for image section with iconography
export const BottomImageBar = ({ children }: { children: ReactNode }) => (
  <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 right-3 sm:right-4 flex justify-between text-white text-xs sm:text-sm z-10">
    {children}
  </div>
);

// Rating component
export const RatingDisplay = ({
  rating,
  className = "",
}: {
  rating: number;
  className?: string;
}) => (
  <div className={`flex items-center ${className}`}>
    {[...Array(5)].map((_, i) => (
      <svg
        key={i}
        className={`w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0 ${
          i < Math.floor(rating) ? "text-yellow-400" : "text-gray-300"
        }`}
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118l-2.799-2.034c-.784-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ))}
    <span className="ml-1 text-gray-600 text-xs sm:text-sm">{rating}</span>
  </div>
);

// Price display component with action button option - improved alignment for all screens
export const PriceDisplay = ({
  price,
  originalPrice,
  actionLink,
  actionText = "Đặt ngay",
  className = "",
}: {
  price: string;
  originalPrice?: string;
  actionLink?: string;
  actionText?: string;
  className?: string;
}) => {
  // Full-width button if no price
  if (!price && actionLink) {
    return (
      <Button
        variant="primary"
        href={actionLink}
        className="w-full text-center justify-center text-xs sm:text-sm lg:text-base py-1.5 sm:py-2 lg:py-2.5"
      >
        {actionText}
      </Button>
    );
  }

  // Price with action button - with improved spacing and alignment for all screens
  return (
    <div
      className={`flex items-center justify-between w-full gap-2 sm:gap-3 lg:gap-4 ${className}`}
    >
      <div className="min-w-0 flex-shrink-0 max-w-[60%] md:max-w-[65%]">
        <div className="font-bold text-sm xs:text-base sm:text-lg lg:text-xl text-blue-600 truncate">
          {price}
        </div>
        {originalPrice && (
          <div className="text-[10px] xs:text-xs sm:text-sm text-gray-500 line-through truncate">
            {originalPrice}
          </div>
        )}
      </div>

      {actionLink && (
        <Button
          variant="primary"
          href={actionLink}
          className="text-xs sm:text-sm lg:text-base py-1 sm:py-1.5 lg:py-2 px-2 sm:px-3 lg:px-4 whitespace-nowrap"
        >
          {actionText}
        </Button>
      )}
    </div>
  );
};

// Tags/activities display with improved overflow handling
export const TagsRow = ({
  tags,
  maxTags = 3,
  className = "",
}: {
  tags: string[];
  maxTags?: number;
  className?: string;
}) => {
  // Calculate if we have additional tags to show
  const hasMoreTags = tags.length > maxTags;
  const visibleTags = tags.slice(0, maxTags);
  const remainingCount = tags.length - maxTags;

  return (
    <div
      className={`flex flex-wrap gap-1 min-h-[1.5rem] sm:min-h-[1.75rem] ${className}`}
    >
      {visibleTags.map((tag, i) => (
        <span
          key={i}
          className="inline-flex items-center px-1.5 sm:px-2 py-0.5 bg-blue-50 text-blue-700 text-[10px] sm:text-xs rounded-full truncate max-w-[80px] sm:max-w-[100px] flex-shrink-0"
        >
          {tag}
        </span>
      ))}

      {/* More activities indicator with count */}
      {hasMoreTags && (
        <span className="inline-flex items-center px-1.5 sm:px-2 py-0.5 bg-gray-50 text-gray-700 text-[10px] sm:text-xs rounded-full gap-0.5 flex-shrink-0">
          <PlusIcon className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
          <span>{remainingCount}</span>
        </span>
      )}
    </div>
  );
};

// Location row helper
export const LocationRow = ({
  location,
  icon = <MapPinIcon className="h-4 w-4 text-gray-500" />,
}: {
  location: string;
  icon?: ReactNode;
}) => (
  <ContentRow fixedHeight="min-h-[1.25rem] sm:min-h-[1.5rem]">
    <div className="flex items-center text-gray-600">
      <span className="mr-1">{icon}</span>
      <span className="text-xs sm:text-sm truncate">{location}</span>
    </div>
  </ContentRow>
);

// Amenities row helper with fixed styling
export const AmenitiesRow = ({
  amenities,
  maxItems = 3,
}: {
  amenities: string[];
  maxItems?: number;
}) => {
  // Calculate if we have additional amenities to show
  const hasMoreItems = amenities.length > maxItems;
  const visibleItems = amenities.slice(0, maxItems);
  const remainingCount = amenities.length - maxItems;

  return (
    <ContentRow fixedHeight="min-h-[1.5rem] sm:min-h-[1.75rem]">
      <div className="flex flex-wrap gap-1">
        {visibleItems.map((amenity, i) => (
          <span
            key={i}
            className="inline-flex items-center px-1.5 py-0.5 bg-gray-100 text-gray-700 text-[10px] sm:text-xs rounded-full truncate max-w-[80px] sm:max-w-[100px] flex-shrink-0"
          >
            {amenity}
          </span>
        ))}

        {/* More amenities indicator with count */}
        {hasMoreItems && (
          <span className="inline-flex items-center px-1.5 py-0.5 bg-gray-200 text-gray-700 text-[10px] sm:text-xs rounded-full gap-0.5 flex-shrink-0">
            <PlusIcon className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
            <span>{remainingCount}</span>
          </span>
        )}
      </div>
    </ContentRow>
  );
};

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = "",
  onClick,
}) => {
  return (
    <div
      className={`bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  );
};

export const CardImage: React.FC<CardProps> = ({
  children,
  className = "",
}) => {
  return <div className={`relative ${className}`}>{children}</div>;
};

export const CardContent: React.FC<CardProps> = ({
  children,
  className = "",
}) => {
  return <div className={`p-4 ${className}`}>{children}</div>;
};

export const CardTitle: React.FC<CardProps> = ({
  children,
  className = "",
}) => {
  return (
    <h3 className={`font-semibold text-lg text-gray-800 ${className}`}>
      {children}
    </h3>
  );
};

export const CardFooter: React.FC<CardProps> = ({
  children,
  className = "",
}) => {
  return (
    <div className={`mt-auto pt-3 border-t border-gray-100 ${className}`}>
      {children}
    </div>
  );
};

export const CardGridLayout: React.FC<CardProps & { columns?: number }> = ({
  children,
  className = "",
  columns = 3,
}) => {
  const colClasses = {
    1: "grid-cols-1",
    2: "grid-cols-1 md:grid-cols-2",
    3: "grid-cols-1 md:grid-cols-2 xl:grid-cols-3",
    4: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
  };

  return (
    <div
      className={`grid ${
        colClasses[columns as keyof typeof colClasses]
      } gap-6 ${className}`}
    >
      {children}
    </div>
  );
};
