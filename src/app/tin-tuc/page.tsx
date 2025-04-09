import LayoutWrapper from '@/components/layouts/LayoutWrapper';
import NewsTemplate from '@/components/templates/NewsTemplate';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Tin tức du lịch',
    description: 'Cập nhật tin tức, cẩm nang và hướng dẫn du lịch mới nhất từ Vietnam Tickets.',
    keywords: 'tin tức, du lịch, Vietnam Tickets'
};

export default function NewsPage() {
    return <LayoutWrapper><NewsTemplate /></LayoutWrapper>;
}
