'use client';
import React from 'react';
import { DatePickerModalProps } from './types';
import MobileCalendar from './MobileCalendar';
import DesktopCalendar from './DesktopCalendar';
import { CenterModal, SlideUpModal } from '@/components/atoms/Modal';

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
  viewMode = 'days',
  onViewModeChange,
  yearRange,
}) => {
  if (!isOpen) return null;

  // Provide a default implementation for onViewModeChange if it's not provided
  const handleViewModeChange = onViewModeChange || (() => { });

  // Common calendar props with default implementations for optional callbacks
  const calendarProps = {
    startDate,
    endDate,
    minDate,
    maxDate,
    mode,
    startPlaceholder: startPlaceholder || 'Ngày bắt đầu',
    endPlaceholder: endPlaceholder || 'Ngày kết thúc',
    firstSelectedDate,
    selectionState,
    hoveredDate,
    onSelectDay,
    onMouseEnter: onMouseEnter || (() => { }),
    onMouseLeave: onMouseLeave || (() => { }),
    onQuickSelect,
    onClose: closeModal,
    viewMode,
    onViewModeChange: handleViewModeChange,
    yearRange,
  };

  return (
    <>
      {/* Desktop modal */}
      {!isMobile && (
        <CenterModal
          isOpen={isOpen}
          onClose={closeModal}
          title=""
          width="medium"
          showCloseButton={false}
        >
          <DesktopCalendar {...calendarProps} />
        </CenterModal>
      )}

      {/* Mobile modal */}
      {isMobile && (
        <SlideUpModal
          isOpen={isOpen}
          onClose={closeModal}
          title=""
          height="tall"
          showCloseButton={false}
        >
          <MobileCalendar {...calendarProps} />
        </SlideUpModal>
      )}
    </>
  );
};

export default DatePickerModal;
