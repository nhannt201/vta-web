'use server';

import strapiClient from '@/services/api/strapiClient';
import { Tag, TagResponse } from '@/types/news';
import { createSlug, createPagination } from '@/utils/strapiUtils';
import { API } from '@strapi/client';
import { canManageTags } from '@/utils/roleUtils';
import { getCurrentUser } from '@/utils/authUtils';

// Create collection instance
const tagsCollection = strapiClient.collection('tags');

/**
 * Get all tags with pagination and search
 */
export async function getTags(
 { 
  search,
  page = 1,
  pageSize = 10,
  includeCounts  = true,
  sort =  ['name:asc']
} : {
  search?: string | null,
  page?: number,
  pageSize?: number,
  includeCounts?: boolean,
  sort?: string[] ,
} = {}
): Promise<TagResponse> {
  try {
    const queryParams: API.BaseQueryParams = {
      sort,
      ...createPagination(page, pageSize),
      populate: {
        news_articles: {
          count: includeCounts,
        },
      },
      status: 'draft',
    };

    if (search) {
      queryParams.filters = {
        name: { $containsi: search },
      };
    }

    // Use as unknown as pattern for safe type conversion
    const response = await tagsCollection.find(queryParams);
    const tagResponse = response as unknown as TagResponse;

    return tagResponse;
  } catch (error) {
    console.error('Error getting tags:', error);
    throw error;
  }
}

/**
 * Create a new tag
 */
export async function createTag(name: string): Promise<{ data: Tag }> {
  try {
    // Check user permissions
    const currentUser = await getCurrentUser();
    if (!canManageTags(currentUser)) {
      throw new Error(
        'Unauthorized: You do not have permission to create tags',
      );
    }

    // Generate a slug from the name
    const slug = createSlug(name);

    const tagData = {
      name,
      slug,
    };

    const response = await tagsCollection.create(tagData);
    return response as unknown as { data: Tag };
  } catch (error) {
    console.error(`Error creating tag ${name}:`, error);
    throw error;
  }
}

/**
 * Update a tag
 */
export async function updateTag(
  id: string,
  name: string,
): Promise<{ data: Tag }> {
  try {
    // Check user permissions
    const currentUser = await getCurrentUser();
    if (!canManageTags(currentUser)) {
      throw new Error(
        'Unauthorized: You do not have permission to update tags',
      );
    }

    // Generate a slug from the name
    const slug = createSlug(name);

    const tagData = {
      name,
      slug,
    };

    const response = await tagsCollection.update(id, tagData);
    return response as unknown as { data: Tag };
  } catch (error) {
    console.error(`Error updating tag ${id}:`, error);
    throw error;
  }
}

/**
 * Delete a tag
 */
export async function deleteTag(id: string): Promise<{ data: Tag }> {
  try {
    // Check user permissions
    const currentUser = await getCurrentUser();
    if (!canManageTags(currentUser)) {
      throw new Error(
        'Unauthorized: You do not have permission to delete tags',
      );
    }

    const response = await tagsCollection.delete(id);
    return response as unknown as { data: Tag };
  } catch (error) {
    console.error(`Error deleting tag ${id}:`, error);
    throw error;
  }
}

/**
 * Get a tag by ID
 */
export async function getTagById(id: string): Promise<{ data: Tag }> {
  try {
    const response = await tagsCollection.findOne(id);
    return response as unknown as { data: Tag };
  } catch (error) {
    console.error(`Error getting tag ${id}:`, error);
    throw error;
  }
}
