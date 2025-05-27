import { SiteConfig, BreadcrumbItem } from '@/types/siteConfig';
import {
    generateOrganizationRefSchema,
    generateBreadcrumbSchema
} from '@/utils/schemaUtils';
import StructuredData from './StructuredData';
import { PageSchema, ArticleSchema } from '@/types/schema';
import { NewsItem } from '@/types/news';

interface DynamicPageStructuredDataProps {
    siteConfig: SiteConfig;
    pageType: 'homepage' | 'newsDetail';
    breadcrumbs?: BreadcrumbItem[];
    newsItem?: NewsItem;
}

export default function DynamicPageStructuredData({
    siteConfig,
    pageType,
    breadcrumbs,
    newsItem
}: DynamicPageStructuredDataProps) {
    const schemas: PageSchema[] = [];

    try {
        const organizationRef = generateOrganizationRefSchema(siteConfig);
        const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || siteConfig.seoConfig?.siteUrl || 'https://vietnamtickets.vn';

        if (pageType === 'homepage') {
            // Homepage chỉ cần breadcrumb và service schemas
            // Organization và Website schemas đã được thêm trong layout

        } else if (pageType === 'newsDetail' && newsItem) {
            // Generate Article schema for news detail
            const articleSchema: ArticleSchema = {
                '@context': 'https://schema.org',
                '@type': 'Article',
                headline: newsItem.title,
                description: newsItem.excerpt || newsItem.title,
                image: newsItem.image ? [
                    newsItem.image.url.startsWith('http')
                        ? newsItem.image.url
                        : `${baseUrl}${newsItem.image.url}`
                ] : undefined,
                author: organizationRef,
                publisher: organizationRef,
                datePublished: newsItem.publishedAt || newsItem.createdAt,
                dateModified: newsItem.updatedAt || newsItem.createdAt,
                mainEntityOfPage: `${baseUrl}/${newsItem.slug}`,
                url: `${baseUrl}/${newsItem.slug}`,
                keywords: newsItem.tags?.map(tag => tag.name).join(', ')
            };
            schemas.push(articleSchema);

            // Generate breadcrumb schema if provided
            if (breadcrumbs && breadcrumbs.length > 0) {
                const breadcrumbSchema = generateBreadcrumbSchema(
                    breadcrumbs.map(item => ({ name: item.name, url: item.url })),
                    baseUrl
                );
                schemas.push(breadcrumbSchema);
            }
        }

    } catch (error) {
        console.error('Error generating dynamic page structured data:', error);
    }

    return schemas.length > 0 ? <StructuredData schemas={schemas} /> : null;
}
