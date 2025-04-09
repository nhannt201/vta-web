'use client';
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { StarIcon, ClockIcon, UserGroupIcon } from '@heroicons/react/24/solid';

interface TourItem {
  id: string;
  title: string;
  image: string;
  price: string;
  originalPrice?: string;
  rating: number;
  duration: string;
  maxGroupSize: number;
  location: string;
}

interface RelatedToursSectionProps {
  location: string;
  tags: string[];
}

const RelatedToursSection: React.FC<RelatedToursSectionProps> = ({
  location,
  tags,
}) => {
  // Mock data for tours - in real app, you would fetch these based on location and tags
  const mockTours: TourItem[] = [
    {
      id: 'tour1',
      title: `Tour khám phá ${location} 3 ngày 2 đêm`,
      image: 'https://picsum.photos/seed/tour1/600/400',
      price: '2.499.000₫',
      originalPrice: '3.299.000₫',
      rating: 4.8,
      duration: '3 ngày 2 đêm',
      maxGroupSize: 15,
      location: location,
    },
    {
      id: 'tour2',
      title: `${tags[0] || 'Di sản'
        } Tour - Khám phá di tích lịch sử ${location}`,
      image: 'https://picsum.photos/seed/tour2/600/400',
      price: '849.000₫',
      rating: 4.6,
      duration: '1 ngày',
      maxGroupSize: 20,
      location: location,
    },
    {
      id: 'tour3',
      title: `Vé tham quan ${tags[1] || 'Văn hóa'} tại ${location}`,
      image: 'https://picsum.photos/seed/tour3/600/400',
      price: '350.000₫',
      originalPrice: '450.000₫',
      rating: 4.7,
      duration: 'Vé vào cửa',
      maxGroupSize: 1,
      location: location,
    },
  ];

  if (mockTours.length === 0) {
    return null;
  }

  return (
    <div className="my-5 md:my-6 border border-gray-200 rounded-lg sm:rounded-xl p-3 sm:p-4 md:p-5 bg-gray-50">
      <div className="mb-3 sm:mb-4">
        <h3 className="text-base sm:text-lg md:text-xl font-bold text-gray-900 mb-1 sm:mb-2">
          Tour du lịch tại {location}
        </h3>
        <p className="text-gray-600 text-sm">
          Khám phá ngay những trải nghiệm du lịch tuyệt vời tại {location}
        </p>
      </div>

      {/* Use single column for mobile, 2 columns for tablets, 3 for larger screens */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
        {mockTours.map(tour => (
          <TourCard key={tour.id} tour={tour} />
        ))}
      </div>

      <div className="mt-4 sm:mt-5 text-center">
        <Link
          href={`/tours?location=${encodeURIComponent(location)}`}
          className="inline-block px-4 py-2 sm:px-5 sm:py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-200 font-medium text-xs sm:text-sm hover:shadow-md"
        >
          Xem thêm tour tại {location}
        </Link>
      </div>
    </div>
  );
};

const TourCard: React.FC<{ tour: TourItem }> = ({ tour }) => {
  return (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden border border-gray-200 hover:shadow-md transition-all duration-200 flex flex-col h-full">
      <div className="relative h-32 sm:h-36 md:h-40 w-full">
        <Image
          src={tour.image}
          alt={tour.title}
          fill
          className="object-cover"
          sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
        />
        {tour.originalPrice && (
          <div className="absolute top-2 right-2 bg-red-600 text-white text-xs font-medium px-2 py-0.5 rounded">
            Giảm giá
          </div>
        )}
      </div>

      <div className="p-2 sm:p-3 flex flex-col flex-grow">
        <h4 className="font-medium text-gray-900 mb-1 text-xs sm:text-sm line-clamp-2 min-h-[2.5rem]">
          {tour.title}
        </h4>

        <div className="flex items-center mb-1">
          <div className="flex items-center text-yellow-400">
            <StarIcon className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
            <span className="ml-1 text-xs text-gray-800">{tour.rating}</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center text-xs text-gray-500 mb-2 gap-x-1">
          <div className="flex items-center">
            <ClockIcon className="h-3 w-3 sm:h-3.5 sm:w-3.5 mr-0.5" />
            <span>{tour.duration}</span>
          </div>
          <span className="hidden xs:inline">•</span>
          <div className="flex items-center">
            <UserGroupIcon className="h-3 w-3 sm:h-3.5 sm:w-3.5 mr-0.5" />
            <span>Tối đa {tour.maxGroupSize}</span>
          </div>
        </div>

        <div className="mt-auto pt-2">
          {/* Restructured pricing and button layout to prevent overlaps */}
          <div className="flex flex-col xs:flex-row xs:justify-between xs:items-center gap-2">
            <div className="flex flex-col">
              {tour.originalPrice && (
                <span className="text-xs text-gray-500 line-through">
                  {tour.originalPrice}
                </span>
              )}
              <span className="font-bold text-sm text-blue-600">
                {tour.price}
              </span>
            </div>

            <Link
              href={`/tours/${tour.id}`}
              className="text-xs w-full xs:w-auto text-center px-2 py-1.5 bg-blue-600 text-white rounded hover:bg-blue-700 transition-all duration-200 whitespace-nowrap hover:shadow-sm"
            >
              Đặt ngay
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RelatedToursSection;
