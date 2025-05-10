'use client';
import React, { useState, useEffect } from 'react';
import CenterModal from '@/components/atoms/Modal/CenterModal';
import Input from '@/components/atoms/Input';
import TextArea from '@/components/atoms/TextArea';
import Button from '@/components/atoms/Button';
import { Save as SaveIcon } from 'lucide-react';
import { FAQItem } from '@/types/siteConfig';

interface FAQEditModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (faq: FAQItem) => void;
    faqItem?: FAQItem;
    title?: string;
}

const FAQEditModal: React.FC<FAQEditModalProps> = ({
    isOpen,
    onClose,
    onSave,
    faqItem,
    title = 'Câu hỏi thường gặp'
}) => {
    // State to store form data
    const [formData, setFormData] = useState<FAQItem>({
        question: '',
        answer: ''
    });

    // Initialize form with FAQ data or default values when modal opens
    useEffect(() => {
        if (faqItem) {
            setFormData(faqItem);
        } else {
            setFormData({
                question: '',
                answer: ''
            });
        }
    }, [faqItem, isOpen]);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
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
                        id="faq-question"
                        name="question"
                        value={formData.question}
                        onChange={handleChange}
                        required
                        placeholder="Nhập câu hỏi thường gặp"
                        label="Câu hỏi"
                    />

                    <TextArea
                        id="faq-answer"
                        name="answer"
                        value={formData.answer}
                        onChange={handleChange}
                        required
                        placeholder="Nhập câu trả lời chi tiết"
                        rows={5}
                        label="Câu trả lời"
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
                        Lưu câu hỏi
                    </Button>
                </div>
            </form>
        </CenterModal>
    );
};

export default FAQEditModal;
