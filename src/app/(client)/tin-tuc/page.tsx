import LayoutWrapper from '@/components/layouts/LayoutWrapper';
import NewsTemplate from '@/components/templates/NewsTemplate';
import { Metadata } from 'next';
import { getNewsHomepageData } from '@/actions/newsActions';

export const metadata: Metadata = {
  title: 'Tin tức du lịch',
  description:
    'Cập nhật tin tức, cẩm nang và hướng dẫn du lịch mới nhất từ Vietnam Tickets.',
  keywords: 'tin tức, du lịch, Vietnam Tickets',
};

export default async function NewsPage() {
  // Fetch all news data for homepage
  const newsData = await getNewsHomepageData(8, 4);

  return (
    <LayoutWrapper>
      <NewsTemplate newsData={newsData} />
    </LayoutWrapper>
  );
}
