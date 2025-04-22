'use client';
import React, { useMemo } from 'react';
import { Edit, Trash2, Eye } from 'lucide-react';
import { PlusIcon, CalendarIcon, TagIcon } from '@heroicons/react/24/outline';
import AdminListTemplate from '@/components/templates/AdminListTemplate';
import Button from '@/components/atoms/Button';

// Define Promotion interface
interface Promotion {
    id: string;
    title: string;
    description: string;
    discountPercent?: number | null;
    discountAmount?: number | null;
    code: string;
    startDate: string;
    endDate: string;
    applicableFor: string[];
    minOrderValue: number;
    maxDiscount: number;
    isActive: boolean;
    createdAt: string;
    status?: string;
}

// Mock promotions data
const mockPromotionsData: Promotion[] = [
    {
        id: 'promo-001',
        title: 'Ưu đãi mùa hè 2025',
        description: 'Giảm giá lên đến 30% cho các tour biển và resort',
        discountPercent: 30,
        code: 'SUMMER2025',
        startDate: '2025-05-01',
        endDate: '2025-07-31',
        applicableFor: ['tour', 'hotel'],
        minOrderValue: 5000000,
        maxDiscount: 2000000,
        isActive: true,
        createdAt: '2025-04-01T00:00:00Z',
    },
    {
        id: 'promo-002',
        title: 'Flash Sale Tháng 5',
        description: 'Giảm ngay 500.000 VND cho đơn hàng từ 3.000.000 VND',
        discountPercent: null,
        discountAmount: 500000,
        code: 'FLASH05',
        startDate: '2025-05-10',
        endDate: '2025-05-20',
        applicableFor: ['tour', 'hotel', 'flight'],
        minOrderValue: 3000000,
        maxDiscount: 500000,
        isActive: true,
        createdAt: '2025-04-15T00:00:00Z',
    },
    {
        id: 'promo-003',
        title: 'Ưu đãi khách hàng thân thiết',
        description: 'Giảm 15% cho khách hàng đã đặt trên 3 tour',
        discountPercent: 15,
        code: 'LOYAL15',
        startDate: '2025-01-01',
        endDate: '2025-12-31',
        applicableFor: ['tour'],
        minOrderValue: 1000000,
        maxDiscount: 1000000,
        isActive: true,
        createdAt: '2025-01-01T00:00:00Z',
    },
    {
        id: 'promo-004',
        title: 'Combo Nghỉ dưỡng',
        description: 'Giảm 20% khi đặt cả khách sạn và tour',
        discountPercent: 20,
        code: 'COMBO20',
        startDate: '2025-06-01',
        endDate: '2025-08-31',
        applicableFor: ['tour', 'hotel'],
        minOrderValue: 10000000,
        maxDiscount: 3000000,
        isActive: false,
        createdAt: '2025-03-15T00:00:00Z',
    }
];

