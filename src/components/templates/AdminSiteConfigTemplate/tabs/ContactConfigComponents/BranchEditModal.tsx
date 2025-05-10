'use client';
import React, { useState, useEffect } from 'react';
import CenterModal from '@/components/atoms/Modal/CenterModal';
import Input from '@/components/atoms/Input';
import TextArea from '@/components/atoms/TextArea';
import Button from '@/components/atoms/Button';
import { Save as SaveIcon } from 'lucide-react';
import { OfficeBranch } from '@/types/siteConfig';
import ImageSelector from '@/components/molecules/ImageSelector/ImageSelector';
import { MediaFile } from '@/types/media';

interface BranchEditModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (branch: OfficeBranch) => void;
    branch?: OfficeBranch;
    title?: string;
}

const BranchEditModal: React.FC<BranchEditModalProps> = ({
    isOpen,
    onClose,
    onSave,
    branch,
    title = 'Chi nhánh'
}) => {
    // State to store form data
    const [formData, setFormData] = useState<OfficeBranch>({
        id: 0,
        name: '',
        address: '',
        phone: '',
        email: '',
        hours: '8:00 - 17:30 (T2-T6), 8:00 - 12:00 (T7)',
        image: '',
        mapUrl: ''
    });

    // Initialize form with branch data or default values when modal opens
    useEffect(() => {
        if (branch) {
            setFormData(branch);
        } else {
            // Generate a unique ID for new branch
            const newId = Date.now();
            setFormData({
                id: newId,
                name: '',
                address: '',
                phone: '',
                email: '',
                hours: '8:00 - 17:30 (T2-T6), 8:00 - 12:00 (T7)',
                image: 'https://picsum.photos/600/400?random=' + newId,
                mapUrl: ''
            });
        }
    }, [branch, isOpen]);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    // Handle image selection
    const handleImageSelect = (image: MediaFile | string) => {
        if (typeof image === 'string') {
            setFormData(prev => ({
                ...prev,
                image
            }));
        } else {
            setFormData(prev => ({
                ...prev,
                image: image.url
            }));
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        // Tự động tạo URL Maps nếu chưa có và có địa chỉ
        if (!formData.mapUrl && formData.address) {
            const encodedAddress = encodeURIComponent(formData.address);
            formData.mapUrl = `https://maps.google.com/?q=${encodedAddress}`;
        }

        onSave(formData);
    };

    return (
        <CenterModal
            isOpen={isOpen}
            onClose={onClose}
            title={title}
            width="large"
        >
            <form onSubmit={handleSubmit} className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                        <Input
                            id="branch-name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            placeholder="VD: Trụ sở chính Hà Nội"
                            label="Tên chi nhánh"
                        />

                        <TextArea
                            id="branch-address"
                            name="address"
                            value={formData.address}
                            onChange={handleChange}
                            required
                            placeholder="VD: 123 Đường Lê Lợi, Q. Hoàn Kiếm, Hà Nội"
                            rows={3}
                            label="Địa chỉ"
                        />

                        <Input
                            id="branch-map-url"
                            name="mapUrl"
                            value={formData.mapUrl}
                            onChange={handleChange}
                            placeholder="https://maps.google.com/?q=..."
                            label="URL Google Maps"
                        />

                        <Input
                            id="branch-hours"
                            name="hours"
                            value={formData.hours}
                            onChange={handleChange}
                            placeholder="VD: 8:00 - 17:30 (T2-T6), 8:00 - 12:00 (T7)"
                            label="Giờ làm việc"
                        />
                    </div>

                    <div className="space-y-4">
                        <Input
                            id="branch-phone"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            required
                            placeholder="VD: +84 123 456 789"
                            label="Số điện thoại"
                        />

                        <Input
                            id="branch-email"
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="VD: hanoi@vietnamtickets.vn"
                            label="Email"
                        />

                        <div>
                            <ImageSelector
                                imageUrl={formData.image}
                                onImageSelect={handleImageSelect}
                                thumbnailHeight={200}
                                label="Hình ảnh chi nhánh"
                            />
                        </div>
                    </div>
                </div>

                <div className="flex justify-end space-x-3 mt-8">
                    <Button
                        type="button"
                        variant="secondary"
                        onClick={onClose}
                    >
                        Hủy
                    </Button>

                    <Button
                        type="submit"
                        variant="primary"
                    >
                        <SaveIcon size={16} className="mr-2" />
                        Lưu chi nhánh
                    </Button>
                </div>
            </form>
        </CenterModal>
    );
};

export default BranchEditModal;
