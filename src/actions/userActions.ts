'use server';

import strapiClient from '@/services/api/strapiClient';
import { StrapiUser } from '@/types/admin';
import { getCurrentUser } from '@/utils/authUtils';

// Create collection instance
const usersCollection = strapiClient.collection('users');

/**
 * Get a list of users that can be used for filtering
 * Returns only active and confirmed users
 */
export async function getFilterableUsers(): Promise<StrapiUser[]> {
  try {
    // Get current user from auth context to check permissions
    const currentUser = await getCurrentUser();
    
    // Only allow staff roles to access the user list
    if (!currentUser || !['admin', 'editor'].includes(currentUser.role)) {
      return [];
    }

    const response = await usersCollection.find({
      filters: {
        blocked: { $eq: false },
        confirmed: { $eq: true },
      },
      fields: ['id', 'documentId', 'username', 'fullName', 'email'],
      populate: ['role'],
      sort: ['fullName:asc', 'username:asc'],
    });

    return response as unknown as StrapiUser[];
  } catch (error) {
    console.error('Error getting filterable users:', error);
    return [];
  }
}
