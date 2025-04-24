import { Metadata } from 'next';
import { ContentItem } from '@/types/content';
import { findContentBySlug, mockData } from '@/data/mockData';
import ContentTemplate from '@/components/templates/ContentTemplate';
import HomePageTemplate from '@/components/templates/HomeTemplate';
import { notFound } from 'next/navigation';
import LayoutWrapper from '@/components/layouts/LayoutWrapper';
import { Suspense } from 'react';
import AppLoading from '../loading';

type Props = {
    params: Promise<{
        slug?: string[];
    }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;

    // Nếu không có slug hoặc là trang chủ
    if (!slug || slug.length === 0) {
        return {
            title: 'Vietnam Tickets',
            description: 'Trang web đặt vé tại Việt Nam',
        };
    }

    const content = findContentBySlug(slug);

    if (!content) {
        return {
            title: 'Không tìm thấy trang',
        };
    }

    return {
        title: `${content.title} | Vietnam Tickets`,
        description: content.description,
        openGraph: {
            title: content.title,
            description: content.description,
            locale: 'vi_VN',
            type: 'website',
        },
    };
}

// export async function generateStaticParams() {
//     // Thêm trang chủ vào danh sách
//     return [
//         { slug: [] }, // Trang chủ
//         ...mockData.map((item: ContentItem) => ({
//             slug: item.slug,
//         })),
//     ];
// }

export default async function Page({ params }: Props) {
    const { slug } = await params;

    // Nếu không có slug hoặc slug rỗng, hiển thị trang chủ
    if (!slug || slug.length === 0) {
        return <HomePageTemplate />;
    }

    const content = findContentBySlug(slug);

    // Nếu không tìm thấy nội dung
    if (!content) {
        notFound();
    }

    return (
        <Suspense fallback={<AppLoading />}>
            <LayoutWrapper>
                <ContentTemplate content={content} />
            </LayoutWrapper>
        </Suspense>
    );
}