export const dynamic = 'force-dynamic';

import React from 'react';
import AdminTemplate from '@/components/templates/AdminTemplate';
import AdminUsersTemplate from '@/components/templates/AdminUsersTemplate';
import { StrapiUser, StrapiRole } from '@/types/admin';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/utils/authUtils';

// Định nghĩa các function tải dữ liệu từ server
// Lấy danh sách vai trò
async function fetchRoles(): Promise<StrapiRole[]> {
  try {
    // Lấy cookie để có thể gửi các yêu cầu được xác thực từ server
    const cookieStore = await cookies();

    // Sử dụng fetch tương đối vì chúng ta đang ở phía server
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/admin/users/roles`, {
      headers: {
        Cookie: cookieStore.toString(),
      },
      cache: 'no-cache',
    });

    const data = await response.json();

    if (response.ok && data.success) {
      // Lọc bỏ vai trò 'authenticated' và 'public'
      return data.roles.filter(
        (role: StrapiRole) =>
          !['authenticated', 'public'].includes(role.name.toLowerCase())
      );
    } else {
      console.error('Failed to load roles:', data.message);
      return [];
    }
  } catch (err) {
    console.error('Error fetching roles:', err);
    return [];
  }
}

// Lấy danh sách người dùng
async function fetchUsers(): Promise<StrapiUser[]> {
  try {
    // Lấy cookie để có thể gửi các yêu cầu được xác thực từ server
    const cookieStore = await cookies();

    // Sử dụng fetch tương đối vì chúng ta đang ở phía server
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/admin/users`, {
      headers: {
        Cookie: cookieStore.toString(),
      },
      cache: 'no-cache',
    });

    const data = await response.json();

    if (response.ok && data.success) {
      // Lọc bỏ người dùng có vai trò 'authenticated' và 'public'
      return data.users.filter(
        (user: StrapiUser) =>
          !['authenticated', 'public'].includes(user.role?.type)
      );
    } else {
      console.error('Failed to fetch users:', data.message || 'Unknown error');
      return [];
    }
  } catch (err) {
    console.error('Error fetching users:', err);
    return [];
  }
}

// Đánh dấu toàn bộ component này là Server Component
export default async function UsersManagementPage() {
  // Check if user has permission to access this page
  const currentUser = await getCurrentUser();
  if (!currentUser || currentUser.role !== 'admin') {
    redirect('/admin');
  }

  let users: StrapiUser[] = [];
  let roles: StrapiRole[] = [];
  let error: string | null = null;

  try {
    // Tải dữ liệu song song
    [users, roles] = await Promise.all([
      fetchUsers(),
      fetchRoles(),
    ]);
  } catch (err) {
    console.error('Error fetching initial data:', err);
    error = 'Đã xảy ra lỗi khi tải dữ liệu ban đầu';
  }

  // Những dữ liệu đã tải từ server sẽ được truyền xuống component client
  // isLoading và isLoadingRoles được thiết lập thành false vì dữ liệu đã được tải xong ở server
  return (
    <AdminTemplate>
      <AdminUsersTemplate
        initialUsers={users}
        initialRoles={roles}
        initialIsLoading={false}
        initialIsLoadingRoles={false}
        initialError={error}
      />
    </AdminTemplate>
  );
}