import { SiteConfig } from '@/types/siteConfig';
import {
    generateOrganizationSchema,
    generateWebSiteSchema,
    generateServiceSchema,
    generateOrganizationRefSchema
} from '@/utils/schemaUtils';
import StructuredData from './StructuredData';
import { PageSchema } from '@/types/schema';

interface HomepageStructuredDataProps {
    siteConfig: SiteConfig;
    homepageConfig?: {
        title?: string;
        description?: string;
        keywords?: string;
        showServices?: boolean;
    };
}

export default function HomepageStructuredData({
    siteConfig,
    homepageConfig
}: HomepageStructuredDataProps) {
    const schemas: PageSchema[] = [];

    try {
        // Generate organization schema
        const organizationSchema = generateOrganizationSchema(siteConfig);
        schemas.push(organizationSchema);

        // Generate website schema
        const websiteSchema = generateWebSiteSchema(siteConfig);
        schemas.push(websiteSchema);

        // Add service schemas for main services if enabled
        if (homepageConfig?.showServices !== false) {
            // Create organization reference to avoid duplication
            const organizationRef = generateOrganizationRefSchema(siteConfig);

            // Flight booking service
            const flightServiceSchema = generateServiceSchema('flight', siteConfig, organizationRef);
            schemas.push(flightServiceSchema);

            // Hotel booking service  
            const hotelServiceSchema = generateServiceSchema('hotel', siteConfig, organizationRef);
            schemas.push(hotelServiceSchema);

            // Tour service
            const tourServiceSchema = generateServiceSchema('tour', siteConfig, organizationRef);
            schemas.push(tourServiceSchema);
        }

    } catch (error) {
        console.error('Error generating homepage structured data:', error);
    }

    return schemas.length > 0 ? <StructuredData schemas={schemas} /> : null;
}
