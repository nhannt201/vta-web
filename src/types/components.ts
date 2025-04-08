import { ReactNode } from 'react';

// Base item interface with index signature for carousel items
export interface ItemWithOptionalId {
  id: string | number;
  [key: string]: unknown; // This allows accessing any property with string index
}

// Base shared properties for cards
export interface BaseCardProps {
  id: string | number;
  image: string;
  title: string;
  description: string;
  index: number;
  actionLink: string;
  actionText?: string;
  className?: string;
  imageHeight?: string;
  contentHeight?: string;
  cardHeight?: string;
  priority?: boolean;
}

// Types for different card content types
export interface DestinationCardData extends ItemWithOptionalId {
  image: string;
  title: string;
  location: string;
  description: string;
  rating: number;
  activities: string[];
  featured?: boolean;
}

export interface StayCardData extends ItemWithOptionalId {
  name: string;
  location: string;
  description: string;
  price: string;
  originalPrice?: string;
  rating: number;
  amenities: string[];
  image: string;
  discount?: string;
  duration: string;
  guests: string;
  featured?: boolean;
}

export interface PromotionCardData extends ItemWithOptionalId {
  image: string;
  title: string;
  description: string;
  price: string;
  originalPrice?: string;
  discount: string;
  link: string;
  featured?: boolean;
  duration: string;
  guests: string;
  rating: number;
}

export interface StayTypeData extends ItemWithOptionalId {
  title: string;
  description: string;
  image: string;
  count: number;
  color: string;
}

export interface NewsCardData {
  id: number;
  image: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  url: string;
  author: string;
  readTime: string;
}

// Section props
export interface SectionProps {
  id?: string;
  className?: string;
  backgroundStyle?: string;
  title: string;
  subtitle: string;
  description: string;
  children?: ReactNode;
}

export interface CarouselSectionProps<T> extends SectionProps {
  viewAllLink: string;
  viewAllText: string;
  items: T[];
  renderItem: (item: T, index: number) => ReactNode;
  animatedIcon?: ReactNode;
  decorativeStyle?:
    | 'dots'
    | 'circles'
    | 'mixed'
    | 'promo'
    | 'luxury'
    | 'travel';
}

// Utility component props
export interface ContentRowProps {
  children: ReactNode;
  className?: string;
  fixedHeight?: string;
  lineClamp?: number;
}

export interface IconContentProps {
  icon: ReactNode;
  text: string;
}

export interface BadgeProps {
  text?: string;
  color?: string;
  className?: string;
}

// Navigation props
export interface NavigationProps {
  onScrollLeft?: () => void;
  onScrollRight?: () => void;
  carouselRef?: React.RefObject<HTMLDivElement>;
  className?: string;
  buttonClassName?: string;
}
