'use client';
import React from 'react';
import AdminTemplate from '@/components/templates/AdminTemplate';
import MediaManagementTemplate from '@/components/templates/AdminMediaTemplate/MediaManagementTemplate';

const MediaManagementPage: React.FC = () => {
    return (
        <AdminTemplate>
            <MediaManagementTemplate />
        </AdminTemplate>
    );
};

export default MediaManagementPage;
