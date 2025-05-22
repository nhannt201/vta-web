'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { createPortal } from 'react-dom';
import {
  PhoneIcon,
  EnvelopeIcon,
  XMarkIcon,
  ChatBubbleLeftRightIcon,
} from '@heroicons/react/24/solid';
import Image from 'next/image';
import useModalStore from '@/store/useModalStore';
import { ContactConfig } from '@/types/siteConfig';

interface FixedActionButtonsProps {
  contactConfig?: ContactConfig;
}

const FixedActionButtons: React.FC<FixedActionButtonsProps> = ({ contactConfig }) => {
  // Tạo danh sách contact options dựa trên configuration
  const contactOptions = useMemo(() => {
    const options = [];

    // Thêm tùy chọn gọi điện nếu có số điện thoại
    if (contactConfig?.mainPhone) {
      options.push({
        id: 'call',
        name: 'Gọi điện',
        icon: <PhoneIcon className="h-6 w-6 text-blue-600" />,
        url: `tel:${contactConfig.mainPhone.replace(/\s+/g, '')}`,
        bgColor: 'bg-blue-100',
      });
    }    // Thêm tùy chọn Zalo nếu có đường dẫn trong socialLinks
    if (contactConfig?.socialLinks?.zalo) {
      options.push({
        id: 'zalo',
        name: 'Chat Zalo',
        icon: '/images/social/zalo.png',
        url: contactConfig.socialLinks.zalo,
        bgColor: 'bg-blue-100',
      });
    }

    // Thêm tùy chọn Messenger nếu có đường dẫn
    if (contactConfig?.messengerUrl) {
      options.push({
        id: 'messenger',
        name: 'Messenger',
        icon: '/images/social/messenger.png',
        url: contactConfig.messengerUrl,
        bgColor: 'bg-blue-100',
      });
    }

    // Thêm tùy chọn email nếu có email hỗ trợ
    if (contactConfig?.supportEmail) {
      options.push({
        id: 'email',
        name: 'Email',
        icon: <EnvelopeIcon className="h-6 w-6 text-blue-600" />,
        url: `mailto:${contactConfig.supportEmail}`,
        bgColor: 'bg-blue-100',
      });
    }

    // Nếu không có tùy chọn nào, sử dụng giá trị mặc định
    if (options.length === 0) {
      return [
        {
          id: 'call',
          name: 'Gọi điện',
          icon: <PhoneIcon className="h-6 w-6 text-blue-600" />,
          url: 'tel:1900232389',
          bgColor: 'bg-blue-100',
        },
        {
          id: 'email',
          name: 'Email',
          icon: <EnvelopeIcon className="h-6 w-6 text-blue-600" />,
          url: 'mailto:info@vietnam-tickets.com',
          bgColor: 'bg-blue-100',
        }
      ];
    }

    return options;
  }, [contactConfig]);
  const customPosition = useModalStore(state => state.buttonsPosition);

  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [activeIcon, setActiveIcon] = useState<'phone' | 'chat'>('phone');
  const [isMounted, setIsMounted] = useState(false);

  // Get state from modal store
  const isModalOpen = useModalStore(state => state.isModalOpen);
  const showFixedButtons = useModalStore(state => state.showFixedButtons);
  const showFixedButtonsMenu = useModalStore(
    state => state.showFixedButtonsMenu,
  );
  const setShowFixedButtonsMenu = useModalStore(
    state => state.setShowFixedButtonsMenu,
  );
  const hideFixedButtonsInPage = useModalStore(
    state => state.hideFixedButtonsInPage,
  );

  // Check if the component should render based on conditions
  const shouldRender = showFixedButtons || isOpen || showFixedButtonsMenu;
  // Check if modal should block rendering of fixed buttons
  const isBlockedByModal = isModalOpen;

  // Special case: We should still show the contact menu even on pages where fixed buttons are hidden
  const forceShowContactMenu = showFixedButtonsMenu && hideFixedButtonsInPage;

  // If menu should be shown through external control, set isOpen
  useEffect(() => {
    if (showFixedButtonsMenu) {
      setIsOpen(true);
      // Không cần tự động reset flag sau một khoảng thời gian ngắn
      // Chỉ reset khi người dùng đóng modal
    }
  }, [showFixedButtonsMenu]);

  // Wait for component to mount for client-side portal rendering
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Improved mobile detection with SSR handling
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768 || customPosition === 'top');
    };

    // Initial check (only in browser)
    if (typeof window !== 'undefined') {
      checkMobile();

      // Add resize listener
      window.addEventListener('resize', checkMobile);

      // Cleanup
      return () => window.removeEventListener('resize', checkMobile);
    }
  }, [customPosition]);

  // Cleanup class when component unmounts
  useEffect(() => {
    return () => {
      document.body.classList.remove('modal-open');
    };
  }, []);

  // Cycle between phone and chat icons
  useEffect(() => {
    const iconInterval = setInterval(() => {
      setActiveIcon(prev => (prev === 'phone' ? 'chat' : 'phone'));
    }, 5000);

    return () => clearInterval(iconInterval);
  }, []);

  // Toggle contact options panel with proper handling
  const toggleContactPanel = (e: React.MouseEvent) => {
    // Prevent default behavior
    e.preventDefault();
    e.stopPropagation();

    // Toggle isOpen state
    const newIsOpen = !isOpen;
    setIsOpen(newIsOpen);

    // Reset showFixedButtonsMenu in store when closing modal
    // This ensures we can open it again on next click
    if (!newIsOpen) {
      setShowFixedButtonsMenu(false);
    }
  };

  // Render mobile modal using portal without affecting scroll position
  const renderMobileModal = () => {
    if (!isMounted || !isOpen || !isMobile) return null;

    return createPortal(
      <div
        className="fixed inset-0 bg-gray-900/90 backdrop-blur-md z-[9999] flex items-center overflow-y-auto py-10 px-4"
        style={{
          // This positioning ensures the modal appears where you are on the page
          top: 0,
          bottom: 0,
          left: 0,
          right: 0,
        }}
        onClick={e => {
          if (e.target === e.currentTarget) {
            toggleContactPanel(e);
          }
        }}
      >
        <div className="w-full max-w-md mx-auto my-auto">
          {/* Header */}
          <div className="text-center mb-6">
            <motion.div
              className="inline-flex rounded-full bg-blue-600/20 p-3 mb-4"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: 0.2 }}
            >
              <ChatBubbleLeftRightIcon className="h-10 w-10 text-blue-400" />
            </motion.div>
            <motion.h2
              className="text-white text-2xl font-bold"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.2 }}
            >
              Liên hệ với chúng tôi
            </motion.h2>
            <motion.p
              className="text-gray-300 mt-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.3 }}
            >
              Chọn phương thức liên hệ phù hợp
            </motion.p>
          </div>

          {/* Contact options grid - Improved for mobile touch */}
          <div className="grid grid-cols-2 gap-4">            {contactOptions.map((option, index) => (<motion.a
              key={option.id}
              href={option.url}
              onClick={() => {
                setIsOpen(false); // Just close the modal without preventing default behavior
                setShowFixedButtonsMenu(false); // Reset menu state
              }}
              target={
                option.url && option.id !== 'call' ? '_blank' : undefined
              }
              rel="noopener noreferrer"
              className="bg-white/20 backdrop-blur-sm rounded-xl p-4 flex flex-col items-center text-center cursor-pointer shadow-lg touch-manipulation"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.15 + index * 0.08 }}
              whileHover={{
                scale: 1.03,
                backgroundColor: 'rgba(255,255,255,0.3)',
              }}
              whileTap={{ scale: 0.97 }}
            >
              <div
                className={`w-14 h-14 rounded-full flex items-center justify-center ${option.bgColor || 'bg-white'
                  } mb-2 shadow-md`}
              >
                {typeof option.icon === 'string' ? (
                  <div className="w-7 h-7 relative">
                    <Image
                      src={option.icon}
                      alt={option.name}
                      fill
                      sizes="28px"
                      className="object-contain"
                    />
                  </div>
                ) : (
                  <div className="scale-110">{option.icon}</div>
                )}
              </div>
              <span className="text-white font-medium text-base mt-1">
                {option.name}
              </span>
            </motion.a>
            ))}
          </div>

          {/* Close button - Enhanced for better touch experience */}
          <motion.button
            onClick={toggleContactPanel}
            className="mt-6 w-full bg-white/20 hover:bg-white/30 text-white py-4 rounded-xl font-medium shadow-lg text-lg touch-manipulation"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.5 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Đóng
          </motion.button>
        </div>
      </div>,
      document.body,
    );
  };

  // Generate position classes based on customPosition
  const positionClasses =
    customPosition === 'top'
      ? 'top-20 sm:top-24' // Position below header with some margin, adjust values as needed
      : 'bottom-6'; // Keep the original bottom positioning

  // Instead of returning null when we shouldn't render, we'll return early with an empty fragment
  if (
    !shouldRender ||
    isBlockedByModal ||
    (!forceShowContactMenu && hideFixedButtonsInPage)
  ) {
    return <></>;
  }

  return (
    <>
      <div className={`fixed right-6 ${positionClasses} z-[1000]`}>
        {/* Main contact button with dynamic icon and pulse effect */}
        <motion.button
          onClick={toggleContactPanel}
          className="cursor-pointer relative z-[1000] rounded-full bg-blue-600 p-4 sm:p-3.5 text-white shadow-lg flex items-center justify-center touch-manipulation"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          aria-label="Mở tùy chọn liên hệ"
        >
          {/* Animated content with fixed size to prevent button expansion */}
          <div className="relative h-6 w-6">
            {/* Animated Phone/Chat Icon - only show when not open */}
            <AnimatePresence mode="wait">
              {!isOpen ? (
                <motion.div
                  key={activeIcon}
                  className="absolute inset-0 flex items-center justify-center"
                  initial={{ opacity: 0, rotateY: -90 }}
                  animate={{
                    opacity: 1,
                    rotateY: 0,
                    rotate:
                      activeIcon === 'phone' ? [0, -10, 10, -10, 10, 0] : 0,
                  }}
                  exit={{ opacity: 0, rotateY: 90 }}
                  transition={{
                    duration: 0.3,
                    rotate: {
                      duration: 2,
                      repeat: activeIcon === 'phone' ? Infinity : 0,
                      repeatDelay: 3,
                    },
                  }}
                >
                  {activeIcon === 'phone' ? (
                    <PhoneIcon className="h-6 w-6" />
                  ) : (
                    <ChatBubbleLeftRightIcon className="h-6 w-6" />
                  )}
                </motion.div>
              ) : null}
            </AnimatePresence>

            {/* X icon when open */}
            <AnimatePresence mode="wait">
              {isOpen && (
                <motion.div
                  className="absolute inset-0 flex items-center justify-center"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <XMarkIcon className="h-6 w-6" />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Pulse effect */}
          <motion.div
            className="absolute inset-0 rounded-full border border-white"
            initial={{ opacity: 0, scale: 1 }}
            animate={{
              opacity: [0, 0.4, 0],
              scale: [1, 1.5, 1.8],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              repeatDelay: 1,
            }}
          />
        </motion.button>

        {/* Mobile modal rendered via portal */}
        {renderMobileModal()}

        {/* Desktop popover with improved styling */}
        {!isMobile && (
          <AnimatePresence>
            {isOpen && (
              <motion.div
                className="absolute bottom-16 right-0 bg-white rounded-lg shadow-xl border border-gray-200 w-64 overflow-hidden z-[999]"
                initial={{ opacity: 0, scale: 0.9, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 10 }}
                transition={{ duration: 0.2 }}
              >
                <div className="p-3 bg-blue-600 text-white">
                  <h3 className="text-sm font-semibold">
                    Liên hệ với chúng tôi
                  </h3>
                </div>

                <div className="p-2">
                  {contactOptions.map((option, index) => (
                    <motion.a key={option.id}
                      href={option.url}
                      target={
                        option.url && option.id !== 'call'
                          ? '_blank'
                          : undefined
                      }
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-2.5 hover:bg-gray-50 rounded-md transition-colors cursor-pointer"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.2, delay: 0.05 * index }}
                      whileHover={{ x: 3 }}
                    >
                      <div
                        className={`w-9 h-9 rounded-full flex items-center justify-center ${option.bgColor || 'bg-white border border-gray-200'
                          }`}
                      >
                        {typeof option.icon === 'string' ? (
                          <div className="w-5 h-5 relative">
                            <Image
                              src={option.icon}
                              alt={option.name}
                              fill
                              sizes="20px"
                              className="object-contain"
                            />
                          </div>
                        ) : (
                          option.icon
                        )}
                      </div>
                      <span className="text-sm font-medium text-gray-800">
                        {option.name}
                      </span>
                    </motion.a>
                  ))}
                </div>

                {/* Arrow pointing to the main button */}
                <div className="absolute right-5 -bottom-2 w-4 h-4 bg-white rotate-45 border-r border-b border-gray-200" />
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </div>
    </>
  );
};

export default FixedActionButtons;
