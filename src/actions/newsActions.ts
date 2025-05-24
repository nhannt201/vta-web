'use server';

import strapiClient from '@/services/api/strapiClient';
import {
  NewsItem,
  NewsResponse,
  SingleNewsResponse,
  NewsCreateRequest,
  NewsUpdateRequest,
  NewsHomePageData,
  CategoryWithNews,
} from '@/types/news';
import { createSlug, createPagination } from '@/utils/strapiUtils';
import { getCategories } from './categoryActions';
import { getCurrentUser } from '@/utils/authUtils';
import { canDeleteNews, canPublishNews, isNewsOwner } from '@/utils/roleUtils';

// Create collection instance
const newsCollection = strapiClient.collection('news-articles');

// Custom error for permission issues
class PermissionError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'PermissionError';
  }
}

export async function validateUpdateNewsSlug(
  slug: string,
  documentId?: string,
): Promise<boolean> {
  try {
    const filters: Record<string, object> = {
      slug: { $eq: slug },
    };

    if (documentId) {
      const newsArticle = await newsCollection.findOne(documentId, {fields: ['slug']});
      if(newsArticle && newsArticle.data.slug === slug)  return true;
    }

    const response = (await newsCollection.find({
      filters,
      fields: ['id'],
      pagination: { limit: 1 },
    })) as NewsResponse;

    // Return true if slug is available (no articles found with that slug)
    return response.data.length === 0;
  } catch (error) {
    console.error(`Error validating slug ${slug}:`, error);
    return false;
  }
}


/**
 * Validate a slug for uniqueness
 */
export async function validateNewsSlug(
  slug: string,
  currentId?: string,
): Promise<boolean> {
  try {
    const filters: Record<string, object> = {
      slug: { $eq: slug },
    };

    // Exclude current article if updating
    if (currentId) {
      filters.id = { $ne: currentId };
    }

    const response = (await newsCollection.find({
      filters,
      fields: ['id'],
      pagination: { limit: 1 },
    })) as NewsResponse;

    // Return true if slug is available (no articles found with that slug)
    return response.data.length === 0;
  } catch (error) {
    console.error(`Error validating slug ${slug}:`, error);
    return false;
  }
}

/**
 * Generate a unique slug from title
 */
export async function generateUniqueSlug(
  title: string,
  currentId?: string,
): Promise<string> {
  try {
    // Create base slug from title
    const baseSlug = createSlug(title);

    // Check if slug is unique
    let isUnique = await validateNewsSlug(baseSlug, currentId);
    let counter = 0;
    let uniqueSlug = baseSlug;

    // If not unique, append counter until unique
    while (!isUnique) {
      counter++;
      uniqueSlug = `${baseSlug}-${counter}`;
      isUnique = await validateNewsSlug(uniqueSlug, currentId);
    }

    return uniqueSlug;
  } catch (error) {
    console.error(`Error generating unique slug for title ${title}:`, error);
    // Fallback to a timestamp slug if all else fails
    return `news-${Date.now()}`;
  }
}

/**
 * Get all news articles with pagination and optional search/filters
 * This function fetches both draft and published articles
 */
