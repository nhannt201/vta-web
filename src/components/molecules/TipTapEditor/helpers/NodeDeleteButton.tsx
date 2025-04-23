import React from 'react';
import { Trash2Icon } from 'lucide-react';

interface NodeDeleteButtonProps {
    onClick: () => void;
}

const NodeDeleteButton: React.FC<NodeDeleteButtonProps> = ({ onClick }) => {
    return (
        <button
            className="node-delete-btn"
            onClick={onClick}
            title="Xóa phần tử này"
            type="button"
        >
            <Trash2Icon size={12} />
        </button>
    );
};

export default NodeDeleteButton;
