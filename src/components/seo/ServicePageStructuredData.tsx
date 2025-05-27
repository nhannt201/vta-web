import { SiteConfig, BreadcrumbItem } from '@/types/siteConfig';
import {
    generateServiceSchema,
    generateBreadcrumbSchema,
    generateOrganizationRefSchema,
    generateFAQSchema
} from '@/utils/schemaUtils';
import StructuredData from './StructuredData';
import { PageSchema } from '@/types/schema';

interface ServicePageStructuredDataProps {
    siteConfig: SiteConfig;
    serviceType: 'flight' | 'hotel' | 'tour';
    breadcrumbs?: BreadcrumbItem[];
    showFAQ?: boolean;
}

export default function ServicePageStructuredData({
    siteConfig,
    serviceType,
    breadcrumbs,
    showFAQ = false
}: ServicePageStructuredDataProps) {
    const schemas: PageSchema[] = [];

    try {
        // Use organization reference to avoid duplication with layout
        const organizationRef = generateOrganizationRefSchema(siteConfig);        // Generate service schema based on type
        const serviceSchema = generateServiceSchema(serviceType, siteConfig, organizationRef);
        schemas.push(serviceSchema);

        // Generate FAQ schema if enabled and available
        if (showFAQ && siteConfig.contactConfig) {
            const faqSchema = generateFAQSchema(siteConfig.contactConfig);
            if (faqSchema) {
                schemas.push(faqSchema);
            }
        }

        // Generate breadcrumb schema if provided
        if (breadcrumbs && breadcrumbs.length > 0) {
            const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || siteConfig.seoConfig?.siteUrl || 'https://vietnamtickets.vn';
            const breadcrumbSchema = generateBreadcrumbSchema(
                breadcrumbs.map(item => ({ name: item.name, url: item.url })),
                baseUrl
            );
            schemas.push(breadcrumbSchema);
        }

    } catch (error) {
        console.error(`Error generating ${serviceType} page structured data:`, error);
    }

    return schemas.length > 0 ? <StructuredData schemas={schemas} /> : null;
}
