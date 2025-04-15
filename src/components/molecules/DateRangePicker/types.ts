export type DateSelectionMode = 'single' | 'range' | 'birthday';
export type SelectionState = 'start' | 'end' | null;
export type ViewMode = 'days' | 'months' | 'years';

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
  showFloatingLabel?: boolean;
  yearRange?: {
    start: number;
    end: number;
  };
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
  viewMode?: ViewMode;
  onViewModeChange?: (mode: ViewMode) => void;
  yearRange?: {
    start: number;
    end: number;
  };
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
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
  yearRange?: {
    start: number;
    end: number;
  };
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
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
  yearRange?: {
    start: number;
    end: number;
  };
}
