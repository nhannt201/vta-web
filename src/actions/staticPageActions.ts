'use server';

import strapiClient from '@/services/api/strapiClient';
import {
  StaticPage,
  StaticPageResponse,
  SingleStaticPageResponse,
  StaticPageCreateRequest,
  StaticPageUpdateRequest,
  StaticPageConfig,
} from '@/types/staticPage';
import { createSlug, createPagination } from '@/utils/strapiUtils';
import { getCurrentUser } from '@/utils/authUtils';
import { canManageStaticPages } from '@/utils/roleUtils';
import { API } from '@strapi/client';

// Create collection instance
const staticPagesCollection = strapiClient.collection('static-pages');

// Custom error for permission issues
class PermissionError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'PermissionError';
  }
}

/**
 * Validate a slug for uniqueness
 */
export async function validateStaticPageSlug(
  slug: string,
  currentId?: string,
): Promise<boolean> {
  try {
    const filters: Record<string, object> = {
      slug: { $eq: slug },
    };

    // Exclude current page if updating
    if (currentId) {
      filters.id = { $ne: currentId };
    }

    const response = (await staticPagesCollection.find({
      filters,
      fields: ['id'],
      pagination: { limit: 1 },
    })) as StaticPageResponse;

    // Return true if slug is available (no pages found with that slug)
    return response.data.length === 0;
  } catch (error) {
    console.error(`Error validating slug ${slug}:`, error);
    return false;
  }
}

/**
 * Generate a unique slug from title
 */
export async function generateUniquePageSlug(
  title: string,
  currentId?: string,
): Promise<string> {
  try {
    // Create base slug from title
    const baseSlug = createSlug(title);

    // Check if slug is unique
    let isUnique = await validateStaticPageSlug(baseSlug, currentId);
    let counter = 0;
    let uniqueSlug = baseSlug;

    // If not unique, append counter until unique
    while (!isUnique) {
      counter++;
      uniqueSlug = `${baseSlug}-${counter}`;
      isUnique = await validateStaticPageSlug(uniqueSlug, currentId);
    }

    return uniqueSlug;
  } catch (error) {
    console.error(`Error generating unique slug for title ${title}:`, error);
    // Fallback to a timestamp slug if all else fails
    return `page-${Date.now()}`;
  }
}

/**
 * Get all static pages with pagination and optional search/filters
 * This function fetches both draft and published pages
 */
