'use client';

import React from 'react';
import { Subscription } from '@/types/subscription';
import SubscriptionListTemplate from './SubscriptionListTemplate';

interface AdminSubscriptionsTemplateProps {
    initialSubscriptions?: Subscription[];
    initialPagination?: {
        page: number;
        pageCount: number;
        total: number;
    };
    initialLoading?: boolean;
}

const AdminSubscriptionsTemplate: React.FC<AdminSubscriptionsTemplateProps> = ({
    initialSubscriptions = [],
    initialPagination = { page: 1, pageCount: 0, total: 0 },
    initialLoading = true,
}) => {
    return (
        <SubscriptionListTemplate
            initialSubscriptions={initialSubscriptions}
            initialPagination={initialPagination}
            initialLoading={initialLoading}
        />
    );
};

export default AdminSubscriptionsTemplate;

