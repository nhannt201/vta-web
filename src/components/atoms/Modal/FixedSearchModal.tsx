'use client';
import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { createPortal } from 'react-dom';
import { XMarkIcon } from '@heroicons/react/24/outline';
import ModalBackdrop from './ModalBackdrop';
import useModalStore from '@/store/useModalStore';

interface FixedSearchModalProps {
    isOpen: boolean;
    onClose: () => void;
    title?: string;
    showCloseButton?: boolean;
    children: React.ReactNode;
    contentClassName?: string;
    zIndex?: number;
}

const FixedSearchModal: React.FC<FixedSearchModalProps> = ({
    isOpen,
    onClose,
    title,
    showCloseButton = true,
    children,
    contentClassName = '',
    zIndex = 60,
}) => {
    const contentRef = useRef<HTMLDivElement>(null);
    const setModalOpen = useModalStore(state => state.setModalOpen);
    // Handle body scroll locking and prevent keyboard from closing modal
    useEffect(() => {
        setModalOpen(isOpen);

        // Handle keyboard showing/hiding
        const handleResize = () => {
            if (contentRef.current) {
                // Ensure the modal stays visible even when keyboard shows
                contentRef.current.style.height = `${window.innerHeight}px`;
            }
        };

        if (isOpen) {
            // Initial height set
            handleResize();
            window.addEventListener('resize', handleResize);
        }

        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, [isOpen, setModalOpen]);

    // Only render on client-side
    const [isMounted, setIsMounted] = React.useState(false);
    useEffect(() => {
        setIsMounted(true);
        return () => setIsMounted(false);
    }, []);

    if (!isMounted) return null;
    if (!isOpen) return null;

    const modalContent = (
        <>
            <ModalBackdrop onClose={onClose} zIndex={zIndex - 10} />      <motion.div
                className="fixed inset-0 flex flex-col"
                style={{ zIndex }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
            >
                <div
                    ref={contentRef}
                    className={`bg-white w-full h-full flex flex-col overflow-hidden ${contentClassName}`}
                    style={{ paddingBottom: 'env(safe-area-inset-bottom)' }} // iOS safe area support
                >
                    {/* Header with title and close button */}
                    {(title || showCloseButton) && (
                        <div className="px-4 sm:px-6 py-3 border-b border-gray-200 flex justify-between items-center sticky top-0 bg-white z-10">
                            {title && (
                                <h2 className="text-base sm:text-lg font-semibold text-gray-800">
                                    {title}
                                </h2>
                            )}
                            {showCloseButton && (
                                <button
                                    onClick={onClose}
                                    className="p-1 rounded-full hover:bg-gray-100 transition-colors"
                                    aria-label="Đóng"
                                >
                                    <XMarkIcon className="h-5 w-5 sm:h-6 sm:w-6 text-gray-500" />
                                </button>
                            )}
                        </div>
                    )}

                    {/* Content area with scrolling */}
                    <div className="overflow-y-auto flex-grow">{children}</div>
                </div>
            </motion.div>
        </>
    );

    return createPortal(modalContent, document.body);
};

export default FixedSearchModal;
