'use client';
import React, { useState, useEffect } from 'react';
import { updateHeaderConfig } from '@/actions/siteConfigActions';
import { toast } from 'react-hot-toast';
import { HeaderConfig, HeaderNavItem } from '@/types/siteConfig';
import { mainNavItems } from '@/config/site';
import Button from '@/components/atoms/Button';
import AdminCard from '@/components/molecules/AdminCard';
import { Switch } from '@/components/atoms/Switch';
import SaveStatusIndicator from '@/components/atoms/SaveStatusIndicator';
import { Save, Plus, Edit, Trash, GripVertical, Navigation, ExternalLink, ShieldOff, AlertCircle } from 'lucide-react';
import {
    DndContext,
    closestCenter,
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors,
    DragEndEvent,
} from '@dnd-kit/core';
import {
    arrayMove,
    SortableContext,
    sortableKeyboardCoordinates,
    useSortable,
    verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import EditHeaderNavItemModal from './EditHeaderNavItemModal';
import EditDefaultTitlesModal from './EditDefaultTitlesModal';

// Sortable Nav Item Component
export const SortableNavItem = ({
    item,
    onEdit,
    onDelete,
    isDefault = false
}: {
    item: HeaderNavItem;
    onEdit: (item: HeaderNavItem) => void;
    onDelete: (itemId: number) => void;
    isDefault?: boolean;
}) => {
    const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
        id: `nav-item-${item.id}`,
        disabled: isDefault
    });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        zIndex: isDragging ? 1000 : 1,
    };

    return (
        <div
            ref={setNodeRef}
            style={style}
            className={`
                bg-white border border-gray-200 rounded-lg p-4 shadow-sm
                transition-all duration-200 ease-in-out
                ${isDragging ? 'shadow-lg scale-105 border-blue-300' : 'hover:shadow-md hover:border-gray-300'}
                ${isDefault ? 'bg-gray-50' : 'hover:bg-gray-50'}
            `}
        >
            <div className="flex items-center gap-3">
                {/* Drag Handle */}
                {!isDefault && (
                    <button
                        {...attributes}
                        {...listeners}
                        className="cursor-grab active:cursor-grabbing p-1 text-gray-400 hover:text-gray-600 transition-colors"
                        aria-label="Kéo để sắp xếp"
                    >
                        <GripVertical size={16} />
                    </button>
                )}

                {/* Nav Item Info */}
                <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-medium text-gray-900 truncate">{item.title}</h4>
                        <div className="flex items-center gap-1">
                            {item.openInNewTab && (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">
                                    <ExternalLink size={10} />
                                    Tab mới
                                </span>
                            )}
                            {item.noFollow && (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium bg-gray-100 text-gray-700 rounded-full">
                                    <ShieldOff size={10} />
                                    NoFollow
                                </span>
                            )}
                            {isDefault && (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium bg-green-100 text-green-800 rounded-full">
                                    <AlertCircle size={10} />
                                    Mặc định
                                </span>
                            )}
                        </div>
                    </div>
                    <p className="text-sm text-gray-600 truncate">{item.href}</p>
                </div>                {/* Action Buttons */}
                <div className="flex items-center gap-1">
                    {!isDefault && (
                        <Button
                            variant="text"
                            size="sm"
                            onClick={() => onEdit(item)}
                            className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                        >
                            <Edit size={14} />
                        </Button>
                    )}                    {!isDefault && (
                        <Button
                            variant="danger"
                            size="sm"
                            onClick={() => onDelete(item.id)}
                            className="text-red-600 hover:text-red-700 hover:bg-red-50"
                        >
                            <Trash size={14} />
                        </Button>
                    )}
                </div>
            </div>
        </div>
    );
};

interface HeaderConfigTabProps {
    initialData: HeaderConfig;
    onUpdateSuccess: (updatedConfig: HeaderConfig) => void;
}

