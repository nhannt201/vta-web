export const dynamic = 'force-dynamic';

import LayoutWrapper from '@/components/layouts/LayoutWrapper';
import NewsTemplate from '@/components/templates/NewsTemplate';
import { Metadata } from 'next';
import { getNewsHomepageData } from '@/actions/newsActions';

export async function generateMetadata(): Promise<Metadata> {
  // Get base URL from environment variable
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || '';
  const canonicalUrl = `${baseUrl}/tin-tuc`;

  return {
    title: 'Tin tức du lịch',
    description:
      'Cập nhật tin tức, cẩm nang và hướng dẫn du lịch mới nhất từ Vietnam Tickets.',
    keywords: 'tin tức, du lịch, Vietnam Tickets',
    alternates: {
      canonical: canonicalUrl,
    },

  };
}

export default async function NewsPage() {
  // Fetch all news data for homepage
  const newsData = await getNewsHomepageData(8, 5);

  return (
    <LayoutWrapper>
      <NewsTemplate newsData={newsData} />
    </LayoutWrapper>
  );
}

