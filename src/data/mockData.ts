import { ContentItem } from '@/types/content';
import { mockHotelData } from './mock/hotels';
import { newsItems } from './mock/news';
import { mockTourData } from './mock/tours';

// Combine all mock data into a single array
export const mockData: ContentItem[] = [...mockHotelData, ...newsItems, ...mockTourData];

// Helper function to find content by slug
export function findContentBySlug(slug: string[]): ContentItem | null {
  return (
    mockData.find(item => {
      // Compare slug arrays
      if (item.slug.length !== slug.length) return false;
      return item.slug.every((segment, i) => segment === slug[i]);
    }) || null
  );
}
