'use client';
import React, { useState, useEffect } from 'react';
import CenterModal from '@/components/atoms/Modal/CenterModal';
import Input from '@/components/atoms/Input';
import Button from '@/components/atoms/Button';
import { Save as SaveIcon } from 'lucide-react';
import { FooterColumn } from '@/types/siteConfig';

interface EditFooterColumnModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (column: FooterColumn) => void;
    column?: FooterColumn;
    title?: string;
}

const EditFooterColumnModal: React.FC<EditFooterColumnModalProps> = ({
    isOpen,
    onClose,
    onSave,
    column,
    title = 'Cột Footer'
}) => {
    // State to store form data
    const [formData, setFormData] = useState<FooterColumn>({
        id: 0,
        title: '',
        order: 1,
        links: []
    });

    // Initialize form with column data or default values when modal opens
    useEffect(() => {
        if (isOpen) {
            if (column) {
                setFormData({
                    ...column,
                    links: [...column.links] // Create a new array to avoid reference issues
                });
            } else {
                // Generate a unique ID for new column
                const newId = Date.now();
                setFormData({
                    id: newId,
                    title: '',
                    order: 1,
                    links: []
                });
            }
        }
    }, [column, isOpen]);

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
                <div className="space-y-6">                    <div className="space-y-4">
                    <Input
                        id="column-title"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        required
                        placeholder="VD: Dịch vụ của chúng tôi"
                        label="Tiêu đề cột"
                    />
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
                        Lưu cột
                    </Button>
                </div>
            </form>
        </CenterModal>
    );
};

export default EditFooterColumnModal;
