import React from 'react';
import { motion } from 'framer-motion';
import { EnvelopeIcon } from "@heroicons/react/24/outline";

const Newsletter = () => {
  return (
    <section className="py-10 bg-gray-100">
      <div className="container mx-auto px-4">
        <motion.div 
          className="max-w-6xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="md:w-1/2">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 flex items-center justify-center bg-blue-50 text-blue-600 rounded-lg">
                    <EnvelopeIcon className="w-6 h-6" />
                  </div>
                  <h2 className="text-lg font-semibold text-gray-800">
                    Nhận thông tin ưu đãi mới nhất
                  </h2>
                </div>
                <p className="text-sm text-gray-600">
                  Đăng ký để nhận thông báo về khuyến mãi và cập nhật mới từ Vietnam Tickets
                </p>
              </div>

              <div className="md:w-1/2">
                <form className="flex">
                  <input
                    type="email"
                    placeholder="Email của bạn"
                    className="flex-grow rounded-l-lg px-4 py-3 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                  <button
                    type="submit"
                    className="px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-r-lg
                             transition duration-300 font-medium"
                  >
                    Đăng ký
                  </button>
                </form>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Newsletter;
