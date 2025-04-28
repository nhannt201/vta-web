import React from 'react';
import NewsCreateTemplate from '@/components/templates/AdminNewsTemplate/NewsCreateTemplate';
import AdminTemplate from '@/components/templates/AdminTemplate';

export default function AdminNewsCreatePage() {
  return (
    <AdminTemplate>
      <NewsCreateTemplate />
    </AdminTemplate>
  );
}
