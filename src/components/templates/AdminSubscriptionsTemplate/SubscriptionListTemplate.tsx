'use client';
import React, { useState, useEffect } from 'react';
import { getSubscriptions, deactivateSubscription } from '@/actions/subscriptionActions';
import { Subscription, SubscriptionFilters } from '@/types/subscription';
import { toast } from 'react-hot-toast';
import { format } from 'date-fns';
import useAdminStore from '@/store/useAdminStore';
import { canManageSubscriptions } from '@/utils/roleUtils';
import SubscriptionListComponent from './SubscriptionListComponent';
import AdminPageHeader from '@/components/molecules/AdminPageHeader';
import Button from '@/components/atoms/Button';
import AdminSubscriptionFilters from './AdminSubscriptionFilters';
import ConfirmationModal from '@/components/atoms/Modal/ConfirmationModal';

// Pagination configuration
const PAGE_SIZE = 10;

// Create a subscription with additional properties
type SubscriptionWithIndex = Subscription & { [key: string]: unknown };

interface SubscriptionListTemplateProps {
    initialSubscriptions?: Subscription[];
    initialPagination?: {
        page: number;
        pageCount: number;
        total: number;
    };
    initialLoading?: boolean;
}

const SubscriptionListTemplate: React.FC<SubscriptionListTemplateProps> = ({
    initialSubscriptions = [],
    initialPagination = { page: 1, pageCount: 0, total: 0 },
    initialLoading = true,
}) => {
    // State management
    const { user } = useAdminStore();
    const [subscriptions, setSubscriptions] = useState<Subscription[]>(initialSubscriptions);
    const [isLoading, setIsLoading] = useState<boolean>(initialLoading);
    const [pagination, setPagination] = useState(initialPagination);
    const [filters, setFilters] = useState<SubscriptionFilters>({
        searchTerm: '',
        active: undefined,
        source: undefined,
        dateFrom: undefined,
        dateTo: undefined,
        sort: 'subscribedAt:desc',
    });

    // State for deactivation confirmation modal
    const [showDeactivateModal, setShowDeactivateModal] = useState(false);
    const [subscriptionToDeactivate, setSubscriptionToDeactivate] = useState<Subscription | null>(null);

    // Permission check
    const hasWritePermission = user?.role === 'admin' || user?.role === 'editor';

    const loadSubscriptions = async () => {
        setIsLoading(true);
        try {
            const response = await getSubscriptions(
                pagination.page,
                PAGE_SIZE,
                filters
            );

            setSubscriptions(response.data);
            setPagination({
                page: response.meta.pagination.page,
                pageCount: response.meta.pagination.pageCount,
                total: response.meta.pagination.total,
            });
        } catch (error) {
            console.error('Failed to load subscriptions:', error);
            toast.error('Không thể tải danh sách đăng ký');
        } finally {
            setIsLoading(false);
        }
    };


    // Load subscriptions based on filters and pagination
    useEffect(() => {
        if (canManageSubscriptions(user)) {
            loadSubscriptions();
        }
    }, [user, filters, pagination.page]);


    const handlePageChange = (page: number) => {
        setPagination({
            ...pagination,
            page,
        });
    };

    const handleFilterChange = (newFilters: SubscriptionFilters) => {
        setFilters(newFilters);
        // Reset to first page when filters change
        setPagination({
            ...pagination,
            page: 1,
        });
    };

    const handleDeactivateClick = (subscription: Subscription) => {
        setSubscriptionToDeactivate(subscription);
        setShowDeactivateModal(true);
    };

    const handleConfirmDeactivate = async () => {
        if (!subscriptionToDeactivate) return;

        try {
            await deactivateSubscription(subscriptionToDeactivate.documentId);
            toast.success('Đã hủy đăng ký thành công');
            setShowDeactivateModal(false);
            loadSubscriptions(); // Reload the list
        } catch (error) {
            console.error('Failed to deactivate subscription:', error);
            toast.error('Không thể hủy đăng ký, vui lòng thử lại sau');
        }
    };

    const handleCancelDeactivate = () => {
        setShowDeactivateModal(false);
        setSubscriptionToDeactivate(null);
    };

    // Define table columns
    const columns = [
        {
            key: 'email',
            header: 'Email',
            renderCell: (item: SubscriptionWithIndex) => (
                <span className="font-medium">{item.email}</span>
            ),
        },
        {
            key: 'status',
            header: 'Trạng thái',
            renderCell: (item: SubscriptionWithIndex) => (
                <span className={`px-2 py-1 rounded-md inline-flex text-xs ${item.active
                    ? 'bg-green-100 text-green-800'
                    : 'bg-red-100 text-red-800'
                    }`}>
                    {item.active ? 'Đang hoạt động' : 'Đã hủy'}
                </span>
            ),
        },
        {
            key: 'source',
            header: 'Nguồn',
            renderCell: (item: SubscriptionWithIndex) => (
                <span>{item.source || '-'}</span>
            ),
        },
        {
            key: 'subscribedAt',
            header: 'Ngày đăng ký',
            renderCell: (item: SubscriptionWithIndex) => (
                <span>{format(new Date(item.subscribedAt), 'dd/MM/yyyy HH:mm')}</span>
            ),
        },
        {
            key: 'actions',
            header: 'Thao tác',
            renderCell: (item: SubscriptionWithIndex) => (
                <div className="flex justify-end space-x-2">
                    {item.active && hasWritePermission && (
                        <Button
                            variant="danger"
                            size="sm"
                            onClick={() => handleDeactivateClick(item as Subscription)}
                        >
                            Hủy đăng ký
                        </Button>
                    )}
                </div>
            ),
            width: '150px',
        },
    ];    // Define CSV export function
    const exportToCSV = async () => {
        setIsLoading(true);
        try {
            // Get all subscriptions (without pagination limit)
            const response = await getSubscriptions(1, 1000, filters);
            const allSubscriptions = response.data;

            // Prepare CSV content
            const headers = ['Email', 'Trạng thái', 'Nguồn', 'Ngày đăng ký', 'Ngày hủy'];
            const rows = allSubscriptions.map(sub => [
                sub.email,
                sub.active ? 'Đang hoạt động' : 'Đã hủy',
                sub.source || '',
                format(new Date(sub.subscribedAt), 'dd/MM/yyyy HH:mm'),
                sub.unsubscribedAt ? format(new Date(sub.unsubscribedAt), 'dd/MM/yyyy HH:mm') : ''
            ]);

            // Combine headers and rows
            const csvContent = [
                headers.join(','),
                ...rows.map(row => row.join(','))
            ].join('\n');

            // Add UTF-8 BOM for Vietnamese character support
            const BOM = '\uFEFF';
            const csvContentWithBOM = BOM + csvContent;

            // Create download link with proper UTF-8 encoding
            const blob = new Blob([csvContentWithBOM], { type: 'text/csv;charset=utf-8;' });
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.setAttribute('href', url);
            link.setAttribute('download', `danh-sach-email-${format(new Date(), 'dd-MM-yyyy')}.csv`);
            link.style.visibility = 'hidden';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);

            toast.success('Xuất danh sách thành công!');
        } catch (error) {
            console.error('Error exporting subscriptions:', error);
            toast.error('Không thể xuất danh sách');
        } finally {
            setIsLoading(false);
        }
    };

    // Define action buttons for the header
    const actionButtons: {
        label: string;
        icon?: React.ReactNode;
        href?: string;
        onClick?: () => void;
        variant?: 'primary' | 'secondary' | 'outline' | 'text' | 'danger';
        loading?: boolean;
        disabled?: boolean;
    }[] = [
            {
                label: 'Xuất CSV',
                onClick: exportToCSV,
                variant: 'outline',
                disabled: isLoading,
            }
        ];

    return (
        <div className="space-y-6">
            <AdminPageHeader
                title="Quản lý đăng ký nhận tin"
                actionButtons={actionButtons}
            />

            <div className="mb-6">
                <AdminSubscriptionFilters
                    filters={filters}
                    onChange={handleFilterChange}
                />
            </div>

            <SubscriptionListComponent
                columns={columns}
                data={subscriptions as SubscriptionWithIndex[]}
                isLoading={isLoading}
                emptyMessage="Không có email đăng ký nào"
                idField="id" pagination={{
                    currentPage: pagination.page,
                    totalPages: pagination.pageCount,
                    onPageChange: handlePageChange,
                }}
            />

            {/* Confirmation Modal */}
            {showDeactivateModal && subscriptionToDeactivate && (
                <ConfirmationModal
                    title="Xác nhận hủy đăng ký"
                    message={`Bạn có chắc chắn muốn hủy đăng ký email "${subscriptionToDeactivate.email}" không?`} confirmLabel="Hủy đăng ký"
                    cancelLabel="Giữ lại"
                    isOpen={showDeactivateModal}
                    onClose={handleCancelDeactivate}
                    onConfirm={handleConfirmDeactivate}
                    variant="danger"
                />
            )}
        </div>
    );
};

export default SubscriptionListTemplate;
