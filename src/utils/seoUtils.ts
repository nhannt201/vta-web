import { MediaFile } from '@/types/media';

/**
 * Get optimized image formats for OpenGraph metadata
 * Creates multiple entries for different sizes for better social media compatibility
 */
export function getOptimizedImageFormats(thumbnail?: MediaFile | null): Array<{
  url: string;
  width?: number;
  height?: number;
  alt?: string;
}> {
  if (!thumbnail) {
    return [{ 
      url: '/images/vietnam-tickets-logo.png',
      width: 1200, 
      height: 630, 
      alt: 'Vietnam Tickets' 
    }];
  }

  const images = [];
  const alt = thumbnail.alternativeText || thumbnail.caption || 'Vietnam Tickets';
  
  // Add original image
  images.push({
    url: thumbnail.url,
    width: thumbnail.width || 1200,
    height: thumbnail.height || 630,
    alt
  });

  // Add additional formats if available
  const formats = thumbnail.formats || {};
  
  if (formats.large) {
    images.push({
      url: formats.large.url,
      width: formats.large.width,
      height: formats.large.height,
      alt
    });
  }

  if (formats.medium) {
    images.push({
      url: formats.medium.url,
      width: formats.medium.width,
      height: formats.medium.height,
      alt
    });
  }

  if (formats.small) {
    images.push({
      url: formats.small.url,
      width: formats.small.width,
      height: formats.small.height,
      alt
    });
  }

  return images;
}

/**
 * Get social images for Twitter cards
 * Twitter prefers specific formats and aspect ratios
 */
export function getSocialImages(thumbnail?: MediaFile | null): string[] {
  if (!thumbnail) {
    return ['/images/vietnam-tickets-logo.png'];
  }
  
  // For Twitter, we prefer a 2:1 ratio image if available
  const formats = thumbnail.formats || {};
  
  // Use the best format for Twitter
  if (formats.large) {
    return [formats.large.url];
  } else if (formats.medium) {
    return [formats.medium.url];
  } else {
    return [thumbnail.url];
  }
}

/**
 * Get the URL of the image thumbnail if available
 */
export function getThumbnailUrl(thumbnail?: MediaFile | null): string {
  if (!thumbnail) {
    return '/images/vietnam-tickets-logo.png';
  }
  
  const formats = thumbnail.formats || {};
  
  if (formats.thumbnail) {
    return formats.thumbnail.url;
  }
  
  return thumbnail.url;
}
