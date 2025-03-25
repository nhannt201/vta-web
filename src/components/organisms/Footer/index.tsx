import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Title, Paragraph } from '../../atoms/Typography';
import { ClockIcon, LanguageIcon } from '@heroicons/react/24/outline';
import { siteConfig } from '../../../config/site';
import Newsletter from '../Newsletter';

const Footer = () => {
  const [language, setLanguage] = useState<'vi' | 'en'>('vi');
  
  // Initialize language from localStorage on component mount
  useEffect(() => {
    const savedLanguage = localStorage.getItem('language');
    if (savedLanguage === 'en' || savedLanguage === 'vi') {
      setLanguage(savedLanguage);
    }
  }, []);
  
  // Save language selection to localStorage
  const changeLanguage = (lang: 'vi' | 'en') => {
    setLanguage(lang);
    localStorage.setItem('language', lang);
  };
  
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        {/* Top section with company info and newsletter */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 mb-12">
          {/* Company Info (spans 3 columns) */}
          <div className="lg:col-span-3">
            <div className="flex flex-col">
              <Image 
                src="/images/vietnam-tickets-logo.webp"
                alt="Vietnam Tickets"
                width={180}
                height={40}
                className="mb-4"
              />
              <h2 className="text-xl font-bold uppercase mb-4">CÔNG TY CỔ PHẦN VIỆT NAM TICKETS</h2>
              
              <Paragraph className="text-gray-400 mb-4">
                Việt Nam Tickets là đơn vị hàng đầu trong lĩnh vực đặt vé máy bay, tour du lịch, khách sạn trong và ngoài nước. 
                Chúng tôi cam kết mang đến cho khách hàng những trải nghiệm du lịch tuyệt vời với dịch vụ chuyên nghiệp và giá cả cạnh tranh.
              </Paragraph>
              
              {/* Working Hours */}
              <div className="flex items-start mb-6">
                <ClockIcon className="w-5 h-5 text-gray-400 mr-3 mt-1 flex-shrink-0" />
                <div>
                  <div className="text-gray-300 font-medium">Thời gian làm việc:</div>
                  <span className="text-gray-400">8:00 - 22:00 (T2-T7)</span>
                </div>
              </div>
              
              {/* Social Media Links - Enhanced with hover effects */}
              <div className="flex space-x-4">
                <a 
                  href={siteConfig.social.facebook} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-10 h-10 rounded-full bg-gray-800 hover:bg-blue-600 flex items-center justify-center transition-colors duration-300"
                  aria-label="Facebook"
                >
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd"></path>
                  </svg>
                </a>
                <a 
                  href={siteConfig.social.twitter} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-10 h-10 rounded-full bg-gray-800 hover:bg-sky-500 flex items-center justify-center transition-colors duration-300"
                  aria-label="Twitter"
                >
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84"></path>
                  </svg>
                </a>
                <a 
                  href={siteConfig.social.instagram} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-10 h-10 rounded-full bg-gray-800 hover:bg-gradient-to-tr from-yellow-500 via-pink-600 to-purple-700 flex items-center justify-center transition-colors duration-300"
                  aria-label="Instagram"
                >
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd"></path>
                  </svg>
                </a>
                <a 
                  href="https://www.youtube.com/channel/vietnamtickets" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-10 h-10 rounded-full bg-gray-800 hover:bg-red-600 flex items-center justify-center transition-colors duration-300"
                  aria-label="YouTube"
                >
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" d="M19.812 5.418c.861.23 1.538.907 1.768 1.768C21.998 8.746 22 12 22 12s0 3.255-.418 4.814a2.504 2.504 0 0 1-1.768 1.768c-1.56.419-7.814.419-7.814.419s-6.255 0-7.814-.419a2.505 2.505 0 0 1-1.768-1.768C2 15.255 2 12 2 12s0-3.255.417-4.814a2.507 2.507 0 0 1 1.768-1.768C5.744 5 11.998 5 11.998 5s6.255 0 7.814.418ZM15.194 12 10 15V9l5.194 3Z" clipRule="evenodd" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Newsletter Subscription (spans 2 columns) */}
          <div className="lg:col-span-2">
            <Newsletter darkMode />
          </div>
        </div>

        {/* Middle section with links */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12 pt-8 border-t border-gray-800">
          <div>
            <Title variant="h4" className="mb-4 text-lg font-semibold">Liên kết nhanh</Title>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-400 hover:text-white transition-colors">Trang chủ</Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-400 hover:text-white transition-colors">Về chúng tôi</Link>
              </li>
              <li>
                <Link href="/services" className="text-gray-400 hover:text-white transition-colors">Dịch vụ</Link>
              </li>
              <li>
                <Link href="/destinations" className="text-gray-400 hover:text-white transition-colors">Điểm đến</Link>
              </li>
              <li>
                <Link href="/promotions" className="text-gray-400 hover:text-white transition-colors">Khuyến mãi</Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-400 hover:text-white transition-colors">Liên hệ</Link>
              </li>
            </ul>
          </div>
          
          <div>
            <Title variant="h4" className="mb-4 text-lg font-semibold">Dịch vụ</Title>
            <ul className="space-y-2">
              <li>
                <Link href="/flights" className="text-gray-400 hover:text-white transition-colors">Vé máy bay</Link>
              </li>
              <li>
                <Link href="/hotels" className="text-gray-400 hover:text-white transition-colors">Khách sạn</Link>
              </li>
              <li>
                <Link href="/tours" className="text-gray-400 hover:text-white transition-colors">Tour du lịch</Link>
              </li>
              <li>
                <Link href="/visa" className="text-gray-400 hover:text-white transition-colors">Dịch vụ visa</Link>
              </li>
              <li>
                <Link href="/car-rental" className="text-gray-400 hover:text-white transition-colors">Thuê xe</Link>
              </li>
              <li>
                <Link href="/travel-insurance" className="text-gray-400 hover:text-white transition-colors">Bảo hiểm du lịch</Link>
              </li>
            </ul>
          </div>
          
          <div>
            <Title variant="h4" className="mb-4 text-lg font-semibold">Thông tin liên hệ</Title>
            <ul className="space-y-3">
              <li className="flex items-start">
                <svg className="w-5 h-5 text-gray-400 mr-3 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <div>
                  <div className="text-gray-300 font-medium">Trụ sở chính:</div>
                  <span className="text-gray-400">
                    69 Võ Thị Sáu, P.6, Q.3 Hồ Chí Minh
                  </span>
                </div>
              </li>
              <li className="flex items-start">
                <svg className="w-5 h-5 text-gray-400 mr-3 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <div>
                  <div className="text-gray-300 font-medium">Chi nhánh:</div>
                  <span className="text-gray-400">
                    173 Nguyễn Thị Minh Khai, P.Phạm Ngũ Lão, Q.1 Hồ Chí Minh
                  </span>
                </div>
              </li>
              <li className="flex items-start">
                <svg className="w-5 h-5 text-gray-400 mr-3 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span className="text-gray-400">
                  1900 3173 - 028 3936 2020 - 028 3925 6479
                </span>
              </li>
              <li className="flex items-start">
                <svg className="w-5 h-5 text-gray-400 mr-3 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span className="text-gray-400">
                  info@vietnam-tickets.com
                </span>
              </li>
              <li className="flex items-start">
                <svg className="w-5 h-5 text-gray-400 mr-3 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                </svg>
                <span className="text-gray-400">
                  vietnam-tickets.com
                </span>
              </li>
              <li className="flex items-start">
                <svg className="w-5 h-5 text-gray-400 mr-3 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <span className="text-gray-400">
                  GPKD: 0314558363
                </span>
              </li>
            </ul>
          </div>
        </div>
        
        {/* Copyright and language selector */}
        <div className="border-t border-gray-800 pt-6 pb-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex flex-wrap md:flex-nowrap items-center gap-4 mb-4 md:mb-0">
              <p className="text-gray-400 text-sm">
                © {new Date().getFullYear()} Vietnam Tickets. Tất cả các quyền được bảo lưu.
              </p>
              <div className="flex flex-wrap gap-4 text-sm">
                <Link href="/terms" className="text-gray-400 hover:text-white transition-colors">
                  Điều khoản dịch vụ
                </Link>
                <Link href="/privacy" className="text-gray-400 hover:text-white transition-colors">
                  Chính sách quyền riêng tư
                </Link>
              </div>
            </div>
            
            {/* Language selector */}
            <div className="flex items-center">
              <div className="relative inline-flex items-center">
                <LanguageIcon className="h-5 w-5 text-gray-400 absolute left-3 pointer-events-none" />
                <select
                  value={language}
                  onChange={(e) => changeLanguage(e.target.value as 'vi' | 'en')}
                  className="appearance-none bg-gray-800 border border-gray-700 text-gray-300 py-2 pl-10 pr-8 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm font-medium"
                >
                  <option value="vi">Tiếng Việt</option>
                  <option value="en">English</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-400">
                  <svg className="h-4 w-4 fill-current" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                    <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" fillRule="evenodd"></path>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
