'use client';
import React, { useState, useEffect } from 'react';
import { updateSiteConfig } from '@/actions/siteConfigActions';
import { toast } from 'react-hot-toast';
import { FooterConfig, FooterColumn, FooterLink } from '@/types/siteConfig';
import Button from '@/components/atoms/Button';
import AdminCard from '@/components/molecules/AdminCard';
import { Cog, Save, Plus, Edit, Trash, GripVertical } from 'lucide-react';
import SaveStatusIndicator from '@/components/atoms/SaveStatusIndicator';
import EditFooterColumnModal from './EditFooterColumnModal';
import EditFooterLinkModal from './EditFooterLinkModal';
import EditFooterInfoModal from './EditFooterInfoModal';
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

// Sortable Column Component
export const SortableColumn = ({
    column,
    onEdit,
    onDelete,
    onAddLink,
    onEditLink,
    onDeleteLink
}: {
    column: FooterColumn;
    onEdit: (column: FooterColumn) => void;
    onDelete: (columnId: number) => void;
    onAddLink: (columnId: number) => void;
    onEditLink: (columnId: number, link: FooterLink) => void;
    onDeleteLink: (columnId: number, linkId: number) => void;
}) => {
    const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: `column-${column.id}` });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
    };

    return (
        <div
            ref={setNodeRef}
            style={style}
            className="bg-white rounded-lg shadow-md border border-gray-200 p-4 mb-4"
        >
            <div className="flex items-center justify-between mb-4">                <div className="flex items-center">
                <button {...attributes} {...listeners} className="p-1 text-gray-400 cursor-grab active:cursor-grabbing mr-2" aria-label="Kéo để thay đổi thứ tự">
                    <GripVertical size={20} />
                </button>
                <h3 className="text-lg font-semibold">{column.title}</h3>
            </div>
                <div className="flex space-x-2">
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onEdit(column)}
                    >
                        <Edit size={16} className="mr-1" /> Sửa
                    </Button>
                    <Button
                        variant="danger"
                        size="sm"
                        onClick={() => onDelete(column.id)}
                    >
                        <Trash size={16} className="mr-1" /> Xóa
                    </Button>
                </div>
            </div>

            <div className="mt-4">
                <h4 className="text-md font-medium mb-2">Liên kết trong cột</h4>

                {column.links.length > 0 ? (
                    <SortableLinks
                        columnId={column.id}
                        links={column.links}
                        onEditLink={onEditLink}
                        onDeleteLink={onDeleteLink}
                    />
                ) : (
                    <p className="text-gray-500 text-sm italic">Chưa có liên kết nào</p>
                )}

                <Button
                    variant="outline"
                    size="sm"
                    className="mt-3"
                    onClick={() => onAddLink(column.id)}
                >
                    <Plus size={16} className="mr-1" /> Thêm liên kết
                </Button>
            </div>
        </div>
    );
};

// Sortable Links Component
const SortableLinks = ({
    columnId,
    links,
    onEditLink,
    onDeleteLink
}: {
    columnId: number;
    links: FooterLink[];
    onEditLink: (columnId: number, link: FooterLink) => void;
    onDeleteLink: (columnId: number, linkId: number) => void;
}) => {
    // Create sensors for drag and drop
    const sensors = useSensors(
        useSensor(PointerSensor, {
            activationConstraint: {
                distance: 5, // Minimum drag distance before activating
            }
        }),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    );

    // Local state to manage links within this column
    const [localLinks, setLocalLinks] = useState<FooterLink[]>(links);

    // Update local state when props change
    useEffect(() => {
        setLocalLinks([...links].sort((a, b) => a.order - b.order));
    }, [links]);

    // Handle link drag end within a column
    const handleLinkDragEnd = (event: DragEndEvent) => {
        const { active, over } = event;

        if (!over) return;

        if (active.id !== over.id) {
            const activeId = String(active.id).replace('link-', '');
            const overId = String(over.id).replace('link-', '');

            // Find link indexes
            const oldIndex = localLinks.findIndex((link) => link.id === Number(activeId));
            const newIndex = localLinks.findIndex((link) => link.id === Number(overId));

            if (oldIndex !== -1 && newIndex !== -1) {
                // Reorder links locally
                const newLinks = arrayMove(localLinks, oldIndex, newIndex);

                // Update order values
                const updatedLinks = newLinks.map((link, idx) => ({
                    ...link,
                    order: idx + 1
                }));

                // Update local state
                setLocalLinks(updatedLinks);

                // Dispatch custom event to notify parent component
                const customEvent = new CustomEvent('linkOrderChanged', {
                    detail: {
                        columnId,
                        links: updatedLinks
                    }
                });
                document.dispatchEvent(customEvent);

                // Show feedback
                toast.success('Thứ tự liên kết đã được cập nhật', { duration: 1500 });
            }
        }
    };

    return (
        <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={handleLinkDragEnd}
        >
            <SortableContext
                items={localLinks.map(link => `link-${link.id}`)}
                strategy={verticalListSortingStrategy}
            >
                <div className="space-y-2">
                    {localLinks.map((link) => (
                        <SortableLink
                            key={link.id}
                            columnId={columnId}
                            link={link}
                            onEdit={onEditLink}
                            onDelete={onDeleteLink}
                        />
                    ))}
                </div>
            </SortableContext>
        </DndContext>
    );
};

