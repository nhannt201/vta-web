import { SiteConfig, BreadcrumbItem } from '@/types/siteConfig';
import {
    generateBreadcrumbSchema,
    generateOrganizationRefSchema
} from '@/utils/schemaUtils';
import StructuredData from './StructuredData';
import { PageSchema, ArticleSchema } from '@/types/schema';

interface StaticPageStructuredDataProps {
    siteConfig: SiteConfig;
    pageTitle: string;
    pageDescription: string;
    pageUrl: string;
    breadcrumbs?: BreadcrumbItem[];
    datePublished?: string;
    dateModified?: string;
}

export default function StaticPageStructuredData({
    siteConfig,
    pageTitle,
    pageDescription,
    pageUrl,
    breadcrumbs,
    datePublished,
    dateModified
}: StaticPageStructuredDataProps) {
    const schemas: PageSchema[] = [];

    try {
        // Use organization reference to avoid duplication with layout
        const organizationRef = generateOrganizationRefSchema(siteConfig);
        const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || siteConfig.seoConfig?.siteUrl || 'https://vietnamtickets.vn';

        // Generate Article schema for static pages
        const articleSchema: ArticleSchema = {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: pageTitle,
            description: pageDescription,
            author: organizationRef,
            publisher: organizationRef,
            datePublished: datePublished || new Date().toISOString(),
            dateModified: dateModified || new Date().toISOString(),
            mainEntityOfPage: `${baseUrl}${pageUrl}`,
            url: `${baseUrl}${pageUrl}`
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

    } catch (error) {
        console.error('Error generating static page structured data:', error);
    }

    return schemas.length > 0 ? <StructuredData schemas={schemas} /> : null;
}
