import React from 'react';
import { motion } from 'framer-motion';
import { Title, Subtitle, Paragraph } from '../../atoms/Typography';
import Card from '../../molecules/Card';
import Button from '../../atoms/Button';

// Mock data cho promotions
const promotions = [
  {
    id: 1,
    image: 'https://picsum.photos/800/400?random=10',
    title: 'Khuyến mãi đặc biệt: Hà Nội - Tokyo',
    description: 'Giảm 30% cho chuyến bay khứ hồi từ Hà Nội đến Tokyo. Áp dụng cho đặt vé trước 30 ngày.',
    price: '7.990.000đ',
    discount: '-30%',
    link: '/promotions/1',
  },
  {
    id: 2,
    image: 'https://picsum.photos/800/400?random=11',
    title: 'Combo tiết kiệm: Đà Nẵng 3N2Đ',
    description: 'Trọn gói vé máy bay + khách sạn 4 sao cho 2 người tại Đà Nẵng, tặng kèm tour Bà Nà Hills.',
    price: '5.500.000đ',
    discount: '-25%',
    link: '/promotions/2',
  },
  {
    id: 3,
    image: 'https://picsum.photos/800/400?random=12',
    title: 'Ưu đãi mùa hè: Phú Quốc',
    description: 'Đặt sớm tiết kiệm đến 35% cho kỳ nghỉ tại Phú Quốc, áp dụng cho đặt phòng và vé máy bay.',
    price: '4.290.000đ',
    discount: '-35%',
    link: '/promotions/3',
  },
  {
    id: 4,
    image: 'https://picsum.photos/800/400?random=13',
    title: 'Tour Singapore - Malaysia 5N4Đ',
    description: 'Khám phá hai quốc gia Đông Nam Á trong một hành trình. Bao gồm vé máy bay, khách sạn và tour guide.',
    price: '9.900.000đ',
    discount: '-15%',
    link: '/promotions/4',
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

const PromotionsSection = () => {
  return (
    <section id="promotions" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <Subtitle className="text-blue-600 mb-2">Ưu đãi đặc biệt</Subtitle>
          <Title variant="h2" className="mb-4">Khuyến mãi đang diễn ra</Title>
          <Paragraph className="max-w-2xl mx-auto text-gray-600">
            Săn ngay những ưu đãi tốt nhất để có chuyến đi tiết kiệm. Cập nhật hàng tuần các chương trình khuyến mãi từ hãng hàng không và khách sạn.
          </Paragraph>
        </div>
        
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {promotions.map((promo) => (
            <motion.div key={promo.id} variants={item}>
              <Card 
                image={promo.image}
                title={promo.title}
                description={promo.description}
                price={promo.price}
                discount={promo.discount}
                link={promo.link}
              />
            </motion.div>
          ))}
        </motion.div>
        
        <div className="text-center mt-10">
          <Button variant="outline" size="lg" href="/promotions">
            Xem tất cả khuyến mãi
          </Button>
        </div>
      </div>
    </section>
  );
};

export default PromotionsSection;
