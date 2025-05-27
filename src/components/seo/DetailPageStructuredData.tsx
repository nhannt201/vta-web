import { SiteConfig, BreadcrumbItem } from '@/types/siteConfig';
import {
    generateBreadcrumbSchema,
    generateOrganizationRefSchema
} from '@/utils/schemaUtils';
import StructuredData from './StructuredData';
import { PageSchema, ArticleSchema } from '@/types/schema';
import { NewsItem } from '@/types/news';

interface DetailPageStructuredDataProps {
    siteConfig: SiteConfig;
    breadcrumbs?: BreadcrumbItem[];
    content?: NewsItem; // Can be extended for other content types
    pageConfig?: {
        title?: string;
        description?: string;
        url?: string;
        type?: 'article' | 'product' | 'service';
    };
}

export default function DetailPageStructuredData({
    siteConfig,
    breadcrumbs,
    content,
    pageConfig
}: DetailPageStructuredDataProps) {
    const schemas: PageSchema[] = [];

    try {
        // Generate organization reference schema
        const organizationRef = generateOrganizationRefSchema(siteConfig);

        const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || siteConfig.seoConfig?.siteUrl || 'https://vietnamtickets.vn';

        // Generate Article schema for news detail
        if (content && content.publishedAt) {
            const articleSchema: ArticleSchema = {
                '@context': 'https://schema.org',
                '@type': 'Article',
                headline: content.title,
                description: content.excerpt || content.title,
                image: content.image ? [
                    content.image.url.startsWith('http')
                        ? content.image.url
                        : `${baseUrl}${content.image.url}`
                ] : [],
                author: organizationRef,
                publisher: organizationRef,
                datePublished: content.publishedAt,
                dateModified: content.updatedAt || content.publishedAt,
                mainEntityOfPage: pageConfig?.url || `${baseUrl}/${content.slug}`,
                url: pageConfig?.url || `${baseUrl}/${content.slug}`,
                keywords: content.tags?.map(tag => tag.name).join(', ')
            };
            schemas.push(articleSchema);
        }

        // Generate breadcrumb schema if provided
        if (breadcrumbs && breadcrumbs.length > 0) {
            const breadcrumbSchema = generateBreadcrumbSchema(
                breadcrumbs.map(item => ({ name: item.name, url: item.url })),
                baseUrl
            );
            schemas.push(breadcrumbSchema);
        }

    } catch (error) {
        console.error('Error generating detail page structured data:', error);
    }

    return schemas.length > 0 ? <StructuredData schemas={schemas} /> : null;
}
