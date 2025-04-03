import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Title, Subtitle } from "@/components/atoms/Typography";
import { TagIcon, FireIcon, ArrowRightIcon } from "@heroicons/react/24/outline";

// Mock promotions data for the news section
const promotions = [
  {
    id: 1,
    title: "Tour Hạ Long 2 ngày 1 đêm",
    image: "https://picsum.photos/400/300?random=1",
    price: 2500000,
    discountPrice: 2000000,
    discountPercent: 20,
    location: "Hạ Long, Quảng Ninh",
    url: "/tour/ha-long-2n1d",
  },
  {
    id: 2,
    title: "Khám phá Đà Nẵng - Hội An 3 ngày 2 đêm",
    image: "https://picsum.photos/400/300?random=2",
    price: 3800000,
    discountPrice: 3230000,
    discountPercent: 15,
    location: "Đà Nẵng - Hội An",
    url: "/tour/da-nang-hoi-an-3n2d",
  },
  {
    id: 3,
    title: "Tour Đà Lạt Thành Phố Sương Mù 4N3Đ",
    image: "https://picsum.photos/400/300?random=3",
    price: 4500000,
    discountPrice: 3600000,
    discountPercent: 20,
    location: "Đà Lạt, Lâm Đồng",
    url: "/tour/da-lat-4n3d",
  },
  {
    id: 4,
    title: "Khám phá Phú Quốc 3 ngày 2 đêm",
    image: "https://picsum.photos/400/300?random=4",
    price: 5200000,
    discountPrice: 4160000,
    discountPercent: 20,
    location: "Phú Quốc, Kiên Giang",
    url: "/tour/phu-quoc-3n2d",
  },
];

// Format price to VND
const formatPrice = (price: number) => {
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
    minimumFractionDigits: 0,
  }).format(price);
};

const PromotionCard = ({
  promotion,
}: {
  promotion: (typeof promotions)[0];
}) => {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden transition-all hover:shadow-md">
      <div className="relative">
        <div className="relative h-40 overflow-hidden">
          <Image
            src={promotion.image}
            alt={promotion.title}
            fill
            className="object-cover transition-transform group-hover:scale-105"
          />
        </div>
        <div className="absolute top-3 left-3">
          <span className="bg-red-600 text-white text-xs font-bold px-2 py-1 rounded flex items-center">
            <FireIcon className="h-3 w-3 mr-1" />
            Giảm {promotion.discountPercent}%
          </span>
        </div>
      </div>

      <div className="p-4">
        <div className="flex items-center text-xs text-gray-500 mb-2">
          <TagIcon className="h-3 w-3 mr-1" />
          <span>{promotion.location}</span>
        </div>

        <h3 className="font-bold text-gray-800 mb-2 line-clamp-2 h-12">
          <Link
            href={promotion.url}
            className="hover:text-blue-600 transition-colors"
          >
            {promotion.title}
          </Link>
        </h3>

        <div className="flex items-baseline gap-2 mb-3">
          <span className="text-lg font-bold text-blue-600">
            {formatPrice(promotion.discountPrice)}
          </span>
          <span className="text-sm text-gray-500 line-through">
            {formatPrice(promotion.price)}
          </span>
        </div>

        <Link
          href={promotion.url}
          className="block w-full bg-blue-600 text-white text-center py-2 rounded-md hover:bg-blue-700 transition-colors text-sm font-medium"
        >
          Xem chi tiết
        </Link>
      </div>
    </div>
  );
};

const PromotionsInNews: React.FC = () => {
  return (
    <section className="py-8 px-4 bg-gray-50 rounded-xl">
      <div className="text-center mb-8">
        <Subtitle className="text-blue-600 mb-2">Ưu đãi đặc biệt</Subtitle>
        <Title variant="h2">Tour khuyến mãi hấp dẫn</Title>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {promotions.map((promotion) => (
          <PromotionCard key={promotion.id} promotion={promotion} />
        ))}
      </div>

      <div className="text-center mt-8">
        <Link
          href="/khuyen-mai"
          className="inline-flex items-center px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Xem tất cả khuyến mãi
          <ArrowRightIcon className="h-4 w-4 ml-2" />
        </Link>
      </div>
    </section>
  );
};

export default PromotionsInNews;
