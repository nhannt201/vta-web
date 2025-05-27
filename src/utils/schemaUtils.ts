import { 
  OrganizationSchema, 
  OrganizationRefSchema,
  WebSiteSchema, 
  ArticleSchema, 
  BreadcrumbListSchema,
  BreadcrumbItemSchema,
  FAQPageSchema,
  ServiceSchema,
  ContactPointSchema,
} from '@/types/schema';
import { SiteConfig, ContactConfig } from '@/types/siteConfig';
import { MediaFile } from '@/types/media';

/**
 * Generate organization schema from site config
 */
export function generateOrganizationSchema(siteConfig: SiteConfig): OrganizationSchema {
  const { seoConfig, contactConfig } = siteConfig;
  
  // Get main branch for address
  const mainBranch = contactConfig?.branches?.[0];
  
  // Build contact points
  const contactPoints: ContactPointSchema[] = [];
  if (contactConfig?.mainPhone) {
    contactPoints.push({
      '@type': 'ContactPoint',
      telephone: contactConfig.mainPhone,
      contactType: 'customer service',
      areaServed: 'VN',
      availableLanguage: ['Vietnamese']
    });
  }

  // Build social media links
  const sameAs: string[] = [];
  if (contactConfig?.socialLinks) {
    Object.values(contactConfig.socialLinks).forEach(url => {
      if (url) sameAs.push(url);
    });
  }

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || seoConfig?.siteUrl || 'https://vietnamtickets.vn';
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: seoConfig?.siteName || 'Vietnam Tickets',
    url: baseUrl,
    logo: siteConfig.thumbnail ? getOptimizedImageUrl(siteConfig.thumbnail, baseUrl) : `${baseUrl}/images/vietnam-tickets-logo.png`,
    description: seoConfig?.siteDescription,
    contactPoint: contactPoints.length > 0 ? contactPoints : undefined,
    address: mainBranch ? {
      '@type': 'PostalAddress',
      streetAddress: mainBranch.address,
      addressLocality: 'Thành phố Hồ Chí Minh',
      addressRegion: 'Hồ Chí Minh',
      addressCountry: 'VN'
    } : undefined,
    telephone: contactConfig?.mainPhone,
    email: contactConfig?.supportEmail,
    sameAs: sameAs.length > 0 ? sameAs : undefined
  };
}

/**
 * Generate simplified organization reference schema 
 * (to avoid duplication in nested objects)
 */
export function generateOrganizationRefSchema(siteConfig: SiteConfig): OrganizationRefSchema {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || siteConfig.seoConfig?.siteUrl || 'https://vietnamtickets.vn';
  return {
    '@type': 'Organization',
    name: siteConfig.seoConfig?.siteName || 'Vietnam Tickets',
    url: baseUrl
  };
}

/**
 * Get optimized image URL from MediaFile with baseUrl
 */
export function getOptimizedImageUrl(mediaFile: MediaFile, baseUrl?: string): string {
  const finalBaseUrl = baseUrl || process.env.NEXT_PUBLIC_BASE_URL || 'https://vietnamtickets.vn';
  
  // Try to get the large format first, then fallback to original
  let imageUrl = '';
  if (mediaFile.formats?.large?.url) {
    imageUrl = mediaFile.formats.large.url;
  } else if (mediaFile.formats?.medium?.url) {
    imageUrl = mediaFile.formats.medium.url;
  } else {
    imageUrl = mediaFile.url;
  }
  
  // Add baseUrl if the image URL is relative
  return imageUrl.startsWith('http') ? imageUrl : `${finalBaseUrl}${imageUrl}`;
}

/**
 * Generate website schema for homepage
 */
export function generateWebSiteSchema(siteConfig: SiteConfig): WebSiteSchema {
  const { seoConfig } = siteConfig;
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || seoConfig?.siteUrl || 'https://vietnamtickets.vn';
  
  const organizationRef = generateOrganizationRefSchema(siteConfig);
  
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: seoConfig?.siteName || 'Vietnam Tickets',
    url: baseUrl,
    description: seoConfig?.siteDescription,
    publisher: organizationRef,
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${baseUrl}/tim-kiem?q={search_term_string}`
      },
      'query-input': 'required name=search_term_string'
    }
  };
}

/**
 * Generate article schema for blog posts/news
 */
export function generateArticleSchema(
  article: {
    title: string;
    description: string;
    slug: string;
    publishedAt: string;
    updatedAt: string;
    author?: string;
    thumbnail?: MediaFile;
    keywords?: string;
  },
  siteConfig: SiteConfig,
  organizationSchema: OrganizationSchema | OrganizationRefSchema
): ArticleSchema {
  const { seoConfig } = siteConfig;
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || seoConfig?.siteUrl || 'https://vietnamtickets.vn';
  
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.description,    
    image: article.thumbnail ? [getOptimizedImageUrl(article.thumbnail, baseUrl)] : undefined,
    author: organizationSchema,
    publisher: organizationSchema,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    mainEntityOfPage: `${baseUrl}/${article.slug}`,
    url: `${baseUrl}/${article.slug}`,
    keywords: article.keywords
  };
}

/**
 * Generate breadcrumb schema
 */
export function generateBreadcrumbSchema(
  breadcrumbs: Array<{ name: string; url: string }>,
  baseUrl: string
): BreadcrumbListSchema {
  const itemListElement: BreadcrumbItemSchema[] = breadcrumbs.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: item.url.startsWith('http') ? item.url : `${baseUrl}${item.url}`
  }));

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement
  };
}

/**
 * Generate FAQ schema
 */
export function generateFAQSchema(contactConfig: ContactConfig): FAQPageSchema | null {
  if (!contactConfig?.faqItems || contactConfig.faqItems.length === 0) {
    return null;
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: contactConfig.faqItems.map(item => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer
      }
    }))
  };
}

/**
 * Generate service schema for flight booking, hotel booking, etc.
 */
export function generateServiceSchema(
  serviceType: 'flight' | 'hotel' | 'tour',
  siteConfig: SiteConfig,
  organizationSchema: OrganizationSchema | OrganizationRefSchema
): ServiceSchema {
  const { seoConfig } = siteConfig;
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || seoConfig?.siteUrl || 'https://vietnamtickets.vn';
  
  const serviceMap = {
    flight: {
      name: 'Đặt vé máy bay',
      description: 'Dịch vụ đặt vé máy bay trong nước và quốc tế với giá tốt nhất tại Việt Nam',
      url: `${baseUrl}/ve-may-bay`
    },
    hotel: {
      name: 'Đặt phòng khách sạn',
      description: 'Dịch vụ đặt phòng khách sạn, resort với nhiều ưu đãi hấp dẫn',
      url: `${baseUrl}/khach-san`
    },
    tour: {
      name: 'Tour du lịch',
      description: 'Các tour du lịch trong nước và quốc tế được thiết kế chuyên nghiệp',
      url: `${baseUrl}/tour-du-lich`
    }
  };

  const service = serviceMap[serviceType];

  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    description: service.description,
    provider: organizationSchema,
    areaServed: 'Vietnam',
    serviceType: service.name,
    url: service.url
  };
}

/**
 * Sanitize and validate schema before output
 */
export function sanitizeSchema<T extends object>(schema: T): T {
  // Remove undefined values and empty arrays
  const cleaned = JSON.parse(JSON.stringify(schema, (key, value) => {
    if (value === undefined || value === null) return undefined;
    if (Array.isArray(value) && value.length === 0) return undefined;
    return value;
  }));
  
  return cleaned;
}

