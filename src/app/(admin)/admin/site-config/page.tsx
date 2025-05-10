'use client';
import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import AdminTemplate from '@/components/templates/AdminTemplate';
import AdminSiteConfigTemplate from '@/components/templates/AdminSiteConfigTemplate';
import useAdminStore from '@/store/useAdminStore';
import { canManageSiteConfig } from '@/utils/roleUtils';

export default function SiteConfigPage() {
    const router = useRouter();
    const { user } = useAdminStore();

    // Check if user has permission to access this page
    useEffect(() => {
        if (!user || !canManageSiteConfig(user)) {
            router.push('/admin');
        }
    }, [user, router]);

    // If no user or not admin, don't render the content
    if (!user || !canManageSiteConfig(user)) {
        return null;
    }

    return (
        <AdminTemplate>
            <AdminSiteConfigTemplate />
        </AdminTemplate>
    );
}
