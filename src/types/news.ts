// Types related to news articles and related entities
import { StrapiUser } from '@/types/admin';

export interface NewsPagination {
  page: number;
  pageSize: number;
  pageCount: number;
  total: number;
}

export interface ResponseMeta {
  pagination: NewsPagination;
}

export interface NewsResponse {
  data: NewsItem[];
  meta: ResponseMeta;
}

export interface SingleNewsResponse {
  data: NewsItem;
  related?: NewsItem[];
  prevArticle?: NewsItem | null;
  nextArticle?: NewsItem | null;
}

export interface NewsItem {
  id: number;
  documentId: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  isHot: boolean;
  hideAuthor: boolean;
  hideImage: boolean;
  location?: string;
  category: Category | null;
  tags: Tag[];
  image: MediaImage | null;
  createdAt: string;
  updatedAt: string;
  publishedAt: string | null;
  createdByUser?: StrapiUser | null;
  updatedByUser?: StrapiUser | null;
}

export interface Category {
  id: number;
  documentId: string;
  name: string;
  slug: string;
  order: number;
  createdAt: string;
  updatedAt: string;
}

export interface Tag {
  id: number;
  documentId: string;
  name: string;
  slug: string;
  createdAt: string;
  updatedAt: string;
}

export interface MediaImage {
  id: number;
  documentId: string;
  name: string;
  alternativeText: string | null;
  caption: string | null;
  width: number;
  height: number;
  formats: {
    thumbnail?: ImageFormat;
    small?: ImageFormat;
    medium?: ImageFormat;
    large?: ImageFormat;
  } | null;
  hash: string;
  ext: string;
  mime: string;
  size: number;
  url: string;
  previewUrl: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface ImageFormat {
  ext: string;
  url: string;
  hash: string;
  mime: string;
  name: string;
  path: string | null;
  size: number;
  width: number;
  height: number;
}

export interface CategoryResponse {
  data: Category[];
  meta: ResponseMeta;
}

export interface TagResponse {
  data: Tag[];
  meta: ResponseMeta;
}

// Request types
export interface NewsCreateRequest {
  title: string;
  excerpt: string;
  content: string;
  categoryId: string;
  tagIds?: string[];
  imageId?: string;
  isHot?: boolean;
  hideAuthor?: boolean;
  hideImage?: boolean;
  location?: string;
  slug?: string;
}

export interface NewsUpdateRequest {
  title?: string;
  excerpt?: string;
  content?: string;
  categoryId?: string;
  tagIds?: string[];
  imageId?: string;
  isHot?: boolean;
  hideAuthor?: boolean;
  hideImage?: boolean;
  location?: string;
  slug?: string;
}

// News homepage data structure
export interface CategoryWithNews {
  category: Category;
  articles: NewsItem[];
}

export interface NewsHomePageData {
  categories: CategoryWithNews[];
  hotNews: NewsItem[];
}
