import { ContentItem } from '@/types/content';
import { destinationData } from './mock/destinations';
import { faqData } from './mock/faqs';
import { guideData } from './mock/guides';
import { policyData } from './mock/policies';
import { genericPageData } from './mock/genericPages';
import { internationalTicketsData } from './mock/internationalTickets';
import { countryTicketsData } from './mock/countryTickets';
import { domesticTicketsData, specialOffersData } from './mock/domesticTickets';


// Combine all mock data into a single array
export const mockData: ContentItem[] = [
  ...destinationData,
  ...guideData,
  ...faqData,
  ...policyData,
  ...genericPageData,
  ...internationalTicketsData,
  ...countryTicketsData,
  ...domesticTicketsData,
  ...specialOffersData
];

// Helper function to find content by slug
export function findContentBySlug(slug: string[]): ContentItem | null {
  return mockData.find(item => {
    // Compare slug arrays
    if (item.slug.length !== slug.length) return false;
    return item.slug.every((segment, i) => segment === slug[i]);
  }) || null;
}
