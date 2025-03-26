import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { Title, Subtitle, Paragraph } from '../../atoms/Typography';
import { ChevronRightIcon, ChevronLeftIcon, StarIcon, QuoteIcon } from '@heroicons/react/24/solid';
import { ChatBubbleLeftIcon, UserCircleIcon } from '@heroicons/react/24/outline';

// Enhanced mock data for testimonials
const testimonials = [
  {
    id: 1,
    content: 'VietName Tickets mang đến trải nghiệm đặt vé máy bay tuyệt vời nhất mà tôi từng có. Giao diện trực quan, thanh toán nhanh chóng và luôn tìm được giá tốt nhất cho mọi chuyến đi của tôi.',
    author: 'Nguyễn Thị Minh',
    position: 'Product Manager, FPT Software',
    avatar: 'https://picsum.photos/100/100?random=1',
    rating: 5,
    location: 'Hà Nội',
    travelType: 'Du lịch công tác'
  },
  {
    id: 2,
    content: 'Chuyến du lịch gia đình đến Đà Nẵng của chúng tôi thành công rực rỡ nhờ VietName Tickets. Từ vé máy bay đến phòng khách sạn và tour tham quan, mọi thứ đều được sắp xếp hoàn hảo, không một sai sót.',
    author: 'Trần Văn Hùng',
    position: 'Giảng viên Đại học',
    avatar: 'https://picsum.photos/100/100?random=2',
    rating: 5,
    location: 'TP. Hồ Chí Minh',
    travelType: 'Du lịch gia đình'
  },
  {
    id: 3,
    content: 'Tôi đã tiết kiệm được hơn 35% chi phí cho chuyến du lịch châu Âu nhờ đặt combo qua VietName Tickets. Dịch vụ hỗ trợ khách hàng 24/7 thực sự đáng tin cậy, đặc biệt khi tôi gặp vấn đề về lịch bay.',
    author: 'Phạm Thị Lan',
    position: 'Marketing Director, Shopee',
    avatar: 'https://picsum.photos/100/100?random=3',
    rating: 4,
    location: 'Đà Nẵng',
    travelType: 'Du lịch quốc tế'
  },
  {
    id: 4,
    content: 'VietName Tickets không chỉ giúp tôi tìm được những chuyến bay giá rẻ mà còn gợi ý những điểm đến tuyệt vời phù hợp với ngân sách. Đặc biệt ấn tượng với tính năng so sánh giá và đặt phòng nhanh chóng.',
    author: 'Lê Thanh Tùng',
    position: 'Freelance Photographer',
    avatar: 'https://picsum.photos/100/100?random=4',
    rating: 5,
    location: 'Nha Trang',
    travelType: 'Du lịch khám phá'
  },
];

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoplayEnabled, setAutoplayEnabled] = useState(true);
  
  // Autoplay functionality
  useEffect(() => {
    if (!autoplayEnabled) return;
    
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    
    return () => clearInterval(timer);
  }, [activeIndex, autoplayEnabled]);
  
  // Pause autoplay on hover
  const handleMouseEnter = () => setAutoplayEnabled(false);
  const handleMouseLeave = () => setAutoplayEnabled(true);
  
  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };
  
  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };
  
  return (
    <div className="relative bg-blue-50 overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute w-64 h-64 rounded-full bg-blue-100 opacity-30 blur-xl"
          style={{ top: '5%', left: '-5%' }}
          animate={{ 
            x: [0, 20, 0],
            y: [0, 15, 0],
          }}
          transition={{ 
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        <motion.div
          className="absolute w-80 h-80 rounded-full bg-blue-200 opacity-20 blur-xl"
          style={{ bottom: '-10%', right: '-5%' }}
          animate={{ 
            x: [0, -20, 0],
            y: [0, -15, 0],
          }}
          transition={{ 
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        <motion.div 
          className="absolute w-40 h-40 border-2 border-dashed border-blue-300 rounded-full opacity-20"
          style={{ top: '10%', right: '10%' }}
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        />
        
        <motion.div 
          className="absolute w-24 h-24 border border-blue-200 rounded-lg opacity-20"
          style={{ bottom: '15%', left: '20%', rotate: '45deg' }}
          animate={{ 
            rotate: [45, 60, 45],
            scale: [1, 1.1, 1],
          }}
          transition={{ 
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut" 
          }}
        />
      </div>
      
      <section className="py-20 relative z-10"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Subtitle className="text-blue-600 mb-2">Đánh giá từ khách hàng</Subtitle>
            <Title variant="h2" className="mb-4">Khách hàng nói gì về chúng tôi</Title>
            <div className="w-20 h-1 bg-blue-500 mx-auto mt-4 mb-6 rounded-full"></div>
            <Paragraph className="max-w-2xl mx-auto text-gray-600">
              Khám phá những trải nghiệm thực tế từ hàng nghìn khách hàng đã sử dụng dịch vụ của VietName Tickets
            </Paragraph>
          </div>
          
          <div className="max-w-6xl mx-auto">
            <div className="relative">
              {/* Main testimonial */}
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden relative">
                <div className="absolute top-0 left-0 w-full h-2 bg-blue-500"></div>
                
                <div className="grid grid-cols-1 lg:grid-cols-2">
                  {/* Left side - Content */}
                  <div className="p-8 lg:p-12 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center mb-6">
                        <ChatBubbleLeftIcon className="h-7 w-7 text-blue-500 mr-3" />
                        <h3 className="text-lg text-blue-600 font-medium">Đánh giá chân thực</h3>
                      </div>
                      
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={testimonials[activeIndex].id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -20 }}
                          transition={{ duration: 0.5 }}
                        >
                          <div className="relative mb-8">
                            <svg className="text-blue-100 h-16 w-16 absolute -top-6 -left-4 transform -scale-x-100 -rotate-10" fill="currentColor" viewBox="0 0 32 32">
                              <path d="M10 8c-3.866 0-7 3.134-7 7s3.134 7 7 7 7-3.134 7-7-3.134-7-7-7zm12 0c-3.866 0-7 3.134-7 7s3.134 7 7 7 7-3.134 7-7-3.134-7-7-7z" />
                            </svg>
                            <p className="text-gray-700 text-lg leading-relaxed relative z-10 pl-2">
                              {testimonials[activeIndex].content}
                            </p>
                          </div>
                          
                          <div className="flex flex-wrap items-center gap-4 mb-6">
                            <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm flex items-center">
                              <UserCircleIcon className="h-4 w-4 mr-1" />
                              {testimonials[activeIndex].location}
                            </span>
                            <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm">
                              {testimonials[activeIndex].travelType}
                            </span>
                          </div>
                        </motion.div>
                      </AnimatePresence>
                    </div>
                    
                    <div>
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={testimonials[activeIndex].id}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -20 }}
                          transition={{ duration: 0.5, delay: 0.1 }}
                        >
                          <div className="flex items-center">
                            <div className="mr-4 relative w-14 h-14 rounded-full overflow-hidden border-2 border-blue-100">
                              <Image 
                                src={testimonials[activeIndex].avatar} 
                                alt={testimonials[activeIndex].author}
                                fill
                                className="object-cover"
                              />
                            </div>
                            <div>
                              <h4 className="font-semibold text-gray-900">{testimonials[activeIndex].author}</h4>
                              <p className="text-sm text-gray-600">{testimonials[activeIndex].position}</p>
                              <div className="flex mt-1">
                                {[...Array(5)].map((_, i) => (
                                  <StarIcon 
                                    key={i} 
                                    className={`w-4 h-4 ${
                                      i < testimonials[activeIndex].rating 
                                        ? 'text-yellow-500' 
                                        : 'text-gray-300'
                                    }`} 
                                  />
                                ))}
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      </AnimatePresence>
                    </div>
                  </div>
                  
                  {/* Right side - Image */}
                  <div className="relative h-80 lg:h-auto">
                    <Image
                      src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1471&q=80"
                      alt="Satisfied customers"
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-blue-600/30 mix-blend-overlay"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <motion.div
                        className="w-28 h-28 flex items-center justify-center bg-white/30 backdrop-blur-sm rounded-full"
                        animate={{ scale: [1, 1.05, 1] }}
                        transition={{ 
                          duration: 3,
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                      >
                        <span className="text-5xl">💯</span>
                      </motion.div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Navigation controls */}
              <div className="mt-10 flex justify-center items-center space-x-4">
                <button
                  onClick={prevTestimonial}
                  className="p-2 rounded-full border border-blue-300 text-blue-600 hover:bg-blue-50 hover:text-blue-700 hover:border-blue-400 transition-all"
                  aria-label="Previous"
                >
                  <ChevronLeftIcon className="w-5 h-5" />
                </button>
                
                <div className="flex space-x-3">
                  {testimonials.map((item, index) => (
                    <button
                      key={item.id}
                      className={`rounded-full transition-all duration-300 ${
                        index === activeIndex 
                          ? "bg-blue-500 w-8 h-3" 
                          : 'bg-gray-300 hover:bg-blue-300 w-3 h-3'
                      }`}
                      onClick={() => setActiveIndex(index)}
                      aria-label={`Xem đánh giá của ${item.author}`}
                    />
                  ))}
                </div>
                
                <button
                  onClick={nextTestimonial}
                  className="p-2 rounded-full border border-blue-300 text-blue-600 hover:bg-blue-50 hover:text-blue-700 hover:border-blue-400 transition-all"
                  aria-label="Next"
                >
                  <ChevronRightIcon className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Testimonials;
