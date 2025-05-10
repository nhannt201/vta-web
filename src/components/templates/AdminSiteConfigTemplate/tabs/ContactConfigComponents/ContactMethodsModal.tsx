'use client';
import React, { useState, useEffect } from 'react';
import CenterModal from '@/components/atoms/Modal/CenterModal';
import Input from '@/components/atoms/Input';
import Button from '@/components/atoms/Button';
import { Save as SaveIcon } from 'lucide-react';

interface ContactMethodsModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (methods: ContactMethods) => void;
    initialData?: {
        messengerUrl?: string;
        supportEmail?: string;
        mainPhone?: string;
    };
    title?: string;
}

interface ContactMethods {
    messengerUrl: string;
    supportEmail: string;
    mainPhone: string;
}

const ContactMethodsModal: React.FC<ContactMethodsModalProps> = ({
    isOpen,
    onClose,
    onSave,
    initialData = {},
    title = 'Thông tin liên hệ'
}) => {
    // State to store form data
    const [formData, setFormData] = useState<ContactMethods>({
        messengerUrl: '',
        supportEmail: '',
        mainPhone: ''
    });    // Initialize form with contact data when modal opens
    // Important: Never use default values here to avoid resetting user data
    useEffect(() => {
        // Always use the initialData provided by parent component
        // This ensures we preserve any changes the user has made
        setFormData({
            messengerUrl: initialData?.messengerUrl || '',
            supportEmail: initialData?.supportEmail || '',
            mainPhone: initialData?.mainPhone || ''
        });
    }, [initialData, isOpen]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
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
                    <Input
                        id="messenger-url"
                        name="messengerUrl"
                        value={formData.messengerUrl}
                        onChange={handleChange}
                        placeholder="https://m.me/your-facebook-page-id"
                        label="Đường dẫn Messenger"
                    />

                    <Input
                        id="support-email"
                        name="supportEmail"
                        type="email"
                        value={formData.supportEmail}
                        onChange={handleChange}
                        placeholder="support@yourdomain.com"
                        label="Email hỗ trợ"
                    />

                    <Input
                        id="main-phone"
                        name="mainPhone"
                        value={formData.mainPhone}
                        onChange={handleChange}
                        placeholder="+84 xxx xxx xxx"
                        label="Số điện thoại chính"
                    />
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
                        Lưu thông tin liên hệ
                    </Button>
                </div>
            </form>
        </CenterModal>
    );
};

export default ContactMethodsModal;
