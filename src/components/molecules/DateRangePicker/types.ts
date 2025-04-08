export type DateSelectionMode = 'single' | 'range';
export type SelectionState = 'start' | 'end' | null;

export interface DateRangePickerProps {
  mode?: DateSelectionMode;
  startDate: Date;
  endDate?: Date;
  onChange: (startDate: Date, endDate?: Date) => void;
  minDate?: Date;
  maxDate?: Date;
  placeholder?: string;
  startPlaceholder?: string;
  endPlaceholder?: string;
  className?: string;
}

export interface CalendarProps {
  currentMonth: number;
  currentYear: number;
  startDate?: Date;
  endDate?: Date;
  hoveredDate: Date | null;
  selectionState: SelectionState;
  minDate?: Date;
  maxDate?: Date;
  onDateClick: (date: Date) => void;
  onMouseEnter: (date: Date) => void;
  onMouseLeave: () => void;
}

export interface DatePickerModalProps {
  isOpen: boolean;
  closeModal: () => void;
  startDate?: Date;
  endDate?: Date;
  minDate?: Date;
  maxDate?: Date;
  mode: DateSelectionMode;
  startPlaceholder: string;
  endPlaceholder: string;
  firstSelectedDate: Date | null;
  selectionState: SelectionState;
  hoveredDate: Date | null;
  onSelectDay: (date: Date) => void;
  onMouseEnter: (date: Date) => void;
  onMouseLeave: () => void;
  onQuickSelect?: (today: Date, tomorrow: Date) => void;
  isMobile: boolean;
}

export interface MobileCalendarProps {
  startDate?: Date;
  endDate?: Date;
  minDate?: Date;
  maxDate?: Date;
  mode: DateSelectionMode;
  startPlaceholder: string;
  endPlaceholder: string;
  firstSelectedDate: Date | null;
  selectionState: SelectionState;
  hoveredDate: Date | null;
  onSelectDay: (date: Date) => void;
  onMouseEnter: (date: Date) => void;
  onMouseLeave: () => void;
  onQuickSelect?: (today: Date, tomorrow: Date) => void;
  onClose: () => void;
}

export interface DesktopCalendarProps {
  startDate?: Date;
  endDate?: Date;
  minDate?: Date;
  maxDate?: Date;
  mode: DateSelectionMode;
  startPlaceholder: string;
  endPlaceholder: string;
  firstSelectedDate: Date | null;
  selectionState: SelectionState;
  hoveredDate: Date | null;
  onSelectDay: (date: Date) => void;
  onMouseEnter: (date: Date) => void;
  onMouseLeave: () => void;
  onQuickSelect?: (today: Date, tomorrow: Date) => void;
  onClose: () => void;
}
