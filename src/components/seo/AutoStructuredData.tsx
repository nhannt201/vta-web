import { SiteConfig, BreadcrumbItem } from '@/types/siteConfig';
import { NewsItem, CategoryWithNews } from '@/types/news';
import { ReactNode } from 'react';

// Import all structured data components
import HomepageStructuredData from './HomepageStructuredData';
import NewsPageStructuredData from './NewsPageStructuredData';
import FlightPageStructuredData from './FlightPageStructuredData';
import StaticPageStructuredData from './StaticPageStructuredData';
import DetailPageStructuredData from './DetailPageStructuredData';

export type PageType =
    | 'homepage'
    | 'news-listing'
    | 'news-detail'
    | 'flight-listing'
    | 'flight-search'
    | 'hotel-listing'
    | 'tour-listing'
    | 'static-page'
    | 'contact'
    | 'about';

interface AutoStructuredDataProps {
    pageType: PageType;
    siteConfig: SiteConfig;
    breadcrumbs?: BreadcrumbItem[];

    // Page-specific configurations
    pageConfig?: {
        title?: string;
        description?: string;
        keywords?: string;
        url?: string;
        showServices?: boolean;
        postsPerPage?: number;
        routeTitleFormat?: string;
        indexFollow?: boolean;
    };

    // Content data for detail pages
    content?: NewsItem; // Can be extended for other content types

    // News data for news listing
    newsData?: {
        categories: CategoryWithNews[];
        hotNews: NewsItem[];
    };
}

/**
 * Auto Structured Data Component
 * Automatically selects and renders the appropriate structured data based on page type
 */
export default function AutoStructuredData({
    pageType,
    siteConfig,
    breadcrumbs,
    pageConfig,
    content,
    newsData
}: AutoStructuredDataProps): ReactNode {

    // Don't render anything if no site config
    if (!siteConfig) {
        return null;
    }

    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || siteConfig.seoConfig?.siteUrl || 'https://vietnamtickets.vn';

    // Convert generic pageConfig to specific types with defaults
    const convertToFlightPageConfig = () => {
        if (!pageConfig) return undefined;
        return {
            title: pageConfig.title || 'Vé máy bay - Tìm kiếm và đặt vé máy bay giá rẻ',
            description: pageConfig.description || 'Tìm vé máy bay giá rẻ, so sánh giá vé các hãng.',
            keywords: pageConfig.keywords || 'vé máy bay, đặt vé máy bay, vé máy bay giá rẻ',
            indexFollow: pageConfig.indexFollow !== undefined ? pageConfig.indexFollow : true,
            routeTitleFormat: pageConfig.routeTitleFormat
        };
    };

    const convertToNewsPageConfig = () => {
        if (!pageConfig) return undefined;
        return {
            title: pageConfig.title || 'Tin tức du lịch mới nhất',
            description: pageConfig.description || 'Cập nhật tin tức du lịch mới nhất',
            keywords: pageConfig.keywords || 'tin tức du lịch, cẩm nang du lịch',
            indexFollow: pageConfig.indexFollow !== undefined ? pageConfig.indexFollow : true,
            postsPerPage: pageConfig.postsPerPage
        };
    };

    switch (pageType) {
        case 'homepage':
            return (
                <HomepageStructuredData
                    siteConfig={siteConfig}
                    homepageConfig={pageConfig}
                />
            );

        case 'news-listing':
            return (
                <NewsPageStructuredData
                    siteConfig={siteConfig}
                    breadcrumbs={breadcrumbs}
                    newsData={newsData}
                    newsPageConfig={convertToNewsPageConfig()}
                />
            );

        case 'news-detail':
            return (
                <DetailPageStructuredData
                    siteConfig={siteConfig}
                    breadcrumbs={breadcrumbs}
                    content={content}
                    pageConfig={pageConfig}
                />
            );

        case 'flight-listing':
        case 'flight-search':
            return (
                <FlightPageStructuredData
                    siteConfig={siteConfig}
                    breadcrumbs={breadcrumbs}
                    flightPageConfig={convertToFlightPageConfig()}
                />
            );

        case 'hotel-listing':
        case 'tour-listing':
        case 'static-page':
        case 'contact':
        case 'about': return (
            <StaticPageStructuredData
                siteConfig={siteConfig}
                pageTitle={pageConfig?.title || 'Trang thông tin'}
                pageDescription={pageConfig?.description || 'Thông tin chi tiết'}
                pageUrl={pageConfig?.url || baseUrl}
                breadcrumbs={breadcrumbs}
            />
        );

        default:
            // Fallback to static page schema
            return (
                <StaticPageStructuredData
                    siteConfig={siteConfig}
                    pageTitle={pageConfig?.title || 'Trang thông tin'}
                    pageDescription={pageConfig?.description || 'Thông tin chi tiết'}
                    pageUrl={pageConfig?.url || baseUrl}
                    breadcrumbs={breadcrumbs}
                />
            );
    }
}
