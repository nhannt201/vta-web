import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { Title, Subtitle, Paragraph } from '../../atoms/Typography';
import Button from '../../atoms/Button';
import { siteConfig } from '../../../config/site';
import { 
  ChevronRightIcon, 
  ChevronLeftIcon,
  HeartIcon,
  LightBulbIcon,
  TagIcon,
  ArrowRightIcon
} from '@heroicons/react/24/outline';

// Travel inspirations data
const inspirations = [
  {
    id: 1,
    title: 'Du lịch gia đình',
    description: 'Những điểm đến thân thiện với trẻ em, có nhiều hoạt động vui chơi giải trí phù hợp cho cả gia đình.',
    tags: ['Gia đình', 'Vui chơi', 'An toàn'],
    image: 'https://picsum.photos/800/600?random=70',
    icon: '🏡',
  },
  {
    id: 2,
    title: 'Du lịch mạo hiểm',
    description: 'Trải nghiệm những hoạt động cảm giác mạnh, thử thách bản thân với các môn thể thao mạo hiểm.',
    tags: ['Mạo hiểm', 'Trải nghiệm', 'Thử thách'],
    image: 'https://picsum.photos/800/600?random=71',
    icon: '🧗',
  },
  {
    id: 3,
    title: 'Du lịch văn hóa',
    description: 'Khám phá di sản văn hóa độc đáo, tìm hiểu lịch sử và phong tục tập quán địa phương.',
    tags: ['Văn hóa', 'Di sản', 'Lịch sử'],
    image: 'https://picsum.photos/800/600?random=72',
    icon: '🏛️',
  },
  {
    id: 4,
    title: 'Du lịch ẩm thực',
    description: 'Hành trình khám phá ẩm thực đặc sắc từ món ăn đường phố đến nhà hàng cao cấp.',
    tags: ['Ẩm thực', 'Món ngon', 'Trải nghiệm'],
    image: 'https://picsum.photos/800/600?random=73',
    icon: '🍜',
  },
  {
    id: 5,
    title: 'Du lịch sinh thái',
    description: 'Gần gũi với thiên nhiên, bảo vệ môi trường và trải nghiệm lối sống bền vững.',
    tags: ['Sinh thái', 'Thiên nhiên', 'Bền vững'],
    image: 'https://picsum.photos/800/600?random=74',
    icon: '🌿',
  },
];

const tagIcons: Record<string, JSX.Element> = {
  'Gia đình': <HeartIcon className="w-4 h-4" />,
  'Mạo hiểm': <LightBulbIcon className="w-4 h-4" />,
  'Trải nghiệm': <LightBulbIcon className="w-4 h-4" />,
  'Văn hóa': <LightBulbIcon className="w-4 h-4" />,
  'Ẩm thực': <LightBulbIcon className="w-4 h-4" />,
  'Sinh thái': <LightBulbIcon className="w-4 h-4" />,
};

const TravelInspirationSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoplayEnabled, setAutoplayEnabled] = useState(true);
  const activeInspiration = inspirations[activeIndex];
  
  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % inspirations.length);
  };
  
  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + inspirations.length) % inspirations.length);
  };
  
  // Autoplay functionality
  useEffect(() => {
    if (!autoplayEnabled) return;
    
    const timer = setInterval(() => {
      nextSlide();
    }, 5000);
    
    return () => clearInterval(timer);
  }, [activeIndex, autoplayEnabled]);
  
  // Pause autoplay on hover
  const handleMouseEnter = () => setAutoplayEnabled(false);
  const handleMouseLeave = () => setAutoplayEnabled(true);
  
  return (
    <div className="relative bg-white">
      <div className="absolute inset-0 opacity-5"></div>
      <section className="py-24 relative z-10">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center mb-16">
            <Subtitle className="text-blue-600 mb-3">Cảm hứng du lịch</Subtitle>
            <Title variant="h2" className="mb-4 text-4xl font-bold text-gray-800">Khơi nguồn đam mê khám phá</Title>
            <div className="w-20 h-1 bg-blue-500 mx-auto mt-4 mb-6 rounded-full"></div>
            <Paragraph className="max-w-2xl mx-auto text-gray-600">
              Khám phá những trải nghiệm du lịch độc đáo phù hợp với phong cách và sở thích của bạn
            </Paragraph>
          </div>
          
          <div 
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <div className="lg:col-span-5 order-2 lg:order-1">
              <div className="relative z-10 bg-white p-8 rounded-2xl shadow-xl border border-blue-100">
                <div className="absolute -top-6 -left-6 w-16 h-16 rounded-2xl flex items-center justify-center text-3xl bg-blue-500 text-white shadow-lg">
                  {activeInspiration.icon}
                </div>
                
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeInspiration.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.5 }}
                    className="text-left pt-8"
                  >
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">{activeInspiration.title}</h3>
                    <p className="text-gray-700 mb-6 leading-relaxed">{activeInspiration.description}</p>
                    
                    <div className="flex flex-wrap gap-2 mb-8">
                      {activeInspiration.tags.map((tag, i) => (
                        <span 
                          key={i} 
                          className="px-3 py-1.5 bg-blue-50 text-blue-700 rounded-full text-sm flex items-center gap-1.5 transition hover:bg-blue-100"
                        >
                          <TagIcon className="w-3.5 h-3.5" />
                          {tag}
                        </span>
                      ))}
                    </div>
                    
                    <Button 
                      variant="primary" 
                      href={`/travel-inspiration/${activeInspiration.id}`}
                      className="group flex items-center gap-2 bg-blue-500 hover:bg-blue-600"
                    >
                      Khám phá ngay
                      <ArrowRightIcon className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </motion.div>
                </AnimatePresence>
              </div>
              
              <div className="mt-10 flex justify-center lg:justify-start">
                <div className="flex items-center space-x-4">
                  <button
                    onClick={prevSlide}
                    className="p-2 rounded-full border border-blue-300 text-blue-600 hover:bg-blue-50 hover:text-blue-700 hover:border-blue-400 transition-all"
                    aria-label="Previous"
                  >
                    <ChevronLeftIcon className="w-5 h-5" />
                  </button>
                  
                  <div className="flex space-x-3">
                    {inspirations.map((item, index) => (
                      <button
                        key={item.id}
                        className={`rounded-full transition-all duration-300 ${
                          index === activeIndex 
                            ? "bg-blue-500 w-8 h-3" 
                            : 'bg-gray-300 hover:bg-blue-300 w-3 h-3'
                        }`}
                        onClick={() => setActiveIndex(index)}
                        aria-label={`Xem ${item.title}`}
                      />
                    ))}
                  </div>
                  
                  <button
                    onClick={nextSlide}
                    className="p-2 rounded-full border border-blue-300 text-blue-600 hover:bg-blue-50 hover:text-blue-700 hover:border-blue-400 transition-all"
                    aria-label="Next"
                  >
                    <ChevronRightIcon className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
            
            <div className="lg:col-span-7 lg:order-2">
              <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl">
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
                      priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
                    
                    <motion.div 
                      className="absolute bottom-0 left-0 p-6 w-full"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3, duration: 0.5 }}
                    >
                      <div className="inline-block px-3 py-1 bg-blue-500/80 backdrop-blur-sm text-white rounded-lg mb-2">
                        {activeInspiration.icon} {activeInspiration.tags[0]}
                      </div>
                      <h4 className="text-white text-xl font-bold">{activeInspiration.title}</h4>
                    </motion.div>
                  </motion.div>
                </AnimatePresence>
                
                {/* Image number indicator */}
                <div className="absolute top-4 right-4 bg-blue-500/70 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm">
                  {activeIndex + 1}/{inspirations.length}
                </div>
              </div>
            </div>
          </div>
          
          {/* Image thumbnails */}
          <div className="hidden lg:flex mt-8 gap-3 justify-center">
            {inspirations.map((item, index) => (
              <motion.div
                key={item.id}
                whileHover={{ y: -5 }}
                className={`relative cursor-pointer h-16 w-16 rounded-xl overflow-hidden ${
                  index === activeIndex 
                    ? 'ring-2 ring-blue-500 shadow-lg shadow-blue-200' 
                    : 'ring-1 ring-gray-200 hover:ring-blue-300'
                }`}
                onClick={() => setActiveIndex(index)}
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover"
                />
                {index === activeIndex && (
                  <div className="absolute inset-0 bg-blue-500/30"></div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default TravelInspirationSection;
