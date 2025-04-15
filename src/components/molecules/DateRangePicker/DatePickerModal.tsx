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

  // Common calendar props
  const calendarProps = {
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
    onClose: closeModal,
    viewMode,
    onViewModeChange: onViewModeChange || ((_: any) => { }),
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
