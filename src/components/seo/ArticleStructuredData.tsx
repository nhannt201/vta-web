import { ArticleMetadata, SiteConfig, BreadcrumbItem } from '@/types/siteConfig';
import { generateArticleSchema, generateBreadcrumbSchema, generateOrganizationRefSchema } from '@/utils/schemaUtils';
import StructuredData from './StructuredData';
import { PageSchema } from '@/types/schema';

interface ArticleStructuredDataProps {
    article: ArticleMetadata;
    siteConfig: SiteConfig;
    breadcrumbs?: BreadcrumbItem[];
}

export default function ArticleStructuredData({
    article,
    siteConfig,
    breadcrumbs
}: ArticleStructuredDataProps) {
    const schemas: PageSchema[] = [];

    try {
        // Generate organization reference schema instead of full schema
        const organizationRef = generateOrganizationRefSchema(siteConfig);

        // Generate article schema
        const articleSchema = generateArticleSchema(
            {
                title: article.title,
                description: article.description,
                slug: article.slug,
                publishedAt: article.publishedAt,
                updatedAt: article.updatedAt,
                author: article.author.name,
                thumbnail: article.thumbnail,
                keywords: article.keywords,
            },
            siteConfig,
            organizationRef
        );
        schemas.push(articleSchema);

        // Generate breadcrumb schema if provided
        if (breadcrumbs && breadcrumbs.length > 0) {
            const breadcrumbSchema = generateBreadcrumbSchema(
                breadcrumbs.map(item => ({ name: item.name, url: item.url })),
                siteConfig.seoConfig?.siteUrl || 'https://vietnamtickets.vn'
            );
            schemas.push(breadcrumbSchema);
        }
    } catch (error) {
        console.error('Error generating article structured data:', error);
    }

    return schemas.length > 0 ? <StructuredData schemas={schemas} /> : null;
}
