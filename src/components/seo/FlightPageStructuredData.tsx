import { SiteConfig, BreadcrumbItem } from '@/types/siteConfig';
import { FlightPageSeoConfig } from '@/types/staticPage';
import {
    generateBreadcrumbSchema,
    generateOrganizationRefSchema
} from '@/utils/schemaUtils';
import StructuredData from './StructuredData';
import { PageSchema, ServiceSchema, ProductSchema } from '@/types/schema';

interface FlightPageStructuredDataProps {
    siteConfig: SiteConfig;
    breadcrumbs?: BreadcrumbItem[];
    flightPageConfig?: FlightPageSeoConfig;
}

export default function FlightPageStructuredData({
    siteConfig,
    breadcrumbs,
    flightPageConfig
}: FlightPageStructuredDataProps) {
    const schemas: PageSchema[] = [];

    try {
        // Generate organization reference (not full schema to avoid duplication with layout)
        const organizationRef = generateOrganizationRefSchema(siteConfig);
        const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || siteConfig.seoConfig?.siteUrl || 'https://vietnamtickets.vn';        // Use dynamic config data
        const flightDescription = flightPageConfig?.description || 'Tìm vé máy bay giá rẻ, so sánh giá vé các hãng. Đặt vé nhanh chóng và tiện lợi tại Vietnam Tickets.';

        // Generate flight service schema with dynamic data
        const flightServiceSchema: ServiceSchema = {
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: 'Dịch vụ đặt vé máy bay',
            description: flightDescription,
            provider: organizationRef,
            areaServed: 'Vietnam',
            serviceType: 'Flight Booking',
            url: `${baseUrl}/ve-may-bay`
        };
        schemas.push(flightServiceSchema);

        // Generate breadcrumb schema if provided
        if (breadcrumbs && breadcrumbs.length > 0) {
            const breadcrumbSchema = generateBreadcrumbSchema(
                breadcrumbs.map(item => ({ name: item.name, url: item.url })),
                baseUrl
            );
            schemas.push(breadcrumbSchema);
        }        // If this is a specific flight search (has route info), add Product schema
        if (breadcrumbs && breadcrumbs.length > 2) {
            const routeBreadcrumb = breadcrumbs[2];
            if (routeBreadcrumb && routeBreadcrumb.name.includes('Vé máy bay')) {
                const productSchema: ProductSchema = {
                    '@context': 'https://schema.org',
                    '@type': 'Product',
                    name: routeBreadcrumb.name,
                    description: `${routeBreadcrumb.name} - Đặt vé trực tuyến với giá tốt nhất tại ${organizationRef.name}`,
                    category: 'Vé máy bay',
                    brand: organizationRef,
                    offers: {
                        '@type': 'AggregateOffer',
                        priceCurrency: 'VND',
                        availability: 'https://schema.org/InStock',
                        seller: organizationRef,
                        lowPrice: '500000',
                        highPrice: '50000000'
                    }
                };
                schemas.push(productSchema);
            }
        }

    } catch (error) {
        console.error('Error generating flight page structured data:', error);
    }

    return schemas.length > 0 ? <StructuredData schemas={schemas} /> : null;
}
