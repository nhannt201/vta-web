'use server';

import strapiClient from '@/services/api/strapiClient';
import { Category, CategoryResponse } from '@/types/news';
import { createSlug, createPagination } from '@/utils/strapiUtils';
import { API } from '@strapi/client';
import { canManageCategories } from '@/utils/roleUtils';
import { getCurrentUser } from '@/utils/authUtils';

// Create collection instance
const categoriesCollection = strapiClient.collection('categories');

/**
 * Get all categories with pagination and optional search
 */
export async function getCategories(
{
  search = null,
  page = 1,
  pageSize = 30,
  sort = ['order:asc', 'name:asc'],
} : {
  search?: string | null,
  page?: number,
  pageSize?: number,
  sort?: string[]
} = {}
): Promise<CategoryResponse> {
  try {
    const queryParams: API.BaseQueryParams = {
      sort,
      ...createPagination(page, pageSize),
    };

    if (search) {
      queryParams.filters = {
        name: { $containsi: search },
      };
    }
    const response = await categoriesCollection.find(queryParams);
    return response as unknown as CategoryResponse;
  } catch (error) {
    console.error('Error getting categories:', error);
    throw error;
  }
}

/**
 * Create a new category
 */
export async function createCategory(
  name: string,
  order?: number,
  color?: string | null,
  isVisible: boolean = true, // Default to visible
): Promise<{ data: Category }> {
  try {
    // Check user permissions
    const currentUser = await getCurrentUser();
    if (!canManageCategories(currentUser)) {
      throw new Error(
        'Unauthorized: You do not have permission to create categories',
      );
    }

    // Generate a slug from the name
    const slug = createSlug(name);

    // If order not provided, get highest existing order and add 1
    let categoryOrder = order;
    if (categoryOrder === undefined) {
      try {
        const categories = (await categoriesCollection.find({
          sort: ['order:desc'],
          pagination: { limit: 1 },
        })) as CategoryResponse;

        if (categories.data.length > 0) {
          categoryOrder = categories.data[0].order + 1;
        } else {
          categoryOrder = 0;
        }
      } catch {
        categoryOrder = 0;
      }
    }

    const categoryData = {
      name,
      slug,
      order: categoryOrder,
      color: color || null,
      isVisible, // Add visibility field
    };

    const response = await categoriesCollection.create(categoryData);
    return response as unknown as { data: Category };
  } catch (error) {
    console.error(`Error creating category ${name}:`, error);
    throw error;
  }
}

/**
 * Update a category
 */
export async function updateCategory(
  id: string,
  data: {
    name?: string;
    order?: number;
    slug?: string;
    color?: string | null;
    isVisible?: boolean; // Add visibility option
  },
): Promise<{ data: Category }> {
  try {
    // Check user permissions
    const currentUser = await getCurrentUser();
    if (!canManageCategories(currentUser)) {
      throw new Error(
        'Unauthorized: You do not have permission to update categories',
      );
    }

    const categoryData: Record<string, string | number | null | boolean> = {};

    if (data.name !== undefined) {
      categoryData.name = data.name;

      // Generate a slug from the name if slug not provided
      if (data.slug === undefined) {
        categoryData.slug = createSlug(data.name);
      }
    }

    if (data.order !== undefined) {
      categoryData.order = data.order;
    }

    if (data.slug !== undefined) {
      categoryData.slug = data.slug;
    }

    if (data.color !== undefined) {
      categoryData.color = data.color;
    }

    if (data.isVisible !== undefined) {
      categoryData.isVisible = data.isVisible;
    }

    const response = await categoriesCollection.update(id, categoryData);
    return response as unknown as { data: Category };
  } catch (error) {
    console.error(`Error updating category ${id}:`, error);
    throw error;
  }
}

/**
 * Delete a category
 */
export async function deleteCategory(id: string): Promise<{ data: Category }> {
  try {
    // Check user permissions
    const currentUser = await getCurrentUser();
    if (!canManageCategories(currentUser)) {
      throw new Error(
        'Unauthorized: You do not have permission to delete categories',
      );
    }

    const response = await categoriesCollection.delete(id);
    return response as unknown as { data: Category };
  } catch (error) {
    console.error(`Error deleting category ${id}:`, error);
    throw error;
  }
}

/**
 * Get a category by ID
 */
export async function getCategoryById(id: string): Promise<{ data: Category }> {
  try {
    const response = await categoriesCollection.findOne(id);
    return response as unknown as { data: Category };
  } catch (error) {
    console.error(`Error getting category ${id}:`, error);
    throw error;
  }
}

/**
 * Update category order
 */
export async function updateCategoryOrder(
  categories: Array<{ id: string; order: number }>,
): Promise<Array<{ data: Category }>> {
  try {
    // Check user permissions
    const currentUser = await getCurrentUser();
    if (!canManageCategories(currentUser)) {
      throw new Error(
        'Unauthorized: You do not have permission to update category order',
      );
    }

    // Create an array of promises for each category update
    const updatePromises = categories.map(category =>
      categoriesCollection.update(category.id, { order: category.order }),
    );
    // Execute all updates in parallel
    const results = await Promise.all(updatePromises);
    return results as unknown as Array<{ data: Category }>;
  } catch (error) {
    console.error('Error updating category order:', error);
    throw error;
  }
}
