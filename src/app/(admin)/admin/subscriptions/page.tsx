export const dynamic = 'force-dynamic';

import React from 'react';
import { getSubscriptions } from '@/actions/subscriptionActions';
import { Subscription, SubscriptionResponse } from '@/types/subscription';
import AdminTemplate from '@/components/templates/AdminTemplate';
import AdminSubscriptionsTemplate from '@/components/templates/AdminSubscriptionsTemplate';
import { redirect } from 'next/navigation';
import { canManageSubscriptions } from '@/utils/roleUtils';
import { getCurrentUser } from '@/utils/authUtils';


const PAGE_SIZE = 20;

export default async function SubscriptionsPage() {
    // Check if user has permission to access this page
    const currentUser = await getCurrentUser();
    if (!currentUser || !canManageSubscriptions(currentUser)) {
        redirect('/admin');
    }

    // Khởi tạo dữ liệu ban đầu từ server
    let initialSubscriptions: Subscription[] = [];
    let initialPagination = {
        page: 1,
        pageCount: 0,
        total: 0
    };
    let initialLoading = false;

    try {
        // Lấy dữ liệu từ server
        const response: SubscriptionResponse = await getSubscriptions(1, PAGE_SIZE);
        initialSubscriptions = response.data;
        initialPagination = {
            page: response.meta.pagination.page,
            pageCount: response.meta.pagination.pageCount,
            total: response.meta.pagination.total
        };
    } catch (error) {
        console.error('Failed to load initial subscriptions data:', error);
        initialLoading = false;
    }

    return (
        <AdminTemplate>
            <AdminSubscriptionsTemplate
                initialSubscriptions={initialSubscriptions}
                initialPagination={initialPagination}
                initialLoading={initialLoading}
            />
        </AdminTemplate>
    );
}
