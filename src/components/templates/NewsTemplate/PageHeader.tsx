import React from "react";
import { motion } from "framer-motion";
import { Title, Paragraph } from "@/components/atoms/Typography";
import { NewspaperIcon } from "@heroicons/react/24/outline";

const PageHeader: React.FC = () => {
  return (
    <section className="bg-white rounded-xl shadow-sm border border-gray-100 mb-6 overflow-hidden">
      <div className="p-4 sm:p-6 flex flex-col sm:flex-row items-center gap-4 relative">
        {/* Icon container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="flex-shrink-0"
        >
          <div className="bg-blue-100/80 p-3 rounded-full">
            <NewspaperIcon className="h-5 w-5 sm:h-6 sm:w-6 text-blue-600" />
          </div>
        </motion.div>

        {/* Text content */}
        <div className="text-center sm:text-left flex-grow">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <Title
              variant="h1"
              className="text-2xl sm:text-3xl md:text-4xl text-gray-900 font-bold mb-2"
            >
              Tin tức du lịch trong và ngoài nước
            </Title>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            <Paragraph className="text-sm sm:text-base text-gray-600">
              Cập nhật tin tức, cẩm nang và hướng dẫn du lịch mới nhất từ
              Vietnam Tickets
            </Paragraph>
          </motion.div>
        </div>

        {/* Decorative dots - made smaller and more subtle */}
        <div className="absolute right-2 bottom-2 opacity-10 z-0">
          <div className="grid grid-cols-3 gap-1">
            {Array.from({ length: 6 }).map((_, i) => (
              <motion.div
                key={i}
                className="w-1 h-1 rounded-full bg-blue-500"
                initial={{ opacity: 0.3 }}
                animate={{ opacity: [0.3, 0.8, 0.3] }}
                transition={{
                  duration: 3,
                  delay: i * 0.1,
                  repeat: Infinity,
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Bottom border with gradient - made thinner */}
      <div className="h-0.5 bg-gradient-to-r from-transparent via-blue-300 to-transparent"></div>
    </section>
  );
};

export default PageHeader;
