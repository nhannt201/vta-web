import React from "react";
import Link from "next/link";
import { ArrowLongRightIcon } from "@heroicons/react/24/outline";

const stayTypes = [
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
    description: "Trải nghiệm dịch vụ đẳng cấp 5 sao",
    image: "https://picsum.photos/id/1042/600/400",
    count: 874,
    color: "from-green-500/70 to-green-700/70",
  },
  {
    id: "homestays",
    title: "Homestay",
    description: "Không gian ấm cúng như ở nhà",
    image: "https://picsum.photos/id/1048/600/400",
    count: 1523,
    color: "from-amber-500/70 to-amber-700/70",
  },
  {
    id: "villas",
    title: "Biệt thự",
    description: "Không gian riêng tư với tiện nghi cao cấp",
    image: "https://picsum.photos/id/1059/600/400",
    count: 468,
    color: "from-purple-500/70 to-purple-700/70",
  },
];

const ExploreStays: React.FC = () => {
  return (
    <div className="mt-16 mb-12">
      <div className="text-center mb-10">
        <span className="inline-block mb-2 px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
          Đa dạng lựa chọn
        </span>
        <h2 className="text-2xl md:text-3xl font-bold mb-3">
          Khám phá các loại hình lưu trú
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Từ khách sạn sang trọng đến homestay ấm cúng, khám phá đa dạng các
          loại hình lưu trú phù hợp với mọi phong cách và ngân sách.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
        {stayTypes.map((stay) => (
          <div
            key={stay.id}
            className="bg-white rounded-xl shadow-md overflow-hidden group hover:shadow-lg transition duration-300"
          >
            <div className="h-48 overflow-hidden relative">
              <img
                src={stay.image}
                alt={stay.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div
                className={`absolute inset-0 bg-gradient-to-t ${stay.color} opacity-60`}
              ></div>

              <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                <h3 className="text-xl font-bold">{stay.title}</h3>
                <div className="flex items-center mt-1">
                  <span className="bg-white/30 backdrop-blur-sm text-white px-2 py-0.5 rounded-full text-xs">
                    {stay.count.toLocaleString()} chỗ ở
                  </span>
                </div>
              </div>
            </div>

            <div className="p-4">
              <p className="text-gray-600 text-sm mb-4">{stay.description}</p>
              <Link
                href={`/khach-san?type=${stay.id}`}
                className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium text-sm"
              >
                Tham khảo
                <ArrowLongRightIcon className="h-4 w-4 ml-1" />
              </Link>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 text-center">
        <Link
          href="/khach-san"
          className="inline-flex items-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
        >
          Xem tất cả loại hình lưu trú
          <ArrowLongRightIcon className="h-5 w-5 ml-2" />
        </Link>
      </div>
    </div>
  );
};

export default ExploreStays;
