'use client';
import React, { useState, useEffect } from 'react';
import { ShareIcon, PhoneIcon } from '@heroicons/react/24/outline';
import { motion } from 'framer-motion'; // Import motion from framer-motion
import SlideUpModal from '@/components/atoms/Modal/SlideUpModal';
import useModalStore from '@/store/useModalStore';
import ShareButtons from '@/components/templates/NewsDetailTemplate/ShareButtons';

interface MobileNewsDetailBottomNavProps {
    title: string;
}

const MobileNewsDetailBottomNav: React.FC<MobileNewsDetailBottomNavProps> = ({
    title,
}) => {
    const [isShareModalOpen, setIsShareModalOpen] = useState(false);
    const [isVisible, setIsVisible] = useState(false);
    const setModalOpen = useModalStore(state => state.setModalOpen);
    const setButtonsPosition = useModalStore(state => state.setButtonsPosition);
    const setShowFixedButtons = useModalStore(state => state.setShowFixedButtons);

    // Set buttons position to top when this component is mounted
    useEffect(() => {
        const checkVisibility = () => {
            const shouldBeVisible = window.innerWidth <= 1024;
            setIsVisible(shouldBeVisible);

            // Set buttons position to top when visible on mobile
            if (shouldBeVisible) {
                setButtonsPosition('top');
                // Hide fixed buttons when this component is visible
                setShowFixedButtons(false);
            } else {
                // Show fixed buttons on desktop
                setShowFixedButtons(true);
            }
        };

        // Check on mount and window resize
        checkVisibility();
        window.addEventListener('resize', checkVisibility);

        return () => {
            window.removeEventListener('resize', checkVisibility);
            // Reset when unmounted
            setShowFixedButtons(true);
        };
    }, [setButtonsPosition, setShowFixedButtons]);

    // Update modal state when share modal is opened/closed
    useEffect(() => {
        setModalOpen(isShareModalOpen);
    }, [isShareModalOpen, setModalOpen]);

    // Handle contact button click - show the fixed buttons menu
    const handleContactClick = () => {
        useModalStore.getState().openContactMenu();
    };

    // Don't render if not visible (larger screens)
    if (!isVisible) {
        return null;
    }

    return (
        <>
            {/* Bottom navigation bar - Height matched with MobileNewsBottomNav */}
            <motion.div
                className="fixed bottom-0 left-0 right-0 bg-gray-900 border-t border-gray-700 shadow-lg z-40"
                initial={{ y: 100 }} // Start position below the screen
                animate={{ y: 0 }} // End position at normal position
                transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 30,
                    duration: 0.4
                }}
            >
                <div className="grid grid-cols-2 h-16 divide-x divide-gray-700">
                    {/* Share Button */}
                    <button
                        onClick={() => setIsShareModalOpen(true)}
                        className="flex flex-col items-center justify-center text-xs text-gray-300 hover:text-white transition-colors"
                    >
                        <ShareIcon className="h-5 w-5 mb-1" />
                        <span>Chia sẻ</span>
                    </button>

                    {/* Contact button */}
                    <button
                        onClick={handleContactClick}
                        className="flex flex-col items-center justify-center text-xs text-gray-300 hover:text-white transition-colors"
                    >
                        <PhoneIcon className="h-5 w-5 mb-1" />
                        <span>Liên hệ</span>
                    </button>
                </div>
            </motion.div>

            {/* Share Modal */}
            <SlideUpModal
                isOpen={isShareModalOpen}
                onClose={() => setIsShareModalOpen(false)}
                title="Chia sẻ bài viết"
                height="short"
            >
                <div className="flex flex-col h-full">
                    <div className="flex-grow p-4 overflow-y-auto">
                        <p className="text-gray-700 mb-4 text-sm">
                            Chia sẻ bài viết &quot;{title}&quot; với bạn bè
                        </p>

                        <div className="mb-0">
                            <ShareButtons />
                        </div>
                    </div>

                    {/* Bottom fixed apply button for better UX - same style as MobileNewsBottomNav */}
                    <div className="sticky bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-200">
                        <button
                            onClick={() => setIsShareModalOpen(false)}
                            className="w-full py-3 bg-blue-600 text-white font-medium rounded-lg"
                        >
                            Đóng
                        </button>
                    </div>
                </div>
            </SlideUpModal>
        </>
    );
};

export default MobileNewsDetailBottomNav;
