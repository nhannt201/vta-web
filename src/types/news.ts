// Types related to news articles and related entities
import { StrapiUser } from '@/types/admin';
import { MediaFile } from './media';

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
  image: MediaFile | null;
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
  color: string | null;
  isVisible: boolean; // Add visibility flag
  news_articles?: {
    count: number;
  };
}

export interface Tag {
  id: number;
  documentId: string;
  name: string;
  slug: string;
  createdAt: string;
  updatedAt: string;
  news_articles: {
    count: number;
  };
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
