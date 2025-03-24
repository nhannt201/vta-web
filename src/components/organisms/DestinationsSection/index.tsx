import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { Title, Subtitle, Paragraph } from '../../atoms/Typography';
import Button from '../../atoms/Button';

// Mock data cho destinations
const destinations = [
  {
    id: 1,
    image: 'https://picsum.photos/800/600?random=20',
    title: 'Hạ Long Bay',
    location: 'Quảng Ninh, Việt Nam',
    description: 'Vịnh Hạ Long là một trong những kỳ quan thiên nhiên của thế giới, nổi tiếng với hàng nghìn hòn đảo đá vôi và vùng biển xanh trong.',
  },
  {
    id: 2,
    image: 'https://picsum.photos/800/600?random=21',
    title: 'Hội An',
    location: 'Quảng Nam, Việt Nam',
    description: 'Thành phố cổ Hội An là điểm đến được UNESCO công nhận với kiến trúc độc đáo và không khí yên bình đầy mê hoặc.',
  },
  {
    id: 3,
    image: 'https://picsum.photos/800/600?random=22',
    title: 'Phú Quốc',
    location: 'Kiên Giang, Việt Nam',
    description: 'Hòn đảo thiên đường với bãi biển cát trắng, nước biển trong xanh và ẩm thực hải sản phong phú.',
  },
];

const fadeInUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6 }
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const DestinationsSection = () => {
  return (
    <section id="destinations" className="py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <Subtitle className="text-blue-600 mb-2">Điểm đến nổi bật</Subtitle>
          <Title variant="h2" className="mb-4">Khám phá Việt Nam</Title>
          <Paragraph className="max-w-2xl mx-auto text-gray-600">
            Việt Nam với vẻ đẹp thiên nhiên đa dạng, văn hóa phong phú và ẩm thực đặc sắc. Hãy khám phá những điểm đến tuyệt vời nhất tại đây.
          </Paragraph>
        </div>
        
        <motion.div 
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {destinations.map((destination) => (
            <motion.div 
              key={destination.id} 
              className="bg-white rounded-xl overflow-hidden shadow-lg"
              variants={fadeInUp}
            >
              <div className="relative h-64">
                <Image 
                  src={destination.image}
                  alt={destination.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold">{destination.title}</h3>
                    <p className="text-gray-600">{destination.location}</p>
                  </div>
                  <div className="flex items-center">
                    <svg className="w-5 h-5 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118l-2.799-2.034c-.784-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                    </svg>
                    <span className="ml-1 text-gray-700">4.8</span>
                  </div>
                </div>
                <p className="text-gray-600 mb-4 line-clamp-3">{destination.description}</p>
                <Button variant="outline" href={`/destinations/${destination.id}`}>
                  Khám phá ngay
                </Button>
              </div>
            </motion.div>
          ))}
        </motion.div>
        
        <div className="text-center mt-12">
          <Button variant="primary" size="lg" href="/destinations">
            Xem tất cả điểm đến
          </Button>
        </div>
      </div>
    </section>
  );
};

export default DestinationsSection;
