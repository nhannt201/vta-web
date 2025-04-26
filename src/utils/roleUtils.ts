// Role-based access control utilities
import { AdminUser } from '@/types/admin';

/**
 * Check if the current user has permission for a specific action
 * @param user The current user
 * @param permission The permission to check
 * @returns Boolean indicating if the user has permission
 */
export const hasPermission = (
  user: AdminUser | null,
  permission: string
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
export const canDeleteMedia = (user: AdminUser | null): boolean => {
  if (!user) return false;
  return user.role === 'admin' || user.role === 'editor';
};

/**
 * Checks if the user can delete or move virtual folders
 * @param user The current user
 * @returns Boolean indicating if the user can delete/move folders
 */
export const canManageFolders = (user: AdminUser | null): boolean => {
  if (!user) return false;
  return user.role === 'admin' || user.role === 'editor';
};

/**
 * Checks if the user can manage categories (create, edit, delete, reorder)
 * @param user The current user
 * @returns Boolean indicating if the user can manage categories
 */
export const canManageCategories = (user: AdminUser | null): boolean => {
  if (!user) return false;
  return user.role === 'admin' || user.role === 'editor';
};

/**
 * Checks if the user can manage tags (edit, delete)
 * @param user The current user
 * @returns Boolean indicating if the user can manage tags
 */
export const canManageTags = (user: AdminUser | null): boolean => {
  if (!user) return false;
  return user.role === 'admin' || user.role === 'editor';
};

/**
 * Checks if the user can delete news articles
 * @param user The current user
 * @returns Boolean indicating if the user can delete articles
 */
export const canDeleteNews = (user: AdminUser | null): boolean => {
  if (!user) return false;
  return user.role === 'admin' || user.role === 'editor';
};
