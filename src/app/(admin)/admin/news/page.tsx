'use server'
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

  // Only fetch users for admin and editor roles
  let users: Array<{ id: string; name: string }> = [];
  if (currentUser && ['admin', 'editor'].includes(currentUser.role)) {
    const usersResponse = await getFilterableUsers();
    if (usersResponse) {
      users = usersResponse.map(user => ({
        id: String(user.id),
        name: user.fullName || user.username,
      }));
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
