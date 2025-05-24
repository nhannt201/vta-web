// Types related to static page configuration

import { MediaFile } from "./media";

export interface StaticPagePagination {
  page: number;
  pageSize: number;
  pageCount: number;
  total: number;
}

export interface ResponseMeta {
  pagination: StaticPagePagination | object;
}

export interface SeoImage {
  url: string;
  width: number;
  height: number;
  alt?: string;
  formats?: {
    large?: ImageFormat;
    medium?: ImageFormat;
    small?: ImageFormat;
    thumbnail?: ImageFormat;
  }
}

export interface ImageFormat {
  url: string;
  width: number;
  height: number;
  mime: string;
  size: number;
}

// Base SEO Configuration Interface
export interface SeoPageConfig {
  title: string;
  description: string;
  keywords: string;
  indexFollow: boolean;
}

// Flight Page SEO Configuration
export interface FlightPageSeoConfig extends SeoPageConfig {
  defaultOrigin?: string;
  defaultDestination?: string;
  // Custom format for specific routes
  routeTitleFormat?: string;
  oneWayText?: string; 
  roundTripText?: string;
}

// News Page SEO Configuration
export interface NewsPageSeoConfig extends SeoPageConfig {
  postsPerPage?: number;
}

// Search Page SEO Configuration
export interface SearchPageSeoConfig extends SeoPageConfig {
  // Custom text for search results
  searchResultText?: string;
}

// Privacy Policy Page Configuration
export interface PrivacyPolicyTemplate {
  title: string;
  description: string;
  keywords: string;
  sections: {
    id: string;
    title: string;
    content: string;
  }[];
}

// Terms of Service Page Configuration
export interface TermsTemplate {
  title: string;
  description: string;
  keywords: string;
  sections: {
    id: string;
    title: string;
    content: string;
  }[];
}

// Custom Static Page Configuration
export interface CustomStaticPage {
  id: string;
  slug: string;
  title: string;
  description: string;
  keywords: string;
  content: string;
  thumbnail: MediaFile | null;
  active: boolean;
  createdAt: string;
  updatedAt: string;
  publishedAt: string | null;
}

// Custom Static Page Create/Update Request
export interface CustomStaticPageRequest {
  slug?: string;
  title?: string;
  description?: string;
  keywords?: string;
  content?: string;
  active?: boolean;
}

// Static Page Template Configuration (parent type)
export interface StaticPageConfig {
  id: string;
  documentId: string;
  privacyPolicy: PrivacyPolicyTemplate;
  terms: TermsTemplate;
  flightPage: FlightPageSeoConfig;
  newsPage: NewsPageSeoConfig;
  searchPage: SearchPageSeoConfig;
  privacyPolicyThumbnail: MediaFile | null;
  termsThumbnail: MediaFile | null;
  flightPageThumbnail: MediaFile | null;
  newsPageThumbnail: MediaFile | null;
  searchPageThumbnail: MediaFile | null;
  createdAt: string;
  updatedAt: string;
  publishedAt: string | null;
}

export interface StaticPageResponse {
  data: StaticPageConfig;
  meta: ResponseMeta;
}

// Request types
export interface StaticPageUpdateRequest {
  privacyPolicy?: Partial<PrivacyPolicyTemplate>;
  terms?: Partial<TermsTemplate>;
  flightPage?: Partial<FlightPageSeoConfig>;
  newsPage?: Partial<NewsPageSeoConfig>;
  searchPage?: Partial<SearchPageSeoConfig>;
  privacyPolicyThumbnail?: string | null;
  termsThumbnail?: string | null;
  flightPageThumbnail?: string | null;
  newsPageThumbnail?: string | null;
  searchPageThumbnail?: string | null;
}

// Privacy Policy specific update
export interface PrivacyPolicyUpdateRequest {
  title?: string;
  description?: string;
  keywords?: string;
  sections?: {
    id: string;
    title: string;
    content: string;
  }[];
}

// Terms specific update
export interface TermsUpdateRequest {
  title?: string;
  description?: string;
  keywords?: string;
  sections?: {
    id: string;
    title: string;
    content: string;
  }[];
}

// Flight Page SEO specific update
export interface FlightPageSeoUpdateRequest {
  title?: string;
  description?: string;
  keywords?: string;
  indexFollow?: boolean;
  defaultOrigin?: string;
  defaultDestination?: string;
  routeTitleFormat?: string;
  oneWayText?: string;
  roundTripText?: string;
}

// News Page SEO specific update
export interface NewsPageSeoUpdateRequest {
  title?: string;
  description?: string;
  keywords?: string;
  indexFollow?: boolean;
  postsPerPage?: number;
}

// Search Page SEO specific update
export interface SearchPageSeoUpdateRequest {
  title?: string;
  description?: string;
  keywords?: string;
  indexFollow?: boolean;
  searchResultText?: string;
}

// Custom Static Pages Response
export interface CustomStaticPagesResponse {
  data: CustomStaticPage[];
  meta: ResponseMeta;
}

// Custom Static Page Detail Response
export interface CustomStaticPageResponse {
  data: CustomStaticPage;
  meta: ResponseMeta;
}
