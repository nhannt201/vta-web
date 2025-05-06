import { StrapiUser } from '@/types/admin';
import { MediaFile } from './media';

export interface StaticPagePagination {
  page: number;
  pageSize: number;
  pageCount: number;
  total: number;
}

export interface ResponseMeta {
  pagination: StaticPagePagination;
}

export interface StaticPageResponse {
  data: StaticPage[];
  meta: ResponseMeta;
}

export interface SingleStaticPageResponse {
  data: StaticPage;
}

export interface StaticPage {
  id: number;
  documentId: string;
  title: string;
  slug: string;
  content: string; // HTML content
  thumbnail: MediaFile | null; // Used both as thumbnail and OG image
  createdAt: string;
  updatedAt: string;
  publishedAt: string | null; // null means draft status
  createdByUser?: StrapiUser | null;
  updatedByUser?: StrapiUser | null;
  
  // Configuration contains SEO and other settings
  configuration: StaticPageConfig;
}

export interface StaticPageSEO {
  metaTitle?: string;
  metaDescription?: string;
  metaKeywords?: string;
  ogTitle?: string;
  ogDescription?: string;
  canonicalURL?: string;
  robotsDirectives?: string;
}

export interface StaticPageConfig {
  layout?: string;
  showInNavigation?: boolean;
  navigationOrder?: number;
  parentPage?: string | null;
  customCSS?: string;
  customJS?: string;
  seo?: StaticPageSEO;  // SEO is nested within configuration
  [key: string]: unknown; // Allow for future extensions without schema changes
}

// Request types
export interface StaticPageCreateRequest {
  title: string;
  slug?: string;
  content: string;
  thumbnailId?: string | null;
  configuration?: Partial<StaticPageConfig>;
}

export interface StaticPageUpdateRequest {
  title?: string;
  slug?: string;
  content?: string;
  thumbnailId?: string | null;
  configuration?: Partial<StaticPageConfig>;
}