function PromotionListTemplate() {
    // Format date as DD/MM/YYYY
    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('vi-VN');
    };

    // Get promotion status
    const getPromotionStatus = (promotion: Promotion) => {
        const now = new Date();
        const startDate = new Date(promotion.startDate);
        const endDate = new Date(promotion.endDate);

        if (!promotion.isActive) return 'inactive';
        if (now < startDate) return 'upcoming';
        if (now > endDate) return 'expired';
        return 'active';
    };

    // Get status badge
    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'active':
                return (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        Đang áp dụng
                    </span>
                );
            case 'upcoming':
                return (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                        Sắp diễn ra
                    </span>
                );
            case 'expired':
                return (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                        Đã kết thúc
                    </span>
                );
            case 'inactive':
                return (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                        Đã tạm dừng
                    </span>
                );
            default:
                return null;
        }
    };

    // Handle promotion deletion
    const handleDeletePromotion = (promoId: string) => {
        if (confirm('Bạn có chắc chắn muốn xóa khuyến mãi này?')) {
            // Here would be the API call to delete
            alert('Chức năng này sẽ được thêm sau!');
            console.log('Delete promotion id: ', promoId);
        }
    };

    // Prepare data with computed status field
    const promotionsWithStatus = useMemo(() => {
        return mockPromotionsData.map(promotion => ({
            ...promotion,
            status: getPromotionStatus(promotion)
        }));
    }, []);

    return (
        <AdminListTemplate
            title="Quản lý khuyến mãi"
            headerActions={[
                {
                    label: 'Thêm khuyến mãi',
                    icon: <PlusIcon className="h-5 w-5" />,
                    href: '/admin/promotions/create',
                    variant: 'primary'
                }
            ]}
            filterOptions={[
                {
                    id: "search",
                    name: "search",
                    label: "Tìm kiếm",
                    type: "search",
                    placeholder: "Tìm kiếm theo tên, mã code..."
                },
                {
                    id: "status",
                    name: "status",
                    label: "Trạng thái",
                    type: "select",
                    options: [
                        { value: 'all', label: 'Tất cả' },
                        { value: 'active', label: 'Đang áp dụng' },
                        { value: 'upcoming', label: 'Sắp diễn ra' },
                        { value: 'expired', label: 'Đã kết thúc' },
                        { value: 'inactive', label: 'Đã tạm dừng' }
                    ],
                    defaultValue: 'all'
                },
                {
                    id: "applicableFor",
                    name: "applicableFor",
                    label: "Áp dụng cho",
                    type: "select",
                    options: [
                        { value: 'all', label: 'Tất cả' },
                        { value: 'tour', label: 'Tour du lịch' },
                        { value: 'hotel', label: 'Khách sạn' },
                        { value: 'flight', label: 'Vé máy bay' }
                    ],
                    defaultValue: 'all'
                }
            ]}
            sortOptions={[
                { value: 'createdAt-desc', label: 'Mới nhất' },
                { value: 'createdAt-asc', label: 'Cũ nhất' },
                { value: 'value-desc', label: 'Giá trị giảm' }
            ]}
            defaultSortOption="createdAt-desc"
            columns={[
                {
                    key: "title",
                    header: "Tên khuyến mãi",
                    renderCell: (promotion) => (
                        <>
                            <div className="text-sm font-medium text-gray-900">{promotion.title}</div>
                            <div className="text-xs text-gray-500">{promotion.description.substring(0, 50)}...</div>
                        </>
                    )
                },
                {
                    key: "code",
                    header: "Mã code",
                    renderCell: (promotion) => (
                        <div className="inline-flex items-center px-2.5 py-1 rounded text-xs font-medium bg-gray-100 text-gray-800">
                            <TagIcon className="h-3 w-3 mr-1" />
                            {promotion.code}
                        </div>
                    )
                },
                {
                    key: "discount",
                    header: "Mức giảm",
                    renderCell: (promotion) => (
                        <>
                            <div className="text-sm text-gray-900">
                                {promotion.discountPercent
                                    ? `${promotion.discountPercent}%`
                                    : new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(promotion.discountAmount || 0)
                                }
                            </div>
                            {promotion.minOrderValue && (
                                <div className="text-xs text-gray-500">
                                    Đơn tối thiểu: {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(promotion.minOrderValue)}
                                </div>
                            )}
                        </>
                    )
                },
                {
                    key: "date",
                    header: "Thời gian",
                    renderCell: (promotion) => (
                        <div className="text-sm text-gray-900 flex items-center">
                            <CalendarIcon className="h-3 w-3 mr-1 text-gray-400" />
                            {formatDate(promotion.startDate)} - {formatDate(promotion.endDate)}
                        </div>
                    )
                },
                {
                    key: "status",
                    header: "Trạng thái",
                    renderCell: (promotion) => getStatusBadge(promotion.status || getPromotionStatus(promotion))
                },
                {
                    key: "actions",
                    header: "Thao tác",
                    renderCell: (promotion) => (
                        <div className="flex justify-end space-x-2">
                            <Button
                                variant="outline"
                                className="p-1 rounded-full text-blue-600 hover:bg-blue-50"
                                href={`/admin/promotions/edit/${promotion.id}`}
                            >
                                <Edit size={18} />
                            </Button>
                            <Button
                                variant="outline"
                                className="p-1 rounded-full text-green-600 hover:bg-green-50"
                                href={`/admin/promotions/view/${promotion.id}`}
                            >
                                <Eye size={18} />
                            </Button>
                            <Button
                                variant="outline"
                                className="p-1 rounded-full text-red-600 hover:bg-red-50"
                                onClick={() => handleDeletePromotion(promotion.id)}
                            >
                                <Trash2 size={18} />
                            </Button>
                        </div>
                    )
                }
            ]}
            data={promotionsWithStatus}
            emptyMessage="Không tìm thấy khuyến mãi nào phù hợp"
            idField="id"
        />
    );
}

export default PromotionListTemplate;
