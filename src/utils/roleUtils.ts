// Role-based access control utilities
import { AdminUser } from '@/types/admin';

// Define type for actual user data in the system (without password)
export type AuthUser = Omit<AdminUser, 'password'> | AdminUser;

/**
 * Check if the current user has permission for a specific action
 * @param user The current user
 * @param permission The permission to check
 * @returns Boolean indicating if the user has permission
 */
export const hasPermission = (
  user: AuthUser | null,
  permission: string,
): boolean => {
  if (!user) return false;

  // Admin can do everything
  if (user.role === 'admin') return true;

  // Editor can do most things except user management
  if (user.role === 'editor') {
    // Restrict any user management permissions
    if (permission.startsWith('users.')) return false;
    return true;
  }

  // Collaborator has restricted permissions
  if (user.role === 'collaborator') {
    // Define permissions for collaborator role
    const collaboratorPermissions = [
      // Media permissions
      'media.view',
      'media.upload',
      'media.edit', // Can edit metadata but not delete
      'media.create.folder',
      'media.rename.folder',

      // News permissions
      'news.view',
      'news.create',
      'news.edit',
      'news.tags.create',
      'news.tags.view',
    ];

    return collaboratorPermissions.includes(permission);
  }

  return false;
};

/**
 * Checks if the user can delete media files
 * @param user The current user
 * @returns Boolean indicating if the user can delete media
 */
export const canDeleteMedia = (user: AuthUser | null): boolean => {
  if (!user) return false;
  return user.role === 'admin' || user.role === 'editor';
};

/**
 * Checks if the user can delete or move virtual folders
 * @param user The current user
 * @returns Boolean indicating if the user can delete/move folders
 */
export const canManageFolders = (user: AuthUser | null): boolean => {
  if (!user) return false;
  return user.role === 'admin' || user.role === 'editor';
};

/**
 * Checks if the user can manage categories (create, edit, delete, reorder)
 * @param user The current user
 * @returns Boolean indicating if the user can manage categories
 */
export const canManageCategories = (user: AuthUser | null): boolean => {
  if (!user) return false;
  return user.role === 'admin' || user.role === 'editor';
};

/**
 * Checks if the user can manage tags (edit, delete)
 * @param user The current user
 * @returns Boolean indicating if the user can manage tags
 */
export const canManageTags = (user: AuthUser | null): boolean => {
  if (!user) return false;
  return user.role === 'admin' || user.role === 'editor';
};

/**
 * Checks if the user can delete news articles
 * @param user The current user
 * @returns Boolean indicating if the user can delete articles
 */
export const canDeleteNews = (user: AuthUser | null): boolean => {
  if (!user) return false;
  return user.role === 'admin' || user.role === 'editor';
};

/**
 * Checks if the user can publish news articles
 * @param user The current user
 * @returns Boolean indicating if the user can publish articles
 */
export const canPublishNews = (user: AuthUser | null): boolean => {
  if (!user) return false;
  return user.role === 'admin' || user.role === 'editor';
};

/**
 * Checks if the user can edit any news article (vs. just their own)
 * @param user The current user
 * @returns Boolean indicating if the user can edit any article
 */
export const canEditAnyNews = (user: AuthUser | null): boolean => {
  if (!user) return false;
  return user.role === 'admin' || user.role === 'editor';
};

/**
 * Checks if the user owns a news article
 * @param user The current user
 * @param article The news article to check
 * @returns Boolean indicating if the user is the creator of the article
 */
export const isNewsOwner = (
  user: AuthUser | null,
  articleCreatorId?: number | string | null,
): boolean => {
  if (!user || !articleCreatorId) return false;
  return user.id === Number(articleCreatorId);
};

/**
 * Checks if the user can manage site configuration
 * @param user The current user
 * @returns Boolean indicating if the user can manage site config
 */
export const canManageSiteConfig = (user: AuthUser | null): boolean => {
  if (!user) return false;
  return user.role === 'admin';
};

/**
 * Check if user can manage static pages
 * @param user The current user
 * @returns Boolean indicating if the user can manage static pages
 */
export function canManageStaticPages(user?: AuthUser | null): boolean {
  if (!user) return false;

  // Admins and editors can manage static pages
  return ['admin', 'editor'].includes(user.role);
}

/**
 * Checks if the user can view and manage subscriptions
 * @param user The current user
 * @returns Boolean indicating if the user can access subscription management
 */
export const canManageSubscriptions = (user: AuthUser | null): boolean => {
  if (!user) return false;
  return user.role === 'admin' || user.role === 'editor';
};
