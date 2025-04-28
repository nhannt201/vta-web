'use client';
import React from 'react';
import Link from 'next/link';
import { PaperAirplaneIcon } from '@heroicons/react/24/outline';

interface BookingCTAProps {
  title: string;
  subtitle: string;
  compact?: boolean;
}

const BookingCTA: React.FC<BookingCTAProps> = ({
  title,
  subtitle,
  compact = false,
}) => {
  return (
    <div
      className={`bg-white rounded-xl shadow-sm overflow-hidden border border-gray-200 ${
        compact ? 'p-4' : 'p-6'
      }`}
    >
      <div className="flex flex-col">
        <div
          className={`font-bold ${
            compact ? 'text-lg' : 'text-xl'
          } mb-2 text-blue-700`}
        >
          {title}
        </div>
        <p className={`${compact ? 'text-sm mb-3' : 'mb-4'} text-gray-600`}>
          {subtitle}
        </p>

        <Link
          href="/ve-may-bay"
          className="flex items-center justify-center bg-blue-600 text-white hover:bg-blue-700 transition-all duration-200 font-medium rounded-lg py-3 px-6 hover:shadow-md"
        >
          <PaperAirplaneIcon className="h-5 w-5 mr-2 transform rotate-45" />
          <span className="text-base md:text-lg">Đặt vé máy bay</span>
        </Link>

        {!compact && (
          <div className="mt-4 flex flex-col md:flex-row items-center justify-between text-sm text-gray-600">
            <div className="flex items-center mb-2 md:mb-0">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
              <span>Đặt vé dễ dàng</span>
            </div>
            <div className="flex items-center mb-2 md:mb-0">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
              <span>Giá tốt nhất</span>
            </div>
            <div className="flex items-center">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
              <span>Hỗ trợ 24/7</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookingCTA;
