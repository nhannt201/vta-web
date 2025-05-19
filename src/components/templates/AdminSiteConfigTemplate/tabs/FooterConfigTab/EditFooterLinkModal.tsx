'use client';
import React, { useState, useEffect } from 'react';
import CenterModal from '@/components/atoms/Modal/CenterModal';
import Input from '@/components/atoms/Input';
import Button from '@/components/atoms/Button';
import { Save as SaveIcon, ExternalLink } from 'lucide-react';
import { FooterLink } from '@/types/siteConfig';

interface EditFooterLinkModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (link: FooterLink) => void;
    link?: FooterLink;
    title?: string;
}

interface FormDataType extends FooterLink {
    openInNewTab: boolean;
    noFollow: boolean;
}

const EditFooterLinkModal: React.FC<EditFooterLinkModalProps> = ({
    isOpen,
    onClose,
    onSave,
    link,
    title = 'Liên kết Footer'
}) => {
    // State to store form data with SEO attributes
    const [formData, setFormData] = useState<FormDataType>({
        id: 0,
        label: '',
        url: '',
        order: 1,
        openInNewTab: false,
        noFollow: false
    });

    // Initialize form with link data or default values when modal opens
    useEffect(() => {
        if (link) {
            // Extract URL attributes if they exist
            const urlObj = new URL(link.url.startsWith('http') ? link.url : `https://example.com${link.url}`);
            const rel = urlObj.searchParams.get('rel') || '';
            const target = urlObj.searchParams.get('target') || '';

            // Remove query params from the URL
            let cleanUrl = link.url;
            if (link.url.includes('?')) {
                cleanUrl = link.url.split('?')[0];
            }

            setFormData({
                ...link,
                url: cleanUrl,
                openInNewTab: target === '_blank',
                noFollow: rel.includes('nofollow')
            });
        } else {
            // Generate a unique ID for new link
            const newId = Date.now();
            setFormData({
                id: newId,
                label: '',
                url: '',
                order: 1,
                openInNewTab: false,
                noFollow: false
            });
        }
    }, [link, isOpen]);

    // Handle input changes
    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement>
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

    // Handle URL validation and normalization
    const validateUrl = (url: string): string => {
        // If URL starts with http:// or https://, it's an external URL
        if (url.match(/^https?:\/\//)) {
            return url;
        }

        // If URL starts with /, it's an internal URL
        if (url.startsWith('/')) {
            return url;
        }

        // Otherwise, add / prefix for internal URL
        return `/${url}`;
    };

    // Handle form submission with URL processing
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        // Validate and normalize URL
        let processedUrl = validateUrl(formData.url);

        // Add SEO parameters if needed
        const urlParams = new URLSearchParams();

        if (formData.openInNewTab) {
            urlParams.append('target', '_blank');
        }

        if (formData.noFollow) {
            urlParams.append('rel', 'nofollow');
        }

        // Add params to URL if we have any
        const paramString = urlParams.toString();
        if (paramString) {
            processedUrl += `?${paramString}`;
        }

        // Create final link object for saving
        const finalLink: FooterLink = {
            id: formData.id,
            label: formData.label,
            url: processedUrl,
            order: formData.order
        };

        onSave(finalLink);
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
                            id="link-label"
                            name="label"
                            value={formData.label}
                            onChange={handleChange}
                            required
                            placeholder="VD: Chính sách"
                            label="Nhãn liên kết"
                        />

                        <div>
                            <Input
                                id="link-url"
                                name="url"
                                value={formData.url}
                                onChange={handleChange}
                                required
                                placeholder="VD: /chinh-sach hoặc https://example.com"
                                label="URL liên kết"
                            />
                            <p className="text-xs text-gray-500 mt-1">
                                Nhập đường dẫn đầy đủ bắt đầu với http:// hoặc https:// cho liên kết ngoài,
                                hoặc bắt đầu với / cho liên kết trong trang web
                            </p>
                        </div>

                        <div className="flex flex-col space-y-2 mt-4">
                            <label className="flex items-center space-x-2 text-sm font-medium text-gray-700">
                                <input
                                    type="checkbox"
                                    name="openInNewTab"
                                    checked={formData.openInNewTab}
                                    onChange={handleCheckboxChange('openInNewTab')}
                                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 h-4 w-4"
                                />
                                <span className="flex items-center">
                                    Mở trong tab mới <ExternalLink size={14} className="ml-1" />
                                </span>
                            </label>

                            <label className="flex items-center space-x-2 text-sm font-medium text-gray-700">
                                <input
                                    type="checkbox"
                                    name="noFollow"
                                    checked={formData.noFollow}
                                    onChange={handleCheckboxChange('noFollow')}
                                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 h-4 w-4"
                                />
                                <span>Không theo dõi (nofollow) - tốt cho SEO</span>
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
                        Lưu liên kết
                    </Button>
                </div>
            </form>
        </CenterModal>
    );
};

export default EditFooterLinkModal;
