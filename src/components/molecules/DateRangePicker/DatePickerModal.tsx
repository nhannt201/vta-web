import React from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import { DatePickerModalProps } from "./types";
import MobileCalendar from "./MobileCalendar";
import DesktopCalendar from "./DesktopCalendar";

const DatePickerModal: React.FC<DatePickerModalProps> = ({
  isOpen,
  closeModal,
  startDate,
  endDate,
  minDate,
  maxDate,
  mode,
  startPlaceholder,
  endPlaceholder,
  firstSelectedDate,
  selectionState,
  hoveredDate,
  onSelectDay,
  onMouseEnter,
  onMouseLeave,
  onQuickSelect,
  isMobile,
}) => {
  if (!isOpen) return null;

  const modalContent = (
    <div
      className={`fixed inset-0 ${
        isMobile ? "bg-black/50" : "bg-black/50 backdrop-blur-sm"
      } z-[9999] flex ${
        isMobile ? "items-end" : "items-center"
      } justify-center ${isMobile ? "p-0" : "p-4"}`}
    >
      <motion.div
        className={`bg-white shadow-2xl ${
          isMobile
            ? "w-full rounded-t-xl max-h-[80vh] overflow-hidden flex flex-col"
            : "rounded-xl max-w-md w-full max-h-[90vh] overflow-y-auto"
        }`}
        initial={isMobile ? { y: "100%" } : { scale: 0.95, opacity: 0 }}
        animate={isMobile ? { y: 0 } : { scale: 1, opacity: 1 }}
        exit={isMobile ? { y: "100%" } : { scale: 0.95, opacity: 0 }}
        transition={
          isMobile
            ? { type: "spring", damping: 25, stiffness: 300 }
            : { duration: 0.3 }
        }
      >
        {isMobile ? (
          <MobileCalendar
            startDate={startDate}
            endDate={endDate}
            minDate={minDate}
            maxDate={maxDate}
            mode={mode}
            startPlaceholder={startPlaceholder}
            endPlaceholder={endPlaceholder}
            firstSelectedDate={firstSelectedDate}
            selectionState={selectionState}
            hoveredDate={hoveredDate}
            onSelectDay={onSelectDay}
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
            onQuickSelect={onQuickSelect}
            onClose={closeModal}
          />
        ) : (
          <DesktopCalendar
            startDate={startDate}
            endDate={endDate}
            minDate={minDate}
            maxDate={maxDate}
            mode={mode}
            startPlaceholder={startPlaceholder}
            endPlaceholder={endPlaceholder}
            firstSelectedDate={firstSelectedDate}
            selectionState={selectionState}
            hoveredDate={hoveredDate}
            onSelectDay={onSelectDay}
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
            onQuickSelect={onQuickSelect}
            onClose={closeModal}
          />
        )}
      </motion.div>
    </div>
  );

  // Use createPortal to render the modal directly to document.body
  return createPortal(modalContent, document.body);
};

export default DatePickerModal;
