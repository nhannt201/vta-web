'use client';

import { usePathname } from 'next/navigation';
import LayoutWrapper from '@/components/layouts/LayoutWrapper';
import useModalStore from '@/store/useModalStore';
import { useEffect, useState } from 'react';

export default function ClientProvider({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();
    const buttonsPosition = useModalStore(state => state.buttonsPosition);
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    if (!isMounted) return null;

    // Lấy path sạch không có query params
    const cleanPath = pathname?.split('?')[0] || '';

    // Kiểm tra nếu là trang chủ
    const isHomePage = cleanPath === '/';

    return (
        <>
            {isHomePage ? (
                children
            ) : (
                <>
                    <LayoutWrapper>
                        {children}
                    </LayoutWrapper>
                    {/* FixedActionButtons được đặt bên ngoài để có thể hiển thị toàn cục */}
                </>
            )}
        </>
    );
}