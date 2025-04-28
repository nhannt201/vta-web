'use client';
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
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
      className={`bg-white rounded-xl shadow-sm overflow-hidden border border-gray-200 ${compact ? '' : 'shadow-md'}`}
    >
      <div className="grid grid-cols-1 md:grid-cols-2">
        <div className="relative w-full h-48 sm:h-52 md:h-full">
          <Image
            src="https://picsum.photos/id/493/800/300"
            alt="Đặt vé máy bay"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-800/70 to-blue-600/40 md:via-blue-600/40 md:to-transparent"></div>
        </div>
        
        <div className="p-5 sm:p-6 md:p-7 flex flex-col justify-center">
          <div
            className={`font-bold ${
              compact ? 'text-lg' : 'text-xl sm:text-2xl'
            } mb-3 sm:mb-4 text-blue-700`}
          >
            {title}
          </div>
          <p className={`${compact ? 'text-sm mb-4' : 'mb-5'} text-gray-600`}>
            {subtitle}
          </p>

          <Link
            href="/ve-may-bay"
            className="flex items-center justify-center bg-blue-600 text-white hover:bg-blue-700 transition-all duration-200 font-medium rounded-lg py-2.5 sm:py-3 px-5 sm:px-6 text-sm sm:text-base hover:shadow-lg w-full md:w-auto md:inline-flex"
          >
            <PaperAirplaneIcon className="h-4 w-4 sm:h-5 sm:w-5 mr-2 transform rotate-45" />
            <span>Đặt vé ngay</span>
          </Link>       
   
        </div>
      </div>
    </div>
  );
};

export default BookingCTA;
