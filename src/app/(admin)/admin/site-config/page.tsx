'use client';
import React from 'react';
import AdminTemplate from '@/components/templates/AdminTemplate';
import AdminSiteConfigTemplate from '@/components/templates/AdminSiteConfigTemplate';

export default function SiteConfigPage() {
    return (
        <AdminTemplate>
            <AdminSiteConfigTemplate />
        </AdminTemplate>
    );
}
