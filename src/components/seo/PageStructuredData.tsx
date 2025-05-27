import { SiteConfig, BreadcrumbItem } from '@/types/siteConfig';
import { generateServiceSchema, generateBreadcrumbSchema, generateOrganizationRefSchema, generateFAQSchema } from '@/utils/schemaUtils';
import StructuredData from './StructuredData';

interface PageStructuredDataProps {
    siteConfig: SiteConfig;
    pageType?: 'flight' | 'hotel' | 'tour' | 'faq' | 'general';
    breadcrumbs?: BreadcrumbItem[];
    showFAQ?: boolean;
}

export default function PageStructuredData({
    siteConfig,
    pageType = 'general',
    breadcrumbs,
    showFAQ = false
}: PageStructuredDataProps) {
    const schemas = [];

    // Generate organization reference schema instead of full schema
    const organizationRef = generateOrganizationRefSchema(siteConfig);

    // Generate service schema for specific page types
    if (pageType === 'flight' || pageType === 'hotel' || pageType === 'tour') {
        const serviceSchema = generateServiceSchema(pageType, siteConfig, organizationRef);
        schemas.push(serviceSchema);
    }

    // Generate FAQ schema if enabled and available
    if (showFAQ && siteConfig.contactConfig) {
        const faqSchema = generateFAQSchema(siteConfig.contactConfig);
        if (faqSchema) {
            schemas.push(faqSchema);
        }
    }

    // Generate breadcrumb schema if provided
    if (breadcrumbs && breadcrumbs.length > 0) {
        const breadcrumbSchema = generateBreadcrumbSchema(
            breadcrumbs.map(item => ({ name: item.name, url: item.url })),
            siteConfig.seoConfig?.siteUrl || 'https://vietnamtickets.vn'
        );
        schemas.push(breadcrumbSchema);
    }

    return schemas.length > 0 ? <StructuredData schemas={schemas} /> : null;
}
