'use server';

import strapiClient from '@/services/api/strapiClient';
import { MediaFile } from '@/types/media';

 const STRAPI_API_URL = process.env.STRAPI_API_URL || 'http://localhost:1337/api';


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

// Get all media files with optional search
export async function getMediaFiles(search?: string | null, page = 1, pageSize = 20) {
  try {
    
    // Lấy tất cả file không cần tham số
    const allFiles = await strapiClient.files.find();
    
    // Lọc dữ liệu theo search nếu có
    let filteredFiles = allFiles as unknown as MediaFile[];
    if (search) {
      filteredFiles = filteredFiles.filter(file => 
        file.name.toLowerCase().includes(search.toLowerCase())
      );
    }
    
    // Tính toán phân trang
    const startIndex = (page - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    const paginatedFiles = filteredFiles.slice(startIndex, endIndex);
    
    // Create response in expected format for backwards compatibility with UI components
    const response: MediaResponse = {
      data: paginatedFiles,
      meta: {
        pagination: {
          page: page,
          pageSize: pageSize,
          pageCount: Math.ceil(filteredFiles.length / pageSize),
          total: filteredFiles.length
        }
      }
    };
    
    console.log('Media files pagination:', response.meta.pagination);
    return response;
  } catch (error) {
    console.error('Error getting media files:', error);
    throw error;
  }
}

// Update a media file
export async function updateMediaFile(id: number, data: { name?: string; alternativeText?: string; caption?: string }) {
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
        'Authorization': `Bearer ${process.env.STRAPI_API_TOKEN}`,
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