export async function getNewsArticles(
 {
  page = 1,
  pageSize = 10,
  filters,
  sort = ['updatedAt:desc'],
 } : {
     page?: number,
    pageSize?: number,
    filters?: {
      searchTerm?: string;
      categoryId?: string;
      status?: string;
      creatorId?: string;
      sort?: string;
      isHot?: boolean;
    },
    sort?: string[]
  }
): Promise<NewsResponse> {
  try {
    // Prepare base query parameters
    const baseQueryParams: Record<string, unknown> = {
      populate: ['category', 'tags', 'image', 'createdByUser', 'updatedByUser'],
      pagination: { limit: 100 }, // Get enough records for potential filtering
      sort
    };

    // Add sorting based on filters
    if (filters?.sort) {
      switch (filters.sort) {
        case 'newest':
          baseQueryParams.sort = ['updatedAt:desc'];
          break;
        case 'oldest':
          baseQueryParams.sort = ['updatedAt:asc'];
          break;
        case 'title-asc':
          baseQueryParams.sort = ['title:asc'];
          break;
        case 'title-desc':
          baseQueryParams.sort = ['title:desc'];
          break;
        default:
          baseQueryParams.sort = ['updatedAt:desc'];
      }
    } else {
      baseQueryParams.sort = sort; // Default sort
    }

    // Apply filters to API
    baseQueryParams.filters = baseQueryParams.filters || {};

    // Apply category filter directly to API if specified
    if (filters?.categoryId) {
      baseQueryParams.filters = {
        ...((baseQueryParams.filters as object) || {}),
        category: {
          documentId: { $eq: filters.categoryId },
        },
      };
    }

    // Apply search term filter if specified
    if (filters?.searchTerm) {
      baseQueryParams.filters = {
        ...((baseQueryParams.filters as object) || {}),
        $or: [
          { title: { $containsi: filters.searchTerm } },
          { content: { $containsi: filters.searchTerm } },
          { excerpt: { $containsi: filters.searchTerm } },
        ],
      };
    }

    // Apply creator filter if specified
    if (filters?.creatorId) {
      baseQueryParams.filters = {
        ...((baseQueryParams.filters as object) || {}),
        createdByUser: { id: { $eq: filters.creatorId } },
      };
    }

    // Apply isHot filter if specified
    if (filters?.isHot !== undefined) {
      baseQueryParams.filters = {
        ...((baseQueryParams.filters as object) || {}),
        isHot: { $eq: filters.isHot },
      };
    }

    // Determine which status to fetch based on filters
    let fetchPublished = true;
    let fetchDraft = true;

    if (filters?.status === 'published') {
      fetchDraft = false;
    } else if (filters?.status === 'draft') {
      fetchPublished = false;
    }

    // Fetch articles based on status requirements
    const promises: Promise<NewsResponse>[] = [];

    if (fetchPublished) {
      promises.push(
        newsCollection.find({
          ...baseQueryParams,
          status: 'published',
        }) as Promise<NewsResponse>,
      );
    }

    if (fetchDraft) {
      promises.push(
        newsCollection.find({
          ...baseQueryParams,
          status: 'draft',
        }) as Promise<NewsResponse>,
      );
    }

    const responses = await Promise.all(promises);

    // Combine responses
    let allArticles: NewsItem[] = [];
    responses.forEach(response => {
      if (response?.data) {
        allArticles = [...allArticles, ...response.data];
      }
    });

    // Group articles by documentId
    const articlesByDocumentId = new Map<string, NewsItem[]>();

    for (const article of allArticles) {
      if (!articlesByDocumentId.has(article.documentId)) {
        articlesByDocumentId.set(article.documentId, []);
      }
      articlesByDocumentId.get(article.documentId)!.push(article);
    }

    // Apply the selection logic for each documentId group
    const finalArticles: NewsItem[] = [];

    for (const [, articles] of articlesByDocumentId) {
      if (articles.length === 1) {
        // If only one version exists, add it
        finalArticles.push(articles[0]);
      } else {
        // Multiple versions exist, apply comparison logic
        // Find the article with the published status (if any)
        const publishedArticle = articles.find(a => a.publishedAt !== null);
        // Find the draft article (if any)
        const draftArticle = articles.find(a => a.publishedAt === null);

        if (publishedArticle && draftArticle) {
          // Both published and draft versions exist
          const publishedDate = new Date(publishedArticle.publishedAt!);
          const updatedDate = new Date(draftArticle.updatedAt);

          if (updatedDate > publishedDate) {
            // If draft's updatedAt is greater than publishedAt, keep the draft
            finalArticles.push(draftArticle);
          } else {
            // Otherwise, keep the published version
            finalArticles.push(publishedArticle);
          }
        } else {
          // If there are multiple articles but they're all the same status,
          // just take the one with the most recent updatedAt
          articles.sort(
            (a, b) =>
              new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
          );
          finalArticles.push(articles[0]);
        }
      }
    }

    // Paginate results manually since we've combined results from two queries
    const startIndex = (page - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    const paginatedArticles = finalArticles.slice(startIndex, endIndex);

    // Create a merged response
    const response: NewsResponse = {
      data: paginatedArticles,
      meta: {
        pagination: {
          page,
          pageSize,
          total: finalArticles.length,
          pageCount: Math.ceil(finalArticles.length / pageSize),
        },
      },
    };

    return response;
  } catch (error) {
    console.error('Error getting news articles:', error);
    throw error;
  }
}

/**
 * Get a single news article by ID
 */
export async function getNewsArticleById(
  id: string,
  statusOptions: { status: 'draft' | 'published' } = { status: 'draft' },
): Promise<SingleNewsResponse> {
  try {
    // Prepare the query options
    const queryOptions: Record<string, string> = {
      status: statusOptions.status === 'draft' ? 'draft' : 'published',
    }; // Always include these relations
    const response = await newsCollection.findOne(id, {
      populate: ['category', 'tags', 'image', 'createdByUser'],
      ...queryOptions,
    });

    if (response && response.data) {
      return {
        data: response.data,
      } as SingleNewsResponse;
    }

    throw new Error(`News article with ID ${id} not found`);
  } catch (error) {
    console.error(`Error getting news article ${id}:`, error);
    throw error;
  }
}

/**
 * Get hot news articles
 */
export async function getHotNewsArticles(limit = 5): Promise<NewsResponse> {
  try {
    const response = (await newsCollection.find({
      filters: {
        isHot: { $eq: true },
      },
      sort: ['publishedAt:desc'],
      populate: ['category', 'tags', 'image', 'createdByUser'],
      pagination: {
        limit,
      },
    })) as NewsResponse;

    return response;
  } catch (error) {
    console.error('Error getting hot news articles:', error);
    throw error;
  }
}

/**
 * Get news articles by category
 */
export async function getNewsByCategory(
  categoryId: string,
  page = 1,
  pageSize = 10,
): Promise<NewsResponse> {
  try {
    const response = (await newsCollection.find({
      filters: {
        category: {
          documentId: { $eq: categoryId },
        },
      },
      sort: ['publishedAt:desc'],
      populate: ['category', 'tags', 'image', 'createdByUser'],
      ...createPagination(page, pageSize),
    })) as NewsResponse;

    return response;
  } catch (error) {
    console.error(
      `Error getting news articles for category ${categoryId}:`,
      error,
    );
    throw error;
  }
}

/**
 * Get news articles by tag
 */
export async function getNewsByTag(
  tagId: string,
  page = 1,
  pageSize = 10,
): Promise<NewsResponse> {
  try {
    const response = (await newsCollection.find({
      filters: {
        tags: {
          id: { $eq: tagId },
        },
      },
      sort: ['publishedAt:desc'],
      populate: ['category', 'tags', 'image', 'createdByUser'],
      ...createPagination(page, pageSize),
    })) as NewsResponse;

    return response;
  } catch (error) {
    console.error(`Error getting news articles for tag ${tagId}:`, error);
    throw error;
  }
}

/**
 * Get a news article by slug
 */
export async function getNewsArticleBySlug(
  slug: string,
): Promise<SingleNewsResponse> {
  try {
    // Get the article by slug
    const response = (await newsCollection.find({
      filters: {
        slug: { $eq: slug },
      },
      populate: ['category', 'tags', 'image', 'createdByUser'],
    })) as NewsResponse;

    if (!response?.data || response.data.length === 0) {
      throw new Error(`News article with slug ${slug} not found`);
    }

    const article = response.data[0];
    const result: SingleNewsResponse = {
      data: article,
    };

    // If article has a category, fetch related articles from the same category
    if (article.category) {
      // Get related articles from the same category but with different documentId
      const relatedResponse = (await newsCollection.find({
        filters: {
          category: {
            documentId: { $eq: article.category.documentId },
          },
          documentId: { $ne: article.documentId }, // Exclude current article
        },
        sort: ['publishedAt:desc'],
        populate: [
          'category',
          'tags',
          'image',
          'createdByUser',
          'updatedByUser',
        ],
        pagination: { limit: 4 }, // Limit to 4 related articles
      })) as NewsResponse;

      // Add related articles to the result
      if (relatedResponse?.data && relatedResponse.data.length > 0) {
        result.related = relatedResponse.data;

        // Get the index of current article if we need to determine prev/next
        // We need to get all articles in the category to determine proper order
        const allCategoryArticles = (await newsCollection.find({
          filters: {
            category: {
              documentId: { $eq: article.category.documentId },
            },
          },
          sort: ['publishedAt:desc'],
          fields: ['id', 'documentId', 'title', 'slug', 'publishedAt'],
          pagination: { limit: 100 }, // Get a large enough set to find adjacent articles
        })) as NewsResponse;

        if (allCategoryArticles?.data && allCategoryArticles.data.length > 0) {
          const currentIndex = allCategoryArticles.data.findIndex(
            a => a.documentId === article.documentId,
          );

          if (currentIndex > 0) {
            // Get the previous article (newer)
            const prevArticleBasic = allCategoryArticles.data[currentIndex - 1];
            // Fetch full details for prevArticle
            const prevFullArticle = await getNewsArticleById(
              prevArticleBasic.documentId,
              {
                  status: 'published',
              }
            );
            result.prevArticle = prevFullArticle.data;
          }

          if (currentIndex < allCategoryArticles.data.length - 1) {
            // Get the next article (older)
            const nextArticleBasic = allCategoryArticles.data[currentIndex + 1];
            // Fetch full details for nextArticle
            const nextFullArticle = await getNewsArticleById(
              nextArticleBasic.documentId,
                {
                  status: 'published',
              }
            );
            result.nextArticle = nextFullArticle.data;
          }
        }
      }
    }

    return result;
  } catch (error) {
    console.error(`Error getting news article with slug ${slug}:`, error);
    throw error;
  }
}

/**
 * Create a new news article
 */
export async function createNewsArticle(
  data: NewsCreateRequest,
  statusOptions: { status: 'draft' | 'published' } = { status: 'draft' },
): Promise<{ data: NewsItem }> {
  try {
    // Get current user from auth context
    const currentUser = await getCurrentUser();
    const userId = currentUser?.id;

    // Check if user exists
    if (!currentUser || !userId) {
      throw new PermissionError('Bạn cần đăng nhập để thực hiện thao tác này');
    }

    // If trying to publish, check if user has permission
    if (statusOptions.status === 'published' && !canPublishNews(currentUser)) {
      // If collaborator, force draft status
      statusOptions.status = 'draft';
    }

    // Create object with all the received fields
    const newsData: Record<
      string,
      string | number | boolean | string[] | null
    > = {
      title: data.title,
      excerpt: data.excerpt,
      content: data.content,
      isHot: data.isHot || false,
      hideAuthor: data.hideAuthor || false,
      hideImage: data.hideImage || false,
      location: data.location || '',
    };

    // Set slug (if provided)
    if (data.slug) {
      newsData.slug = data.slug;
    }

    // Add relations
    if (data.categoryId) {
      newsData.category = data.categoryId;
    }

    if (data.tagIds && data.tagIds.length > 0) {
      newsData.tags = data.tagIds;
    }

    if (data.imageId) {
      newsData.image = data.imageId;
    }

    // Add user relations for tracking who created and updated the article
    if (userId) {
      newsData.createdByUser = userId;
      newsData.updatedByUser = userId; // On creation, both are the same
    }

    // Submit to Strapi with proper status
    const response = await newsCollection.create(newsData, statusOptions);
    return response as unknown as { data: NewsItem };
  } catch (error) {
    console.error('Error creating news article:', error);
    throw error;
  }
}

/**
 * Update an existing news article
 */
export async function updateNewsArticle(
  id: string,
  data: NewsUpdateRequest,
  statusOptions: { status: 'draft' | 'published' } = { status: 'draft' },
): Promise<{ data: NewsItem }> {
  try {
    // Get current user from auth context
    const currentUser = await getCurrentUser();
    const userId = currentUser?.id;

    // Check if user exists
    if (!currentUser || !userId) {
      throw new PermissionError('Bạn cần đăng nhập để thực hiện thao tác này');
    }

    // Check article ownership for collaborators
    if (currentUser.role === 'collaborator') {
      // Fetch the article to check ownership
      const article = await getNewsArticleById(id);
      const creatorId = article.data.createdByUser?.id;

      // Collaborators can only edit their own articles
      if (!isNewsOwner(currentUser, creatorId)) {
        throw new PermissionError('Bạn không có quyền chỉnh sửa bài viết này');
      }

      // Collaborators cannot publish articles, force draft status
      statusOptions.status = 'draft';
    }

    // Create object with all the received fields
    const newsData: Record<
      string,
      string | number | boolean | string[] | null | undefined
    > = {};

    // Add basic fields if they exist
    if (data.title !== undefined) newsData.title = data.title;
    if (data.excerpt !== undefined) newsData.excerpt = data.excerpt;
    if (data.content !== undefined) newsData.content = data.content;
    if (data.isHot !== undefined) newsData.isHot = data.isHot;
    if (data.hideAuthor !== undefined) newsData.hideAuthor = data.hideAuthor;
    if (data.hideImage !== undefined) newsData.hideImage = data.hideImage;
    if (data.location !== undefined) newsData.location = data.location;
    if (data.slug !== undefined) newsData.slug = data.slug;

    // Add relations
    if (data.categoryId !== undefined) {
      newsData.category = data.categoryId;
    }

    if (data.tagIds !== undefined) {
      newsData.tags = data.tagIds;
    }

    if (data.imageId !== undefined) {
      newsData.image = data.imageId;
    }

    // Add user who updated the article (from current auth context)
    if (userId) {
      newsData.updatedByUser = userId;
    }

    // Submit to Strapi with proper status
    const response = await newsCollection.update(id, newsData, statusOptions);
    return response as unknown as { data: NewsItem };
  } catch (error) {
    console.error(`Error updating news article ${id}:`, error);
    throw error;
  }
}

/**
 * Publish an existing draft article
 */
export async function publishDraftArticle(
  id: string,
): Promise<{ data: NewsItem }> {
  try {
    // Get current user from auth context
    const currentUser = await getCurrentUser();
    const userId = currentUser?.id;

    // Check if user exists
    if (!currentUser || !userId) {
      throw new PermissionError('Bạn cần đăng nhập để thực hiện thao tác này');
    }

    // Check if user has permission to publish news
    if (!canPublishNews(currentUser)) {
      throw new PermissionError('Bạn không có quyền xuất bản bài viết');
    }

    const updateData: Record<string, unknown> = {};

    // Add user who updated the article
    updateData.updatedByUser = userId;

    const response = await newsCollection.update(id, updateData, {
      status: 'published',
    });
    return response as unknown as { data: NewsItem };
  } catch (error) {
    console.error(`Error publishing draft article ${id}:`, error);
    throw error;
  }
}

/**
 * Unpublish an article (revert to draft)
 */
export async function unpublishArticle(
  id: string,
): Promise<{ data: NewsItem }> {
  try {
    // Get current user from auth context
    const currentUser = await getCurrentUser();
    const userId = currentUser?.id;

    // Check if user exists
    if (!currentUser || !userId) {
      throw new PermissionError('Bạn cần đăng nhập để thực hiện thao tác này');
    }

    // Check if user has permission to publish/unpublish news
    if (!canPublishNews(currentUser)) {
      throw new PermissionError(
        'Bạn không có quyền thay đổi trạng thái xuất bản của bài viết',
      );
    }

    const updateData: Record<string, unknown> = {};

    // Add user who updated the article
    updateData.updatedByUser = userId;

    const response = await newsCollection.update(id, updateData, {
      status: 'draft',
    });
    return response as unknown as { data: NewsItem };
  } catch (error) {
    console.error(`Error unpublishing article ${id}:`, error);
    throw error;
  }
}

/**
 * Delete a news article
 */
export async function deleteNewsArticle(
  id: string,
): Promise<{ data: NewsItem }> {
  try {
    // Get current user from auth context
    const currentUser = await getCurrentUser();

    // Check if user exists
    if (!currentUser) {
      throw new PermissionError('Bạn cần đăng nhập để thực hiện thao tác này');
    }

    // Check if user has permission to delete news
    if (!canDeleteNews(currentUser)) {
      throw new PermissionError('Bạn không có quyền xóa bài viết');
    }

    const response = await newsCollection.delete(id);
    return response as unknown as { data: NewsItem };
  } catch (error) {
    console.error(`Error deleting news article ${id}:`, error);
    throw error;
  }
}

/**
 * Get all news data for the homepage
 * Returns categories with their latest news and hot news
 */
export async function getNewsHomepageData(
  articlesPerCategory = 8,
  hotNewsLimit = 5,
): Promise<NewsHomePageData> {
  try {
    // Step 1: Get all categories
    const categoriesResponse = await getCategories();
    // Filter out invisible categories for public display
    const categories = categoriesResponse.data.filter(category => 
      category.isVisible !== false // Keep categories that are either visible or don't have the flag set
    );

    // Step 2: Get hot news
    const hotNewsResponse = await getHotNewsArticles(hotNewsLimit);
    const hotNews = hotNewsResponse.data;

    // Step 3: For each category, get the latest news
    const categoriesWithNews: CategoryWithNews[] = await Promise.all(
      categories.map(async category => {
        const newsResponse = await getNewsByCategory(
          category.documentId.toString(),
          1,
          articlesPerCategory,
        );
        return {
          category,
          articles: newsResponse.data,
        };
      }),
    );

    // Step 4: Combine everything into the response structure
    return {
      categories: categoriesWithNews,
      hotNews,
    };
  } catch (error) {
    console.error('Error getting news homepage data:', error);
    throw error;
  }
}

/**
 * Search news articles by keywords and only return published articles
 * This function is specifically designed for the search feature
 */
export async function searchNewsArticles(
  keywords: string,
  page = 1,
  pageSize = 10,
): Promise<NewsResponse> {
  try {
    // Check if keywords contains only "hot" (case insensitive)
    const isSearchingHotOnly = keywords.trim().toLowerCase() === 'hot';

    // Prepare query parameters
    const queryParams: Record<string, unknown> = {
      filters: {},
      sort: ['publishedAt:desc'], // Sort by publish date (newest first)
      populate: ['category', 'tags', 'image', 'createdByUser', 'updatedByUser'],
      ...createPagination(page, pageSize),
    };

    // If searching for hot articles only
    if (isSearchingHotOnly) {
      queryParams.filters = {
        isHot: { $eq: true },
      };
    } else {
      // Regular search includes title, content, excerpt, and category name
      queryParams.filters = {
        $or: [
          { title: { $containsi: keywords } },
          { content: { $containsi: keywords } },
          { excerpt: { $containsi: keywords } },
          { category: { name: { $containsi: keywords } } },
        ],
      };
    }

    // Execute the search query
    const response = (await newsCollection.find(queryParams)) as NewsResponse;

    return response;
  } catch (error) {
    console.error('Error searching news articles:', error);
    return {
      data: [],
      meta: {
        pagination: {
          page,
          pageSize,
          pageCount: 0,
          total: 0,
        },
      },
    };
  }
}
