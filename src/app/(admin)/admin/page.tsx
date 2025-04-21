'use client';
import React from 'react';
import AdminTemplate from '@/components/templates/AdminTemplate';
import AdminDashboardTemplate from '@/components/templates/AdminDashboardTemplate';

export default function AdminDashboardPage() {
    return (
        <AdminTemplate>
            <AdminDashboardTemplate />
        </AdminTemplate>
    );
}
