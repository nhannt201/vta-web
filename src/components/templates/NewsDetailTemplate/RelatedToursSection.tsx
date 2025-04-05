import React from "react";
import Image from "next/image";
import Link from "next/link";
import { StarIcon, ClockIcon, UserGroupIcon } from "@heroicons/react/24/solid";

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
      id: "tour1",
      title: `Tour khám phá ${location} 3 ngày 2 đêm`,
      image: "https://picsum.photos/seed/tour1/600/400",
      price: "2.499.000₫",
      originalPrice: "3.299.000₫",
      rating: 4.8,
      duration: "3 ngày 2 đêm",
      maxGroupSize: 15,
      location: location,
    },
    {
      id: "tour2",
      title: `${
        tags[0] || "Di sản"
      } Tour - Khám phá di tích lịch sử ${location}`,
      image: "https://picsum.photos/seed/tour2/600/400",
      price: "849.000₫",
      rating: 4.6,
      duration: "1 ngày",
      maxGroupSize: 20,
      location: location,
    },
    {
      id: "tour3",
      title: `Vé tham quan ${tags[1] || "Văn hóa"} tại ${location}`,
      image: "https://picsum.photos/seed/tour3/600/400",
      price: "350.000₫",
      originalPrice: "450.000₫",
      rating: 4.7,
      duration: "Vé vào cửa",
      maxGroupSize: 1,
      location: location,
    },
  ];

  if (mockTours.length === 0) {
    return null;
  }

  return (
    <div className="my-8 border border-gray-200 rounded-xl p-4 sm:p-6 bg-gray-50">
      <div className="mb-6">
        <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
          Tour du lịch tại {location}
        </h3>
        <p className="text-gray-600 text-sm sm:text-base">
          Khám phá ngay những trải nghiệm du lịch tuyệt vời tại {location}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {mockTours.map((tour) => (
          <TourCard key={tour.id} tour={tour} />
        ))}
      </div>

      <div className="mt-6 text-center">
        <Link
          href={`/tours?location=${encodeURIComponent(location)}`}
          className="inline-block px-5 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-200 font-medium text-sm sm:text-base hover:shadow-md"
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
      <div className="relative h-40 w-full">
        <Image
          src={tour.image}
          alt={tour.title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {tour.originalPrice && (
          <div className="absolute top-2 right-2 bg-red-600 text-white text-xs font-medium px-2 py-1 rounded">
            Giảm giá
          </div>
        )}
      </div>

      <div className="p-3 sm:p-4 flex flex-col flex-grow">
        <h4 className="font-medium text-gray-900 mb-1 text-sm sm:text-base line-clamp-2">
          {tour.title}
        </h4>

        <div className="flex items-center mb-2">
          <div className="flex items-center text-yellow-400">
            <StarIcon className="h-3.5 w-3.5" />
            <span className="ml-1 text-xs text-gray-800">{tour.rating}</span>
          </div>
        </div>

        <div className="flex items-center text-xs text-gray-500 mb-2">
          <ClockIcon className="h-3.5 w-3.5 mr-1" />
          <span>{tour.duration}</span>
          <span className="mx-1">•</span>
          <UserGroupIcon className="h-3.5 w-3.5 mr-1" />
          <span>Tối đa {tour.maxGroupSize} người</span>
        </div>

        <div className="mt-auto pt-3">
          <div className="flex justify-between items-center">
            <div>
              {tour.originalPrice && (
                <span className="text-xs text-gray-500 line-through mr-2">
                  {tour.originalPrice}
                </span>
              )}
              <span className="font-bold text-sm sm:text-base text-blue-600">
                {tour.price}
              </span>
            </div>

            <Link
              href={`/tours/${tour.id}`}
              className="text-xs px-2.5 py-1.5 bg-blue-600 text-white rounded hover:bg-blue-700 transition-all duration-200 whitespace-nowrap hover:shadow-sm transform hover:-translate-y-0.5"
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
