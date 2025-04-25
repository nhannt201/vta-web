'use client';
import React, { useEffect, useState } from 'react';
import { Inter } from 'next/font/google';
import useAdminStore from '@/store/useAdminStore';
import LoginTemplate from '@/components/templates/AdminTemplate/LoginTemplate';
import Loading from '@/components/atoms/Loading';
import '@/styles/globals.css';
import { QueryProvider } from '@/components/providers/QueryProvider';

// Load Inter font
const inter = Inter({ subsets: ['latin'] });

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const { isAuthenticated, initialize, isInitialized, checkAuth, isLoading } = useAdminStore();
    const [authChecked, setAuthChecked] = useState(false);

    // Initialize the store and check authentication status
    useEffect(() => {
        const initAuth = async () => {
            if (!isInitialized) {
                initialize();
            }

            // Check authentication status
            await checkAuth();
            setAuthChecked(true);
        };

        initAuth();
    }, [initialize, isInitialized, checkAuth]);

    // Show loading state while checking authentication
    if (isLoading || !authChecked) {
        return (
            <html lang="vi">
                <head>
                    <title>Vietnam Tickets Admin - Đang tải</title>
                    <meta name="viewport" content="width=device-width, initial-scale=1" />
                </head>
                <body className={`antialiased ${inter.className} suppressHydrationWarning`}>
                    <Loading size="lg" fullScreen={true} showText={true} />
                </body>
            </html>
        );
    }

    // If not authenticated, show login page
    if (!isAuthenticated) {
        return (
            <html lang="vi">
                <head>
                    <title>Vietnam Tickets Admin - Đăng nhập</title>
                    <meta name="viewport" content="width=device-width, initial-scale=1" />
                </head>
                <body className={`antialiased ${inter.className} suppressHydrationWarning`}>
                    <QueryProvider>
                        <LoginTemplate />
                    </QueryProvider>
                </body>
            </html>
        );
    }

    // Otherwise, render the admin dashboard layout with children
    return (
        <html lang="vi">
            <head>
                <title>Vietnam Tickets Admin</title>
                <meta name="viewport" content="width=device-width, initial-scale=1" />
            </head>
            <body className={`antialiased ${inter.className} suppressHydrationWarning`}>
                <QueryProvider>
                    <div className="min-h-screen bg-gray-100">
                        {children}
                    </div>
                </QueryProvider>
            </body>
        </html>
    );
}
