import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Title, Subtitle, Paragraph } from '../../atoms/Typography';

// Payment partners data
const paymentPartners = [
  {
    id: 'visa',
    name: 'Visa',
    logo: '/images/payments/visa.svg',
    alt: 'Visa logo',
    description: 'Thanh toán an toàn toàn cầu'
  },
  {
    id: 'mastercard',
    name: 'Mastercard',
    logo: '/images/payments/mastercard.svg',
    alt: 'Mastercard logo',
    description: 'Chấp nhận ở hơn 210 quốc gia'
  },
  {
    id: 'paypal',
    name: 'PayPal',
    logo: '/images/payments/paypal.svg',
    alt: 'PayPal logo',
    description: 'Thanh toán trực tuyến dễ dàng'
  },
  {
    id: 'momo',
    name: 'MoMo',
    logo: '/images/payments/momo.webp',
    alt: 'MoMo logo',
    description: 'Ví điện tử phổ biến tại Việt Nam'
  },
  {
    id: 'vnpay',
    name: 'VNPay',
    logo: '/images/payments/vnpay.jpg',
    alt: 'VNPay logo',
    description: 'Cổng thanh toán ngân hàng nội địa'
  },
];

const PaymentPartnersSection: React.FC = () => {
  return (
    <section className="py-16 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"></div>
      <div className="absolute -top-24 -right-24 w-48 h-48 bg-blue-50 rounded-full opacity-70"></div>
      <div className="absolute -bottom-16 -left-16 w-32 h-32 bg-blue-50 rounded-full opacity-70"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <Subtitle className="text-blue-600 mb-2">Thanh toán an toàn & bảo mật</Subtitle>
          <Title variant="h2" className="mb-4">Đối Tác Thanh Toán</Title>
          <Paragraph className="max-w-2xl mx-auto text-gray-600">
            Chúng tôi hợp tác với các đối tác thanh toán hàng đầu để đảm bảo giao dịch của bạn luôn an toàn, 
            bảo mật và thuận tiện nhất.
          </Paragraph>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 max-w-5xl mx-auto">
          {paymentPartners.map((partner) => (
            <motion.div 
              key={partner.id} 
              className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 p-6 flex flex-col items-center justify-center border border-gray-100"
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
            >
              <div className="relative h-16 w-full mb-4">
                <Image
                  src={partner.logo}
                  alt={partner.alt}
                  fill
                  className="object-contain"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>
              <h3 className="font-medium text-gray-800 text-center mb-2">{partner.name}</h3>
              <p className="text-xs text-gray-500 text-center line-clamp-2">{partner.description}</p>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-16 bg-blue-50 rounded-2xl p-8 max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="mb-6 md:mb-0 md:mr-8">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Thanh toán an toàn 100%</h3>
              <p className="text-sm text-gray-600">
                Tất cả các phương thức thanh toán đều được mã hóa SSL để bảo vệ thông tin cá nhân và giao dịch của bạn.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 justify-center">
              <span className="bg-white px-4 py-2 rounded-full text-xs font-medium text-gray-700 shadow-sm">Hoàn tiền dễ dàng</span>
              <span className="bg-white px-4 py-2 rounded-full text-xs font-medium text-gray-700 shadow-sm">Mã hóa SSL</span>
              <span className="bg-white px-4 py-2 rounded-full text-xs font-medium text-gray-700 shadow-sm">Bảo mật thông tin</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PaymentPartnersSection;
