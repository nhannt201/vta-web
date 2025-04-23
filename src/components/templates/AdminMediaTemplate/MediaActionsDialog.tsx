'use client';
import React, { useState, ReactNode, useEffect } from 'react';
import CenterModal from '@/components/atoms/Modal/CenterModal';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/atoms/Popover';
import Button from '@/components/atoms/Button';
import Input from '@/components/atoms/Input';

interface MediaActionsDialogProps {
    title: string;
    trigger: ReactNode;
    onConfirm: (value: string) => void;
    initialValue?: string;
    confirmLabel?: string;
    cancelLabel?: string;
    placeholder?: string;
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    useModal?: boolean;
}

const MediaActionsDialog: React.FC<MediaActionsDialogProps> = ({
    title,
    trigger,
    onConfirm,
    initialValue = '',
    confirmLabel = 'Lưu',
    cancelLabel = 'Hủy',
    placeholder = '',
    open,
    onOpenChange,
    useModal = true
}) => {
    const [value, setValue] = useState(initialValue);
    const [isOpen, setIsOpen] = useState(false);

    // Use controlled or uncontrolled open state
    const dialogOpen = open !== undefined ? open : isOpen;
    const setDialogOpen = (newOpen: boolean) => {
        if (open === undefined) {
            setIsOpen(newOpen);
        }
        if (onOpenChange) {
            onOpenChange(newOpen);
        }
    };

    // Reset value when dialog opens
    useEffect(() => {
        if (dialogOpen) {
            setValue(initialValue);
        }
    }, [dialogOpen, initialValue]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (value.trim()) {
            onConfirm(value);
            setDialogOpen(false);
        }
    };

    // Render using CenterModal for centered positioning
    if (useModal) {
        return (
            <>
                {trigger}
                <CenterModal
                    isOpen={dialogOpen}
                    onClose={() => setDialogOpen(false)}
                    title={title}
                    width="small"
                >
                    <form onSubmit={handleSubmit} className="p-6">
                        <Input
                            id="media-action-input"
                            name="media-action-input"
                            value={value}
                            onChange={(e) => setValue(e.target.value)}
                            placeholder={placeholder}
                            className="mb-4"
                            label="Tên mới"
                        />
                        <div className="flex justify-end gap-2 mt-6">
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => setDialogOpen(false)}
                                className="cursor-pointer"
                            >
                                {cancelLabel}
                            </Button>
                            <Button
                                type="submit"
                                variant="primary"
                                disabled={!value.trim()}
                                className="cursor-pointer"
                            >
                                {confirmLabel}
                            </Button>
                        </div>
                    </form>
                </CenterModal>
            </>
        );
    }

    // Fallback to Popover for other cases
    return (
        <Popover open={dialogOpen} onOpenChange={setDialogOpen}>
            <PopoverTrigger asChild>{trigger}</PopoverTrigger>
            <PopoverContent className="w-80 p-0" align="center" side="bottom" sideOffset={5}>
                <div className="p-4 border-b border-gray-200">
                    <h3 className="text-lg font-medium">{title}</h3>
                </div>
                <form onSubmit={handleSubmit} className="p-4">
                    <Input
                        id="media-action-input"
                        name="media-action-input"
                        value={value}
                        onChange={(e) => setValue(e.target.value)}
                        placeholder={placeholder}
                        className="mb-4"
                    />
                    <div className="flex justify-end gap-2">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => setDialogOpen(false)}
                            size="sm"
                            className="cursor-pointer"
                        >
                            {cancelLabel}
                        </Button>
                        <Button
                            type="submit"
                            variant="primary"
                            disabled={!value.trim()}
                            size="sm"
                            className="cursor-pointer"
                        >
                            {confirmLabel}
                        </Button>
                    </div>
                </form>
            </PopoverContent>
        </Popover>
    );
};

export default MediaActionsDialog;
