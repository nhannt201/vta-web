import React from 'react';
import { format, parseISO } from 'date-fns';
import { vi } from 'date-fns/locale';
import { 
  PaperAirplaneIcon,
  CalendarDaysIcon,
  UserGroupIcon,
} from '@heroicons/react/24/outline';
import Button from '../../atoms/Button';

interface SearchSummaryProps {
  origin: string;
  destination: string;
  departDate: string;
  returnDate?: string;
  tripType: 'roundtrip' | 'oneway' | 'multicity';
  passengers: {
    adults: number;
    children: number;
    infants: number;
  };
  onChangeSearch?: () => void;
}

const SearchSummary: React.FC<SearchSummaryProps> = ({
  origin,
  destination,
  departDate,
  returnDate,
  tripType,
  passengers,
  onChangeSearch
}) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-4">
      <div className="flex flex-wrap items-center justify-between">
        <div className="flex items-center mb-2 md:mb-0">
          <PaperAirplaneIcon className="h-5 w-5 text-blue-500 mr-2 rotate-45" />
          <div>
            <h2 className="text-lg font-semibold">
              {origin} {tripType === 'roundtrip' ? '↔' : '→'} {destination}
            </h2>
            <div className="text-sm text-gray-500 flex flex-wrap items-center">
              <span className="flex items-center mr-4">
                <CalendarDaysIcon className="h-4 w-4 mr-1" />
                {format(parseISO(departDate), 'dd/MM/yyyy', { locale: vi })}
                {tripType === 'roundtrip' && returnDate && 
                  ` - ${format(parseISO(returnDate), 'dd/MM/yyyy', { locale: vi })}`}
              </span>
              <span className="flex items-center">
                <UserGroupIcon className="h-4 w-4 mr-1" />
                {passengers.adults} người lớn
                {passengers.children > 0 && `, ${passengers.children} trẻ em`}
                {passengers.infants > 0 && `, ${passengers.infants} em bé`}
              </span>
            </div>
          </div>
        </div>
        
        {onChangeSearch && (
          <Button 
            variant="outline" 
            size="sm" 
            onClick={onChangeSearch}
          >
            Thay đổi tìm kiếm
          </Button>
        )}
      </div>
    </div>
  );
};

export default SearchSummary;
