import React from 'react';
import Image from 'next/image';
import { PaperAirplaneIcon } from '@heroicons/react/24/outline';
import Button from '../../atoms/Button';
import { formatTime, formatDuration } from '@/utility/date';

interface FlightCardProps {
  flight: {
    id: string;
    airline: {
      id: string;
      name: string;
      logo?: string;
    };
    flightNumber: string;
    origin: string;
    destination: string;
    departureTime: string;
    arrivalTime: string;
    duration: number;
    price: number;
    stops: number;
    seatsAvailable: number;
    stopDetails?: Array<{
      airport: string;
      duration: number;
    }>;
  };
  onSelect: (flightId: string) => void;
}

const FlightCard: React.FC<FlightCardProps> = ({ flight, onSelect }) => {
  // Format currency (VND)
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('vi-VN', { 
      style: 'currency', 
      currency: 'VND',
      maximumFractionDigits: 0
    }).format(value);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow">
      <div className="flex flex-col md:flex-row md:items-center">
        {/* Airline info */}
        <div className="md:w-1/5 mb-3 md:mb-0 flex flex-col items-center">
          <div className="h-10 w-10 relative mb-1">
            {flight.airline.logo ? (
              <Image 
                src={flight.airline.logo} 
                alt={flight.airline.name}
                fill
                className="object-contain"
                sizes="40px" // Add appropriate size for the logo
              />
            ) : (
              <div className="h-10 w-10 bg-gray-200 rounded-full flex items-center justify-center">
                <PaperAirplaneIcon className="h-6 w-6 text-gray-500" />
              </div>
            )}
          </div>
          <div className="text-center">
            <div className="font-medium">{flight.airline.name}</div>
            <div className="text-xs text-gray-500">{flight.flightNumber}</div>
          </div>
        </div>
        
        {/* Flight info */}
        <div className="md:w-3/5 flex items-center justify-between">
          {/* Departure */}
          <div className="text-center">
            <div className="text-xl font-bold">{formatTime(flight.departureTime)}</div>
            <div className="text-sm text-gray-500">{flight.origin}</div>
          </div>
          
          {/* Duration & Stops */}
          <div className="flex flex-col items-center px-3">
            <div className="text-xs text-gray-500 mb-1">
              {formatDuration(flight.duration)}
            </div>
            <div className="relative w-24 md:w-32 h-px bg-gray-300">
              {flight.stops > 0 && (
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-gray-400 rounded-full" />
              )}
            </div>
            <div className="text-xs text-gray-500 mt-1">
              {flight.stops === 0 ? 'Bay thẳng' : `${flight.stops} điểm dừng`}
            </div>
            {flight.stops > 0 && flight.stopDetails && (
              <div className="text-xs text-gray-500">
                {flight.stopDetails[0].airport} ({formatDuration(flight.stopDetails[0].duration)})
              </div>
            )}
          </div>
          
          {/* Arrival */}
          <div className="text-center">
            <div className="text-xl font-bold">{formatTime(flight.arrivalTime)}</div>
            <div className="text-sm text-gray-500">{flight.destination}</div>
          </div>
        </div>
        
        {/* Price & Book */}
        <div className="md:w-1/5 mt-4 md:mt-0 text-center">
          <div className="text-2xl font-bold text-blue-600 mb-2">
            {formatCurrency(flight.price)}
          </div>
          <Button 
            variant="primary" 
            size="sm" 
            className="w-full"
            onClick={() => onSelect(flight.id)}
          >
            Chọn
          </Button>
          <div className="text-xs text-green-600 mt-1">
            Còn {flight.seatsAvailable} chỗ
          </div>
        </div>
      </div>
    </div>
  );
};

export default FlightCard;