// Sortable Link Component
const SortableLink = ({
    columnId,
    link,
    onEdit,
    onDelete
}: {
    columnId: number;
    link: FooterLink;
    onEdit: (columnId: number, link: FooterLink) => void;
    onDelete: (columnId: number, linkId: number) => void;
}) => {
    const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: `link-${link.id}` });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        zIndex: isDragging ? 10 : 1,
    };

    // Extract URL display information for UI
    const displayUrl = link.url.includes('?') ? link.url.split('?')[0] : link.url;
    const hasLinkOptions = link.url.includes('?');

    return (
        <div
            ref={setNodeRef}
            style={style}
            className={`flex items-center justify-between bg-gray-50 p-2 rounded border ${isDragging ? 'border-blue-400 shadow-md' : 'border-gray-200'}`}
        >
            <div className="flex items-center">
                <button
                    {...attributes}
                    {...listeners}
                    className="p-1 text-gray-400 cursor-grab active:cursor-grabbing mr-2"
                    aria-label="Kéo để thay đổi thứ tự"
                >
                    <GripVertical size={16} />
                </button>                <div className="min-w-0 flex-1">
                    <span className="font-medium block text-sm truncate">{link.label}</span>
                    <span className="text-xs text-gray-500 flex items-center">
                        <span className="truncate">{displayUrl}</span>
                        {hasLinkOptions && (
                            <span className="ml-1 inline-flex items-center px-1.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                Tùy chọn
                            </span>
                        )}
                    </span>
                </div>
            </div>
            <div className="flex space-x-1">
                <Button
                    variant="text"
                    size="sm"
                    onClick={() => onEdit(columnId, link)}
                    aria-label="Chỉnh sửa liên kết"
                >
                    <Edit size={14} />
                </Button>
                <Button
                    variant="danger"
                    size="sm"
                    onClick={() => onDelete(columnId, link.id)}
                    aria-label="Xóa liên kết"
                >
                    <Trash size={14} />
                </Button>
            </div>
        </div>
    );
};

interface FooterConfigTabProps {
    initialData?: FooterConfig;
    onUpdateSuccess: (footerConfig: FooterConfig) => void;
}

