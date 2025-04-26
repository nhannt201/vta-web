'use client';
import React from 'react';
import AdminTemplate from '@/components/templates/AdminTemplate';
import AdminUsersTemplate from '@/components/templates/AdminUsersTemplate';

export default function UsersManagementPage() {
    return (
        <AdminTemplate>
            <AdminUsersTemplate />
        </AdminTemplate>
    );
}
