'use client';
import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import AdminTemplate from '@/components/templates/AdminTemplate';
import AdminUserCreateTemplate from '@/components/templates/AdminUsersTemplate/UserCreateTemplate';
import useAdminStore from '@/store/useAdminStore';

export default function UserCreatePage() {
  const router = useRouter();
  const { user } = useAdminStore();

  // Check if user has permission to access this page
  useEffect(() => {
    if (!user || user.role !== 'admin') {
      router.push('/admin');
    }
  }, [user, router]);

  // If no user or not admin, don't render the content
  if (!user || user.role !== 'admin') {
    return null;
  }

  return (
    <AdminTemplate>
      <AdminUserCreateTemplate />
    </AdminTemplate>
  );
}