const FooterConfigTab: React.FC<FooterConfigTabProps> = ({
    initialData,
    onUpdateSuccess
}) => {
    const [isSaving, setIsSaving] = useState(false);
    const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'success' | 'error'>('idle');

    // Default footer config if none is provided
    const defaultFooterConfig: FooterConfig = {
        description: 'Việt Nam Tickets là đơn vị hàng đầu trong lĩnh vực đặt vé máy bay, tour du lịch, khách sạn trong và ngoài nước.',
        companyName: 'CÔNG TY CỔ PHẦN VIỆT NAM TICKETS',
        columns: [],
        showPaymentPartners: true,
        showSocialIcons: true
    };

    // Modals state
    const [showColumnModal, setShowColumnModal] = useState(false);
    const [showLinkModal, setShowLinkModal] = useState(false);
    const [showInfoModal, setShowInfoModal] = useState(false);
    const [currentColumnEdit, setCurrentColumnEdit] = useState<FooterColumn | undefined>();
    const [currentLinkEdit, setCurrentLinkEdit] = useState<FooterLink | undefined>();
    const [currentColumnForLink, setCurrentColumnForLink] = useState<number | null>(null);

    // Local state for footer config
    const [footerConfig, setFooterConfig] = useState<FooterConfig>(initialData || defaultFooterConfig);

    // Set up sensors for drag and drop
    const sensors = useSensors(
        useSensor(PointerSensor),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    );

    // Update local state when props change
    useEffect(() => {
        if (initialData) {
            setFooterConfig(initialData);
        }
    }, [initialData]);

    // Listen for link order changed events from SortableLinks components
    useEffect(() => {
        const handleLinkOrderChanged = (event: CustomEvent<{ columnId: number, links: FooterLink[] }>) => {
            const { columnId, links } = event.detail;

            // Find the column and update its links
            const newColumns = [...footerConfig.columns];
            const columnIndex = newColumns.findIndex(col => col.id === columnId);

            if (columnIndex !== -1) {
                newColumns[columnIndex] = {
                    ...newColumns[columnIndex],
                    links: links
                };

                setFooterConfig({
                    ...footerConfig,
                    columns: newColumns
                });
            }
        };

        // Add event listener
        document.addEventListener('linkOrderChanged', handleLinkOrderChanged as EventListener);

        // Clean up
        return () => {
            document.removeEventListener('linkOrderChanged', handleLinkOrderChanged as EventListener);
        };
    }, [footerConfig]);

    // Handle saving footer configuration
    const handleSave = async () => {
        try {
            setIsSaving(true);
            setSaveStatus('saving');

            // Update order properties to match the actual order
            const updatedColumns = footerConfig.columns.map((column, index) => ({
                ...column,
                order: index + 1,
                links: column.links.map((link, linkIndex) => ({
                    ...link,
                    order: linkIndex + 1
                }))
            }));

            const updatedFooterConfig = {
                ...footerConfig,
                columns: updatedColumns
            };

            // Prepare data for API request
            const dataToUpdate = {
                footerConfig: updatedFooterConfig
            };      // Call API to update site config
            const response = await updateSiteConfig(dataToUpdate);

            // Check for error in response
            if ('error' in response) {
                throw new Error(String(response.error));
            }

            setFooterConfig(updatedFooterConfig);
            onUpdateSuccess(updatedFooterConfig);

            setSaveStatus('success');
            toast.success('Cấu hình footer đã được lưu thành công');
        } catch (error) {
            console.error('Error saving footer config:', error);
            setSaveStatus('error');
            toast.error('Có lỗi xảy ra khi lưu cấu hình footer');
        } finally {
            setIsSaving(false);

            // Reset status after a delay
            setTimeout(() => {
                setSaveStatus('idle');
            }, 3000);
        }
    };    // Handle column drag end
    const handleColumnDragEnd = (event: DragEndEvent) => {
        const { active, over } = event;

        if (!over) return;

        if (active.id !== over.id) {
            const activeId = String(active.id).replace('column-', '');
            const overId = String(over.id).replace('column-', '');

            // Find indexes
            const oldIndex = footerConfig.columns.findIndex((col) => col.id === Number(activeId));
            const newIndex = footerConfig.columns.findIndex((col) => col.id === Number(overId));

            if (oldIndex !== -1 && newIndex !== -1) {
                // Update columns array
                const newColumns = arrayMove(footerConfig.columns, oldIndex, newIndex);

                // Update the order immediately to reflect new positions
                const updatedColumns = newColumns.map((column, index) => ({
                    ...column,
                    order: index + 1
                }));

                // Update footer config
                setFooterConfig({
                    ...footerConfig,
                    columns: updatedColumns
                });

                // Show feedback
                toast.success('Thứ tự cột đã được cập nhật', { duration: 1500 });
            }
        }
    };

    // Handle adding a new column
    const handleAddColumn = () => {
        setCurrentColumnEdit(undefined);
        setShowColumnModal(true);
    };

    // Handle editing a column
    const handleEditColumn = (column: FooterColumn) => {
        setCurrentColumnEdit(column);
        setShowColumnModal(true);
    };    // Handle deleting a column
    const handleDeleteColumn = (columnId: number) => {
        if (confirm('Bạn có chắc chắn muốn xóa cột này không?')) {
            // First filter out the deleted column
            const filteredColumns = footerConfig.columns.filter((col) => col.id !== columnId);

            // Then update the order of all remaining columns
            const updatedColumns = filteredColumns.map((column, index) => ({
                ...column,
                order: index + 1
            }));

            setFooterConfig({
                ...footerConfig,
                columns: updatedColumns
            });

            toast.success('Đã xóa cột thành công');
        }
    };// Handle saving a column (add or edit)
    const handleSaveColumn = (column: FooterColumn) => {
        const newColumns = [...footerConfig.columns];

        if (currentColumnEdit) {
            // Edit existing column
            const index = newColumns.findIndex((col) => col.id === column.id);
            if (index !== -1) {
                newColumns[index] = {
                    ...newColumns[index],
                    title: column.title,
                };
            }
        } else {
            // Add new column
            const newId = newColumns.length > 0
                ? Math.max(...newColumns.map((col) => col.id)) + 1
                : 1;

            newColumns.push({
                id: newId,
                title: column.title,
                order: newColumns.length + 1,
                links: []
            });
        }

        // Update order for all columns to ensure consistency
        const updatedColumns = newColumns.map((col, index) => ({
            ...col,
            order: index + 1
        }));

        setFooterConfig({
            ...footerConfig,
            columns: updatedColumns
        });

        setShowColumnModal(false);
        toast.success(`Đã ${currentColumnEdit ? 'cập nhật' : 'thêm'} cột thành công`);
    };

    // Handle adding a new link to a column
    const handleAddLink = (columnId: number) => {
        setCurrentColumnForLink(columnId);
        setCurrentLinkEdit(undefined);
        setShowLinkModal(true);
    };

    // Handle editing a link
    const handleEditLink = (columnId: number, link: FooterLink) => {
        setCurrentColumnForLink(columnId);
        setCurrentLinkEdit(link);
        setShowLinkModal(true);
    };    // Handle deleting a link
    const handleDeleteLink = (columnId: number, linkId: number) => {
        if (confirm('Bạn có chắc chắn muốn xóa liên kết này không?')) {
            const newColumns = [...footerConfig.columns];
            const columnIndex = newColumns.findIndex((col) => col.id === columnId);

            if (columnIndex !== -1) {
                // First filter out the deleted link
                const filteredLinks = newColumns[columnIndex].links.filter((link) => link.id !== linkId);

                // Then update the order of all remaining links
                const updatedLinks = filteredLinks.map((link, index) => ({
                    ...link,
                    order: index + 1
                }));

                newColumns[columnIndex] = {
                    ...newColumns[columnIndex],
                    links: updatedLinks
                };

                setFooterConfig({
                    ...footerConfig,
                    columns: newColumns
                });

                toast.success('Đã xóa liên kết thành công');
            }
        }
    };// Handle saving a link (add or edit)
    const handleSaveLink = (link: FooterLink) => {
        if (currentColumnForLink === null) return;

        const newColumns = [...footerConfig.columns];
        const columnIndex = newColumns.findIndex((col) => col.id === currentColumnForLink);

        if (columnIndex !== -1) {
            const column = newColumns[columnIndex];
            const linksCopy = [...column.links];

            if (currentLinkEdit) {
                // Edit existing link
                const linkIndex = linksCopy.findIndex((l) => l.id === link.id);
                if (linkIndex !== -1) {
                    linksCopy[linkIndex] = link;
                }
            } else {
                // Add new link
                const newId = linksCopy.length > 0
                    ? Math.max(...linksCopy.map((l) => l.id)) + 1
                    : 1;

                linksCopy.push({
                    ...link,
                    id: newId,
                    order: linksCopy.length + 1
                });
            }

            // Update order for all links in this column to ensure consistency
            const updatedLinks = linksCopy.map((l, idx) => ({
                ...l,
                order: idx + 1
            }));

            newColumns[columnIndex] = {
                ...column,
                links: updatedLinks
            };

            setFooterConfig({
                ...footerConfig,
                columns: newColumns
            });

            setShowLinkModal(false);
            toast.success(`Đã ${currentLinkEdit ? 'cập nhật' : 'thêm'} liên kết thành công`);
        }
    };

    // Handle editing footer general info
    const handleEditInfo = () => {
        setShowInfoModal(true);
    };

    // Handle saving footer general info
    const handleSaveInfo = (info: { companyName: string; description: string; showPaymentPartners: boolean; showSocialIcons: boolean }) => {
        setFooterConfig({
            ...footerConfig,
            ...info
        });

        setShowInfoModal(false);
        toast.success('Đã cập nhật thông tin footer thành công');
    };

    return (
        <div className="space-y-6">
            <AdminCard
                title="Cấu hình Footer"
                description="Quản lý nội dung và hiển thị ở footer của trang web."
                className="mb-6"
            >
                <div className="flex items-center justify-between mb-6">
                    <Button
                        variant="outline"
                        onClick={handleEditInfo}
                        className="flex items-center"
                    >
                        <Cog size={16} className="mr-2" /> Thông tin chung
                    </Button>

                    <div className="flex items-center space-x-3">
                        <SaveStatusIndicator status={saveStatus} />
                        <Button
                            variant="primary"
                            onClick={handleSave}
                            disabled={isSaving}
                            className="flex items-center"
                        >
                            <Save size={16} className="mr-2" /> Lưu cấu hình
                        </Button>
                    </div>
                </div>

                <div className="mb-6">
                    <h3 className="text-lg font-medium mb-2">Thông tin chung</h3>
                    <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <strong className="text-sm text-gray-700 block mb-1">Tên công ty:</strong>
                                <p className="text-sm">{footerConfig.companyName || 'Chưa cấu hình'}</p>
                            </div>
                            <div>
                                <strong className="text-sm text-gray-700 block mb-1">Hiển thị:</strong>
                                <p className="text-sm">
                                    {footerConfig.showPaymentPartners ? '✓' : '✗'} Đối tác thanh toán
                                    <br />
                                    {footerConfig.showSocialIcons ? '✓' : '✗'} Biểu tượng mạng xã hội
                                </p>
                            </div>
                        </div>
                        <div className="mt-3">
                            <strong className="text-sm text-gray-700 block mb-1">Mô tả:</strong>
                            <p className="text-sm">{footerConfig.description || 'Chưa cấu hình'}</p>
                        </div>
                    </div>
                </div>

                <div className="mb-6">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-medium">Cột Footer</h3>
                        <Button
                            variant="outline"
                            onClick={handleAddColumn}
                            className="flex items-center"
                        >
                            <Plus size={16} className="mr-1" /> Thêm cột
                        </Button>
                    </div>

                    {footerConfig.columns.length > 0 ? (
                        <DndContext
                            sensors={sensors}
                            collisionDetection={closestCenter}
                            onDragEnd={handleColumnDragEnd}
                        >
                            <SortableContext
                                items={footerConfig.columns.map(col => `column-${col.id}`)}
                                strategy={verticalListSortingStrategy}
                            >
                                {footerConfig.columns
                                    .sort((a, b) => a.order - b.order)
                                    .map((column) => (
                                        <SortableColumn
                                            key={column.id}
                                            column={column}
                                            onEdit={handleEditColumn}
                                            onDelete={handleDeleteColumn}
                                            onAddLink={handleAddLink}
                                            onEditLink={handleEditLink}
                                            onDeleteLink={handleDeleteLink}
                                        />
                                    ))}
                            </SortableContext>
                        </DndContext>
                    ) : (
                        <p className="text-gray-500 text-center py-8 border border-dashed border-gray-300 rounded-lg">
                            Chưa có cột footer nào. Hãy thêm một cột mới.
                        </p>
                    )}
                </div>
            </AdminCard>      {/* Column Edit Modal */}
            {showColumnModal && (
                <EditFooterColumnModal
                    isOpen={showColumnModal}
                    onClose={() => setShowColumnModal(false)}
                    onSave={handleSaveColumn}
                    column={currentColumnEdit}
                    title={currentColumnEdit ? 'Chỉnh sửa cột' : 'Thêm cột mới'}
                />
            )}

            {/* Link Edit Modal */}
            {showLinkModal && (
                <EditFooterLinkModal
                    isOpen={showLinkModal}
                    onClose={() => setShowLinkModal(false)}
                    onSave={handleSaveLink}
                    link={currentLinkEdit}
                    title={currentLinkEdit ? 'Chỉnh sửa liên kết' : 'Thêm liên kết mới'}
                />
            )}

            {/* Info Edit Modal */}
            {showInfoModal && (
                <EditFooterInfoModal
                    isOpen={showInfoModal}
                    onClose={() => setShowInfoModal(false)}
                    onSave={handleSaveInfo}
                    initialData={{
                        companyName: footerConfig.companyName,
                        description: footerConfig.description,
                        showPaymentPartners: footerConfig.showPaymentPartners,
                        showSocialIcons: footerConfig.showSocialIcons
                    }}
                />
            )}
        </div>
    );
};

export default FooterConfigTab;
