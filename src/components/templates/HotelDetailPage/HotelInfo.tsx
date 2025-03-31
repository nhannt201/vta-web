import React from 'react';
import { StarIcon, MapPinIcon, CheckCircleIcon } from '@heroicons/react/24/solid';
import { HeartIcon, ShareIcon } from '@heroicons/react/24/outline';

interface HotelInfoProps {
  title: string;
  description: string;
  location: string;
  starHotel: number;
  keywords: string[];
  amenities: string[];
}

const HotelInfo: React.FC<HotelInfoProps> = ({
  title,
  description,
  location,
  starHotel,
  keywords,
  amenities
}) => {
  return (
    <>
      {/* Header info */}
      <div className="flex justify-between items-start mb-6">
        <div>
          <div className="flex items-center space-x-2 mb-2">
            <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded">
              {keywords[0]}
            </span>
            <div className="flex items-center">
              {[...Array(starHotel)].map((_, i) => (
                <StarIcon key={i} className="h-4 w-4 text-yellow-400" />
              ))}
            </div>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{title}</h1>
          <p className="flex items-center text-gray-600">
            <MapPinIcon className="h-5 w-5 mr-1 text-red-500" />
            {location}
          </p>
        </div>
        
        <div className="flex space-x-2">
          <button className="p-2 text-gray-600 hover:text-red-500 bg-white rounded-full shadow hover:shadow-md transition">
            <HeartIcon className="h-6 w-6" />
          </button>
          <button className="p-2 text-gray-600 hover:text-blue-500 bg-white rounded-full shadow hover:shadow-md transition">
            <ShareIcon className="h-6 w-6" />
          </button>
        </div>
      </div>
      
      {/* Overview */}
      <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4">Tổng quan</h2>
        <p className="text-gray-700 leading-relaxed mb-4">{description}</p>
        
        <div className="border-t border-gray-200 pt-4 mt-4">
          <h3 className="font-medium mb-2">Tiện ích chính</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            {amenities.map((amenity, index) => (
              <div key={index} className="flex items-center">
                <CheckCircleIcon className="h-5 w-5 text-green-500 mr-2" />
                <span className="text-gray-700">{amenity}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default HotelInfo;
