import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { Title, Subtitle, Paragraph } from '../../atoms/Typography';
import Button from '../../atoms/Button';

// Mock data for destination suggestions
const suggestions = [
  {
    id: 'sg1',
    title: 'Khám phá Đông Nam Á',
    description: 'Trải nghiệm văn hóa đa dạng và phong cảnh tuyệt đẹp tại các quốc gia Đông Nam Á.',
    image: 'https://picsum.photos/800/600?random=40',
    destinations: ['Bangkok', 'Singapore', 'Kuala Lumpur', 'Bali', 'Manila'],
    color: 'from-blue-500/80 to-indigo-700/80'
  },
  {
    id: 'sg2',
    title: 'Khám phá Biển đảo Việt Nam',
    description: 'Nghỉ dưỡng tại những bãi biển và đảo đẹp nhất Việt Nam.',
    image: 'https://picsum.photos/800/600?random=41',
    destinations: ['Phú Quốc', 'Nha Trang', 'Đà Nẵng', 'Côn Đảo', 'Lý Sơn'],
    color: 'from-cyan-500/80 to-blue-700/80'
  },
  {
    id: 'sg3',
    title: 'Du lịch Văn hóa & Di sản',
    description: 'Khám phá các di sản văn hóa và lịch sử đặc sắc.',
    image: 'https://picsum.photos/800/600?random=42',
    destinations: ['Hội An', 'Huế', 'Ninh Bình', 'Hà Giang', 'Sapa'],
    color: 'from-amber-500/80 to-orange-700/80'
  }
];

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { 
      duration: 0.8,
      ease: "easeOut"
    }
  }
};

const SuggestionsSection = () => {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <Subtitle className="text-blue-600 mb-2">Gợi ý cho bạn</Subtitle>
          <Title variant="h2" className="mb-4">Khám phá điểm đến tiếp theo</Title>
          <Paragraph className="max-w-2xl mx-auto text-gray-600">
            Dựa trên lịch sử du lịch và sở thích của bạn, chúng tôi gợi ý những điểm đến tuyệt vời sau đây
          </Paragraph>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {suggestions.map((item, index) => (
            <motion.div
              key={item.id}
              className="rounded-xl overflow-hidden shadow-lg h-full"
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={index}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
            >
              <div className="relative h-64">
                <Image 
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${item.color}`}></div>
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-white text-sm opacity-90 mb-4">{item.description}</p>
                </div>
              </div>
              <div className="p-6 bg-white">
                <h4 className="font-medium text-gray-800 mb-3">Điểm đến phổ biến:</h4>
                <div className="flex flex-wrap gap-2 mb-4">
                  {item.destinations.map((dest, i) => (
                    <span 
                      key={i} 
                      className="inline-block px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-sm"
                    >
                      {dest}
                    </span>
                  ))}
                </div>
                <Button variant="outline" href={`/suggestions/${item.id}`} className="w-full">
                  Khám phá ngay
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SuggestionsSection;
