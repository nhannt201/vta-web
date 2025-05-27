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

// Analytics Configuration type
export interface AnalyticsConfig {
  googleTagManagerId?: string; // GTM ID (GTM-XXXXXXX)
  googleAnalyticsId?: string; // GA4 Measurement ID (G-XXXXXXXXXX)
  googleSiteVerification?: string; // Google Site Verification Meta Tag (content value)
  enableGoogleTagManager: boolean;
  enableGoogleAnalytics: boolean;
  enableDebugMode?: boolean; // Chế độ debug cho development
  customEvents?: boolean; // Cho phép theo dõi custom events
  enableConversion?: boolean; // Theo dõi conversion tracking
  enableEcommerce?: boolean; // Theo dõi e-commerce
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

// FAQ Item
export interface FAQItem {
  question: string;
  answer: string;
}

// Office Branch
export interface OfficeBranch {
  id: number;
  name: string;
  address: string;
  phone: string;
  email: string;
  hours: string;
  image: string;
  mapUrl: string;
}

// Footer Column Link
export interface FooterLink {
  id: number;
  label: string;
  url: string;
  order: number;
}

// Footer Column
export interface FooterColumn {
  id: number;
  title: string;
  order: number;
  links: FooterLink[];
}

// Footer Configuration
export interface FooterConfig {
  description: string;
  companyName: string;
  columns: FooterColumn[];
  showPaymentPartners: boolean;
  showSocialIcons: boolean;
}

// Contact Configuration
export interface ContactConfig {
  branches: OfficeBranch[];
  faqItems: FAQItem[];
  messengerUrl?: string;
  supportEmail?: string;
  mainPhone?: string;
  // Cấu hình thêm cho FixedActionButtons
  whatsappUrl?: string;
  socialLinks?: {
    facebook?: string;
    instagram?: string;
    twitter?: string;
    youtube?: string;
    linkedin?: string;
    tiktok?: string;
    zalo?: string;
  };
  showFixedActionButtons?: boolean;
}

// Header Navigation Item
export interface HeaderNavItem {
  id: number;
  title: string;
  href: string;
  type: string;
  order: number;
  isDefault?: boolean; // True for items from mainNavItems that can't be edited
  openInNewTab?: boolean; // True if link should open in new tab
  noFollow?: boolean; // True if link should have rel="nofollow"
}

// Header Configuration
export interface HeaderConfig {
  customNavItems: HeaderNavItem[];
  showDefaultItems: boolean;
  defaultItemTitles?: { [href: string]: string }; // Custom titles for default menu items
}

export interface SiteConfig {
  id: number;
  documentId: string;
  robots: string;
  seoConfig: SeoConfig;
  analyticsConfig?: AnalyticsConfig;
  contactConfig?: ContactConfig;
  footerConfig?: FooterConfig;
  headerConfig?: HeaderConfig;
  thumbnail: MediaFile | null;
  createdAt: string;
  updatedAt: string;
  publishedAt: string | null;
}

// Article Metadata interface for news/blog posts
export interface ArticleMetadata {
  id: string;
  slug: string;
  title: string;
  description: string;
  content: string;
  keywords: string;
  author: {
    name: string;
    url?: string;
  };
  publishedAt: string;
  updatedAt: string;
  category?: string;
  tags?: string[];
  thumbnail?: MediaFile;
  readingTime?: number;
  featured?: boolean;
}

// Breadcrumb Item for article pages
export interface BreadcrumbItem {
  name: string;
  url: string;
  position: number;
}

// Request types
export interface SiteConfigUpdateRequest {
  robots?: string;
  seoConfig?: SeoConfig | Partial<SeoConfig>;
  analyticsConfig?: AnalyticsConfig | Partial<AnalyticsConfig>;
  contactConfig?: ContactConfig | Partial<ContactConfig>;
  footerConfig?: FooterConfig | Partial<FooterConfig>;
  headerConfig?: HeaderConfig | Partial<HeaderConfig>;
}
export interface SiteConfigUpdateRequest {
  robots?: string;
  seoConfig?: SeoConfig | Partial<SeoConfig>;
  analyticsConfig?: AnalyticsConfig | Partial<AnalyticsConfig>;
  contactConfig?: ContactConfig | Partial<ContactConfig>;
  footerConfig?: FooterConfig | Partial<FooterConfig>;
  headerConfig?: HeaderConfig | Partial<HeaderConfig>;
}
