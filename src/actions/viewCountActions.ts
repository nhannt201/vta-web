'use server';

import strapiClient from '@/services/api/strapiClient';
import { NewsViewCount, NewsViewCountResponse } from '@/types/news';

// Create collection instance
const viewCountsCollection = strapiClient.collection('news-view-counts');

/**
 * Increment view count for a news article
 */
export async function incrementNewsViewCount(articleId: string): Promise<{ data: NewsViewCount } | null> {
  try {    
    // Check if a view count record exists for this article
    const existingRecord = await viewCountsCollection.find({
      filters: {
        news_article: { documentId: { $eq: articleId } }
      }
    }) as unknown as NewsViewCountResponse;
    
    if (existingRecord && existingRecord.data && existingRecord.data.length > 0) {
      // If record exists, increment the count
      const recordId = existingRecord.data[0].documentId;
      const currentCount = existingRecord.data[0].count || 0;
        const response = await viewCountsCollection.update(recordId, {
        count: currentCount + 1
      });
      
      return response as unknown as { data: NewsViewCount };
    } else {      
      // If no record exists, create a new one with count = 1
      const response = await viewCountsCollection.create({
        news_article: articleId,
        count: 1
      });
      
      return response as unknown as { data: NewsViewCount };
    }
  } catch (error) {
    console.error(`Error incrementing view count for news article ${articleId}:`, error);
    // Don't throw error as this is non-critical functionality
    return null;
  }
}

/**
 * Get view count for a news article
 */
export async function getNewsViewCount(articleId: string): Promise<number> {
  try {    
    const response = await viewCountsCollection.find({
      filters: {
        news_article: { documentId: articleId }
      }
    }) as unknown as NewsViewCountResponse;
    console.log('View count response:', response);
    if (response && response.data && response.data.length > 0) {
      return response.data[0].count || 0;
    }
    
    return 0;
  } catch (error) {
    console.error(`Error getting view count for news article ${articleId}:`, error);
    return 0;
  }
}
