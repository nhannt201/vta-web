import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { Title, Subtitle, Paragraph } from '../../atoms/Typography';
import Button from '../../atoms/Button';
import { StarIcon } from '@heroicons/react/24/solid';

// Mock data for featured stays
const featuredStays = [
  {
    id: 'hotel-1',
    name: 'Vinpearl Resort & Spa Ha Long',
    location: 'Hạ Long, Quảng Ninh',
    description: 'Khu nghỉ dưỡng 5 sao nằm trên bán đảo Rều, tầm nhìn tuyệt đẹp ra vịnh Hạ Long với bãi biển riêng.',
    price: '3.500.000₫',
    rating: 4.8,
    amenities: ['Hồ bơi', 'Spa', 'Phòng gym', 'Nhà hàng', 'Bar'],
    image: 'https://picsum.photos/800/500?random=50',
    discount: '25%'
  },
  {
    id: 'hotel-2',
    name: 'InterContinental Danang Sun Peninsula Resort',
    location: 'Đà Nẵng',
    description: 'Khu nghỉ dưỡng sang trọng được thiết kế bởi Bill Bensley, nằm trên Bán đảo Sơn Trà với tầm nhìn ra biển.',
    price: '5.600.000₫',
    rating: 4.9,
    amenities: ['Bãi biển riêng', 'Spa', 'Nhà hàng sao Michelin', 'Dịch vụ đưa đón sân bay'],
    image: 'https://picsum.photos/800/500?random=51',
    discount: '20%'
  },
  {
    id: 'hotel-3',
    name: 'Six Senses Ninh Van Bay',
    location: 'Nha Trang, Khánh Hòa',
    description: 'Biệt thự trên vách đá với hồ bơi riêng, nằm ẩn mình trong vịnh Ninh Vân với phong cảnh tuyệt đẹp.',
    price: '7.200.000₫',
    rating: 4.9,
    amenities: ['Hồ bơi riêng', 'Spa', 'Yoga', 'Lặn biển', 'Ẩm thực hữu cơ'],
    image: 'https://picsum.photos/800/500?random=52',
    discount: '15%'
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: { type: "spring", stiffness: 100 }
  }
};

const FeaturedStaysSection = () => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <Subtitle className="text-blue-600 mb-2">Chỗ ở nổi bật</Subtitle>
          <Title variant="h2" className="mb-4">Khu nghỉ dưỡng cao cấp</Title>
          <Paragraph className="max-w-2xl mx-auto text-gray-600">
            Trải nghiệm dịch vụ 5 sao đẳng cấp thế giới với những khu nghỉ dưỡng sang trọng nhất tại Việt Nam
          </Paragraph>
        </div>
        
        <motion.div 
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {featuredStays.map((stay) => (
            <motion.div
              key={stay.id}
              className="bg-white rounded-xl overflow-hidden shadow-xl h-full flex flex-col relative"
              variants={itemVariants}
              onMouseEnter={() => setHoveredId(stay.id)}
              onMouseLeave={() => setHoveredId(null)}
              whileHover={{ 
                y: -15,
                boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
              }}
            >
              {/* Discount badge */}
              {stay.discount && (
                <div className="absolute top-4 right-4 z-10 bg-red-500 text-white px-2 py-1 rounded-md text-sm font-semibold">
                  -{stay.discount}
                </div>
              )}
              
              <div className="relative h-64">
                <Image 
                  src={stay.image}
                  alt={stay.name}
                  fill
                  className="object-cover"
                />
              </div>
              
              <div className="p-6 flex-grow flex flex-col">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold text-gray-900">{stay.name}</h3>
                  <div className="flex items-center">
                    <StarIcon className="h-5 w-5 text-yellow-500" />
                    <span className="ml-1 font-medium">{stay.rating}</span>
                  </div>
                </div>
                
                <p className="text-sm text-gray-600 mb-4">{stay.location}</p>
                <p className="text-gray-700 mb-4 flex-grow">{stay.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {stay.amenities.map((amenity, i) => (
                    <span key={i} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                      {amenity}
                    </span>
                  ))}
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 text-sm">Giá mỗi đêm từ</p>
                    <p className="text-xl font-bold text-blue-600">{stay.price}</p>
                  </div>
                  <Button variant="primary" href={`/hotels/detail?id=${stay.id}`}>
                    Đặt ngay
                  </Button>
                </div>
              </div>
              
              {/* Animated hover effect */}
              <AnimatePresence>
                {hoveredId === stay.id && (
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-t from-blue-900/40 to-transparent"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  />
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>
        
        <div className="text-center mt-12">
          <Button variant="outline" size="lg" href="/hotels">
            Xem tất cả chỗ ở
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedStaysSection;
