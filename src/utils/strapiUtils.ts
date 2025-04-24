
/**
 * Converts a string to a URL-friendly slug
 * Handles Vietnamese characters by replacing them with Latin equivalents
 * @param text The text to convert to a slug
 * @returns A URL-friendly slug
 */
export function createSlug(text: string): string {
  if (!text) return '';
  
  return text
    .toLowerCase()
  .replace(/[àáạảãâầấậẩẫăằắặẳẵ]/g, 'a')
            .replace(/[èéẹẻẽêềếệểễ]/g, 'e')
            .replace(/[ìíịỉĩ]/g, 'i')
            .replace(/[òóọỏõôồốộổỗơờớợởỡ]/g, 'o')
            .replace(/[ùúụủũưừứựửữ]/g, 'u')
            .replace(/[ỳýỵỷỹ]/g, 'y')
            .replace(/đ/g, 'd')
            // Only remove characters that aren't alphanumeric, hyphens, or spaces
            // Notice we're keeping hyphens here "-"
            .replace(/[^\w\s-]/g, '')
            // Convert spaces to hyphens but preserve existing hyphens
            .replace(/[\s]+/g, '-')
            // Clean up consecutive hyphens
            .replace(/-{2,}/g, '-')
}

/**
 * Checks if a string is a valid UUID
 * @param id The string to check
 * @returns True if the string is a valid UUID
 */
export function isValidUuid(id: string): boolean {
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  return uuidRegex.test(id);
}

/**
 * Creates pagination parameters for Strapi queries
 * @param page Page number (1-based)
 * @param pageSize Number of items per page
 * @returns Pagination object for Strapi
 */
export function createPagination(page: number, pageSize: number) {
  return {
    pagination: {
      page,
      pageSize
    }
  };
}
