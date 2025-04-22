'use client';
import React, { ReactNode } from 'react';
import AdminCard from '@/components/molecules/AdminCard';

interface AdminFilterCardProps {
    children: ReactNode;
    className?: string;
}

const AdminFilterCard: React.FC<AdminFilterCardProps> = ({ children, className = '' }) => {
    return (
        <AdminCard title="Bộ lọc" className={`bg-white ${className}`}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {children}
            </div>
        </AdminCard>
    );
};

export default AdminFilterCard;
