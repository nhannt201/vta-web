'use client';
import React, { useEffect, useState } from 'react';
import SlideUpModal from './SlideUpModal';
import CenterModal from './CenterModal';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  showCloseButton?: boolean;
  children: React.ReactNode;
  contentClassName?: string;
  mobileBreakpoint?: number;
  mobileProps?: {
    showDragHandle?: boolean;
    height?: 'auto' | 'tall' | 'medium' | 'short';
  };
  desktopProps?: {
    width?: 'small' | 'medium' | 'large' | 'xlarge';
    preventBackdropClose?: boolean;
  };
}

const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  showCloseButton = true,
  children,
  contentClassName = '',
  mobileBreakpoint = 768,
  mobileProps = {},
  desktopProps = {},
}) => {
  const [isMobile, setIsMobile] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  // Check if we're on mobile or desktop
  useEffect(() => {
    const checkIfMobile = () => {
      setIsMobile(window.innerWidth < mobileBreakpoint);
    };

    // Set mounted state for SSR
    setIsMounted(true);

    checkIfMobile();
    window.addEventListener('resize', checkIfMobile);

    return () => {
      window.removeEventListener('resize', checkIfMobile);
    };
  }, [mobileBreakpoint]);

  if (!isMounted) return null;

  return isMobile ? (
    <SlideUpModal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      showCloseButton={showCloseButton}
      contentClassName={contentClassName}
      showDragHandle={mobileProps.showDragHandle ?? true}
      height={mobileProps.height ?? 'auto'}
    >
      {children}
    </SlideUpModal>
  ) : (
    <CenterModal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      showCloseButton={showCloseButton}
      contentClassName={contentClassName}
      width={desktopProps.width ?? 'medium'}
      preventBackdropClose={desktopProps.preventBackdropClose ?? false}
    >
      {children}
    </CenterModal>
  );
};

export default Modal;
