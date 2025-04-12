'use client';
import React, { createContext, useContext, useState, ReactNode } from 'react';
import { addDays } from 'date-fns';

// Define our own Airport interface instead of importing from config
export interface Airport {
  code: string;
  name: string;
  city: string;
  country: string;
  countryCode?: string;
}

interface Passengers {
  adults: number;
  children: number;
  infants: number;
}

interface SearchFormContextType {
  // Flight search related
  tripType: 'roundtrip' | 'oneway';
  setTripType: (type: 'roundtrip' | 'oneway') => void;
  origin: string;
  setOrigin: (origin: string) => void;
  destination: string;
  setDestination: (destination: string) => void;
  departDate: Date;
  setDepartDate: (date: Date) => void;
  returnDate: Date;
  setReturnDate: (date: Date) => void;
  passengers: Passengers;
  setPassengers: (passengers: Passengers) => void;

  // Hotel search related
  hotelLocation: string;
  setHotelLocation: (location: string) => void;
  checkInDate: Date;
  setCheckInDate: (date: Date) => void;
  checkOutDate: Date;
  setCheckOutDate: (date: Date) => void;
  rooms: number;
  setRooms: (rooms: number) => void;
  guests: number;
  setGuests: (guests: number) => void;

  // Tour search related
  tourDestination: string;
  setTourDestination: (destination: string) => void;
  tourStartDate: Date;
  setTourStartDate: (date: Date) => void;
  tourEndDate: Date;
  setTourEndDate: (date: Date) => void;
  tourPassengers: Passengers;
  setTourPassengers: (passengers: Passengers) => void;

  // Dropdown management
  openDropdown: string | null;
  setOpenDropdown: (dropdown: string | null) => void;
  toggleDropdown: (dropdown: string) => void;

  // Selected location objects - using our own Airport interface
  selectedOriginAirport: Airport | null;
  setSelectedOriginAirport: (airport: Airport | null) => void;
  selectedDestinationAirport: Airport | null;
  setSelectedDestinationAirport: (airport: Airport | null) => void;
}

const SearchFormContext = createContext<SearchFormContextType | undefined>(
  undefined,
);

export const useSearchForm = () => {
  const context = useContext(SearchFormContext);
  if (!context) {
    throw new Error(
      'useSearchForm must be used within a SearchFormContextProvider',
    );
  }
  return context;
};

export const SearchFormContextProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  // Flight search states
  const [tripType, setTripType] = useState<'roundtrip' | 'oneway'>('roundtrip');
  const [origin, setOrigin] = useState<string>('');
  const [destination, setDestination] = useState<string>('');
  const [departDate, setDepartDate] = useState<Date>(new Date());
  const [returnDate, setReturnDate] = useState<Date>(addDays(new Date(), 7));
  const [passengers, setPassengers] = useState<Passengers>({
    adults: 1,
    children: 0,
    infants: 0,
  });

  // Hotel search states
  const [hotelLocation, setHotelLocation] = useState<string>('');
  const [checkInDate, setCheckInDate] = useState<Date>(new Date());
  const [checkOutDate, setCheckOutDate] = useState<Date>(
    addDays(new Date(), 2),
  );
  const [rooms, setRooms] = useState<number>(1);
  const [guests, setGuests] = useState<number>(2);

  // Tour search states
  const [tourDestination, setTourDestination] = useState<string>('');
  const [tourStartDate, setTourStartDate] = useState<Date>(new Date());
  const [tourEndDate, setTourEndDate] = useState<Date>(addDays(new Date(), 5));
  const [tourPassengers, setTourPassengers] = useState<Passengers>({
    adults: 1,
    children: 0,
    infants: 0,
  });

  // Dropdown management
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  // Store selected airports as objects with our own Airport interface
  const [selectedOriginAirport, setSelectedOriginAirport] =
    useState<Airport | null>(null);
  const [selectedDestinationAirport, setSelectedDestinationAirport] =
    useState<Airport | null>(null);

  // Helper function to toggle dropdown state
  const toggleDropdown = (dropdown: string) => {
    if (openDropdown === dropdown) {
      setOpenDropdown(null);
    } else {
      setOpenDropdown(dropdown);
    }
  };

  return (
    <SearchFormContext.Provider
      value={{
        tripType,
        setTripType,
        origin,
        setOrigin,
        destination,
        setDestination,
        departDate,
        setDepartDate,
        returnDate,
        setReturnDate,
        passengers,
        setPassengers,

        hotelLocation,
        setHotelLocation,
        checkInDate,
        setCheckInDate,
        checkOutDate,
        setCheckOutDate,
        rooms,
        setRooms,
        guests,
        setGuests,

        tourDestination,
        setTourDestination,
        tourStartDate,
        setTourStartDate,
        tourEndDate,
        setTourEndDate,
        tourPassengers,
        setTourPassengers,

        openDropdown,
        setOpenDropdown,
        toggleDropdown,

        selectedOriginAirport,
        setSelectedOriginAirport,
        selectedDestinationAirport,
        setSelectedDestinationAirport,
      }}
    >
      {children}
    </SearchFormContext.Provider>
  );
};

// Add this helper function
export const scrollIntoViewWithinContainer = (
  selectedItem: Element | null,
  container: Element | null,
) => {
  if (!selectedItem || !container) return;

  const containerRect = container.getBoundingClientRect();
  const selectedItemRect = selectedItem.getBoundingClientRect();

  // Check if the item is outside the visible area of the container
  if (
    selectedItemRect.top < containerRect.top ||
    selectedItemRect.bottom > containerRect.bottom
  ) {
    // Calculate the scroll position that centers the item
    const scrollTop =
      selectedItem.scrollTop +
      (selectedItemRect.top - containerRect.top) -
      (containerRect.height / 2 - selectedItemRect.height / 2);

    // Smoothly scroll to the position within the container only
    container.scrollTo({ top: scrollTop, behavior: 'smooth' });
  }
};
