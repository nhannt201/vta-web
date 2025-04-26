'use client';
import React from 'react';
import AdminTemplate from '@/components/templates/AdminTemplate';
import AdminUserCreateTemplate from '@/components/templates/AdminUsersTemplate/UserCreateTemplate';

export default function UserCreatePage() {
    return (
        <AdminTemplate>
            <AdminUserCreateTemplate />
        </AdminTemplate>
    );
}
