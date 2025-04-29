// Types related to site configuration

export interface SiteConfigPagination {
  page: number;
  pageSize: number;
  pageCount: number;
  total: number;
}

export interface ResponseMeta {
  pagination: SiteConfigPagination;
}

export interface SeoImage {
  url: string;
  width: number;
  height: number;
  alt?: string;
}

// SEO Configuration type
export interface SeoConfig {
  siteName: string;
  siteTitle: string;
  siteDescription: string;
  siteKeywords: string;
  siteUrl: string;
  siteAuthor: string;
  siteLocale: string;
  socialImage?: {
    url: string;
    width: number;
    height: number;
    alt: string;
  };
  openGraph?: {
    type: string;
    locale: string;
    site_name: string;
  };
  twitter?: {
    handle: string;
    site: string;
    cardType: string;
  };
}

export interface SiteConfigAttributes {
  robots: string;
  seoConfig: SeoConfig;
  createdAt: string;
  updatedAt: string;
  publishedAt: string | null;
}

export interface SiteConfigResponse {
  data: SiteConfig;
  meta: ResponseMeta;
}

export interface SiteConfig {
  id: number;
  attributes?: SiteConfigAttributes;
  documentId?: string;
  robots?: string;
  seoConfig?: SeoConfig;
  createdAt: string;
  updatedAt: string;
  publishedAt: string | null;
}

// Request types
export interface SiteConfigUpdateRequest {
  robots?: string;
  seoConfig?: SeoConfig | Partial<SeoConfig>;
}
