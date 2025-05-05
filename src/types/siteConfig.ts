// Types related to site configuration

import { MediaFile } from "./media";

export interface SiteConfigPagination {
  page: number;
  pageSize: number;
  pageCount: number;
  total: number;
}

export interface ResponseMeta {
  pagination: SiteConfigPagination;
}

export interface ImageFormat {
  url: string;
  width: number;
  height: number;
  mime: string;
  size: number;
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

// SEO Configuration type
export interface SeoConfig {
  siteName: string;
  siteDescription: string;
  siteKeywords: string;
  siteUrl: string;
  siteAuthor: string;
  useTitleTemplate: boolean;
  titleTemplate: string;
  allowIndexing: boolean; // Cho phép đánh index trang web bởi công cụ tìm kiếm
  openGraph?: {
    type: string;
    locale: string;
    site_name: string;
  };
  twitter?: {
    handle: string;
    site: string;
    cardType: string;
  };  socialImage?: SeoImage;
}

// Page Metadata interface cho từng trang cụ thể
export interface PageMetadata {
  id: string;        // ID của trang, ví dụ: "home", "ve-may-bay", "khach-san"
  path: string;      // Đường dẫn đến trang, ví dụ: "/", "/ve-may-bay", "/khach-san"
  title: string;     // Tiêu đề trang
  description: string; // Mô tả trang
  keywords: string;  // Từ khóa trang
  thumbnailId?: number; // ID hình ảnh đại diện (nếu có)
}

export interface SiteConfigResponse {
  data: SiteConfig;
  meta: ResponseMeta;
}

export interface SiteConfig {
  id: number;
  documentId: string;
  robots: string;
  seoConfig: SeoConfig;
  thumbnail: MediaFile | null;
  createdAt: string;
  updatedAt: string;
  publishedAt: string | null;
}

// Request types
export interface SiteConfigUpdateRequest {
  robots?: string;
  seoConfig?: SeoConfig | Partial<SeoConfig>;
}
