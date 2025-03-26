import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { Title, Subtitle, Paragraph } from '../../atoms/Typography';
import Button from '../../atoms/Button';
import SectionDivider from '@/components/atoms/SectionDivider';

// Travel inspirations data
const inspirations = [
  {
    id: 1,
    title: 'Du lịch gia đình',
    description: 'Những điểm đến thân thiện với trẻ em, có nhiều hoạt động vui chơi giải trí phù hợp cho cả gia đình.',
    tags: ['Gia đình', 'Vui chơi', 'An toàn'],
    image: 'https://picsum.photos/800/600?random=70',
  },
  {
    id: 2,
    title: 'Du lịch mạo hiểm',
    description: 'Trải nghiệm những hoạt động cảm giác mạnh, thử thách bản thân với các môn thể thao mạo hiểm.',
    tags: ['Mạo hiểm', 'Trải nghiệm', 'Thử thách'],
    image: 'https://picsum.photos/800/600?random=71',
  },
  {
    id: 3,
    title: 'Du lịch văn hóa',
    description: 'Khám phá di sản văn hóa độc đáo, tìm hiểu lịch sử và phong tục tập quán địa phương.',
    tags: ['Văn hóa', 'Di sản', 'Lịch sử'],
    image: 'https://picsum.photos/800/600?random=72',
  },
  {
    id: 4,
    title: 'Du lịch ẩm thực',
    description: 'Hành trình khám phá ẩm thực đặc sắc từ món ăn đường phố đến nhà hàng cao cấp.',
    tags: ['Ẩm thực', 'Món ngon', 'Trải nghiệm'],
    image: 'https://picsum.photos/800/600?random=73',
  },
  {
    id: 5,
    title: 'Du lịch sinh thái',
    description: 'Gần gũi với thiên nhiên, bảo vệ môi trường và trải nghiệm lối sống bền vững.',
    tags: ['Sinh thái', 'Thiên nhiên', 'Bền vững'],
    image: 'https://picsum.photos/800/600?random=74',
  },
];

const TravelInspirationSection = () => {
  const lightOrange = "rgba(255, 243, 230, 0.85)";
  const [activeIndex, setActiveIndex] = useState(0);
  const activeInspiration = inspirations[activeIndex];
  
  return (
    <div className="relative" style={{ backgroundColor: lightOrange }}>
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Subtitle className="text-blue-600 mb-2">Cảm hứng du lịch</Subtitle>
            <Title variant="h2" className="mb-4">Khơi nguồn đam mê khám phá</Title>
            <Paragraph className="max-w-2xl mx-auto text-gray-600">
              Khám phá những trải nghiệm du lịch độc đáo phù hợp với phong cách và sở thích của bạn
            </Paragraph>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeInspiration.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                  className="text-left"
                >
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{activeInspiration.title}</h3>
                  <p className="text-gray-700 mb-6">{activeInspiration.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-8">
                    {activeInspiration.tags.map((tag, i) => (
                      <span 
                        key={i} 
                        className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                  
                  <Button variant="primary" href={`/travel-inspiration/${activeInspiration.id}`}>
                    Khám phá ngay
                  </Button>
                </motion.div>
              </AnimatePresence>
              
              <div className="mt-10 flex justify-center lg:justify-start">
                <div className="flex space-x-3">
                  {inspirations.map((item, index) => (
                    <button
                      key={item.id}
                      className={`w-3 h-3 rounded-full transition-all duration-300 ${
                        index === activeIndex ? 'bg-blue-600 w-6' : 'bg-gray-300'
                      }`}
                      onClick={() => setActiveIndex(index)}
                      aria-label={`Xem ${item.title}`}
                    />
                  ))}
                </div>
              </div>
            </div>
            
            <div className="lg:order-2">
              <div className="relative h-[450px] rounded-xl overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeInspiration.id}
                    className="absolute inset-0"
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.7 }}
                  >
                    <Image 
                      src={activeInspiration.image}
                      alt={activeInspiration.title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <SectionDivider 
        topColor={lightOrange}
        bottomColor="white"
        type="curve" 
        height={60}
      />
    </div>
  );
};

export default TravelInspirationSection;
