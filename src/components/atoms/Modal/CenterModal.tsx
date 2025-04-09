'use client';
import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { createPortal } from 'react-dom';
import { XMarkIcon } from '@heroicons/react/24/outline';
import ModalBackdrop from './ModalBackdrop';
import useModalStore from '@/store/useModalStore';

interface CenterModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  showCloseButton?: boolean;
  width?: 'small' | 'medium' | 'large' | 'xlarge';
  children: React.ReactNode;
  contentClassName?: string;
  preventBackdropClose?: boolean;
}

const CenterModal: React.FC<CenterModalProps> = ({
  isOpen,
  onClose,
  title,
  showCloseButton = true,
  width = 'medium',
  children,
  contentClassName = '',
  preventBackdropClose = false,
}) => {
  const contentRef = useRef<HTMLDivElement>(null);
  const setModalOpen = useModalStore(state => state.setModalOpen);

  // Handle body scroll locking
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setModalOpen(true);
    } else {
      document.body.style.overflow = '';
      setModalOpen(false);
    }
    return () => {
      document.body.style.overflow = '';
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

  const widthClass =
    width === 'small'
      ? 'max-w-md'
      : width === 'medium'
        ? 'max-w-2xl'
        : width === 'large'
          ? 'max-w-4xl'
          : 'max-w-6xl';

  const handleBackdropClick = preventBackdropClose ? undefined : onClose;

  const modalContent = (
    <>
      <ModalBackdrop onClose={handleBackdropClick} />
      <div
        className="fixed inset-0 overflow-y-auto flex items-center justify-center z-[60]"
        onClick={handleBackdropClick}
      >
        <motion.div
          ref={contentRef}
          className={`relative w-full ${widthClass} mx-auto my-8 px-4`}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{
            type: 'spring',
            damping: 30,
            stiffness: 500,
          }}
          onClick={e => e.stopPropagation()}
        >
          <div
            className={`bg-white rounded-xl shadow-xl overflow-hidden max-h-[85vh] flex flex-col ${contentClassName}`}
          >
            {/* Modal header */}
            {(title || showCloseButton) && (
              <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center sticky top-0 bg-white z-10">
                {title && (
                  <h2 className="text-xl font-semibold text-gray-800">
                    {title}
                  </h2>
                )}
                {showCloseButton && (
                  <button
                    onClick={onClose}
                    className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                    aria-label="Đóng"
                  >
                    <XMarkIcon className="h-6 w-6 text-gray-500" />
                  </button>
                )}
              </div>
            )}

            {/* Content area with scrolling */}
            <div className="flex-grow overflow-y-auto">{children}</div>
          </div>
        </motion.div>
      </div>
    </>
  );

  return createPortal(modalContent, document.body);
};

export default CenterModal;
