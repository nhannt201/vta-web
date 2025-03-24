import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Title, Paragraph } from '../../atoms/Typography';
import { ClockIcon, LanguageIcon } from '@heroicons/react/24/outline';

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
      {/* Regular Footer Content */}
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="mb-4">
              <Image 
                src="/images/vietnam-tickets-logo.webp"
                alt="Vietnam Tickets"
                width={221}
                height={50}
                className="mb-4"
              />
              <h2 className="text-xl font-bold uppercase">CÔNG TY CỔ PHẦN VIỆT NAM TICKETS</h2>
            </div>
            <Paragraph className="text-gray-400 mb-4">
              Hệ thống đặt vé máy bay, khách sạn và tour du lịch hàng đầu Việt Nam. Mang đến cho bạn những trải nghiệm du lịch tuyệt vời.
            </Paragraph>
            
            {/* Working Hours */}
            <div className="flex items-start mb-4">
              <ClockIcon className="w-5 h-5 text-gray-400 mr-3 mt-1 flex-shrink-0" />
              <div>
                <div className="text-gray-300 font-medium">Thời gian làm việc:</div>
                <span className="text-gray-400">8:00 - 22:00 (T2-T7)</span>
              </div>
            </div>
            
            {/* Payment Methods - Integrated with company info */}
            {/* <div className="mb-4">
              <div className="text-gray-300 font-medium mb-2">Thanh toán:</div>
              <div className="relative h-[34px] w-[287px]">
                <Image 
                  src="/images/payment-method.png"
                  alt="Phương thức thanh toán"
                  fill
                  className="object-contain object-left"
                />
              </div>
            </div> */}
            
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd"></path>
                </svg>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84"></path>
                </svg>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd"></path>
                </svg>
              </a>
            </div>
          </div>
          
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
        
        {/* Legal Links - Modified to align left with language selector on right */}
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
                <Link href="/payment-policy" className="text-gray-400 hover:text-white transition-colors">
                  Chính sách thanh toán
                </Link>
                <Link href="/refund-policy" className="text-gray-400 hover:text-white transition-colors">
                  Chính sách hoàn tiền
                </Link>
              </div>
            </div>
            
            {/* Language selector */}
            <div className="flex items-center">
              <div className="inline-flex rounded-md shadow-sm" role="group">
                <button
                  type="button"
                  className={`px-4 py-2 text-sm font-medium rounded-l-lg border border-r-0 border-gray-700 ${
                    language === 'vi' 
                      ? 'bg-blue-700 text-white' 
                      : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                  }`}
                  onClick={() => changeLanguage('vi')}
                >
                  <span className="flex items-center">
                    <LanguageIcon className="h-4 w-4 mr-1" />
                    Tiếng Việt
                  </span>
                </button>
                <button
                  type="button"
                  className={`px-4 py-2 text-sm font-medium rounded-r-lg border border-gray-700 ${
                    language === 'en' 
                      ? 'bg-blue-700 text-white' 
                      : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                  }`}
                  onClick={() => changeLanguage('en')}
                >
                  <span className="flex items-center">
                    <LanguageIcon className="h-4 w-4 mr-1" />
                    English
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