export async function getStaticPages({
  page = 1,
  pageSize = 10,
  filters,
  sort = ['updatedAt:desc'],
}: {
  page?: number;
  pageSize?: number;
  filters?: {
    searchTerm?: string;
    status?: string;
    creatorId?: string;
    showInNavigation?: boolean;
  };
  sort?: string[];
} = {}): Promise<StaticPageResponse> {
  try {
    // Prepare base query parameters
    const baseQueryParams: API.BaseQueryParams = {
      populate: ['thumbnail', 'createdByUser', 'updatedByUser'],
      sort,
      pagination: { limit: 100 }, // Get enough records for potential filtering
    };

    // Apply filters to API
    if (filters) {
      baseQueryParams.filters = baseQueryParams.filters || {};

      // Apply search term filter if specified
      if (filters.searchTerm) {
        baseQueryParams.filters = {
          ...((baseQueryParams.filters as object) || {}),
          $or: [
            { title: { $containsi: filters.searchTerm } },
            { content: { $containsi: filters.searchTerm } },
            { slug: { $containsi: filters.searchTerm } },
          ],
        };
      }

      // Apply creator filter if specified
      if (filters.creatorId) {
        baseQueryParams.filters = {
          ...((baseQueryParams.filters as object) || {}),
          createdByUser: { id: { $eq: filters.creatorId } },
        };
      }

      // Apply navigation filter if specified
      if (filters.showInNavigation !== undefined) {
        baseQueryParams.filters = {
          ...((baseQueryParams.filters as object) || {}),
          'configuration.showInNavigation': { $eq: filters.showInNavigation },
        };
      }
    }

    // Determine which status to fetch based on filters
    let fetchPublished = true;
    let fetchDraft = true;

    if (filters?.status === 'published') {
      fetchDraft = false;
    } else if (filters?.status === 'draft') {
      fetchPublished = false;
    }

    // Fetch pages based on status requirements
    const promises: Promise<StaticPageResponse>[] = [];

    if (fetchPublished) {
      promises.push(
        staticPagesCollection.find({
          ...baseQueryParams,
          status: 'published',
        }) as Promise<StaticPageResponse>,
      );
    }

    if (fetchDraft) {
      promises.push(
        staticPagesCollection.find({
          ...baseQueryParams,
          status: 'draft',
        }) as Promise<StaticPageResponse>,
      );
    }

    const responses = await Promise.all(promises);

    // Combine responses
    let allPages: StaticPage[] = [];
    responses.forEach(response => {
      if (response?.data) {
        allPages = [...allPages, ...response.data];
      }
    });

    // Group pages by documentId
    const pagesByDocumentId = new Map<string, StaticPage[]>();

    for (const page of allPages) {
      if (!pagesByDocumentId.has(page.documentId)) {
        pagesByDocumentId.set(page.documentId, []);
      }
      pagesByDocumentId.get(page.documentId)!.push(page);
    }

    // Apply the selection logic for each documentId group
    const finalPages: StaticPage[] = [];

    for (const [, pages] of pagesByDocumentId) {
      if (pages.length === 1) {
        // If only one version exists, add it
        finalPages.push(pages[0]);
      } else {
        // Multiple versions exist, apply comparison logic
        // Find the page with the published status (if any)
        const publishedPage = pages.find(p => p.publishedAt !== null);
        // Find the draft page (if any)
        const draftPage = pages.find(p => p.publishedAt === null);

        if (publishedPage && draftPage) {
          // Both published and draft versions exist
          const publishedDate = new Date(publishedPage.publishedAt!);
          const updatedDate = new Date(draftPage.updatedAt);

          if (updatedDate > publishedDate) {
            // If draft's updatedAt is greater than publishedAt, keep the draft
            finalPages.push(draftPage);
          } else {
            // Otherwise, keep the published version
            finalPages.push(publishedPage);
          }
        } else {
          // If there are multiple pages but they're all the same status,
          // just take the one with the most recent updatedAt
          pages.sort(
            (a, b) =>
              new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
          );
          finalPages.push(pages[0]);
        }
      }
    }

    // Paginate results manually since we've combined results from two queries
    const startIndex = (page - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    const paginatedPages = finalPages.slice(startIndex, endIndex);

    // Create a merged response
    const response: StaticPageResponse = {
      data: paginatedPages,
      meta: {
        pagination: {
          page,
          pageSize,
          total: finalPages.length,
          pageCount: Math.ceil(finalPages.length / pageSize),
        },
      },
    };

    return response;
  } catch (error) {
    console.error('Error getting static pages:', error);
    throw error;
  }
}

/**
 * Get a single static page by ID
 */
export async function getStaticPageById(
  id: string,
  statusOptions: { status: 'draft' | 'published' } = { status: 'draft' },
): Promise<SingleStaticPageResponse> {
  try {
    // Prepare the query options
    const queryOptions: Record<string, string> = {
      status: statusOptions.status === 'draft' ? 'draft' : 'published',
    };
    
    const response = await staticPagesCollection.findOne(id, {
      populate: ['thumbnail', 'createdByUser', 'updatedByUser'],
      ...queryOptions,
    });

    if (response && response.data) {
      return {
        data: response.data,
      } as SingleStaticPageResponse;
    }

    throw new Error(`Static page with ID ${id} not found`);
  } catch (error) {
    console.error(`Error getting static page ${id}:`, error);
    throw error;
  }
}

/**
 * Get a static page by slug
 */
export async function getStaticPageBySlug(slug: string): Promise<SingleStaticPageResponse> {
  try {
    // Try to get the published version first
    const publishedResponse = (await staticPagesCollection.find({
      filters: {
        slug: { $eq: slug },
      },
      populate: ['thumbnail', 'createdByUser', 'updatedByUser'],
      status: 'published',
    })) as StaticPageResponse;

    // If found, return the published version
    if (publishedResponse?.data && publishedResponse.data.length > 0) {
      return {
        data: publishedResponse.data[0],
      };
    }

    // If not found as published, check for draft version (for admin/editor preview)
    const draftResponse = (await staticPagesCollection.find({
      filters: {
        slug: { $eq: slug },
      },
      populate: ['thumbnail', 'createdByUser', 'updatedByUser'],
      status: 'draft',
    })) as StaticPageResponse;

    if (draftResponse?.data && draftResponse.data.length > 0) {
      return {
        data: draftResponse.data[0],
      };
    }

    throw new Error(`Static page with slug ${slug} not found`);
  } catch (error) {
    console.error(`Error getting static page with slug ${slug}:`, error);
    throw error;
  }
}

/**
 * Create a new static page
 */
export async function createStaticPage(
  data: StaticPageCreateRequest,
  statusOptions: { status: 'draft' | 'published' } = { status: 'draft' },
): Promise<{ data: StaticPage }> {
  try {
    // Get current user from auth context
    const currentUser = await getCurrentUser();
    const userId = currentUser?.id;

    // Check if user exists and has permissions
    if (!currentUser || !userId) {
      throw new PermissionError('Bạn cần đăng nhập để thực hiện thao tác này');
    }

    if (!canManageStaticPages(currentUser)) {
      throw new PermissionError('Bạn không có quyền tạo trang tĩnh');
    }

    // Generate slug if not provided
    const slug = data.slug || await generateUniquePageSlug(data.title);

    // Create page data object
    const pageData: Record<string, unknown> = {
      title: data.title,
      slug,
      content: data.content,
      configuration: data.configuration || {
        layout: "default",
        showInNavigation: false,
        navigationOrder: 0,
        parentPage: null,
        customCSS: "",
        customJS: "",
        seo: {
          metaTitle: "",
          metaDescription: "",
          metaKeywords: "",
          ogTitle: "",
          ogDescription: "",
          canonicalURL: "",
          robotsDirectives: ""
        }
      },
    };

    // Add relations
    if (data.thumbnailId) {
      pageData.thumbnail = data.thumbnailId;
    }

    // Add user tracking
    if (userId) {
      pageData.createdByUser = userId;
      pageData.updatedByUser = userId;
    }

    const response = await staticPagesCollection.create(pageData, statusOptions);
    return response as unknown as { data: StaticPage };
  } catch (error) {
    console.error('Error creating static page:', error);
    throw error;
  }
}

/**
 * Update an existing static page
 */
export async function updateStaticPage(
  id: string,
  data: StaticPageUpdateRequest,
  statusOptions: { status: 'draft' | 'published' } = { status: 'draft' },
): Promise<{ data: StaticPage }> {
  try {
    // Get current user from auth context
    const currentUser = await getCurrentUser();
    const userId = currentUser?.id;

    // Check if user exists and has permissions
    if (!currentUser || !userId) {
      throw new PermissionError('Bạn cần đăng nhập để thực hiện thao tác này');
    }

    if (!canManageStaticPages(currentUser)) {
      throw new PermissionError('Bạn không có quyền chỉnh sửa trang tĩnh');
    }

    // Prepare update data
    const updateData: Record<string, unknown> = {};

    // Only include fields that were provided
    if (data.title !== undefined) updateData.title = data.title;
    
    // Handle slug update if provided
    if (data.slug !== undefined) {
      updateData.slug = data.slug;
    } else if (data.title !== undefined) {
      // Generate new slug if title changed but slug wasn't provided
      updateData.slug = await generateUniquePageSlug(data.title, id);
    }

    if (data.content !== undefined) updateData.content = data.content;
    if (data.configuration !== undefined) updateData.configuration = data.configuration;

    // Handle relations
    if (data.thumbnailId !== undefined) {
      updateData.thumbnail = data.thumbnailId;
    }

    // Add user tracking
    if (userId) {
      updateData.updatedByUser = userId;
    }

    const response = await staticPagesCollection.update(id, updateData, statusOptions);
    return response as unknown as { data: StaticPage };
  } catch (error) {
    console.error(`Error updating static page ${id}:`, error);
    throw error;
  }
}

/**
 * Publish a draft static page
 */
export async function publishDraftPage(id: string): Promise<{ data: StaticPage }> {
  try {
    const currentUser = await getCurrentUser();
    const userId = currentUser?.id;
    
    if (!currentUser || !userId) {
      throw new PermissionError('Bạn cần đăng nhập để thực hiện thao tác này');
    }

    if (!canManageStaticPages(currentUser)) {
      throw new PermissionError('Bạn không có quyền xuất bản trang tĩnh');
    }

    const updateData: Record<string, unknown> = {};
    updateData.updatedByUser = userId;

    const response = await staticPagesCollection.update(id, updateData, {
      status: 'published',
    });
    return response as unknown as { data: StaticPage };
  } catch (error) {
    console.error(`Error publishing static page ${id}:`, error);
    throw error;
  }
}

/**
 * Unpublish a static page (revert to draft)
 */
export async function unpublishPage(id: string): Promise<{ data: StaticPage }> {
  try {
    const currentUser = await getCurrentUser();
    const userId = currentUser?.id;
    
    if (!currentUser || !userId) {
      throw new PermissionError('Bạn cần đăng nhập để thực hiện thao tác này');
    }

    if (!canManageStaticPages(currentUser)) {
      throw new PermissionError('Bạn không có quyền hủy xuất bản trang tĩnh');
    }

    const updateData: Record<string, unknown> = {};
    updateData.updatedByUser = userId;

    const response = await staticPagesCollection.update(id, updateData, {
      status: 'draft',
    });
    return response as unknown as { data: StaticPage };
  } catch (error) {
    console.error(`Error unpublishing static page ${id}:`, error);
    throw error;
  }
}

/**
 * Delete a static page
 */
export async function deleteStaticPage(id: string): Promise<{ data: StaticPage }> {
  try {
    const currentUser = await getCurrentUser();
    
    if (!currentUser) {
      throw new PermissionError('Bạn cần đăng nhập để thực hiện thao tác này');
    }

    if (!canManageStaticPages(currentUser)) {
      throw new PermissionError('Bạn không có quyền xóa trang tĩnh');
    }

    const response = await staticPagesCollection.delete(id);
    return response as unknown as { data: StaticPage };
  } catch (error) {
    console.error(`Error deleting static page ${id}:`, error);
    throw error;
  }
}

/**
 * Get navigation pages
 * Returns published pages configured to appear in navigation, sorted by navigationOrder
 */
export async function getNavigationPages(): Promise<StaticPageResponse> {
  try {
    const response = (await staticPagesCollection.find({
      filters: {
        'configuration.showInNavigation': { $eq: true },
      },
      sort: ['configuration.navigationOrder:asc', 'title:asc'],
      populate: ['thumbnail'],
      status: 'published',
    })) as StaticPageResponse;

    return response;
  } catch (error) {
    console.error('Error getting navigation pages:', error);
    throw error;
  }
}
