'use client'
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Title, Paragraph } from '../../atoms/Typography';
import SearchForm from '../../molecules/SearchForm';

const HeroSection = () => {
  const [isMounted, setIsMounted] = useState(false);
  const [randomVideo, setRandomVideo] = useState('');

  // Function to randomly select a video
  const selectRandomVideo = () => {
    const videoNumber = Math.floor(Math.random() * 4) + 1;
    return `/videos/plane-background-${videoNumber}.mp4`;
  };

  useEffect(() => {
    setIsMounted(true);
    setRandomVideo(selectRandomVideo());
  }, []);

  return (
    <section className="relative h-screen flex items-center">
      {/* Video Background */}
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        {isMounted ? (
          <video
            className="absolute inset-0 min-w-full min-h-full object-cover"
            autoPlay
            loop
            muted
            playsInline
            preload="none"
          >
            <source src={randomVideo} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        ) : (
          <div className="absolute inset-0 bg-gradient-to-b from-blue-900 via-gray-900 to-black">
            <div className="absolute inset-0 bg-[url('/images/world-map-dots.png')] bg-center bg-no-repeat bg-contain opacity-20"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: [0.4, 0.8, 0.4] }}
                transition={{ 
                  repeat: Infinity, 
                  duration: 2.5,
                  ease: "easeInOut" 
                }}
                className="w-40 h-40 rounded-full bg-blue-500/20 flex items-center justify-center"
              >
                <motion.div 
                  initial={{ scale: 0.8 }}
                  animate={{ scale: [0.8, 1.1, 0.8] }}
                  transition={{ 
                    repeat: Infinity, 
                    duration: 3,
                    ease: "easeInOut" 
                  }}
                  className="text-blue-400 text-6xl"
                >
                  ✈️
                </motion.div>
              </motion.div>
            </div>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/80" />
      </div>
      
      <div className="relative z-10 container mx-auto px-4">
        <div className="text-center mb-8">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <Title className="text-white mb-6 text-4xl md:text-6xl">
              Khám phá thế giới cùng <span className="text-blue-400">Vietnam Tickets</span>
            </Title>
            <Paragraph className="text-gray-200 max-w-2xl mx-auto mb-8 text-lg">
              Đặt vé máy bay, khách sạn và tour du lịch với giá tốt nhất. Trải nghiệm dịch vụ đẳng cấp và an tâm trong mọi hành trình.
            </Paragraph>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              <div className="flex justify-center space-x-8 mb-10">
                <div className="text-center">
                  <div className="text-white text-3xl font-bold mb-1">500+</div>
                  <div className="text-gray-300 text-sm">Điểm đến</div>
                </div>
                <div className="text-center">
                  <div className="text-white text-3xl font-bold mb-1">150K+</div>
                  <div className="text-gray-300 text-sm">Khách hàng hài lòng</div>
                </div>
                <div className="text-center">
                  <div className="text-white text-3xl font-bold mb-1">24/7</div>
                  <div className="text-gray-300 text-sm">Hỗ trợ khách hàng</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
        
        <SearchForm />
      </div>
    </section>
  );
};

export default HeroSection;
