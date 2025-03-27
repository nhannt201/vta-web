import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { 
  MapPinIcon, 
  PhoneIcon, 
  EnvelopeIcon, 
  ClockIcon,
  BuildingOfficeIcon,
  ChatBubbleLeftEllipsisIcon,
} from '@heroicons/react/24/outline';
import { Title, Subtitle, Paragraph } from '../../atoms/Typography';

// Enhanced branch office data with images
const branches = [
  {
    id: 1,
    name: 'Trụ sở chính',
    address: '69 Võ Thị Sáu, P.6, Q.3, Hồ Chí Minh',
    phone: '028 3936 2020',
    email: 'hcm@vietnam-tickets.com',
    hours: '8:00 - 22:00 (T2-T7)',
    image: 'https://picsum.photos/600/400?random=201',
    mapUrl: 'https://maps.google.com/?q=69+Vo+Thi+Sau+Ho+Chi+Minh'
  },
  {
    id: 2,
    name: 'Chi nhánh 1',
    address: '173 Nguyễn Thị Minh Khai, P.Phạm Ngũ Lão, Q.1, Hồ Chí Minh',
    phone: '028 3925 6479',
    email: 'hcm1@vietnam-tickets.com',
    hours: '8:00 - 20:00 (T2-T7)',
    image: 'https://picsum.photos/600/400?random=202',
    mapUrl: 'https://maps.google.com/?q=173+Nguyen+Thi+Minh+Khai+Ho+Chi+Minh'
  },
  {
    id: 3,
    name: 'Chi nhánh Hà Nội',
    address: '42 Trần Duy Hưng, Q.Cầu Giấy, Hà Nội',
    phone: '024 3556 8970',
    email: 'hanoi@vietnam-tickets.com',
    hours: '8:00 - 21:00 (T2-T7)',
    image: 'https://picsum.photos/600/400?random=203',
    mapUrl: 'https://maps.google.com/?q=42+Tran+Duy+Hung+Ha+Noi'
  },
  {
    id: 4,
    name: 'Chi nhánh Đà Nẵng',
    address: '123 Nguyễn Văn Linh, Q.Hải Châu, Đà Nẵng',
    phone: '0236 3652 478',
    email: 'danang@vietnam-tickets.com',
    hours: '8:00 - 20:00 (T2-T7)',
    image: 'https://picsum.photos/600/400?random=204',
    mapUrl: 'https://maps.google.com/?q=123+Nguyen+Van+Linh+Da+Nang'
  },
];

const ContactInfoItem = ({ icon, title, content }: { icon: React.ReactNode, title: string, content: string }) => {
  return (
    <div className="flex items-start mb-3">
      <div className="mt-1 mr-3 text-blue-600 flex-shrink-0">
        {icon}
      </div>
      <div>
        <span className="block text-gray-700 text-xs font-medium">{title}</span>
        <span className="block text-gray-900 font-medium">{content}</span>
      </div>
    </div>
  );
};

