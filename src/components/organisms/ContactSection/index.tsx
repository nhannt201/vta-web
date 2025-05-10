'use client';
import React, { useState, useEffect } from 'react';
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
import SlideUpModal from '@/components/atoms/Modal/SlideUpModal';
import CenterModal from '@/components/atoms/Modal/CenterModal';

interface ContactSectionProps {
  branches?: Array<{
    id: number;
    name: string;
    address: string;
    phone: string;
    email: string;
    hours: string;
    image: string;
    mapUrl: string;
  }>;
  faqItems?: Array<{
    question: string;
    answer: string;
  }>;
  messengerUrl?: string;
  supportEmail?: string;
  mainPhone?: string;
}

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

// FAQ Accordion Component
const FAQ = ({ question, answer }: { question: string; answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border border-gray-200 rounded-lg mb-3 overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 py-3 flex justify-between items-center bg-gray-50 hover:bg-gray-100 transition-colors text-left"
      >
        <h4 className="font-medium text-gray-900">{question}</h4>
        <div className="flex-shrink-0 ml-2">
          {isOpen ? (
            <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
            </svg>
          ) : (
            <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          )}
        </div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.1 }}
          >
            <div className="p-4 border-t border-gray-200">
              <div className="prose max-w-none text-gray-700">
                <p>{answer}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const ContactSection: React.FC<ContactSectionProps> = ({
  branches: propBranches = [],
  faqItems = [],
  messengerUrl = "https://m.me/VietnamTicketsGlobal/",
  supportEmail = "info@vietnam-tickets.com",
  mainPhone = "028 3936 2020"
}) => {
  // Use default branches if none provided
  const branches = propBranches.length > 0 ? propBranches : [
    {
      id: 1,
      name: 'Trụ sở chính',
      address: '69 Võ Thị Sáu, P.6, Q.3, Hồ Chí Minh',
      phone: mainPhone,
      email: supportEmail,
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

  const [activeBranch, setActiveBranch] = useState(branches[0]?.id || 1);
  const currentBranch = branches.find(branch => branch.id === activeBranch) || branches[0];

  // State for FAQ modal
  const [faqModalOpen, setFaqModalOpen] = useState(false);

  // Check for mobile view
  const [isMobile, setIsMobile] = useState(false);

  // Check mobile only on client-side
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    // Initial check
    checkMobile();

    // Add resize listener
    window.addEventListener('resize', checkMobile);

    // Cleanup
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Use default FAQ items if none provided
  const defaultFaqItems = faqItems.length > 0 ? faqItems : [
    {
      question: 'Làm thế nào để đặt vé máy bay?',
      answer: 'Quý khách có thể đặt vé máy bay trực tuyến trên website của chúng tôi hoặc liên hệ trực tiếp với đội ngũ tư vấn viên qua số điện thoại hoặc email để được hỗ trợ.',
    },
    {
      question: 'Tôi có thể hủy vé đã đặt không?',
      answer: 'Việc hủy vé tùy thuộc vào điều kiện vé của từng hãng hàng không. Đa số vé có thể được hủy với một khoản phí hủy. Quý khách vui lòng liên hệ với chúng tôi để được hỗ trợ chi tiết.',
    },
    {
      question: 'Thời gian xuất vé là bao lâu?',
      answer: 'Thời gian xuất vé thông thường từ 2-24 giờ sau khi thanh toán thành công, tùy thuộc vào từng hãng hàng không và loại vé.',
    },
  ];

  // Open FAQ modal
  const openFaqModal = () => {
    setFaqModalOpen(true);
  };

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
            {/* FAQ Section - Simplified */}
            <div className="bg-white rounded-2xl shadow-md p-6">
              <div className="flex items-center mb-4">
                <QuestionMarkCircleIcon className="w-6 h-6 text-blue-600 mr-3" />
                <h3 className="text-xl font-bold">Câu hỏi thường gặp</h3>
              </div>
              <p className="text-gray-600 mb-4">
                Tìm câu trả lời nhanh cho các câu hỏi phổ biến về dịch vụ của
                chúng tôi.
              </p>
              <button
                onClick={openFaqModal}
                className="inline-flex items-center text-blue-600 hover:text-blue-800 cursor-pointer"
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
              </button>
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
              <Link href={messengerUrl} target='_blank' rel="nofollow" className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors">
                <ChatBubbleLeftEllipsisIcon className="w-5 h-5" />
                <span>Chat với tư vấn viên</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Modal - Conditionally render based on device */}
      {isMobile ? (
        <SlideUpModal
          isOpen={faqModalOpen}
          onClose={() => setFaqModalOpen(false)}
          title="Câu hỏi thường gặp"
          height="tall"
        >
          <div className="p-4">
            <div className="h-[70vh] overflow-y-auto pr-2">
              {defaultFaqItems.map((faq, index) => (
                <FAQ key={index} question={faq.question} answer={faq.answer} />
              ))}
            </div>
          </div>
        </SlideUpModal>
      ) : (
        <CenterModal
          isOpen={faqModalOpen}
          onClose={() => setFaqModalOpen(false)}
          title="Câu hỏi thường gặp"
          width="medium"
        >
          <div className="p-4">
            <div className="h-[500px] overflow-y-auto pr-2">
              {defaultFaqItems.map((faq, index) => (
                <FAQ key={index} question={faq.question} answer={faq.answer} />
              ))}
            </div>
          </div>
        </CenterModal>
      )}
    </section>
  );
};

export default ContactSection;
