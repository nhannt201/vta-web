'use client';
import React, { useState, useEffect } from 'react';
import { CheckCircle, XCircle } from 'lucide-react';

interface SaveStatusIndicatorProps {
    status: 'idle' | 'saving' | 'success' | 'error';
    message?: string;
    duration?: number; // Duration to show success/error in ms
}

const SaveStatusIndicator: React.FC<SaveStatusIndicatorProps> = ({
    status,
    message,
    duration = 3000,
}) => {
    const [visible, setVisible] = useState(true);

    useEffect(() => {
        setVisible(true);

        // Set a timer to hide the success/error status after the specified duration
        if (status === 'success' || status === 'error') {
            const timer = setTimeout(() => {
                setVisible(false);
            }, duration);

            return () => clearTimeout(timer);
        }
    }, [status, duration]);

    if (!visible || status === 'idle') {
        return null;
    }

    // Determine the appropriate styling based on status
    const getStatusUI = () => {
        switch (status) {
            case 'saving':
                return (
                    <div className="fixed bottom-4 right-4 bg-white shadow-lg rounded-lg p-4 flex items-center space-x-2 border border-blue-200 z-50">
                        <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-blue-600" />
                        <span className="text-sm text-gray-700">{message || 'Đang lưu...'}</span>
                    </div>
                );

            case 'success':
                return (
                    <div className="fixed bottom-4 right-4 bg-green-50 shadow-lg rounded-lg p-4 flex items-center space-x-2 border border-green-200 z-50 animate-fade-in">
                        <CheckCircle className="h-5 w-5 text-green-600" />
                        <span className="text-sm text-green-800">{message || 'Đã lưu thành công'}</span>
                    </div>
                );

            case 'error':
                return (
                    <div className="fixed bottom-4 right-4 bg-red-50 shadow-lg rounded-lg p-4 flex items-center space-x-2 border border-red-200 z-50 animate-fade-in">
                        <XCircle className="h-5 w-5 text-red-600" />
                        <span className="text-sm text-red-800">{message || 'Lưu không thành công'}</span>
                    </div>
                );

            default:
                return null;
        }
    };

    return getStatusUI();
};

export default SaveStatusIndicator;
