import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { Title, Subtitle, Paragraph } from '../../atoms/Typography';

// Mock data cho testimonials
const testimonials = [
  {
    id: 1,
    content: 'Đặt vé máy bay qua VietName Tickets thực sự quá dễ dàng. Tôi tìm được giá tốt nhất và dịch vụ chăm sóc khách hàng tuyệt vời.',
    author: 'Nguyễn Thị Minh',
    position: 'Kỹ sư phần mềm',
    avatar: 'https://picsum.photos/100/100?random=1'
  },
  {
    id: 2,
    content: 'Chuyến du lịch Đà Nẵng của gia đình tôi trở nên hoàn hảo nhờ VietName Tickets. Mọi thứ từ vé máy bay đến khách sạn đều được sắp xếp một cách chuyên nghiệp.',
    author: 'Trần Văn Hùng',
    position: 'Giáo viên',
    avatar: 'https://picsum.photos/100/100?random=2'
  },
  {
    id: 3,
    content: 'Tôi đã tiết kiệm được khoảng 30% cho kỳ nghỉ của mình nhờ ưu đãi từ VietName Tickets. Chắc chắn sẽ sử dụng dịch vụ này cho những chuyến đi tiếp theo!',
    author: 'Phạm Thị Lan',
    position: 'Nhân viên marketing',
    avatar: 'https://picsum.photos/100/100?random=3'
  }
];

const Testimonials = () => {
  return (
    <div className="relative bg-gradient-to-b from-blue-50 to-indigo-50">
      <div className="absolute inset-0 overflow-hidden">
        {/* Decorative circles */}
        <motion.div
          className="absolute w-40 h-40 rounded-full bg-blue-100 opacity-30 blur-xl"
          style={{ top: '10%', left: '5%' }}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1 }}
        />
        <motion.div
          className="absolute w-56 h-56 rounded-full bg-blue-200 opacity-20 blur-xl"
          style={{ bottom: '15%', right: '8%' }}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
        />
        
        {/* Decorative pattern */}
        <motion.div 
          className="absolute w-32 h-32 border-2 border-dashed border-blue-300 rounded-full opacity-20"
          style={{ top: '15%', right: '10%' }}
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        />
      </div>
      
      <section className="py-16 relative z-10">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Subtitle className="text-blue-600 mb-2">Đánh giá từ khách hàng</Subtitle>
            <Title variant="h2" className="mb-4">Mọi người nói gì về chúng tôi</Title>
            <Paragraph className="max-w-2xl mx-auto text-gray-600">
              Hàng ngàn khách hàng hài lòng với dịch vụ của VietNam Tickets. Dưới đây là một số chia sẻ từ họ.
            </Paragraph>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div 
                key={testimonial.id}
                className="bg-white p-6 rounded-xl shadow-md"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="flex items-center mb-4">
                  <div className="mr-3 relative w-12 h-12 rounded-full overflow-hidden">
                    <Image 
                      src={testimonial.avatar} 
                      alt={testimonial.author}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-semibold">{testimonial.author}</h4>
                    <p className="text-sm text-gray-600">{testimonial.position}</p>
                  </div>
                </div>
                
                <blockquote className="relative">
                  <svg className="absolute -top-2 -left-2 w-8 h-8 text-blue-100 transform -scale-x-100" fill="currentColor" viewBox="0 0 32 32">
                    <path d="M10 8c-3.866 0-7 3.134-7 7s3.134 7 7 7 7-3.134 7-7-3.134-7-7-7zm0 11.375c-2.416 0-4.375-1.958-4.375-4.375S7.584 10.625 10 10.625c2.416 0 4.375 1.958 4.375 4.375S12.416 19.375 10 19.375zm12.375-11.375c-3.866 0-7 3.134-7 7s3.134 7 7 7 7-3.134 7-7-3.134-7-7-7zm0 11.375c-2.416 0-4.375-1.958-4.375-4.375s1.959-4.375 4.375-4.375 4.375 1.958 4.375 4.375-1.959 4.375-4.375 4.375z" />
                  </svg>
                  <p className="relative z-10 text-gray-700 italic">{testimonial.content}</p>
                </blockquote>
                
                <div className="mt-4 flex">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <svg key={star} className="w-5 h-5 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118l-2.799-2.034c-.784-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Testimonials;
