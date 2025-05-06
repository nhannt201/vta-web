export const dynamic = 'force-dynamic';

import React from 'react';
import AdminTemplate from '@/components/templates/AdminTemplate';
import NewsListTemplate from '@/components/templates/AdminNewsTemplate/NewsListTemplate';
import { getCategories } from '@/actions/categoryActions';
import { getFilterableUsers } from '@/actions/userActions';
import { getCurrentUser } from '@/utils/authUtils';


export default async function NewsListPage() {
  // Fetch categories on the server side
  const categoriesResponse = await getCategories();
  const categories = categoriesResponse?.data?.map(cat => ({
    id: cat.documentId,
    name: cat.name,
  })) || [];

  // Get current user to check role
  const currentUser = await getCurrentUser();


  const currentUserEntry = {
    id: String(currentUser?.id),
    name: `Tôi (${currentUser?.fullName || currentUser?.username})`,
  };

  // Only fetch users for admin and editor roles
  const users: Array<{ id: string; name: string }> = [currentUserEntry];
  if (currentUser && ['admin', 'editor'].includes(currentUser.role)) {
    const usersResponse = await getFilterableUsers();
    if (usersResponse) {

      const otherUsers = usersResponse
        .filter(user => user.id !== currentUser.id) // Filter out current user
        .map(user => ({
          id: String(user.id),
          name: user.fullName || user.username,
        }))
        .sort((a, b) => a.name.localeCompare(b.name)); // Sort others alphabetically

      // Combine with current user at the beginning
      users.push(...otherUsers);
    }
  }

  return (
    <AdminTemplate>
      <NewsListTemplate
        initialCategories={categories}
        initialUsers={users}
      />
    </AdminTemplate>
  );
}
