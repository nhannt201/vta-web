import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLongRightIcon } from '@heroicons/react/24/outline';

interface StayType {
  id: string;
  title: string;
  description: string;
  image: string;
  count: number;
  color: string;
}

const stayTypes: StayType[] = [
  {
    id: 'hotel',
    title: 'Khách sạn',
    description: 'Nghỉ dưỡng thoải mái với đầy đủ tiện nghi',
    image: 'https://picsum.photos/id/1031/600/400',
    count: 2451,
    color: 'from-blue-500/70 to-blue-700/70',
  },
  {
    id: 'resort',
    title: 'Resort',
    description: 'Trải nghiệm nghỉ dưỡng cao cấp',
    image: 'https://picsum.photos/id/1039/600/400',
    count: 853,
    color: 'from-green-500/70 to-green-700/70',
  },
  {
    id: 'homestay',
    title: 'Homestay',
    description: 'Không gian ấm cúng như ở nhà',
    image: 'https://picsum.photos/id/184/600/400',
    count: 1254,
    color: 'from-amber-500/70 to-amber-700/70',
  },
  {
    id: 'villa',
    title: 'Biệt thự',
    description: 'Không gian riêng tư và sang trọng',
    image: 'https://picsum.photos/id/238/600/400',
    count: 564,
    color: 'from-purple-500/70 to-purple-700/70',
  },
];

const ExploreStays: React.FC = () => {
  return (
    <section className="py-6 sm:py-8 md:py-12 mt-4 sm:mt-6">
      <div className="mb-5 sm:mb-8">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-1 sm:mb-2">
          Khám phá theo loại hình lưu trú
        </h2>
        <p className="text-sm sm:text-base text-gray-600">
          Tìm không gian lưu trú phù hợp với phong cách của bạn
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
        {stayTypes.map(type => (
          <Link
            key={type.id}
            href={`/khach-san?q=${type.id}`}
            className="group block relative rounded-lg sm:rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow"
          >
            <div className="relative h-40 sm:h-44 md:h-48">
              <Image
                src={type.image}
                alt={type.title}
                fill
                sizes="(max-width: 640px) 95vw, (max-width: 768px) 45vw, (max-width: 1024px) 30vw, 23vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              {/* Gradient overlay */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${type.color} opacity-80 group-hover:opacity-70 transition-opacity`}
              ></div>

              <div className="absolute inset-0 p-3 sm:p-4 md:p-5 flex flex-col justify-between">
                <div className="text-white">
                  <h3 className="font-bold text-lg sm:text-xl mb-0.5 sm:mb-1">
                    {type.title}
                  </h3>
                  <p className="text-white/90 text-xs sm:text-sm">
                    {type.description}
                  </p>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-white text-xs sm:text-sm font-medium">
                    {type.count.toLocaleString()} chỗ nghỉ
                  </span>
                  <span className="bg-white/20 rounded-full p-1 group-hover:bg-white/30 transition">
                    <ArrowLongRightIcon className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                  </span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default ExploreStays;
