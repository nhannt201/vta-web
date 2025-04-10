'use client';
import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronRightIcon } from '@heroicons/react/24/outline';

// Popular tour destinations
const popularDestinations = [
    {
        name: 'Hạ Long',
        slug: 'ha-long',
        description: 'Khám phá vẻ đẹp kỳ vĩ của vịnh Hạ Long',
        image: '/images/destinations/halong.jpg',
    },
    {
        name: 'Hội An',
        slug: 'hoi-an',
        description: 'Thành phố cổ đầy màu sắc và văn hóa đặc sắc',
        image: '/images/destinations/hoian.jpg',
    },
    {
        name: 'Phú Quốc',
        slug: 'phu-quoc',
        description: 'Thiên đường biển đảo với bãi biển cát trắng mịn',
        image: '/images/destinations/phuquoc.jpg',
    },
    {
        name: 'Sapa',
        slug: 'sapa',
        description: 'Ruộng bậc thang và văn hóa dân tộc vùng cao',
        image: '/images/destinations/sapa.png',
    },
];

// Popular tour types
const tourTypes = [
    {
        name: 'Tour Văn Hóa',
        slug: 'tour-van-hoa',
        description: 'Khám phá văn hóa và lịch sử độc đáo',
    },
    {
        name: 'Tour Thiên Nhiên',
        slug: 'tour-thien-nhien',
        description: 'Trải nghiệm vẻ đẹp thiên nhiên hùng vĩ',
    },
    {
        name: 'Tour Biển Đảo',
        slug: 'tour-bien-dao',
        description: 'Tận hưởng không khí trong lành của biển xanh',
    },
    {
        name: 'Tour Mạo Hiểm',
        slug: 'tour-mao-hiem',
        description: 'Các hoạt động mạo hiểm và thử thách',
    },
    {
        name: 'Tour Ẩm Thực',
        slug: 'tour-am-thuc',
        description: 'Khám phá ẩm thực đặc sắc của các vùng miền',
    },
    {
        name: 'Tour Nghỉ Dưỡng',
        slug: 'tour-nghi-duong',
        description: 'Thư giãn tại các khu nghỉ dưỡng cao cấp',
    },
];

const ExploreTours: React.FC = () => {
    return (
        <div className="py-12">
            <div className="mb-10">
                <h2 className="text-2xl sm:text-3xl font-bold mb-2">
                    Khám phá điểm đến nổi tiếng
                </h2>
                <p className="text-gray-600">
                    Các địa điểm du lịch hấp dẫn hàng đầu Việt Nam đang chờ đón bạn
                </p>
            </div>

            {/* Popular destinations grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
                {popularDestinations.map((destination, index) => (
                    <motion.div
                        key={destination.slug}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className="group cursor-pointer"
                    >
                        <Link href={`/tour-du-lich?q=${destination.name}`}>
                            <div className="relative h-48 sm:h-56 lg:h-64 w-full rounded-xl overflow-hidden mb-3">
                                <Image
                                    src={destination.image}
                                    alt={destination.name}
                                    fill
                                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                                <div className="absolute bottom-4 left-4 right-4">
                                    <h3 className="text-white font-bold text-lg drop-shadow-md">
                                        {destination.name}
                                    </h3>
                                    <p className="text-white/90 text-sm drop-shadow-md">
                                        {destination.description}
                                    </p>
                                </div>
                            </div>
                        </Link>
                    </motion.div>
                ))}
            </div>

            {/* Popular tour types section */}
            <div className="mb-8">
                <h2 className="text-2xl sm:text-3xl font-bold mb-2">
                    Khám phá theo loại tour
                </h2>
                <p className="text-gray-600">
                    Lựa chọn trải nghiệm du lịch phù hợp với sở thích của bạn
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {tourTypes.map((tourType, index) => (
                    <motion.div
                        key={tourType.slug}
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: index * 0.1 }}
                    >
                        <Link href={`/tour-du-lich?type=${tourType.slug}`}>
                            <div className="bg-white p-4 rounded-lg border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all duration-300 flex justify-between items-center">
                                <div>
                                    <h3 className="font-medium text-gray-800">{tourType.name}</h3>
                                    <p className="text-gray-500 text-sm">{tourType.description}</p>
                                </div>
                                <ChevronRightIcon className="h-5 w-5 text-blue-500" />
                            </div>
                        </Link>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default ExploreTours;
