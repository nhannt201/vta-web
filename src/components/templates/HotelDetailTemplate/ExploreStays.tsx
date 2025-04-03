import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLongRightIcon } from "@heroicons/react/24/outline";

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
    id: "hotels",
    title: "Khách sạn",
    description: "Nghỉ dưỡng thoải mái với đầy đủ tiện nghi",
    image: "https://picsum.photos/id/1031/600/400",
    count: 2451,
    color: "from-blue-500/70 to-blue-700/70",
  },
  {
    id: "resorts",
    title: "Resort",
    description: "Trải nghiệm nghỉ dưỡng cao cấp",
    image: "https://picsum.photos/id/1039/600/400",
    count: 853,
    color: "from-green-500/70 to-green-700/70",
  },
  {
    id: "homestays",
    title: "Homestay",
    description: "Không gian ấm cúng như ở nhà",
    image: "https://picsum.photos/id/184/600/400",
    count: 1254,
    color: "from-amber-500/70 to-amber-700/70",
  },
  {
    id: "villas",
    title: "Biệt thự",
    description: "Không gian riêng tư và sang trọng",
    image: "https://picsum.photos/id/238/600/400",
    count: 564,
    color: "from-purple-500/70 to-purple-700/70",
  },
];

const ExploreStays: React.FC = () => {
  return (
    <section className="py-12 mt-6">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Khám phá theo loại hình lưu trú
        </h2>
        <p className="text-gray-600">
          Tìm không gian lưu trú phù hợp với phong cách của bạn
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stayTypes.map((type) => (
          <Link
            key={type.id}
            href={`/khach-san?q=${type.id}`}
            className="group block relative rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow"
          >
            <div className="relative h-48">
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

              <div className="absolute inset-0 p-5 flex flex-col justify-between">
                <div className="text-white">
                  <h3 className="font-bold text-xl mb-1">{type.title}</h3>
                  <p className="text-white/90 text-sm">{type.description}</p>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-white font-medium">
                    {type.count.toLocaleString()} chỗ nghỉ
                  </span>
                  <span className="bg-white/20 rounded-full p-1 group-hover:bg-white/30 transition">
                    <ArrowLongRightIcon className="h-5 w-5 text-white" />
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
