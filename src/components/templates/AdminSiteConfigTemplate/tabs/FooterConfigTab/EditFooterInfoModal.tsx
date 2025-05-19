'use client';
import React, { useState, useEffect } from 'react';
import CenterModal from '@/components/atoms/Modal/CenterModal';
import Input from '@/components/atoms/Input';
import TextArea from '@/components/atoms/TextArea';
import Button from '@/components/atoms/Button';
import { Save as SaveIcon } from 'lucide-react';

interface FooterInfo {
    companyName: string;
    description: string;
    showPaymentPartners: boolean;
    showSocialIcons: boolean;
}

interface EditFooterInfoModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (info: FooterInfo) => void;
    initialData: FooterInfo;
    title?: string;
}

const EditFooterInfoModal: React.FC<EditFooterInfoModalProps> = ({
    isOpen,
    onClose,
    onSave,
    initialData,
    title = 'Thông tin Footer'
}) => {    // State to store form data with proper initialization
    const [formData, setFormData] = useState<FooterInfo>({
        companyName: initialData?.companyName || '',
        description: initialData?.description || '',
        showPaymentPartners: initialData?.showPaymentPartners ?? true,
        showSocialIcons: initialData?.showSocialIcons ?? true
    });

    // Re-initialize form data when modal opens or initialData changes
    useEffect(() => {
        setFormData({
            companyName: initialData?.companyName || '',
            description: initialData?.description || '',
            showPaymentPartners: initialData?.showPaymentPartners ?? true,
            showSocialIcons: initialData?.showSocialIcons ?? true
        });
    }, [initialData, isOpen]);

    // Handle input changes
    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    // Handle checkbox changes
    const handleCheckboxChange = (name: string) => (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        setFormData(prev => ({
            ...prev,
            [name]: e.target.checked
        }));
    };

    // Handle form submission
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        onSave(formData);
    };

    return (
        <CenterModal
            isOpen={isOpen}
            onClose={onClose}
            title={title}
            width="medium"
        >
            <form onSubmit={handleSubmit} className="p-6">
                <div className="space-y-6">
                    <div className="space-y-4">
                        <Input
                            id="company-name"
                            name="companyName"
                            value={formData.companyName}
                            onChange={handleChange}
                            required
                            placeholder="VD: CÔNG TY CỔ PHẦN VIỆT NAM TICKETS"
                            label="Tên công ty"
                        />

                        <TextArea
                            id="description"
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            required
                            placeholder="Mô tả ngắn về công ty"
                            rows={4}
                            label="Mô tả"
                        />

                        <div className="flex flex-col space-y-2">
                            <label className="flex items-center space-x-2 text-sm font-medium text-gray-700">
                                <input
                                    type="checkbox"
                                    name="showPaymentPartners"
                                    checked={formData.showPaymentPartners}
                                    onChange={handleCheckboxChange('showPaymentPartners')}
                                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 h-4 w-4"
                                />
                                <span>Hiển thị logo đối tác thanh toán</span>
                            </label>

                            <label className="flex items-center space-x-2 text-sm font-medium text-gray-700">
                                <input
                                    type="checkbox"
                                    name="showSocialIcons"
                                    checked={formData.showSocialIcons}
                                    onChange={handleCheckboxChange('showSocialIcons')}
                                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 h-4 w-4"
                                />
                                <span>Hiển thị biểu tượng mạng xã hội</span>
                            </label>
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
                        Lưu thông tin
                    </Button>
                </div>
            </form>
        </CenterModal>
    );
};

export default EditFooterInfoModal;
