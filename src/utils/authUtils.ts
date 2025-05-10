import { cookies } from 'next/headers';
import { verifyAuthToken } from '@/services/api/authService';
import { AdminUser } from '@/types/admin';
import { canManageSiteConfig } from './roleUtils';

/**
 * Gets the current user's ID from the authentication token stored in cookies
 * @returns User ID as a number, or null if not authenticated
 */
export async function getCurrentUserId(): Promise<number | null> {
  try {
    // Get token from cookies
    const cookieStore = await cookies();
    const authToken = cookieStore.get('admin-auth-token')?.value;

    // If no token is found, return null
    if (!authToken) {
      console.warn('No authentication token found in cookies');
      return null;
    }

    // Verify the token and get user data
    const userData = await verifyAuthToken(authToken);

    // If token is invalid or user data doesn't have an ID, return null
    if (!userData || !userData.id) {
      console.warn('Invalid authentication token or missing user ID');
      return null;
    }

    // Return the user ID as a number
    return userData.id;
  } catch (error) {
    console.error('Error getting current user ID:', error);
    return null;
  }
}

/**
 * Gets the current user data from the authentication token stored in cookies
 * @returns User data, or null if not authenticated
 */
export async function getCurrentUser(): Promise<Omit<
  AdminUser,
  'password'
> | null> {
  try {
    // Get token from cookies
    const cookieStore = await cookies();
    const authToken = cookieStore.get('admin-auth-token')?.value;

    // If no token is found, return null
    if (!authToken) {
      console.warn('No authentication token found in cookies');
      return null;
    }

    // Verify the token and get user data
    const userData = await verifyAuthToken(authToken);

    // If token is invalid, return null
    if (!userData) {
      console.warn('Invalid authentication token');
      return null;
    }

    // Return the user data
    return userData;
  } catch (error) {
    console.error('Error getting current user:', error);
    return null;
  }
}

/**
 * Kiểm tra quyền hạn của admin từ server side
 * @param permission Quyền hạn cần kiểm tra (có thể là 'manage-site-config', 'manage-news', etc.)
 * @returns Object chứa thông tin user và kết quả kiểm tra quyền hạn
 */
export async function checkAdminPermission(permission: string): Promise<{ 
  user: Omit<AdminUser, 'password'> | null;
  hasPermission: boolean;
}> {
  const user = await getCurrentUser();
  
  let permissionResult = false;
  
  if (user) {
    switch(permission) {
      case 'manage-site-config':
        permissionResult = canManageSiteConfig(user);
        break;
      // Thêm các quyền khác ở đây nếu cần
      default:
        permissionResult = false;
    }
  }
  
  return {
    user,
    hasPermission: permissionResult
  };
}
