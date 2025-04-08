import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Title, Subtitle, Paragraph } from "../../atoms/Typography";
import {
  ChevronRightIcon,
  ChevronLeftIcon,
  StarIcon,
} from "@heroicons/react/24/solid";
import {
  ChatBubbleLeftIcon,
  UserCircleIcon,
} from "@heroicons/react/24/outline";

// Enhanced mock data for testimonials
const testimonials = [
  {
    id: 1,
    content:
      "VietNam Tickets mang đến trải nghiệm đặt vé máy bay tuyệt vời nhất mà tôi từng có. Giao diện trực quan, thanh toán nhanh chóng và luôn tìm được giá tốt nhất cho mọi chuyến đi của tôi.",
    author: "Nguyễn Thị Minh",
    position: "Product Manager, FPT Software",
    avatar: "https://picsum.photos/100/100?random=1",
    rating: 5,
    location: "Hà Nội",
    travelType: "Du lịch công tác",
  },
  {
    id: 2,
    content:
      "Chuyến du lịch gia đình đến Đà Nẵng của chúng tôi thành công rực rỡ nhờ VietNam Tickets. Từ vé máy bay đến phòng khách sạn và tour tham quan, mọi thứ đều được sắp xếp hoàn hảo, không một sai sót.",
    author: "Trần Văn Hùng",
    position: "Giảng viên Đại học",
    avatar: "https://picsum.photos/100/100?random=2",
    rating: 5,
    location: "TP. Hồ Chí Minh",
    travelType: "Du lịch gia đình",
  },
  {
    id: 3,
    content:
      "Tôi đã tiết kiệm được hơn 35% chi phí cho chuyến du lịch châu Âu nhờ đặt combo qua VietNam Tickets. Dịch vụ hỗ trợ khách hàng 24/7 thực sự đáng tin cậy, đặc biệt khi tôi gặp vấn đề về lịch bay.",
    author: "Phạm Thị Lan",
    position: "Marketing Director, Shopee",
    avatar: "https://picsum.photos/100/100?random=3",
    rating: 4,
    location: "Đà Nẵng",
    travelType: "Du lịch quốc tế",
  },
  {
    id: 4,
    content:
      "VietNam Tickets không chỉ giúp tôi tìm được những chuyến bay giá rẻ mà còn gợi ý những điểm đến tuyệt vời phù hợp với ngân sách. Đặc biệt ấn tượng với tính năng so sánh giá và đặt phòng nhanh chóng.",
    author: "Lê Thanh Tùng",
    position: "Freelance Photographer",
    avatar: "https://picsum.photos/100/100?random=4",
    rating: 5,
    location: "Nha Trang",
    travelType: "Du lịch khám phá",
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
    setActiveIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length,
    );
  };

  return (
    <div className="relative bg-blue-50 overflow-hidden">
      {/* Decorative elements - more subtle */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute w-48 h-48 rounded-full bg-blue-100 opacity-30 blur-xl"
          style={{ top: "5%", left: "-5%" }}
          animate={{
            x: [0, 20, 0],
            y: [0, 15, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <motion.div
          className="absolute w-64 h-64 rounded-full bg-blue-200 opacity-20 blur-xl"
          style={{ bottom: "-10%", right: "-5%" }}
          animate={{
            x: [0, -20, 0],
            y: [0, -15, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      <section
        className="py-8 sm:py-12 md:py-16 relative z-10"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <div className="container mx-auto px-4">
          {/* New two-column layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left column - Text content */}
            <div className="lg:col-span-5">
              <div className="mb-6">
                <Subtitle className="text-blue-600 mb-1 text-sm sm:text-base">
                  Đánh giá từ khách hàng
                </Subtitle>
                <Title
                  variant="h2"
                  className="mb-3 text-xl sm:text-2xl md:text-3xl font-bold"
                >
                  Khách hàng nghĩ gì về chúng tôi?
                </Title>
                <div className="w-16 h-1 bg-blue-500 mb-4 rounded-full"></div>
                <Paragraph className="text-gray-600 text-sm sm:text-base">
                  Khám phá những trải nghiệm thực tế từ hàng nghìn khách hàng đã
                  sử dụng dịch vụ của VietNam Tickets. Chúng tôi tự hào mang đến
                  dịch vụ đặt vé và hỗ trợ du lịch tốt nhất cho mọi hành trình
                  của bạn.
                </Paragraph>
              </div>

              <div className="hidden lg:block">
                <div className="bg-white p-5 rounded-lg shadow-sm border border-blue-100">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="bg-blue-50 p-2 rounded-full">
                      <StarIcon className="w-6 h-6 text-yellow-500" />
                    </div>
                    <div>
                      <h4 className="font-medium">Đánh giá xuất sắc</h4>
                      <p className="text-sm text-gray-500">
                        Trên 95% khách hàng hài lòng
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {[...Array(5)].map((_, i) => (
                      <StarIcon key={i} className="w-5 h-5 text-yellow-500" />
                    ))}
                    <span className="text-lg font-semibold ml-2">4.9/5</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right column - Testimonials carousel */}
            <div className="lg:col-span-7">
              <div className="relative">
                {/* Main testimonial card */}
                <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-1 bg-blue-500"></div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={testimonials[activeIndex].id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.5 }}
                      className="p-6 md:p-8"
                    >
                      <div className="flex justify-between items-start mb-6">
                        <div className="flex items-center">
                          <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-blue-100 mr-4">
                            <Image
                              src={testimonials[activeIndex].avatar}
                              alt={testimonials[activeIndex].author}
                              fill
                              className="object-cover"
                              sizes="64px" // Size of the avatar container
                            />
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-900">
                              {testimonials[activeIndex].author}
                            </h4>
                            <div className="flex my-1">
                              {[...Array(5)].map((_, i) => (
                                <StarIcon
                                  key={i}
                                  className={`w-4 h-4 ${
                                    i < testimonials[activeIndex].rating
                                      ? "text-yellow-500"
                                      : "text-gray-300"
                                  }`}
                                />
                              ))}
                            </div>
                            <div className="flex flex-wrap gap-2 mt-1">
                              <span className="px-2 py-0.5 bg-blue-50 text-blue-700 rounded-full text-xs flex items-center">
                                <UserCircleIcon className="h-3 w-3 mr-1" />
                                {testimonials[activeIndex].location}
                              </span>
                              <span className="px-2 py-0.5 bg-blue-50 text-blue-700 rounded-full text-xs">
                                {testimonials[activeIndex].travelType}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Navigation arrows directly on the card */}
                        <div className="flex space-x-2">
                          <button
                            onClick={prevTestimonial}
                            className="p-1.5 rounded-full border border-blue-200 text-blue-600 hover:bg-blue-50 
                            hover:text-blue-700 hover:border-blue-400 transition-all flex items-center 
                            justify-center w-8 h-8"
                            aria-label="Previous"
                          >
                            <ChevronLeftIcon className="w-4 h-4" />
                          </button>
                          <button
                            onClick={nextTestimonial}
                            className="p-1.5 rounded-full border border-blue-200 text-blue-600 hover:bg-blue-50 
                            hover:text-blue-700 hover:border-blue-400 transition-all flex items-center
                            justify-center w-8 h-8"
                            aria-label="Next"
                          >
                            <ChevronRightIcon className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <div className="relative mb-4">
                        <ChatBubbleLeftIcon className="h-6 w-6 text-blue-500 absolute -top-3 -left-1" />
                        <div className="pl-4 border-l-2 border-blue-100">
                          <p className="text-gray-700 italic">
                            &quot;{testimonials[activeIndex].content}&quot;
                          </p>
                        </div>
                      </div>

                      <div className="mt-6">
                        <p className="text-sm text-gray-600">
                          {testimonials[activeIndex].position}
                        </p>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Indicators */}
                <div className="mt-6 flex justify-center">
                  <div className="flex space-x-2">
                    {testimonials.map((item, index) => (
                      <button
                        key={item.id}
                        className={`rounded-full transition-all duration-300 ${
                          index === activeIndex
                            ? "bg-blue-500 w-6 h-2.5"
                            : "bg-gray-300 hover:bg-blue-300 w-2.5 h-2.5"
                        }`}
                        onClick={() => setActiveIndex(index)}
                        aria-label={`Xem đánh giá của ${item.author}`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Testimonials;
