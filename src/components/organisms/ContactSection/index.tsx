'use client';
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
  QuestionMarkCircleIcon,
} from '@heroicons/react/24/outline';
import { Title, Subtitle, Paragraph } from '../../atoms/Typography';
import Link from 'next/link';

// Enhanced branch office data with images - reduced to only 2 HCM branches
const branches = [
  {
    id: 1,
    name: 'Trụ sở chính',
    address: '69 Võ Thị Sáu, P.6, Q.3, Hồ Chí Minh',
    phone: '028 3936 2020',
    email: 'info@vietnam-tickets.com',
    hours: '8:00 - 22:00 (T2-T7)',
    image: 'https://picsum.photos/600/400?random=201',
    mapUrl: 'https://maps.google.com/?q=69+Vo+Thi+Sau+Ho+Chi+Minh',
  },
  {
    id: 2,
    name: 'Chi nhánh',
    address: '173 Nguyễn Thị Minh Khai, P.Phạm Ngũ Lão, Q.1, Hồ Chí Minh',
    phone: '028 3925 6479',
    email: 'lienhe@vemaybay123.vn',
    hours: '8:00 - 20:00 (T2-T7)',
    image: 'https://picsum.photos/600/400?random=202',
    mapUrl: 'https://maps.google.com/?q=173+Nguyen+Thi+Minh+Khai+Ho+Chi+Minh',
  },
];

const ContactInfoItem = ({
  icon,
  title,
  content,
}: {
  icon: React.ReactNode;
  title: string;
  content: string;
}) => {
  return (
    <div className="flex items-start mb-3">
      <div className="mt-1 mr-3 text-blue-600 flex-shrink-0">{icon}</div>
      <div>
        <span className="block text-gray-700 text-xs font-medium">{title}</span>
        <span className="block text-gray-900 font-medium">{content}</span>
      </div>
    </div>
  );
};

const ContactSection = () => {
  const [activeBranch, setActiveBranch] = useState(1);
  const currentBranch =
    branches.find(branch => branch.id === activeBranch) || branches[0];

  return (
    <section className="py-16 bg-gray-50 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-1 bg-blue-500"></div>

      {/* Decorative background elements - simplified */}
      <div className="absolute top-28 -left-28 w-64 h-64 bg-blue-100 rounded-full opacity-30"></div>
      <div className="absolute bottom-20 -right-32 w-80 h-80 bg-blue-100 rounded-full opacity-30"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <Subtitle className="text-blue-600 mb-2">
            Liên hệ với chúng tôi
          </Subtitle>
          <Title variant="h2" className="mb-4">
            Văn phòng Vietnam Tickets tại TP.HCM
          </Title>
          <div className="w-20 h-1 bg-blue-500 mx-auto mb-6 rounded-full"></div>
          <Paragraph className="max-w-2xl mx-auto text-gray-600">
            Liên hệ với chúng tôi để được hỗ trợ đặt vé máy bay, khách sạn và
            tour du lịch hoặc ghé thăm một trong các văn phòng của chúng tôi.
          </Paragraph>
        </div>

        {/* Tab navigation for mobile view */}
        <div className="md:hidden mb-6 max-w-5xl mx-auto">
          <div className="flex bg-gray-100 rounded-lg p-1">
            {branches.map(branch => (
              <button
                key={branch.id}
                className={`flex-1 py-2 px-4 text-sm font-medium rounded-md transition-colors ${activeBranch === branch.id
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-gray-600 hover:text-blue-600'
                  }`}
                onClick={() => setActiveBranch(branch.id)}
              >
                {branch.name}
              </button>
            ))}
          </div>
        </div>

        {/* Branch offices - tab view for mobile, side by side for desktop */}
        <div className="hidden md:grid md:grid-cols-2 gap-6 max-w-5xl mx-auto mb-12">
          {branches.map(branch => (
            <motion.div
              key={branch.id}
              whileHover={{ y: -5 }}
              className={`bg-white rounded-2xl shadow-md overflow-hidden cursor-pointer ${activeBranch === branch.id ? 'ring-2 ring-blue-500' : ''
                }`}
              onClick={() => setActiveBranch(branch.id)}
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={branch.image}
                  alt={branch.name}
                  className="object-cover transition-transform duration-500 hover:scale-105"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-black/40 flex flex-col justify-end p-4">
                  <h3 className="text-white text-lg font-bold">
                    {branch.name}
                  </h3>
                  <div className="flex items-center text-white/90 text-sm mt-1">
                    <MapPinIcon className="w-4 h-4 mr-1" />
                    <span>{branch.address}</span>
                  </div>
                </div>
              </div>

              <div className="p-4">
                <div className="flex gap-4 text-sm text-gray-700">
                  <div className="flex items-center">
                    <PhoneIcon className="w-4 h-4 mr-1 text-blue-500" />
                    <span>{branch.phone}</span>
                  </div>
                  <div className="flex items-center">
                    <ClockIcon className="w-4 h-4 mr-1 text-blue-500" />
                    <span>{branch.hours}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Two column layout for main content */}
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {/* Left column: Selected branch details */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeBranch}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="p-6 md:p-8"
              >
                <div className="flex items-center mb-6">
                  <BuildingOfficeIcon className="w-6 h-6 text-blue-600 mr-3" />
                  <h3 className="text-xl font-bold">{currentBranch.name}</h3>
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
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right column: FAQ and Live Chat stacked */}
          <div className="space-y-6">
            {/* FAQ Section */}
            <div className="bg-white rounded-2xl shadow-md p-6">
              <div className="flex items-center mb-4">
                <QuestionMarkCircleIcon className="w-6 h-6 text-blue-600 mr-3" />
                <h3 className="text-xl font-bold">Câu hỏi thường gặp</h3>
              </div>
              <p className="text-gray-600 mb-4">
                Tìm câu trả lời nhanh cho các câu hỏi phổ biến về dịch vụ của
                chúng tôi.
              </p>
              <div
                // href="/faq"
                className="inline-flex items-center text-blue-600 hover:text-blue-800"
              >
                Xem câu hỏi thường gặp
                <svg
                  className="w-4 h-4 ml-1"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fillRule="evenodd"
                    d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  ></path>
                </svg>
              </div>
            </div>

            {/* Live Chat Support */}
            <div className="bg-white rounded-2xl shadow-md p-6">
              <div className="flex items-center mb-4">
                <ChatBubbleLeftEllipsisIcon className="w-6 h-6 text-blue-600 mr-3" />
                <h3 className="text-xl font-bold">Hỗ trợ trực tiếp</h3>
              </div>
              <p className="text-gray-600 mb-4">
                Nhận hỗ trợ trực tiếp từ đội ngũ chăm sóc khách hàng của chúng
                tôi.
              </p>
              <Link href="https://m.me/VietnamTicketsGlobal/" target='_blank' rel="nofollow" className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors">
                <ChatBubbleLeftEllipsisIcon className="w-5 h-5" />
                <span>Chat với tư vấn viên</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
