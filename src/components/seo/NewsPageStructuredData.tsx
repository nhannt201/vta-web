import { SiteConfig, BreadcrumbItem } from '@/types/siteConfig';
import { NewsItem, CategoryWithNews } from '@/types/news';
import { NewsPageSeoConfig } from '@/types/staticPage';
import {
    generateBreadcrumbSchema,
    generateOrganizationRefSchema
} from '@/utils/schemaUtils';
import StructuredData from './StructuredData';
import { PageSchema, CollectionPageSchema, BlogSchema } from '@/types/schema';

interface NewsPageStructuredDataProps {
    siteConfig: SiteConfig;
    breadcrumbs?: BreadcrumbItem[];
    newsData?: {
        categories: CategoryWithNews[];
        hotNews: NewsItem[];
    };
    newsPageConfig?: NewsPageSeoConfig;
}

export default function NewsPageStructuredData({
    siteConfig,
    breadcrumbs,
    newsData,
    newsPageConfig
}: NewsPageStructuredDataProps) {
    const schemas: PageSchema[] = []; try {
        // Use organization reference to avoid duplication with layout
        const organizationRef = generateOrganizationRefSchema(siteConfig);
        const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || siteConfig.seoConfig?.siteUrl || 'https://vietnamtickets.vn';

        // Use dynamic config data like generateMetadata
        const newsTitle = newsPageConfig?.title || 'Tin tức du lịch - Vietnam Tickets';
        const newsDescription = newsPageConfig?.description || 'Cập nhật tin tức, cẩm nang và hướng dẫn du lịch mới nhất từ Vietnam Tickets';

        // Generate CollectionPage schema for news listing
        const collectionPageSchema: CollectionPageSchema = {
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: newsTitle,
            description: newsDescription,
            url: `${baseUrl}/tin-tuc`,
            isPartOf: {
                '@type': 'WebSite',
                name: siteConfig.seoConfig?.siteName || 'Vietnam Tickets',
                url: baseUrl
            },
            mainEntity: {
                '@type': 'ItemList',
                name: 'Danh sách tin tức du lịch',
                numberOfItems: newsData?.hotNews?.length || 0,
                itemListElement: newsData?.hotNews && newsData.hotNews.length > 0
                    ? newsData.hotNews
                        .filter((news: NewsItem) => news.publishedAt)
                        .slice(0, 10)
                        .map((news: NewsItem, index: number) => ({
                            '@type': 'ListItem' as const,
                            position: index + 1,
                            item: {
                                '@type': 'Article' as const,
                                '@id': `${baseUrl}/${news.slug}`,
                                headline: news.title,
                                description: news.excerpt || news.title,
                                url: `${baseUrl}/${news.slug}`, datePublished: news.publishedAt,
                                dateModified: news.updatedAt,
                                author: {
                                    '@type': 'Organization',
                                    name: organizationRef.name,
                                    url: organizationRef.url
                                },
                                publisher: {
                                    '@type': 'Organization',
                                    name: organizationRef.name,
                                    url: organizationRef.url
                                },
                                ...(news.image && {
                                    image: {
                                        '@type': 'ImageObject' as const,
                                        url: news.image.url.startsWith('http') ? news.image.url : `${baseUrl}${news.image.url}`,
                                        width: news.image.width || 800,
                                        height: news.image.height || 600
                                    }
                                })
                            }
                        }))
                    : []
            }
        };
        schemas.push(collectionPageSchema);

        // Generate breadcrumb schema if provided
        if (breadcrumbs && breadcrumbs.length > 0) {
            const breadcrumbSchema = generateBreadcrumbSchema(
                breadcrumbs.map((item: BreadcrumbItem) => ({ name: item.name, url: item.url })),
                baseUrl
            );
            schemas.push(breadcrumbSchema);
        }

        // Generate Blog schema
        const blogSchema: BlogSchema = {
            '@context': 'https://schema.org',
            '@type': 'Blog',
            name: `${siteConfig.seoConfig?.siteName || 'Vietnam Tickets'} Blog`,
            description: newsDescription,
            url: `${baseUrl}/tin-tuc`, publisher: {
                '@type': 'Organization',
                name: organizationRef.name,
                url: organizationRef.url
            },
            mainEntity: {
                '@type': 'ItemList',
                name: 'Bài viết blog du lịch',
                numberOfItems: newsData?.hotNews?.length || 0,
                itemListElement: newsData?.hotNews && newsData.hotNews.length > 0
                    ? newsData.hotNews
                        .filter((news: NewsItem) => news.publishedAt)
                        .slice(0, 5)
                        .map((news: NewsItem, index: number) => ({
                            '@type': 'ListItem' as const,
                            position: index + 1,
                            item: {
                                '@type': 'BlogPosting' as const,
                                '@id': `${baseUrl}/${news.slug}`,
                                headline: news.title,
                                description: news.excerpt || news.title,
                                url: `${baseUrl}/${news.slug}`,
                                datePublished: news.publishedAt,
                                dateModified: news.updatedAt || news.publishedAt, author: {
                                    '@type': 'Organization',
                                    name: organizationRef.name,
                                    url: organizationRef.url
                                },
                                publisher: {
                                    '@type': 'Organization',
                                    name: organizationRef.name,
                                    url: organizationRef.url
                                },
                                ...(news.image && {
                                    image: {
                                        '@type': 'ImageObject' as const,
                                        url: news.image.url.startsWith('http') ? news.image.url : `${baseUrl}${news.image.url}`,
                                        width: news.image.width || 800,
                                        height: news.image.height || 600
                                    }
                                })
                            }
                        }))
                    : []
            }
        };
        schemas.push(blogSchema);

    } catch (error) {
        console.error('Error generating news page structured data:', error);
    }

    return schemas.length > 0 ? <StructuredData schemas={schemas} /> : null;
}
