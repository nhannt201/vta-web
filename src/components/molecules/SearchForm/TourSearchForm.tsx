'use client';
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { format, addDays } from 'date-fns';
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import Button from '../../atoms/Button';
import DateRangePicker from '../../molecules/DateRangePicker';
import { formStyles } from '@/styles/formStyles';
import LocationInput from '@/components/molecules/LocationInput';
import PassengersSelect from '@/components/molecules/PassengersSelect';

// Define passenger interface locally
interface Passengers {
  adults: number;
  children: number;
  infants: number;
}

const TourSearchForm: React.FC = () => {
  const router = useRouter();

  // Local state management instead of using SearchFormContext
  const [tourDestination, setTourDestination] = useState<string>('');
  const [tourStartDate, setTourStartDate] = useState<Date>(new Date());
  const [tourEndDate, setTourEndDate] = useState<Date>(addDays(new Date(), 5));
  const [tourPassengers, setTourPassengers] = useState<Passengers>({
    adults: 1,
    children: 0,
    infants: 0,
  });
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  // Helper function to toggle dropdown state
  const toggleDropdown = (dropdown: string) => {
    if (openDropdown === dropdown) {
      setOpenDropdown(null);
    } else {
      setOpenDropdown(dropdown);
    }
  };

  // State for detecting mobile view
  const [isMobileView, setIsMobileView] = useState(false);

  // Mobile detection
  useEffect(() => {
    const checkMobileView = () => {
      setIsMobileView(window.innerWidth < 1024);
    };

    checkMobileView();
    window.addEventListener('resize', checkMobileView);

    return () => {
      window.removeEventListener('resize', checkMobileView);
    };
  }, []);

  // Handle date changes
  const handleTourDateChange = (startDate: Date, endDate?: Date) => {
    setTourStartDate(startDate);
    if (endDate) {
      setTourEndDate(endDate);
    }
  };

  // Form submit handler - use URLSearchParams like HotelSearchForm
  const handleSearch = (e: React.FormEvent): void => {
    e.preventDefault();

    // Validate input if needed
    if (!tourDestination.trim()) {
      alert('Vui lòng nhập điểm đến');
      return;
    }

    // Calculate total travelers for URL
    const totalTravelers =
      tourPassengers.adults +
      tourPassengers.children +
      tourPassengers.infants;

    // Navigate with query params in the URL
    const queryString = new URLSearchParams({
      q: tourDestination,
      startDate: format(tourStartDate, 'yyyy-MM-dd'),
      endDate: format(tourEndDate, 'yyyy-MM-dd'),
      travelers: totalTravelers.toString(),
      adults: tourPassengers.adults.toString(),
      children: tourPassengers.children.toString(),
      infants: tourPassengers.infants.toString(),
    }).toString();

    router.push(`/tour-du-lich?${queryString}`);
  };

  return (
    <form onSubmit={handleSearch} className="flex flex-col space-y-4">
      {/* Tour destination input using LocationInput component */}
      <div>
        <LocationInput
          id="tour-destination"
          value={tourDestination}
          onChange={setTourDestination}
          placeholder="Bạn muốn du lịch đến đâu?"
          labelText="Điểm đến"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-4 space-y-1">
        <div className="relative">
          <DateRangePicker
            mode="range"
            startDate={tourStartDate}
            endDate={tourEndDate}
            onChange={handleTourDateChange}
            minDate={new Date()}
            startPlaceholder="Ngày đi"
            endPlaceholder="Ngày về"
          />
        </div>

        {/* Passengers - using PassengersSelect component */}
        <PassengersSelect
          passengers={tourPassengers}
          onChange={setTourPassengers}
          label="Số khách"
          isMobileView={isMobileView}
          isOpen={openDropdown === 'tourPassengers'}
          onToggle={() => toggleDropdown('tourPassengers')}
          dropdownId="tourPassengers"
        />
      </div>

      <div className="flex justify-center">
        <Button type="submit" className={formStyles.searchButton}>
          <MagnifyingGlassIcon className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
          Tìm kiếm
        </Button>
      </div>
    </form>
  );
};

export default TourSearchForm;
