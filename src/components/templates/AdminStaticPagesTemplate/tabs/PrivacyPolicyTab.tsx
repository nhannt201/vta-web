'use client';

import React, { useState } from 'react';
import { toast } from 'react-hot-toast';
import { updatePrivacyPolicyWithThumbnail } from '@/actions/staticPageActions';
import { PrivacyPolicyTemplate } from '@/types/staticPage';
import { MediaFile } from '@/types/media';

// Components
import Input from '@/components/atoms/Input';
import TextArea from '@/components/atoms/TextArea';
import Button from '@/components/atoms/Button';
import AdminCard from '@/components/molecules/AdminCard';
import ImageSelector from '@/components/molecules/ImageSelector/ImageSelector';
import SaveStatusIndicator from '@/components/atoms/SaveStatusIndicator';
import { PlusCircle, Trash, Save } from 'lucide-react';

interface PrivacyPolicyTabProps {
    initialData: {
        privacyPolicy: PrivacyPolicyTemplate;
        privacyPolicyThumbnail?: MediaFile | null;
    };
    onUpdateSuccess?: () => void;
}

const PrivacyPolicyTab: React.FC<PrivacyPolicyTabProps> = ({ initialData, onUpdateSuccess }) => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'success' | 'error'>('idle');
    const [formData, setFormData] = useState<PrivacyPolicyTemplate>({
        title: initialData?.privacyPolicy?.title || 'Chính sách quyền riêng tư',
        description: initialData?.privacyPolicy?.description || 'Chính sách quyền riêng tư của chúng tôi',
        keywords: initialData?.privacyPolicy?.keywords || 'quyền riêng tư, chính sách, thông tin cá nhân',
        sections: initialData?.privacyPolicy?.sections || []
    }); const [thumbnailId, setThumbnailId] = useState<string | null>(
        initialData?.privacyPolicyThumbnail?.id || null
    );
    const [thumbnailUrl, setThumbnailUrl] = useState<string>(initialData?.privacyPolicyThumbnail?.url || '');

    // Handler cho việc thay đổi thông tin chính
    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    // Handler cho việc thêm section mới
    const addSection = () => {
        const newId = `section${formData.sections.length + 1}`;
        setFormData(prev => ({
            ...prev,
            sections: [
                ...prev.sections,
                {
                    id: newId,
                    title: 'Tiêu đề mới',
                    content: 'Nội dung mới'
                }
            ]
        }));
    };

    // Handler cho việc thay đổi nội dung section
    const handleSectionChange = (
        index: number,
        field: 'title' | 'content',
        value: string
    ) => {
        setFormData(prev => {
            const updatedSections = [...prev.sections];
            updatedSections[index] = {
                ...updatedSections[index],
                [field]: value
            };
            return {
                ...prev,
                sections: updatedSections
            };
        });
    };

    // Handler cho việc xóa section
    const removeSection = (index: number) => {
        setFormData(prev => {
            const updatedSections = [...prev.sections];
            updatedSections.splice(index, 1);
            return {
                ...prev,
                sections: updatedSections
            };
        });
    };  // Handler cho việc chọn ảnh thumbnail
    const handleImageSelect = (url: string, metadata: MediaFile) => {
        setThumbnailUrl(url);
        setThumbnailId(metadata.id);
    };
    // Submit form
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSaveStatus('saving');

        try {
            // Gửi dữ liệu cập nhật lên server
            await updatePrivacyPolicyWithThumbnail(formData, thumbnailId);
            setSaveStatus('success');
            toast.success('Cập nhật chính sách quyền riêng tư thành công!');

            // Gọi callback nếu có
            if (onUpdateSuccess) {
                onUpdateSuccess();
            }
        } catch (error) {
            console.error('Error updating privacy policy:', error);
            setSaveStatus('error');
            toast.error('Có lỗi xảy ra khi cập nhật chính sách quyền riêng tư');
        } finally {
            setIsSubmitting(false);

            // Reset status sau một thời gian
            setTimeout(() => {
                setSaveStatus('idle');
            }, 3000);
        }
    };
    return (
        <div className="space-y-6">
            <form onSubmit={handleSubmit} className="space-y-6">
                {/* Phần thông tin chung */}
                <AdminCard title="Thông tin cơ bản">
                    <div className="grid grid-cols-1 gap-6">
                        <Input
                            label="Tiêu đề trang"
                            name="title"
                            id="title"
                            value={formData.title}
                            onChange={handleChange}
                            placeholder="Nhập tiêu đề trang"
                            required
                        />

                        <TextArea
                            label="Mô tả trang"
                            name="description"
                            id="description"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Nhập mô tả trang"
                            required
                            rows={3}
                        />

                        <Input
                            label="Từ khóa (phân cách bởi dấu phẩy)"
                            name="keywords"
                            id="keywords"
                            value={formData.keywords}
                            onChange={handleChange}
                            placeholder="Nhập từ khóa, phân cách bởi dấu phẩy"
                        />

                        {/* Thumbnail image */}
                        <div className="mt-2">
                            <ImageSelector
                                imageUrl={thumbnailUrl}
                                imageId={thumbnailId?.toString()}
                                onImageSelect={handleImageSelect}
                                label="Ảnh đại diện"
                            />
                        </div>
                    </div>
                </AdminCard>

                {/* Phần nội dung */}
                <AdminCard
                    title="Nội dung trang"
                    titleRight={
                        <Button
                            type="button"
                            onClick={addSection}
                            size="sm"
                            variant="secondary"
                            className="flex items-center gap-1"
                        >
                            <PlusCircle className="h-4 w-4" />
                            <span>Thêm phần</span>
                        </Button>
                    }
                >
                    <div className="space-y-6">
                        {formData.sections.map((section, index) => (
                            <div key={section.id} className="bg-gray-50 p-4 rounded-md">
                                <div className="flex justify-between items-center mb-3">
                                    <h4 className="font-medium">Phần {index + 1}</h4>
                                    <Button
                                        type="button"
                                        onClick={() => removeSection(index)}
                                        size="sm"
                                        variant="danger"
                                        className="flex items-center gap-1"
                                    >
                                        <Trash className="h-4 w-4" />
                                        <span>Xóa</span>
                                    </Button>
                                </div>

                                <div className="space-y-4">
                                    <Input
                                        label="Tiêu đề phần"
                                        id={`section-${index}-title`}
                                        name={`section-${index}-title`}
                                        value={section.title}
                                        onChange={(e) => handleSectionChange(index, 'title', e.target.value)}
                                        placeholder="Nhập tiêu đề phần"
                                        required
                                    />

                                    <TextArea
                                        label="Nội dung phần"
                                        id={`section-${index}-content`}
                                        name={`section-${index}-content`}
                                        value={section.content}
                                        onChange={(e) => handleSectionChange(index, 'content', e.target.value)}
                                        placeholder="Nhập nội dung phần"
                                        required
                                        rows={5}
                                    />
                                </div>
                            </div>
                        ))}

                        {formData.sections.length === 0 && (
                            <div className="text-center py-8 text-gray-500">
                                Chưa có nội dung nào. Vui lòng thêm phần mới.
                            </div>
                        )}
                    </div>
                </AdminCard>

                {/* Nút lưu */}
                <div className="flex justify-between items-center">
                    <SaveStatusIndicator status={saveStatus} />
                    <Button
                        type="submit"
                        disabled={isSubmitting}
                        loading={isSubmitting}
                        className="px-6 flex items-center gap-2"
                    >
                        <Save size={18} />
                        {isSubmitting ? 'Đang lưu...' : 'Lưu thay đổi'}
                    </Button>
                </div>
            </form>
        </div>
    );
};

export default PrivacyPolicyTab;
