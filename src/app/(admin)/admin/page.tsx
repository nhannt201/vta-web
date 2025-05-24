export const dynamic = 'force-dynamic';

import React from 'react';
import AdminTemplate from '@/components/templates/AdminTemplate';
import AdminDashboardTemplate from '@/components/templates/AdminDashboardTemplate';
import { getNewsArticles } from '@/actions/newsActions';
import { getCategories } from '@/actions/categoryActions';
import { getTags } from '@/actions/tagActions';

export async function generateMetadata() {
  return {
    robots: {
      index: false,
      follow: false,
    },
  };
}


export default async function AdminDashboardPage() {
  // Fetch data on the server
  const newsResponse = await getNewsArticles({ pageSize: 3 });
  const categoriesResponse = await getCategories({ pageSize: 3, sort: ['updatedAt:desc'] });
  const tagsResponse = await getTags({ pageSize: 3, sort: ['updatedAt:desc'] });

  // Prepare dashboard data
  const dashboardData = {
    newsCount: newsResponse.meta.pagination.total ?? 0,
    categoryCount: categoriesResponse.meta.pagination.total ?? 0,
    tagCount: tagsResponse.meta.pagination.total ?? 0,
    recentNews: newsResponse.data,
    recentCategories: categoriesResponse.data,
    recentTags: tagsResponse.data
  };

  return (
    <AdminTemplate>
      <AdminDashboardTemplate dashboardData={dashboardData} />
    </AdminTemplate>
  );
}
