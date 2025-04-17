import { create } from 'zustand';
import { FlightFilterValues } from '@/components/templates/FlightSearchTemplate';
import { 
  matchesDepartureTime, 
  matchesArrivalTime,
  getFlightStops,
  getFlightPrice,
  getFlightDuration,
  getFlightAirline
} from '@/utils/flightFilterUtils';
import { FlightContent } from '@/types/flight';

interface FlightFilterState {
  // Filter values
  filters: FlightFilterValues;
  minPrice: number;
  maxPrice: number;
  appliedSearchTerm: string;
  activeFilterCount: number;
  
  // Filtered data
  filteredFlights: FlightContent[];
  originalFlights: FlightContent[];
  
  // Actions
  setFilters: (filters: FlightFilterValues) => void;
  updateAirlineFilters: (airlines: string[]) => void;
  updatePriceRange: (range: [number, number]) => void;
  updateDepartureTimeFilters: (times: string[]) => void;
  updateArrivalTimeFilters: (times: string[]) => void;
  updateDurationFilter: (duration: number | null) => void;
  updateStopsFilter: (stops: number[]) => void;
  resetFilters: () => void;
  setAppliedSearchTerm: (term: string) => void;
  setPriceRange: (min: number, max: number) => void;
  calculateActiveFilterCount: () => void;
  
  // Data operations
  setFlights: (flights: FlightContent[]) => void;
  applyFilters: () => void;
}

export const useFlightFilterStore = create<FlightFilterState>((set, get) => ({
  // Initial state
  filters: {
    airlines: [],
    priceRange: [0, 5000000],
    departureTime: [],
    arrivalTime: [],
    duration: null,
    stops: []
  },
  minPrice: 0,
  maxPrice: 5000000,
  appliedSearchTerm: '',
  activeFilterCount: 0,
  filteredFlights: [],
  originalFlights: [],
  
  // Flight data operations
  setFlights: (flights) => {
    set({ originalFlights: flights });
    get().applyFilters();
  },
    applyFilters: () => {
    const { filters, originalFlights } = get();
    
    const filtered = originalFlights.filter(flight => {
      // Airline filter
      if (filters.airlines.length > 0) {
        const airline = getFlightAirline(flight);
        if (!filters.airlines.includes(airline)) {
          return false;
        }
      }

      // Price range filter
      const price = getFlightPrice(flight);
      if (price < filters.priceRange[0] || price > filters.priceRange[1]) {
        return false;
      }

      // Departure time filter
      if (!matchesDepartureTime(flight, filters.departureTime)) {
        return false;
      }

      // Arrival time filter
      if (!matchesArrivalTime(flight, filters.arrivalTime)) {
        return false;
      }

      // Duration filter
      if (filters.duration !== null) {
        const duration = getFlightDuration(flight);
        if (duration > filters.duration) return false;
      }      // Stops filter
      if (filters.stops.length > 0) {
        const stops = getFlightStops(flight);
        // Check if stops matches any in the filter
        // For 2+, we check if stops >= 2
        if (!filters.stops.some(s => s === stops || (s === 2 && stops >= 2))) {
          return false;
        }
      }

      return true;
    });

    set({ filteredFlights: filtered });
  },
  
  // Actions
  setFilters: (filters) => {
    set({ filters });
    get().calculateActiveFilterCount();
    get().applyFilters();
  },
    updateAirlineFilters: (airlines) => {
    set((state) => ({
      filters: {
        ...state.filters,
        airlines
      }
    }));
    get().calculateActiveFilterCount();
    get().applyFilters();
  },
  
  updatePriceRange: (range) => {
    set((state) => ({
      filters: {
        ...state.filters,
        priceRange: range
      }
    }));
    get().calculateActiveFilterCount();
    get().applyFilters();
  },
  
  updateDepartureTimeFilters: (times) => {
    set((state) => ({
      filters: {
        ...state.filters,
        departureTime: times
      }
    }));
    get().calculateActiveFilterCount();
    get().applyFilters();
  },
  
  updateArrivalTimeFilters: (times) => {
    set((state) => ({
      filters: {
        ...state.filters,
        arrivalTime: times
      }
    }));
    get().calculateActiveFilterCount();
    get().applyFilters();
  },
  
  updateDurationFilter: (duration) => {
    set((state) => ({
      filters: {
        ...state.filters,
        duration
      }
    }));
    get().calculateActiveFilterCount();
    get().applyFilters();
  },
  
  updateStopsFilter: (stops) => {
    set((state) => ({
      filters: {
        ...state.filters,
        stops
      }
    }));
    get().calculateActiveFilterCount();
    get().applyFilters();
  },
    resetFilters: () => {
    const { minPrice, maxPrice } = get();
    set({
      filters: {
        airlines: [],
        priceRange: [minPrice, maxPrice],
        departureTime: [],
        arrivalTime: [],
        duration: null,
        stops: []
      },
      appliedSearchTerm: ''
    });
    get().calculateActiveFilterCount();
    get().applyFilters();
  },
  
  setAppliedSearchTerm: (term) => {
    set({ appliedSearchTerm: term });
  },
  
  setPriceRange: (min, max) => {
    set({ 
      minPrice: min,
      maxPrice: max,
      filters: {
        ...get().filters,
        priceRange: [min, max]
      }
    });
    get().applyFilters();
  },
  
  calculateActiveFilterCount: () => {
    const { filters, minPrice, maxPrice } = get();
    let count = 0;
    
    if (filters.airlines.length > 0) count++;
    if (filters.priceRange[0] > minPrice || filters.priceRange[1] < maxPrice) count++;
    if (filters.departureTime.length > 0) count++;
    if (filters.arrivalTime.length > 0) count++;
    if (filters.duration !== null) count++;
    if (filters.stops.length > 0) count++;
    
    set({ activeFilterCount: count });
  }
}));
