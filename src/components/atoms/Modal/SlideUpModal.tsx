import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { createPortal } from "react-dom";
import { XMarkIcon } from "@heroicons/react/24/outline";
import ModalBackdrop from "./ModalBackdrop";
import useModalStore from "@/store/useModalStore";

interface SlideUpModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  showDragHandle?: boolean;
  showCloseButton?: boolean;
  height?: "auto" | "tall" | "medium" | "short";
  children: React.ReactNode;
  contentClassName?: string;
}

const SlideUpModal: React.FC<SlideUpModalProps> = ({
  isOpen,
  onClose,
  title,
  showDragHandle = false,
  showCloseButton = true,
  height = "auto",
  children,
  contentClassName = "",
}) => {
  const contentRef = useRef<HTMLDivElement>(null);
  const setModalOpen = useModalStore((state) => state.setModalOpen);

  // Set modal state in store and handle body scroll locking
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      setModalOpen(true);
    } else {
      document.body.style.overflow = "";
      setModalOpen(false);
    }
    return () => {
      document.body.style.overflow = "";
      setModalOpen(false);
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

  const heightClass =
    height === "short"
      ? "max-h-[50vh]"
      : height === "medium"
      ? "max-h-[70vh]"
      : height === "tall"
      ? "max-h-[90vh]"
      : "max-h-[90vh]";

  const modalContent = (
    <>
      <ModalBackdrop onClose={onClose} />
      <motion.div
        className="fixed bottom-0 inset-x-0 z-[60]"
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
      >
        <div
          ref={contentRef}
          className={`bg-white rounded-t-2xl shadow-xl ${heightClass} flex flex-col overflow-hidden ${contentClassName}`}
        >
          {/* Drag handle */}
          {showDragHandle && (
            <div
              className="w-full flex justify-center py-2 cursor-pointer"
              onClick={onClose}
            >
              <div className="w-12 h-1.5 bg-gray-300 rounded-full"></div>
            </div>
          )}

          {/* Header with title and close button */}
          {(title || showCloseButton) && (
            <div className="px-4 sm:px-6 py-3 border-b border-gray-200 flex justify-between items-center sticky top-0 bg-white z-10">
              {title && (
                <h2 className="text-lg font-semibold text-gray-800">{title}</h2>
              )}
              {showCloseButton && (
                <button
                  onClick={onClose}
                  className="p-1 rounded-full hover:bg-gray-100 transition-colors"
                  aria-label="Đóng"
                >
                  <XMarkIcon className="h-6 w-6 text-gray-500" />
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

export default SlideUpModal;
