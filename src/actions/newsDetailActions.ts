'use server';

import { NewsItem, NewsResponse } from '@/types/news';
import strapiClient from '@/services/api/strapiClient';

const newsCollection = strapiClient.collection('news-articles');

/**
 * Get most recent news articles
 */
export async function getRecentNewsArticles(limit = 5): Promise<NewsResponse> {
  try {
    const response = (await newsCollection.find({
      sort: ['publishedAt:desc'],
      populate: ['category', 'image'],
      pagination: {
        limit,
      },
    })) as NewsResponse;

    return response;
  } catch (error) {
    console.error('Error getting recent news articles:', error);
    throw error;
  }
}

/**
 * Get articles in the same category
 */
export async function getSameCategoryArticles(
  categoryId: string,
  currentArticleId: string,
  limit = 5,
): Promise<NewsResponse> {
  try {
    const response = (await newsCollection.find({
      filters: {
        category: {
          documentId: { $eq: categoryId },
        },
        id: { $ne: currentArticleId },
      },
      sort: ['publishedAt:desc'],
      populate: ['category', 'image'],
      pagination: {
        limit,
      },
    })) as NewsResponse;

    return response;
  } catch (error) {
    console.error(
      `Error getting category articles for ${categoryId}:`,
      error,
    );
    throw error;
  }
}

/**
 * Get categories with article counts
 */
// export async function getCategoriesWithCounts(): Promise<Category[]> {
//   try {
//     const response = await categoryCollection.find({
//       fields: ['id', 'documentId', 'name', 'slug', 'color', 'order'],
//       populate: {
//         news_articles: {
//           count: true
//         }
//       },
//       sort: ['order:asc', 'name:asc']
//     });

//     // Add news_articles count to each category
//     return response.data.map(category => ({
//       id: category.id,
//       documentId: category.documentId,
//       name: category.name,
//       slug: category.slug,
//       order: category.order || 0,
//       color: category.color,
//       createdAt: category.createdAt,
//       updatedAt: category.updatedAt,
//       news_articles: {
//         count: category.news_articles?.count || 0
//       }
//     }));
//   } catch (error) {
//     console.error('Error getting categories with counts:', error);
//     return [];
//   }
// }

/**
 * Prepare data for news detail sidebar
 */
export async function getNewsDetailSidebarData(currentArticle: NewsItem) {
  try {
    // Get all categories with article counts
    // const categories = await getCategoriesWithCounts();
    
    // Get recent news articles (excluding current)
    const recentArticlesResponse = await getRecentNewsArticles(6);
    const recentArticles = recentArticlesResponse.data.filter(
      article => article.id !== currentArticle.id
    ).slice(0, 5);
    
    return {
      // categories,
      recentArticles,
    };
  } catch (error) {
    console.error('Error preparing news detail sidebar data:', error);
    return {
      categories: [],
      recentArticles: [],
    };
  }
}

/**
 * Get all data needed for the news detail page
 */
export async function getNewsDetailPageData(article: NewsItem) {
  try {
    const sidebarData = await getNewsDetailSidebarData(article);
    
    let sameCategoryArticles: NewsItem[] = [];
    if (article.category?.documentId) {
      const sameCategoryResponse = await getSameCategoryArticles(
        article.category.documentId,
        article.documentId,
        8
      );
      sameCategoryArticles = sameCategoryResponse.data;
    }
    
    return {
      ...sidebarData,
      sameCategoryArticles,
    };
  } catch (error) {
    console.error('Error getting news detail page data:', error);
    return {
      categories: [],
      recentArticles: [],
      sameCategoryArticles: [],
    };
  }
}
