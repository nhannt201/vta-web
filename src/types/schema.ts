
// Base Schema Types
export interface BaseSchema {
  '@context': string;
  '@type': string;
}

// Organization Schema
export interface OrganizationSchema extends BaseSchema {
  '@type': 'Organization';
  name: string;
  url: string;
  logo?: string;
  description?: string;
  contactPoint?: ContactPointSchema[];
  address?: PostalAddressSchema;
  sameAs?: string[];
  telephone?: string;
  email?: string;
}

// Contact Point Schema
export interface ContactPointSchema {
  '@type': 'ContactPoint';
  telephone: string;
  contactType: string;
  areaServed?: string;
  availableLanguage?: string[];
}

// Postal Address Schema
export interface PostalAddressSchema {
  '@type': 'PostalAddress';
  streetAddress: string;
  addressLocality: string;
  addressRegion: string;
  addressCountry: string;
}

// Organization Reference Schema (for nested references without full data)
export interface OrganizationRefSchema {
  '@type': 'Organization';
  name: string;
  url: string;
}

// Website Schema
export interface WebSiteSchema extends BaseSchema {
  '@type': 'WebSite';
  name: string;
  url: string;
  description?: string;
  publisher?: OrganizationSchema | OrganizationRefSchema;
  potentialAction?: SearchActionSchema;
}

// Search Action Schema
export interface SearchActionSchema {
  '@type': 'SearchAction';
  target: {
    '@type': 'EntryPoint';
    urlTemplate: string;
  };
  'query-input': string;
}

// Article Schema
export interface ArticleSchema extends BaseSchema {
  '@type': 'Article';
  headline: string;
  description: string;
  image?: string[];
  author?: PersonSchema | OrganizationSchema | OrganizationRefSchema;
  publisher?: OrganizationSchema | OrganizationRefSchema;
  datePublished: string;
  dateModified: string;
  mainEntityOfPage: string;
  url: string;
  keywords?: string;
}

// Person Schema
export interface PersonSchema extends BaseSchema {
  '@type': 'Person';
  name: string;
  url?: string;
}

// Breadcrumb Schema
export interface BreadcrumbListSchema extends BaseSchema {
  '@type': 'BreadcrumbList';
  itemListElement: BreadcrumbItemSchema[];
}

export interface BreadcrumbItemSchema {
  '@type': 'ListItem';
  position: number;
  name: string;
  item: string;
}

// Product/Service Schema for flights, hotels
export interface ServiceSchema extends BaseSchema {
  '@type': 'Service';
  name: string;
  description: string;
  provider: OrganizationSchema | OrganizationRefSchema;
  areaServed: string;
  serviceType: string;
  url: string;
}

// Product Schema for flight tickets
export interface ProductSchema extends BaseSchema {
  '@type': 'Product';
  name: string;
  description: string;
  category?: string;
  brand?: OrganizationSchema | OrganizationRefSchema;
  offers?: OfferSchema | AggregateOfferSchema;
}

export interface OfferSchema {
  '@type': 'Offer';
  price?: string;
  priceCurrency: string;
  availability: string;
  seller: OrganizationSchema | OrganizationRefSchema;
}

export interface AggregateOfferSchema {
  '@type': 'AggregateOffer';
  lowPrice?: string;
  highPrice?: string;
  priceCurrency: string;
  availability: string;
  seller: OrganizationSchema | OrganizationRefSchema;
}

// FAQ Schema
export interface FAQPageSchema extends BaseSchema {
  '@type': 'FAQPage';
  mainEntity: QuestionSchema[];
}

export interface QuestionSchema {
  '@type': 'Question';
  name: string;
  acceptedAnswer: AnswerSchema;
}

export interface AnswerSchema {
  '@type': 'Answer';
  text: string;
}

// Blog Schema for news/blog sections
export interface BlogSchema extends BaseSchema {
  '@type': 'Blog';
  name: string;
  description: string;
  url: string;
  publisher: OrganizationSchema | OrganizationRefSchema;
  inLanguage?: string;
  mainEntity?: ItemListSchema;
  blogPost?: {
    '@type': 'BlogPosting';
    '@id': string;
    headline: string;
    url: string;
    datePublished: string;
    author: OrganizationSchema | PersonSchema | OrganizationRefSchema;
  }[];
}

// Collection Page Schema for news listing
export interface CollectionPageSchema extends BaseSchema {
  '@type': 'CollectionPage';
  name: string;
  description: string;
  url: string;
  isPartOf?: {
    '@type': 'WebSite';
    name: string;
    url: string;
  };
  mainEntity?: ItemListSchema;
}

export interface ItemListSchema {
  '@type': 'ItemList';
  name: string;
  numberOfItems: number;
  itemListElement: ListItemSchema[];
}

export interface ListItemSchema {
  '@type': 'ListItem';
  position: number;
  item: {
    '@type': 'Article' | 'BlogPosting';
    '@id': string;
    headline: string;
    description: string;
    url: string;
    datePublished: string | null;
    dateModified?: string | null;
    author: PersonSchema | OrganizationSchema | OrganizationRefSchema;
    publisher: OrganizationSchema | OrganizationRefSchema;
    image?: {
      '@type': 'ImageObject';
      url: string;
      width?: number;
      height?: number;
    };
  };
}

// Combined Schema for pages
export type PageSchema = 
  | WebSiteSchema 
  | ArticleSchema 
  | FAQPageSchema 
  | ServiceSchema 
  | BreadcrumbListSchema
  | OrganizationSchema
  | ProductSchema
  | CollectionPageSchema
  | BlogSchema;

export interface PageSchemaConfig {
  schemas: PageSchema[];
}
