'use server';

import strapiClient from '@/services/api/strapiClient';
import { MediaFile } from '@/types/media';
import { API } from '@strapi/client';

const STRAPI_API_URL =
  process.env.STRAPI_API_URL || 'http://localhost:1337/api';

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

// Get media files with type filter and optional search
export async function getFilteredMediaFiles(
  mediaType: 'image' | 'video' | 'all' = 'all',
  search?: string | null,
  page = 1,
  pageSize = 20,
) {
  try {
    // Prepare filters for Strapi query
    const queryParams: API.BaseQueryParams = {
      sort: ['createdAt:desc'],
    };

    // Add mime type filter based on mediaType
    if (mediaType !== 'all') {
      queryParams.filters = {
        mime: { $contains: mediaType },
      };
    }

    // Add search filter if provided
    if (search) {
      if (!queryParams.filters) {
        queryParams.filters = {};
      }
      // Use $or operator to search across multiple fields
      queryParams.filters.$or = [
        { name: { $containsi: search } },
        { alternativeText: { $containsi: search } },
        { caption: { $containsi: search } },
      ];
    }

    // Fetch files with filters
    const allFiles = (await strapiClient.files.find(
      queryParams,
    )) as unknown as MediaFile[];

    // Paginate results
    const total = allFiles.length;
    const pageCount = Math.ceil(total / pageSize);
    const start = (page - 1) * pageSize;
    const end = start + pageSize;
    const paginatedFiles = allFiles.slice(start, end);

    // Create response object
    const response: MediaResponse = {
      data: paginatedFiles,
      meta: {
        pagination: {
          page,
          pageSize,
          pageCount,
          total,
        },
      },
    };

    return response;
  } catch (error) {
    console.error('Error getting media files:', error);
    throw error;
  }
}

// Legacy function for backward compatibility
export async function getMediaFiles(
  search?: string | null,
  page = 1,
  pageSize = 20,
) {
  return getFilteredMediaFiles('all', search, page, pageSize);
}

// Update a media file
export async function updateMediaFile(
  id: number,
  data: { name?: string; alternativeText?: string; caption?: string },
) {
  try {
    const response = await strapiClient.files.update(id, data);
    return response;
  } catch (error) {
    console.error(`Error updating media file ${id}:`, error);
    throw error;
  }
}

// Delete a media file
export async function deleteMediaFile(id: number) {
  try {
    const response = await strapiClient.files.delete(id);
    return response;
  } catch (error) {
    console.error(`Error deleting media file ${id}:`, error);
    throw error;
  }
}

// Upload a file to Strapi
export async function uploadMediaFile(formData: FormData) {
  try {
    const response = await fetch(`${STRAPI_API_URL}/upload`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.STRAPI_API_TOKEN}`,
      },
      body: formData,
    });

    if (!response.ok) {
      throw new Error(`Upload failed with status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error uploading media:', error);
    throw error;
  }
}
