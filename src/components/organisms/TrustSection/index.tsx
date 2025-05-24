import React from 'react';
import { motion } from 'framer-motion';
import {
  UserGroupIcon,
  GlobeAltIcon,
  PaperAirplaneIcon,
  ClockIcon,
} from '@heroicons/react/24/outline';
import { Title, Subtitle } from '../../atoms/Typography';

// Simplified stats items with only essential content
const statsItems = [
  {
    icon: <UserGroupIcon className="w-8 h-8" />,
    count: '150K+',
    label: 'Khách hàng',
    color: 'from-blue-600 to-blue-400',
  },
  {
    icon: <GlobeAltIcon className="w-8 h-8" />,
    count: '500+',
    label: 'Điểm đến',
    color: 'from-blue-600 to-blue-500', // Made more vibrant
  },
  {
    icon: <PaperAirplaneIcon className="w-8 h-8 rotate-45" />,
    count: '25+',
    label: 'Đối tác hàng không',
    color: 'from-blue-700 to-blue-500',
  },
  {
    icon: <ClockIcon className="w-8 h-8" />,
    count: '15+',
    label: 'Năm kinh nghiệm',
    color: 'from-blue-800 to-blue-600',
  },
];

const TrustSection: React.FC = () => {
  return (
    <section className="py-8 bg-gradient-to-r from-blue-50 to-indigo-50 relative overflow-hidden">
      {/* Top color line */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500"></div>

      <div className="container mx-auto px-4 px-4 md:px-8 lg:px-12 xl:px-16 max-w-screen-xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6">
          <div className="md:flex md:items-baseline md:gap-4 relative">
            <Subtitle className="text-blue-600 mb-1 md:mb-0">
              Tại sao chọn Vietnam Tickets
            </Subtitle>
            <div className="relative">
              <Title variant="h2" className="text-2xl md:text-3xl">
                Đối tác du lịch đáng tin cậy của bạn
              </Title>
              {/* Animation line as underline below title */}
              <motion.div
                className="hidden md:block h-1 bg-gradient-to-r from-blue-300 to-transparent rounded-full mt-2"
                initial={{ width: 0 }}
                whileInView={{ width: '100%' }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.5 }}
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5">
          {statsItems.map((item, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-xl shadow-lg overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{
                y: -5,
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
                transition: { duration: 0.2 },
              }}
            >
              <div className="p-4 flex items-center">
                <div
                  className={`bg-gradient-to-br ${item.color} p-2.5 rounded-full mr-3 text-white shrink-0`}
                >
                  {item.icon}
                </div>
                <div>
                  <motion.div
                    className="text-xl md:text-2xl font-bold text-gray-800"
                    initial={{ scale: 0.5 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      type: 'spring',
                      stiffness: 200,
                      delay: 0.2 + index * 0.1,
                    }}
                  >
                    {item.count}
                  </motion.div>
                  <div className="text-gray-600 font-medium text-sm md:text-base">
                    {item.label}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
