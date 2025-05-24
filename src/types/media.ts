interface Format {
  ext: string;
  url: string;
  hash: string;
  mime: string;
  name: string;
  path: string | null;
  size: number;
  width: number;
  height: number;
  sizeInBytes: number;
}

interface Formats {
  large?: Format;
  small?: Format;
  medium?: Format;
  thumbnail?: Format;
}

export interface MediaFile {
  id:  number;
  documentId: string;
  name: string;
  alternativeText: string | null;
  caption: string | null;
  width: number | null;
  height: number | null;
  formats: Formats | null;
  hash: string;
  ext: string;
  mime: string;
  size: number;
  url: string;
  previewUrl: string | null;
  provider: string;
  provider_metadata: Record<string, unknown> | null;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  // Added properties for editor compatibility
  selectedFormat?: string;
  alignment?: 'left' | 'center' | 'right';
  useFigure?: boolean;
}

export interface MediaPagination {
  page: number;
  pageSize: number;
  pageCount: number;
  total: number;
}

export interface MediaResponse {
  data: MediaFile[];
  meta: {
    pagination: MediaPagination;
  };
}
