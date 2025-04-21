
'use client';
import React, { useEffect } from 'react';
import { Inter } from 'next/font/google';
import useAdminStore from '@/store/useAdminStore';
import LoginTemplate from '@/components/templates/AdminTemplate/LoginTemplate';
import '@/styles/globals.css';
import { QueryProvider } from '@/components/providers/QueryProvider';
import Script from 'next/script';

// Load Inter font
const inter = Inter({ subsets: ['latin'] });


export default function AdminLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const { isAuthenticated, initialize, isInitialized } = useAdminStore();

    // Initialize the store on component mount
    useEffect(() => {
        if (!isInitialized) {
            initialize();
        }
    }, [initialize, isInitialized]);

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
                    {/* FontAwesome Script */}
                    <Script
                        src="https://kit.fontawesome.com/your-fontawesome-kit.js"
                        crossOrigin="anonymous"
                    />
                </body>
            </html>
        );
    }

    // Otherwise, render the admin dashboard layout with children
    return (
        <html lang="vi">                <head>
            <title>Vietnam Tickets Admin</title>
            <meta name="viewport" content="width=device-width, initial-scale=1" />
            {/* Add FontAwesome for icons */}
            <link
                rel="stylesheet"
                href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
                integrity="sha512-iecdLmaskl7CVkqkXNQ/ZH/XLlvWZOJyj7Yy7tcenmpD1ypASozpmT/E0iPtmFIB46ZmdtAc9eNBvH0H/ZpiBw=="
                crossOrigin="anonymous"
                referrerPolicy="no-referrer"
            />
        </head>
            <body className={`antialiased ${inter.className}`}>
                <QueryProvider>
                    <div className="min-h-screen bg-gray-100">
                        {children}
                    </div>
                </QueryProvider>
                {/* FontAwesome Script */}
                <Script
                    src="https://kit.fontawesome.com/your-fontawesome-kit.js"
                    crossOrigin="anonymous"
                />
            </body>
        </html>
    );
}
