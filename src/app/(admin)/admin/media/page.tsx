'use client';
import React from 'react';
import AdminTemplate from '@/components/templates/AdminTemplate';
import AdminMediaTemplate from '@/components/templates/AdminMediaTemplate';

const MediaManagementPage: React.FC = () => {
    return (
        <AdminTemplate>
            <AdminMediaTemplate />
        </AdminTemplate>
    );
};

export default MediaManagementPage;
