'use client';
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Paragraph } from '../../atoms/Typography';
import { FooterConfig, ContactConfig } from '@/types/siteConfig';
import SocialIconsInline from '@/components/atoms/SocialIconsInline';

// Define interface for payment partner
export interface PaymentPartner {
  id: string;
  name: string;
  logo: string;
}

// New payment partners data - exported for Footer use only
export const paymentPartners: PaymentPartner[] = [
  {
    id: 'visa',
    name: 'Visa',
    logo: '/images/payments/visa.svg',
  },
  {
    id: 'mastercard',
    name: 'Mastercard',
    logo: '/images/payments/mastercard.svg',
  },
  {
    id: 'paypal',
    name: 'PayPal',
    logo: '/images/payments/paypal.svg',
  },
  {
    id: 'momo',
    name: 'MoMo',
    logo: '/images/payments/momo.webp',
  },
  {
    id: 'vnpay',
    name: 'VNPay',
    logo: '/images/payments/vnpay.jpg',
  },
];

interface FooterProps {
  footerConfig?: FooterConfig;
  contactConfig?: ContactConfig;
}

const Footer: React.FC<FooterProps> = ({ footerConfig, contactConfig }) => {
  // Use provided config or fallback to default values from site config
  const companyName =
    footerConfig?.companyName ||
    'CÔNG TY CỔ PHẦN VIỆT NAM TICKETS';
  const description =
    footerConfig?.description ||
    'Việt Nam Tickets là đơn vị hàng đầu trong lĩnh vực đặt vé máy bay, tour du lịch, khách sạn trong và ngoài nước.';
  const showPaymentPartners = footerConfig?.showPaymentPartners !== false;
  const showSocialIcons = footerConfig?.showSocialIcons !== false;
  const columns = footerConfig?.columns || [
    {
      id: 1,
      title: 'Dịch vụ của chúng tôi',
      order: 1,
      links: [
        { id: 1, label: 'Vé máy bay', url: '/ve-may-bay', order: 1 },
        { id: 2, label: 'Khách sạn', url: '#', order: 2 },
        { id: 3, label: 'Tour du lịch', url: '#', order: 3 },
        { id: 4, label: 'Dịch vụ visa', url: '#', order: 4 },
        { id: 5, label: 'Thuê xe', url: '#', order: 5 },
      ],
    },
    {
      id: 2,
      title: 'Liên kết nhanh',
      order: 2,
      links: [
        {
          id: 6,
          label: 'Chính sách',
          url: '/chinh-sach-quyen-rieng-tu',
          order: 1,
        },
        { id: 7, label: 'Điều khoản', url: '/dieu-khoan-dich-vu', order: 2 },
        { id: 8, label: 'Tin tức du lịch', url: '/tin-tuc', order: 3 },
      ],
    },
  ];

  // Sort columns by order
  const sortedColumns = [...columns].sort((a, b) => a.order - b.order);

  return (
    <footer className="bg-gray-900 text-white pt-6 sm:pt-10 pb-4 sm:pb-6">
      <div className="mx-auto px-4 md:px-8 lg:px-12 xl:px-16 max-w-screen-xl">
        {/* Grid with equal-width columns - mobile first approach */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-6 sm:mb-8">
          {/* Column 1: Enhanced Company Info */}
          <div className="flex flex-col">
            <div className="mb-3 sm:mb-4">
              <Image
                src="/images/vietnam-tickets-logo.png"
                alt="Vietnam Tickets"
                width={260}
                height={60}
                style={{ width: 'auto', height: 'auto' }}
                className="max-w-[220px] sm:max-w-[260px]"
              />
            </div>
            <div className="text-base sm:text-lg font-bold uppercase mb-2 sm:mb-3">
              {companyName}
            </div>
            <Paragraph className="text-gray-300 mb-4 text-xs sm:text-sm leading-relaxed">
              {description}
            </Paragraph>
          </div>

          {/* Dynamic columns based on footer config */}
          {sortedColumns.map((column) => (
            <div key={column.id}>
              <h3 className="text-sm sm:text-base font-semibold mb-3 sm:mb-4 pb-1 sm:pb-2 border-b border-gray-800">
                {column.title}
              </h3>
              <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm">
                {column.links
                  .sort((a, b) => a.order - b.order)
                  .map((link) => {
                    // Parse URL to extract target and rel attributes
                    let url = link.url;
                    let target = undefined;
                    let rel = undefined;

                    // Check if URL has params
                    if (url.includes('?')) {
                      const [baseUrl, paramsStr] = url.split('?');
                      const params = new URLSearchParams(paramsStr);

                      // Extract and remove params from URL
                      url = baseUrl;

                      // Set target attribute if present
                      if (params.has('target')) {
                        target = params.get('target') || undefined;
                      }

                      // Set rel attribute if present
                      if (params.has('rel')) {
                        rel = params.get('rel') || undefined;
                      }
                    }

                    return (
                      <li key={link.id}>
                        {url.startsWith('http') ? (
                          <Link
                            href={url}
                            className="text-gray-400 hover:text-white transition-colors"
                            target={target}
                            rel={rel ? `${rel} noopener` : 'noopener'}
                          >
                            {link.label}
                          </Link>
                        ) : (
                          <Link
                            href={url}
                            className="text-gray-400 hover:text-white transition-colors"
                          >
                            {link.label}
                          </Link>
                        )}
                      </li>
                    );
                  })}
              </ul>
            </div>
          ))}
        </div>

        {/* Footer image moved to above copyright section - hidden on mobile */}
        <div className="w-full hidden sm:flex justify-center mb-6">
          <Image
            src="/images/footer.svg"
            alt="Footer decoration"
            width={1200}
            height={120}
            className="w-full max-w-screen-2xl object-contain"
          />
        </div>

        {/* Copyright, Social and Payment Partners in stacked layout on mobile, 3-column on desktop */}
        <div className="border-t border-gray-800 pt-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
            {/* Copyright on the left */}
            <div className="flex flex-col items-center md:items-start mb-3 md:mb-0">
              <p className="text-gray-400 text-xs text-center md:text-left">
                © {new Date().getFullYear()} Vietnam Tickets. Tất cả các quyền
                được bảo lưu.
              </p>
            </div>

            {/* Social icons in the center with slash separators */}
            {showSocialIcons && (
              <div className="flex justify-center mb-3 md:mb-0">
                <SocialIconsInline socialLinks={contactConfig?.socialLinks} />
              </div>
            )}

            {/* Payment partners on the right */}
            {showPaymentPartners && (
              <div className="flex flex-col items-center md:items-end">
                <p className="text-xs text-gray-400 mb-1 text-center md:text-right">
                  Thanh toán qua:
                </p>
                <div className="flex flex-wrap justify-center md:justify-end gap-2">
                  {paymentPartners.map((partner) => (
                    <div
                      key={partner.id}
                      className="w-7 h-4 sm:w-8 sm:h-5 relative bg-white rounded overflow-hidden"
                    >
                      <Image
                        src={partner.logo}
                        alt={partner.name}
                        fill
                        className="object-contain p-0.5 sm:p-1"
                        sizes="(max-width: 640px) 28px, 32px"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
