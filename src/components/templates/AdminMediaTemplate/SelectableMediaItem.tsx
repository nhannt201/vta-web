'use client';
import React from 'react';
import { CheckCircle } from 'lucide-react';

interface SelectableMediaItemProps {
    id: number;
    selected: boolean;
    onSelect: (id: number) => void;
    selectionMode: boolean;
    onClick?: () => void;
    children: React.ReactNode;
}

const SelectableMediaItem: React.FC<SelectableMediaItemProps> = ({
    id,
    selected,
    onSelect,
    selectionMode,
    onClick,
    children
}) => {
    const handleClick = (e: React.MouseEvent) => {
        if (selectionMode) {
            e.stopPropagation();
            onSelect(id);
        } else if (onClick) {
            onClick();
        }
    };

    const handleSelectClick = (e: React.MouseEvent) => {
        e.stopPropagation();
        onSelect(id);
    };

    return (
        <div
            className={`relative ${selectionMode ? 'cursor-pointer' : ''} ${selected ? 'ring-2 ring-blue-500' : ''}`}
            onClick={handleClick}
        >
            {/* Selection indicator */}
            {selectionMode && (
                <div
                    className={`absolute top-2 left-2 z-10 ${selected ? 'text-blue-500' : 'text-gray-400'}`}
                    onClick={handleSelectClick}
                >
                    <CheckCircle className={`h-6 w-6 ${selected ? 'fill-blue-500 text-white' : 'fill-white'}`} />
                </div>
            )}

            {children}
        </div>
    );
};

export default SelectableMediaItem;
