/**
 * Media utility functions for consistent handling of media files across the application
 */

/**
 * Format file size in a human-readable format (bytes, KB, MB, GB)
 * @param size File size (could be in bytes or KB depending on the API)
 * @returns Formatted file size string with appropriate unit
 */
export const formatFileSize = (size: number): string => {
  if (size === 0) return '0 Bytes';
  
  // Check if the size is already in KB (which appears to be the case from the API)
  // Size values less than 1000 but greater than 1 are likely already in KB
  // while values in bytes would typically be much larger
  let bytes = size;
  if (size < 1000 && size > 1) {
    // If size is already in KB, convert it to bytes first
    bytes = size * 1024;
  } else if (size > 1000 && size < 1000000) {
    // If size is already in MB, convert to bytes
    bytes = size * 1024;
  }
  
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  // Format the result with 2 decimal places
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

/**
 * Check if a file is a supported media type (image or video)
 * @param mime MIME type of the file
 * @returns Boolean indicating if the file is supported
 */
export const isSupportedMediaType = (mime: string): boolean => {
  return mime.startsWith('image/') || mime.startsWith('video/');
};

/**
 * Get file type from MIME type
 * @param mime MIME type of the file
 * @returns File type ('image', 'video', or 'unsupported')
 */
export const getFileTypeFromMime = (mime: string): 'image' | 'video' | 'unsupported' => {
  if (mime.startsWith('image/')) return 'image';
  if (mime.startsWith('video/')) return 'video';
  return 'unsupported';
};

/**
 * Format a date string to a user-friendly format
 * @param dateString Date string to format
 * @returns Formatted date string
 */
export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('vi-VN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }).format(date);
};

/**
 * Get the URL for a media file based on its hash and extension
 * @param media Media file object
 * @returns URL string
 */
export const getMediaUrl = (hash: string, ext: string): string => {
  return `/uploads/${hash}${ext}`;
};
