import React from "react";
import { motion } from "framer-motion";
import { EnvelopeIcon } from "@heroicons/react/24/outline";

const Newsletter = () => {
  return (
    <section className="py-6 bg-[#0D2C5B] text-white">
      <motion.div
        className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between max-w-4xl"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
      >
        {/* Phần tiêu đề + icon */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 flex items-center justify-center border-2 border-white rounded-lg">
            <EnvelopeIcon className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-lg font-semibold">
              Khởi đầu hành trình du lịch của bạn
            </h2>
            <p className="text-sm text-gray-300">
              Đăng ký để chúng tôi gửi những ưu đãi tốt nhất
            </p>
          </div>
        </div>

        {/* Form đăng ký */}
        <form className="flex mt-4 md:mt-0 w-full md:w-auto">
          <input
            type="email"
            placeholder="Nhập email của bạn"
            className="px-4 py-2 w-full md:w-64 bg-white text-gray-700 rounded-l-md
                       focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
          <button
            type="submit"
            className="px-5 py-2 bg-blue-600 text-white rounded-r-md
                       hover:bg-blue-700 transition"
          >
            Đăng ký
          </button>
        </form>
      </motion.div>
    </section>
  );
};

export default Newsletter;
