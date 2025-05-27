// Main structured data component
export { default as StructuredData } from './StructuredData';

// Auto structured data component - recommended for most use cases
export { default as AutoStructuredData } from './AutoStructuredData';
export type { PageType } from './AutoStructuredData';

// Page-specific structured data components
export { default as HomepageStructuredData } from './HomepageStructuredData';
export { default as NewsPageStructuredData } from './NewsPageStructuredData';
export { default as FlightPageStructuredData } from './FlightPageStructuredData';
export { default as StaticPageStructuredData } from './StaticPageStructuredData';
export { default as DetailPageStructuredData } from './DetailPageStructuredData';
export { default as DynamicPageStructuredData } from './DynamicPageStructuredData';
export { default as SearchPageStructuredData } from './SearchPageStructuredData';

// Re-export types for convenience
export type { PageSchema, PageSchemaConfig } from '@/types/schema';
