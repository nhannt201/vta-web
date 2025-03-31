export type ContentType = 'destination' | 'guide' | 'faq' | 'policy' | 'generic' | 'international_tickets' | 'country_tickets' | 'domestic_tickets' | 'special_offers';

export interface BaseContent {
  id: string;
  slug: string[];
  title: string;
  description: string;
  contentType: ContentType;
  createdAt: string;
  updatedAt: string;
  metadata: {
    keywords: string[];
    ogImage?: string;
  };
}

export interface DestinationContent extends BaseContent {
  contentType: 'destination';
  country: string;
  region?: string;
  image: string;
  gallery: string[];
  rating: number;
  highlights: string[];
  pricing: {
    startingFrom: number;
    currency: string;
  };
  travelPeriod?: {
    bestTimeToVisit: string;
    seasons: {
      name: string;
      months: string;
      description: string;
    }[];
  };
  activities: string[];
}

export interface GuideContent extends BaseContent {
  contentType: 'guide';
  destination: string;
  author: {
    name: string;
    avatar?: string;
  };
  coverImage: string;
  sections: {
    title: string;
    content: string;
    image?: string;
  }[];
  tags: string[];
  readingTime: number; // in minutes
}

export interface FaqContent extends BaseContent {
  contentType: 'faq';
  category: string;
  faqs: {
    question: string;
    answer: string;
  }[];
}

export interface PolicyContent extends BaseContent {
  contentType: 'policy';
  sections: {
    title: string;
    content: string;
  }[];
  effectiveDate: string;
}

export interface GenericContent extends BaseContent {
  contentType: 'generic';
  content: string;
  template?: 'default' | 'flight-tickets'; // Add this field to specify template
  sections?: {
    title: string;
    content: string;
  }[];
}

export interface InternationalTicketsContent extends BaseContent {
  contentType: 'international_tickets';
  bannerImage: string;
  continents: {
    name: string;
    image: string;
    description: string;
    featuredCountries: string[];
  }[];
  featuredDestinations: {
    country: string;
    city: string;
    image: string;
    price: number;
    currency: string;
    slug: string[];
  }[];
  specialOffers: {
    title: string;
    description: string;
    validUntil: string;
    image: string;
    discount: string;
    code?: string;
  }[];
  relatedArticles: {
    title: string;
    description: string;
    image: string;
    slug: string[];
  }[];
}

export interface CountryTicketsContent extends BaseContent {
  contentType: 'country_tickets';
  country: string;
  continent: string;
  heroImage: string;
  gallery: string[];
  videoUrl?: string;
  description: string;
  highlightFeatures: string[];
  ticketOptions: {
    id: string;
    title: string;
    description: string;
    price: number;
    currency: string;
    duration: string;
    includedServices: string[];
    excludedServices: string[];
    availableSeats: number;
  }[];
  itinerary: {
    day: number;
    title: string;
    description: string;
    activities: string[];
    meals?: string[];
    accommodation?: string;
  }[];
  faqs: {
    question: string;
    answer: string;
  }[];
  relatedDestinations: {
    country: string;
    image: string;
    slug: string[];
  }[];
  visaRequirements: string;
  bestTimeToVisit: string;
  currencyInfo: string;
}

export interface DomesticTicketsContent extends BaseContent {
  contentType: 'domestic_tickets';
  bannerImage: string;
  regions: {
    name: string;
    image: string;
    description: string;
    featuredCities: string[];
  }[];
  featuredDestinations: {
    city: string;
    region: string;
    image: string;
    price: number;
    currency: string;
    slug: string[];
  }[];
  specialOffers: {
    title: string;
    description: string;
    validUntil: string;
    image: string;
    discount: string;
    code?: string;
  }[];
  relatedArticles: {
    title: string;
    description: string;
    image: string;
    slug: string[];
  }[];
}

export interface SpecialOffersContent extends BaseContent {
  contentType: 'special_offers';
  bannerImage: string;
  offers: {
    title: string;
    description: string;
    validUntil: string;
    image: string;
    discount: string;
    code?: string;
    terms?: string;
    destinations?: string[];
  }[];
  featuredDestinations: {
    name: string;
    image: string;
    price: number;
    discount: number;
    currency: string;
    slug: string[];
  }[];
}

export type ContentItem = 
  | DestinationContent 
  | GuideContent 
  | FaqContent 
  | PolicyContent 
  | GenericContent
  | InternationalTicketsContent
  | CountryTicketsContent
  | DomesticTicketsContent
  | SpecialOffersContent;
