import { SiteConfig, BreadcrumbItem } from '@/types/siteConfig';
import {
    generateBreadcrumbSchema
} from '@/utils/schemaUtils';
import StructuredData from './StructuredData';
import { PageSchema } from '@/types/schema';

interface SearchPageStructuredDataProps {
    siteConfig: SiteConfig;
    breadcrumbs?: BreadcrumbItem[];
}

export default function SearchPageStructuredData({
    siteConfig,
    breadcrumbs
}: SearchPageStructuredDataProps) {
    const schemas: PageSchema[] = [];

    try {
        const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || siteConfig.seoConfig?.siteUrl || 'https://vietnamtickets.vn';

        // Note: Website schema with SearchAction is already in layout
        // This component only adds page-specific schemas

        // Generate breadcrumb schema if provided
        if (breadcrumbs && breadcrumbs.length > 0) {
            const breadcrumbSchema = generateBreadcrumbSchema(
                breadcrumbs.map(item => ({ name: item.name, url: item.url })),
                baseUrl
            );
            schemas.push(breadcrumbSchema);
        }

    } catch (error) {
        console.error('Error generating search page structured data:', error);
    }

    return schemas.length > 0 ? <StructuredData schemas={schemas} /> : null;
}
