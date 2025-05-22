'use client';
import React, { useState, useEffect } from 'react';
import CenterModal from '@/components/atoms/Modal/CenterModal';
import Input from '@/components/atoms/Input';
import Button from '@/components/atoms/Button';
import { Switch } from '@/components/atoms/Switch';
import { Save as SaveIcon } from 'lucide-react';

interface ContactMethodsModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (methods: ContactMethods) => void;
    initialData?: {
        messengerUrl?: string;
        supportEmail?: string;
        mainPhone?: string;
        whatsappUrl?: string;
        socialLinks?: {
            facebook?: string;
            instagram?: string;
            twitter?: string;
            youtube?: string;
            linkedin?: string;
            tiktok?: string;
            zalo?: string;
        };
        showFixedActionButtons?: boolean;
    };
    title?: string;
}

interface ContactMethods {
    messengerUrl: string;
    supportEmail: string;
    mainPhone: string;
    whatsappUrl: string;
    socialLinks: {
        facebook: string;
        instagram: string;
        twitter: string;
        youtube: string;
        linkedin: string;
        tiktok: string;
        zalo: string;
    };
    showFixedActionButtons: boolean;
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
        mainPhone: '',
        whatsappUrl: '',
        socialLinks: {
            facebook: '',
            instagram: '',
            twitter: '',
            youtube: '',
            linkedin: '',
            tiktok: '',
            zalo: '',
        },
        showFixedActionButtons: true
    });

    // Initialize form with contact data when modal opens
    // Important: Never use default values here to avoid resetting user data
    useEffect(() => {
        // Always use the initialData provided by parent component
        // This ensures we preserve any changes the user has made
        setFormData({
            messengerUrl: initialData?.messengerUrl || '',
            supportEmail: initialData?.supportEmail || '',
            mainPhone: initialData?.mainPhone || '',
            whatsappUrl: initialData?.whatsappUrl || '',
            socialLinks: {
                facebook: initialData?.socialLinks?.facebook || '',
                instagram: initialData?.socialLinks?.instagram || '',
                twitter: initialData?.socialLinks?.twitter || '',
                youtube: initialData?.socialLinks?.youtube || '',
                linkedin: initialData?.socialLinks?.linkedin || '',
                tiktok: initialData?.socialLinks?.tiktok || '',
                zalo: initialData?.socialLinks?.zalo || '',
            },
            showFixedActionButtons: initialData?.showFixedActionButtons !== false
        });
    }, [initialData, isOpen]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;

        // Handle nested socialLinks fields
        if (name.startsWith('socialLinks.')) {
            const socialMediaName = name.split('.')[1];
            setFormData(prev => ({
                ...prev,
                socialLinks: {
                    ...prev.socialLinks,
                    [socialMediaName]: value
                }
            }));
        } else {
            setFormData(prev => ({
                ...prev,
                [name]: value
            }));
        }
    };

    const handleSwitchChange = (checked: boolean) => {
        console.log('Switch changed to:', checked);
        setFormData(prev => ({
            ...prev,
            showFixedActionButtons: checked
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
                    <h3 className="text-lg font-medium border-b pb-2 mb-4">Thông tin liên hệ chung</h3>

                    <Input
                        id="main-phone"
                        name="mainPhone"
                        value={formData.mainPhone}
                        onChange={handleChange}
                        placeholder="+84 xxx xxx xxx"
                        label="Số điện thoại chính"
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

                    <h3 className="text-lg font-medium border-b pb-2 mb-4">Nút liên hệ cố định</h3>

                    <div className="flex items-center justify-between py-2">
                        <label htmlFor="showFixedButtons" className="font-medium text-sm">
                            Hiển thị nút liên hệ cố định
                        </label>
                        <Switch
                            id="showFixedButtons"
                            checked={formData.showFixedActionButtons}
                            onCheckedChange={handleSwitchChange}
                        />
                    </div>

                    <h3 className="text-lg font-medium border-b pb-2 mb-4">Chat & Mạng xã hội</h3>                    <Input
                        id="messenger-url"
                        name="messengerUrl"
                        value={formData.messengerUrl}
                        onChange={handleChange}
                        placeholder="https://m.me/your-facebook-page-id"
                        label="Đường dẫn Messenger"
                    />
                    
                    <Input
                        id="zalo-url"
                        name="socialLinks.zalo"
                        value={formData.socialLinks.zalo}
                        onChange={handleChange}
                        placeholder="https://zalo.me/your-zalo-id"
                        label="Đường dẫn Zalo"
                    />

                    <Input
                        id="whatsapp-url"
                        name="whatsappUrl"
                        value={formData.whatsappUrl}
                        onChange={handleChange}
                        placeholder="https://wa.me/84xxxxxxxxx"
                        label="Đường dẫn Whatsapp"
                    />

                    <h3 className="text-lg font-medium border-b pb-2 mb-4">Mạng xã hội khác</h3>

                    <Input
                        id="facebook-url"
                        name="socialLinks.facebook"
                        value={formData.socialLinks.facebook}
                        onChange={handleChange}
                        placeholder="https://facebook.com/yourpage"
                        label="Facebook"
                    />

                    <Input
                        id="instagram-url"
                        name="socialLinks.instagram"
                        value={formData.socialLinks.instagram}
                        onChange={handleChange}
                        placeholder="https://instagram.com/youraccount"
                        label="Instagram"
                    />

                    <Input
                        id="twitter-url"
                        name="socialLinks.twitter"
                        value={formData.socialLinks.twitter}
                        onChange={handleChange}
                        placeholder="https://twitter.com/youraccount"
                        label="Twitter/X"
                    />

                    <Input
                        id="youtube-url"
                        name="socialLinks.youtube"
                        value={formData.socialLinks.youtube}
                        onChange={handleChange}
                        placeholder="https://youtube.com/channel/yourchannelid"
                        label="YouTube"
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