const ContactSection = () => {
  const [activeBranch, setActiveBranch] = useState(1);
  const currentBranch = branches.find(branch => branch.id === activeBranch) || branches[0];

  return (
    <section className="py-16 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500"></div>
      
      {/* Decorative background elements */}
      <div className="absolute top-28 -left-28 w-64 h-64 bg-blue-100 rounded-full opacity-30 blur-3xl"></div>
      <div className="absolute bottom-20 -right-32 w-80 h-80 bg-indigo-100 rounded-full opacity-30 blur-3xl"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <Subtitle className="text-blue-600 mb-2">Liên hệ với chúng tôi</Subtitle>
          <Title variant="h2" className="mb-4">Hệ thống văn phòng Vietnam Tickets</Title>
          <div className="w-20 h-1 bg-blue-500 mx-auto mb-6 rounded-full"></div>
          <Paragraph className="max-w-2xl mx-auto text-gray-600">
            Liên hệ với chúng tôi để được hỗ trợ đặt vé máy bay, khách sạn và tour du lịch 
            hoặc ghé thăm một trong các văn phòng của chúng tôi.
          </Paragraph>
        </div>
        
        {/* Branch office tabs */}
        <div className="flex flex-wrap justify-center mb-8 gap-2">
          {branches.map((branch) => (
            <button
              key={branch.id}
              onClick={() => setActiveBranch(branch.id)}
              className={`px-4 py-2 rounded-full text-sm transition-all duration-300 ${
                activeBranch === branch.id
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-white text-gray-700 border border-gray-200 hover:bg-blue-50 hover:border-blue-200'
              }`}
            >
              {branch.name}
            </button>
          ))}
        </div>
        
        {/* Branch details with image */}
        <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeBranch}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="grid md:grid-cols-2 rounded-2xl overflow-hidden"
            >
              {/* Branch image */}
              <div className="relative h-64 md:h-auto overflow-hidden">
                <Image
                  src={currentBranch.image}
                  alt={currentBranch.name}
                  className="object-cover transition-transform duration-500 hover:scale-105"
                  fill
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex flex-col justify-end p-4 md:p-6">
                  <h3 className="text-white text-lg md:text-xl font-bold">{currentBranch.name}</h3>
                  <div className="flex items-center text-white/80 text-sm mt-1">
                    <MapPinIcon className="w-4 h-4 mr-1" />
                    <span>{currentBranch.address}</span>
                  </div>
                </div>
              </div>
              
              {/* Branch information */}
              <div className="p-6 md:p-8">
                <div className="flex items-center mb-4">
                  <BuildingOfficeIcon className="w-5 h-5 text-blue-600 mr-2" />
                  <h3 className="text-lg font-bold">{currentBranch.name}</h3>
                </div>
                
                <div className="space-y-4">
                  <ContactInfoItem 
                    icon={<MapPinIcon className="w-5 h-5" />}
                    title="Địa chỉ:"
                    content={currentBranch.address}
                  />
                  
                  <ContactInfoItem 
                    icon={<PhoneIcon className="w-5 h-5" />}
                    title="Điện thoại:"
                    content={currentBranch.phone}
                  />
                  
                  <ContactInfoItem 
                    icon={<EnvelopeIcon className="w-5 h-5" />}
                    title="Email:"
                    content={currentBranch.email}
                  />
                  
                  <ContactInfoItem 
                    icon={<ClockIcon className="w-5 h-5" />}
                    title="Giờ làm việc:"
                    content={currentBranch.hours}
                  />
                </div>
                
                <div className="mt-6 flex gap-4">
                  <a 
                    href={currentBranch.mapUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors"
                  >
                    <MapPinIcon className="w-4 h-4" />
                    <span>Xem bản đồ</span>
                  </a>
                  
                  <a 
                    href={`tel:${currentBranch.phone.replace(/\s/g, '')}`}
                    className="flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-white border border-blue-500 text-blue-600 hover:bg-blue-50 transition-colors"
                  >
                    <PhoneIcon className="w-4 h-4" />
                    <span>Gọi ngay</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
        
        {/* Hotline and social media section */}
        <div className="mt-12 max-w-5xl mx-auto bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl shadow-lg text-white p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="flex items-start">
              <div className="bg-white/20 p-4 rounded-xl mr-4 flex-shrink-0">
                <PhoneIcon className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Tổng đài hỗ trợ 24/7</h3>
                <p className="text-white/90 mb-3">
                  Đường dây nóng hỗ trợ khách hàng 24/7 kể cả ngày lễ và cuối tuần
                </p>
                <a href="tel:19003173" className="text-2xl font-bold hover:underline">
                  1900 3173
                </a>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="bg-white/20 p-4 rounded-xl mr-4 flex-shrink-0">
                <ChatBubbleLeftEllipsisIcon className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Chat trực tuyến</h3>
                <p className="text-white/90 mb-3">
                  Nhân viên hỗ trợ trực tuyến luôn sẵn sàng giải đáp mọi thắc mắc của bạn
                </p>
                <button className="bg-white px-4 py-2 rounded-lg text-blue-600 font-medium hover:bg-blue-50 transition-colors">
                  Bắt đầu chat
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
