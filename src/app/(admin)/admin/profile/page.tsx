'use client';
import AdminTemplate from '@/components/templates/AdminTemplate';
import AdminProfileTemplate from '@/components/templates/AdminUsersTemplate/AdminProfileTemplate';

export default function AdminProfilePage() {
  return (
    <AdminTemplate>
      <AdminProfileTemplate />
    </AdminTemplate>
  );
}
