'use server';

import { MediaFile } from './media';

// Định nghĩa kiểu cho thư mục ảo
export interface MediaVirtualFolder {
  id: number;
  documentId: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  parent: null | {
    id: number;
    documentId: string;
    name: string;
  };
  children: Array<{
    id: number;
    documentId: string;
    name: string;
  }>;
  media_files: MediaFile[];
}

export interface VirtualFolderResponse {
  data: MediaVirtualFolder[];
  meta: {
    pagination: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}

export interface SingleVirtualFolderResponse {
  data: MediaVirtualFolder;
}
