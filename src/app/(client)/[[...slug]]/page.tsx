import { Metadata } from 'next';
import ContentTemplate from '@/components/templates/ContentTemplate';
import HomePageTemplate from '@/components/templates/HomeTemplate';
import { notFound } from 'next/navigation';
import LayoutWrapper from '@/components/layouts/LayoutWrapper';
import { Suspense } from 'react';
import AppLoading from '../loading';
import { getNewsArticleBySlug } from '@/actions/newsActions';
import { NewsItem } from '@/types/news';

type Props = {
    params: Promise<{
        slug?: string[];
    }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;

    // If no slug or homepage
    if (!slug || slug.length === 0) {
        return {
            title: 'Vietnam Tickets',
            description: 'Trang web đặt vé tại Việt Nam',
        };
    }

    // Convert slug array to string path
    const slugPath = slug.join('/');

    try {
        // Try to get the news article by slug
        const response = await getNewsArticleBySlug(slugPath);
        const newsItem = response.data;

        return {
            title: `${newsItem.title} | Vietnam Tickets`,
            description: newsItem.excerpt,
            openGraph: {
                title: newsItem.title,
                description: newsItem.excerpt,
                locale: 'vi_VN',
                type: 'article',
                images: newsItem.image ? [
                    {
                        url: newsItem.image.url,
                        width: newsItem.image.width,
                        height: newsItem.image.height,
                        alt: newsItem.image.alternativeText || newsItem.title,
                    }
                ] : undefined,
            },
        };
    } catch (error) {
        // If not found, return basic metadata
        return {
            title: 'Không tìm thấy trang',
        };
    }
}

export default async function Page({ params }: Props) {
    const { slug } = await params;

    // If no slug or empty slug, show homepage
    if (!slug || slug.length === 0) {
        return <HomePageTemplate />;
    }

    // Convert slug array to string path
    const slugPath = slug.join('/');

    try {
        // Try to get the news article by slug
        const response = await getNewsArticleBySlug(slugPath);
        const newsItem = response.data;

        return (
            <Suspense fallback={<AppLoading />}>
                <LayoutWrapper>
                    <ContentTemplate newsItem={newsItem} />
                </LayoutWrapper>
            </Suspense>
        );
    } catch (error) {
        console.error("Error fetching content:", error);
        notFound();
    }
}