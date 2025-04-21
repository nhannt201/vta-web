'use client';
import React, { ReactNode } from 'react';

interface AdminCardProps {
    title?: string;
    description?: string;
    children: ReactNode;
    className?: string;
    titleRight?: ReactNode;
    noPadding?: boolean;
}

const AdminCard: React.FC<AdminCardProps> = ({
    title,
    description,
    children,
    className = '',
    titleRight,
    noPadding = false
}) => {
    return (
        <div className={`bg-white rounded-lg shadow-sm overflow-hidden ${className}`}>
            {(title || titleRight) && (
                <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
                    <div>
                        {title && (
                            <h2 className="text-lg font-medium text-gray-800">{title}</h2>
                        )}
                        {description && (
                            <p className="mt-1 text-sm text-gray-500">{description}</p>
                        )}
                    </div>
                    {titleRight && <div>{titleRight}</div>}
                </div>
            )}
            <div className={noPadding ? '' : 'p-6'}>{children}</div>
        </div>
    );
};

export default AdminCard;