const HeaderConfigTab: React.FC<HeaderConfigTabProps> = ({
    initialData,
    onUpdateSuccess
}) => {
    const [headerConfig, setHeaderConfig] = useState<HeaderConfig>(initialData);
    const [isSaving, setSaving] = useState(false);
    const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'success' | 'error'>('idle');
    const [hasChanges, setHasChanges] = useState(false);
    const [isNavItemModalOpen, setIsNavItemModalOpen] = useState(false);
    const [editingNavItem, setEditingNavItem] = useState<HeaderNavItem | null>(null);
    const [isEditDefaultTitlesModalOpen, setIsEditDefaultTitlesModalOpen] = useState(false);

    const sensors = useSensors(
        useSensor(PointerSensor),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    );

    // Update local state when props change
    useEffect(() => {
        setHeaderConfig(initialData);
        setHasChanges(false);
    }, [initialData]);    // Convert mainNavItems to HeaderNavItem format for display
    const defaultNavItems: HeaderNavItem[] = React.useMemo(() => {
        return mainNavItems.map((item, index) => ({
            id: -(index + 1), // Negative IDs for default items
            title: headerConfig.defaultItemTitles?.[item.href] || item.title, // Use custom title if available
            href: item.href,
            type: item.type || 'internal',
            order: index,
            isDefault: true
        }));
    }, [headerConfig.defaultItemTitles]);

    const handleSave = async () => {
        try {
            setSaving(true);
            setSaveStatus('saving');

            const response = await updateHeaderConfig(headerConfig);

            if (response?.data) {
                const updatedHeaderConfig = response.data.headerConfig || headerConfig;
                setHeaderConfig(updatedHeaderConfig);
                onUpdateSuccess(updatedHeaderConfig);
                setHasChanges(false);
                setSaveStatus('success');
                toast.success('Cấu hình header đã được lưu thành công');
            }
        } catch (error) {
            console.error('Error saving header config:', error);
            setSaveStatus('error');
            toast.error('Có lỗi xảy ra khi lưu cấu hình header');
        } finally {
            setSaving(false);
        }
    };

    const handleDragEnd = (event: DragEndEvent) => {
        const { active, over } = event;

        if (!over || active.id === over.id) return;

        // Only allow reordering custom nav items
        const customItems = headerConfig.customNavItems;
        const activeIndex = customItems.findIndex(item => `nav-item-${item.id}` === active.id);
        const overIndex = customItems.findIndex(item => `nav-item-${item.id}` === over.id);

        if (activeIndex !== -1 && overIndex !== -1) {
            const reorderedItems = arrayMove(customItems, activeIndex, overIndex);

            // Update orders
            const updatedItems = reorderedItems.map((item, index) => ({
                ...item,
                order: index
            }));

            const updatedConfig = {
                ...headerConfig,
                customNavItems: updatedItems
            };

            setHeaderConfig(updatedConfig);
            setHasChanges(true);
        }
    };

    const handleAddNavItem = () => {
        setEditingNavItem(null);
        setIsNavItemModalOpen(true);
    };

    const handleEditNavItem = (item: HeaderNavItem) => {
        setEditingNavItem(item);
        setIsNavItemModalOpen(true);
    };

    const handleDeleteNavItem = (itemId: number) => {
        if (window.confirm('Bạn có chắc chắn muốn xóa mục menu này?')) {
            const updatedItems = headerConfig.customNavItems.filter(item => item.id !== itemId);
            const updatedConfig = {
                ...headerConfig,
                customNavItems: updatedItems
            };
            setHeaderConfig(updatedConfig);
            setHasChanges(true);
        }
    };

    const handleSaveNavItem = (itemData: Omit<HeaderNavItem, 'id' | 'order'>) => {
        let updatedItems: HeaderNavItem[];

        if (editingNavItem) {
            // Update existing item
            updatedItems = headerConfig.customNavItems.map(item =>
                item.id === editingNavItem.id
                    ? { ...item, ...itemData }
                    : item
            );
        } else {
            // Add new item
            const newId = Math.max(0, ...headerConfig.customNavItems.map(item => item.id)) + 1;
            const newOrder = headerConfig.customNavItems.length;

            const newItem: HeaderNavItem = {
                id: newId,
                order: newOrder,
                isDefault: false,
                ...itemData
            };

            updatedItems = [...headerConfig.customNavItems, newItem];
        }

        const updatedConfig = {
            ...headerConfig,
            customNavItems: updatedItems
        };

        setHeaderConfig(updatedConfig);
        setHasChanges(true);
        setIsNavItemModalOpen(false);
        setEditingNavItem(null);
    };

    const handleToggleDefaultItems = (checked: boolean) => {
        const updatedConfig = {
            ...headerConfig,
            showDefaultItems: checked
        };
        setHeaderConfig(updatedConfig);
        setHasChanges(true);
    }; const handleSaveDefaultTitles = (customTitles: { [href: string]: string }) => {
        console.log('Saving default titles:', customTitles);
        const updatedConfig = {
            ...headerConfig,
            defaultItemTitles: customTitles
        };
        console.log('Updated config:', updatedConfig);
        setHeaderConfig(updatedConfig);
        setHasChanges(true);
        setIsEditDefaultTitlesModalOpen(false);
    };

    return (<div className="space-y-6">
        <AdminCard
            title="Cấu hình Menu Đầu Trang"
            description="Quản lý menu navigation trong header của website"
            className="mb-6"
        >                <div className="flex items-center justify-between mb-6">                    <Button
            variant="outline"
            onClick={() => setIsEditDefaultTitlesModalOpen(true)}
            className="flex items-center"
        >
            <Edit size={16} className="mr-2" /> Chỉnh sửa tiêu đề menu mặc định
        </Button>

                <div className="flex items-center space-x-3">
                    <SaveStatusIndicator status={saveStatus} />
                    <Button
                        variant="primary"
                        onClick={handleSave}
                        disabled={!hasChanges || isSaving}
                        className="flex items-center"
                    >
                        <Save size={16} className="mr-2" />
                        {isSaving ? 'Đang lưu...' : 'Lưu cấu hình'}
                    </Button>
                </div>
            </div>

            <div className="space-y-6">
                {/* Show Default Items Toggle */}
                <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                    <div>
                        <h3 className="font-medium text-gray-900">Hiển thị menu mặc định</h3>
                        <p className="text-sm text-gray-600">
                            Các mục menu được định nghĩa trong cấu hình trang web
                        </p>
                    </div>
                    <Switch
                        id="show-default-items"
                        checked={headerConfig.showDefaultItems}
                        onCheckedChange={handleToggleDefaultItems}
                        label=""
                    />
                </div>

                {/* Navigation Items */}
                <div>
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-medium text-gray-900">Menu Items</h3>
                        <Button
                            variant="primary"
                            size="sm"
                            onClick={handleAddNavItem}
                            className="flex items-center gap-2"
                        >
                            <Plus size={16} />
                            Thêm mục menu
                        </Button>
                    </div>

                    <DndContext
                        sensors={sensors}
                        collisionDetection={closestCenter}
                        onDragEnd={handleDragEnd}
                    >
                        <div className="space-y-3">
                            {/* Default Items (read-only) */}
                            {headerConfig.showDefaultItems && defaultNavItems.map((item) => (
                                <SortableNavItem
                                    key={`default-${item.id}`}
                                    item={item}
                                    onEdit={handleEditNavItem}
                                    onDelete={handleDeleteNavItem}
                                    isDefault={true}
                                />
                            ))}

                            {/* Custom Items (sortable) */}
                            <SortableContext
                                items={headerConfig.customNavItems.map(item => `nav-item-${item.id}`)}
                                strategy={verticalListSortingStrategy}
                            >
                                {headerConfig.customNavItems
                                    .sort((a, b) => a.order - b.order)
                                    .map((item) => (
                                        <SortableNavItem
                                            key={`custom-${item.id}`}
                                            item={item}
                                            onEdit={handleEditNavItem}
                                            onDelete={handleDeleteNavItem}
                                            isDefault={false}
                                        />
                                    ))
                                }
                            </SortableContext>
                        </div>
                    </DndContext>
                    {headerConfig.customNavItems.length === 0 && (
                        <div className="text-center py-8 text-gray-500">
                            <Navigation className="mx-auto h-12 w-12 text-gray-300 mb-4" />
                            <p>Chưa có mục menu tùy chỉnh nào</p>
                            <p className="text-sm">Nhấn &quot;Thêm mục menu&quot; để bắt đầu</p>
                        </div>
                    )}
                </div>
            </div>
        </AdminCard>{/* Edit Nav Item Modal */}
        {isNavItemModalOpen && (
            <EditHeaderNavItemModal
                isOpen={isNavItemModalOpen}
                onClose={() => {
                    setIsNavItemModalOpen(false);
                    setEditingNavItem(null);
                }}
                onSave={handleSaveNavItem}
                initialData={editingNavItem}
            />
        )}            {/* Edit Default Titles Modal */}
        {isEditDefaultTitlesModalOpen && (
            <EditDefaultTitlesModal
                isOpen={isEditDefaultTitlesModalOpen}
                onClose={() => setIsEditDefaultTitlesModalOpen(false)}
                onSave={handleSaveDefaultTitles}
                currentTitles={headerConfig.defaultItemTitles}
            />
        )}
    </div>
    );
};

export default HeaderConfigTab;
