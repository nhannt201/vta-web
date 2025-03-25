import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Title, Subtitle, Paragraph } from '../../atoms/Typography';

// Types of accommodations
const stayTypes = [
  {
    id: 'resort',
    title: 'Khu nghỉ dưỡng',
    description: 'Trải nghiệm đẳng cấp 5 sao với đầy đủ tiện nghi',
    image: 'https://picsum.photos/800/500?random=60',
    count: 256,
    color: 'from-blue-500/70 to-blue-700/70'
  },
  {
    id: 'villa',
    title: 'Biệt thự',
    description: 'Không gian riêng tư, sang trọng cho gia đình và nhóm bạn',
    image: 'https://picsum.photos/800/500?random=61',
    count: 189,
    color: 'from-green-500/70 to-green-700/70'
  },
  {
    id: 'homestay',
    title: 'Homestay',
    description: 'Trải nghiệm văn hóa địa phương với giá thành hợp lý',
    image: 'https://picsum.photos/800/500?random=62',
    count: 421,
    color: 'from-amber-500/70 to-amber-700/70'
  },
  {
    id: 'hotel',
    title: 'Khách sạn',
    description: 'Tiện nghi đầy đủ tại trung tâm các thành phố lớn',
    image: 'https://picsum.photos/800/500?random=63',
    count: 735,
    color: 'from-indigo-500/70 to-indigo-700/70'
  },
  {
    id: 'apartment',
    title: 'Căn hộ',
    description: 'Không gian sống hiện đại với đầy đủ tiện nghi',
    image: 'https://picsum.photos/800/500?random=64',
    count: 312,
    color: 'from-purple-500/70 to-purple-700/70'
  },
  {
    id: 'bungalow',
    title: 'Bungalow',
    description: 'Nhà gỗ ven biển hoặc bên sườn núi với thiết kế độc đáo',
    image: 'https://picsum.photos/800/500?random=65',
    count: 147,
    color: 'from-teal-500/70 to-teal-700/70'
  },
];

const itemVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { 
    opacity: 1,
    scale: 1,
    transition: { 
      type: "spring", 
      duration: 0.6 
    }
  }
};

const ExploreStaysSection = () => {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <Subtitle className="text-blue-600 mb-2">Khám phá chỗ ở</Subtitle>
          <Title variant="h2" className="mb-4">Tìm theo loại hình lưu trú</Title>
          <Paragraph className="max-w-2xl mx-auto text-gray-600">
            Từ khu nghỉ dưỡng sang trọng đến homestay mang đậm bản sắc văn hóa địa phương, 
            khám phá đa dạng các loại hình lưu trú phù hợp với phong cách của bạn
          </Paragraph>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {stayTypes.map((type, index) => (
            <motion.div
              key={type.id}
              className="relative overflow-hidden rounded-xl h-64 group"
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              whileHover={{ y: -5 }}
              custom={index}
            >
              <Image 
                src={type.image}
                alt={type.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              
              <div className={`absolute inset-0 bg-gradient-to-t ${type.color} transition-opacity duration-300`}></div>
              
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <h3 className="text-xl font-bold text-white mb-1">{type.title}</h3>
                <p className="text-white text-sm opacity-90 mb-2">{type.description}</p>
                <div className="flex justify-between items-center">
                  <p className="text-white text-sm">{type.count} chỗ ở</p>
                  <Link 
                    href={`/hotels/types/${type.id}`} 
                    className="text-white text-sm font-medium hover:underline"
                  >
                    Khám phá →
                  </Link>
                </div>
              </div>
              
              {/* Hover effect overlay */}
              <motion.div 
                className="absolute inset-0 bg-black/10 pointer-events-none"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExploreStaysSection;
