import React from "react";
import { motion } from "framer-motion";
import { Title, Paragraph } from "@/components/atoms/Typography";
import { NewspaperIcon } from "@heroicons/react/24/outline";

const PageHeader: React.FC = () => {
  return (
    <section className="container mx-auto px-4 py-8 mb-8 relative">
      <div className="max-w-3xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex justify-center mb-4"
        >
          <div className="bg-blue-100/80 p-4 rounded-full">
            <NewspaperIcon className="h-8 w-8 sm:h-10 sm:w-10 text-blue-600" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Title variant="h1" className="mb-4 text-gray-900">
            Tin tức du lịch
          </Title>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Paragraph className="text-gray-600 text-lg">
            Cập nhật tin tức, cẩm nang và hướng dẫn du lịch mới nhất từ Vietnam
            Tickets
          </Paragraph>
        </motion.div>

        {/* Decorative dots */}
        <div className="absolute -left-4 -top-4 opacity-10 z-0">
          <div className="grid grid-cols-3 gap-2">
            {Array.from({ length: 9 }).map((_, i) => (
              <motion.div
                key={i}
                className="w-1.5 h-1.5 rounded-full bg-blue-500"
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

        <div className="absolute -right-4 -bottom-4 opacity-10 z-0">
          <div className="grid grid-cols-3 gap-2">
            {Array.from({ length: 9 }).map((_, i) => (
              <motion.div
                key={i}
                className="w-1.5 h-1.5 rounded-full bg-blue-500"
                initial={{ opacity: 0.3 }}
                animate={{ opacity: [0.3, 0.8, 0.3] }}
                transition={{
                  duration: 3,
                  delay: i * 0.1 + 0.5,
                  repeat: Infinity,
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Bottom border with gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-blue-300 to-transparent"></div>
    </section>
  );
};

export default PageHeader;
