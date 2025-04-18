'use client';

import { create } from 'zustand';
import { Aircraft, Airline, FlightContent, GeoCode } from '@/types/flight';
import { BaggageOption, BookingPassenger, ContactInfo, PaymentMethodType } from '@/components/templates/FlightSearchTemplate/FlightBookingModal/types';
import { getBaggageOptions } from '@/actions/baggageActions';


interface FlightBookingState {
  flightType: 'domestic' | 'international';
  
  // Modal state
  isOpen: boolean;
  isMobileView: boolean;
  currentStep: number;
  
  // Flight data
  departFlight: FlightContent | null;
  returnFlight: FlightContent | null;

  isReturnFlight: boolean;     
  
  // Passengers state
  passengers: BookingPassenger[]; 
  
  // Contact info state
  contactInfo: ContactInfo;
  
  // Payment state
  paymentMethod: PaymentMethodType;
  
  // Baggage state
  baggageOptions: BaggageOption[];
  returnBaggageOptions: BaggageOption[];
  isLoadingBaggage: boolean;
  
  // Submission state
  isSubmitting: boolean;
  submissionSuccess: boolean;

  listAirline: Airline[];
  listAircraft: Aircraft[];
  geoCodeList: GeoCode[];
  stopNums: number[]

  // Actions
  setListAirline: (listAirline: Airline[] | []) => void;
  setListAircraft: (listAircraft: Aircraft[] | []) => void;
  setGeoCodeList: (geoCodeList: GeoCode[] | []) => void;
  setStopNums: (stopNums: number[]) => void;

  openModal: (flight: FlightContent) => void;
  closeModal: () => void;
  setDepartFlight: (flight: FlightContent | null) => void;
  setReturnFlight: (flight: FlightContent | null) => void;
  setCurrentStep: (step: number) => void;
  nextStep: () => void;
  prevStep: () => void;
  goToStep: (step: number) => void;
  setMobileView: (mobileView: boolean) => void;
  initializePassengers: () => void;
  updatePassenger: (updatedPassengers: BookingPassenger[]) => void;
  updatePassengerBaggage: (passengerId: string | number, baggage: BaggageOption | null) => void;
  updateContactInfo: (data: ContactInfo) => void;
  setPaymentMethod: (method: PaymentMethodType) => void;
  startSubmission: () => void;
  completeSubmission: () => void;
  failSubmission: () => void;
  resetStore: () => void;
  loadBaggageOptions: () => Promise<void>;
  setFlightType: (type: 'domestic' | 'international') => void;
}

const initialContactInfo: ContactInfo = {
  Gender: true,
  FirstName: '',
  LastName: '',
  Phone: '',
  Email: '',
  Address: '',
  Description: ''
};

const TOTAL_STEPS = 6;

export const useFlightBookingStore = create<FlightBookingState>((set, get) => ({
  // Initial state
  isOpen: false,
  isMobileView: false,
  currentStep: 1,
  departFlight: null,
  flight: null,            // For backward compatibility 
  isReturnTrip: false,
  isReturnFlight: false,   // For backward compatibility
  returnFlight: null,
  passengers: [],
  contactInfo: { ...initialContactInfo },
  paymentMethod: 'bank_transfer',
  baggageOptions: [],
  returnBaggageOptions: [],
  isLoadingBaggage: false,
  isSubmitting: false,
  submissionSuccess: false,
  flightType: 'domestic',
  listAircraft: [],
  listAirline: [],
  geoCodeList: [],
  stopNums: [0],

  // Actions
  openModal: (flight) => {
    set({ 
      isOpen: true, 
      departFlight: flight,
      currentStep: 1,
      submissionSuccess: false,
      isSubmitting: false
    });
    
    // Initialize passengers based on flight data
    setTimeout(() => {
      get().initializePassengers();
      get().loadBaggageOptions();
    }, 0);
  },
  
  closeModal: () => {
    get().resetStore(); // Reset store to initial state
  },
  
  setDepartFlight: (departFlight) => {
    set({ 
      departFlight,
    });
  },
  
  setReturnFlight: (returnFlight) => {
    set({ 
      returnFlight,
      isReturnFlight: returnFlight !== null  // For backward compatibility
    });
  },
  
  setCurrentStep: (step) => {
    if (step >= 1 && step <= TOTAL_STEPS) {
      set({ currentStep: step });
    }
  },
  
  nextStep: () => {
    set((state) => ({ 
      currentStep: Math.min(state.currentStep + 1, TOTAL_STEPS) 
    }));
  },
  
  prevStep: () => {
    set((state) => ({ 
      currentStep: Math.max(state.currentStep - 1, 1) 
    }));
  },
  
  goToStep: (step) => {
    // Fix: Allow always navigating to step 6 (the final step) for completion/error screens
    if ((step >= 1 && step <= TOTAL_STEPS) && (step <= get().currentStep || step === 6)) {
      set({ currentStep: step });
    }
  },

  setMobileView: (mobileView: boolean) => {
    set({ isMobileView: mobileView });
  },
  
  initializePassengers: () => {
    const { departFlight, flightType } = get();
    console.log("Initializing passengers:", { 
        departFlight: departFlight ? {
            id: departFlight.Id,
            adults: departFlight.Adt,
            children: departFlight.Chd,
            infants: departFlight.Inf
        } : null,
        flightType
    });
    
    if (!departFlight) {
        console.error("Cannot initialize passengers: departFlight is null");
        return;
    }
    
    const newPassengers: BookingPassenger[] = [];
    let passengerIndex = 0;

    // Add adult passengers
    for (let i = 0; i < departFlight.Adt; i++) {
      newPassengers.push({
        Index: passengerIndex++,
        FirstName: '',
        LastName: '',
        Gender: true,
        Type: 'ADT',
        Birthday: '',
        ListBaggage: [],
        Nationality: 'VNM',
        PassportNumber: '',
        IssueCountry: 'VNM',
        PassportExpiry: ''
      });
    }

    // Add child passengers
    for (let i = 0; i < departFlight.Chd; i++) {
      newPassengers.push({
        Index: passengerIndex++,
        FirstName: '',
        LastName: '',
        Gender: true,
        Type: 'CHD',
        Birthday: '',
        ListBaggage: [],
        Nationality: 'VNM',
        PassportNumber: '',
        IssueCountry: 'VNM',
        PassportExpiry: ''
      });
    }

    // Add infant passengers
    for (let i = 0; i < departFlight.Inf; i++) {
      newPassengers.push({
        Index: passengerIndex++,
        FirstName: '',
        LastName: '',
        Gender: true,
        Type: 'INF',
        Birthday: '',
        ListBaggage: [],
        Nationality: 'VNM',
        PassportNumber: '',
        IssueCountry: 'VNM',
        PassportExpiry: ''
      });
    }
    
    console.log(`Created ${newPassengers.length} passengers`);
    set({ passengers: newPassengers });
  },
  
  updatePassenger: (updatedPassengers) => {
    set({ passengers: updatedPassengers });
  },
  
  updatePassengerBaggage: (passengerId, baggage) => {
    set((state) => {
      const updatedPassengers = [...state.passengers];
      let index: number;
      
      // Handle both string and number id types
      if (typeof passengerId === 'string') {
        const idParts = passengerId.split('-');
        index = updatedPassengers.findIndex(p => p.Index === parseInt(idParts[1]));
      } else {
        index = updatedPassengers.findIndex(p => p.Index === passengerId);
      }
      
      if (index >= 0) {
        const passenger = { ...updatedPassengers[index] };
        const updatedBaggage = [...passenger.ListBaggage];
        
        if (baggage) {
          // Find if there's already baggage for this leg
          const existingIndex = updatedBaggage.findIndex(b => b.Leg === baggage.Leg);
          
          if (existingIndex >= 0) {
            // Replace existing baggage
            updatedBaggage[existingIndex] = baggage;
          } else {
            // Add new baggage
            updatedBaggage.push(baggage);
          }
          
          passenger.ListBaggage = updatedBaggage;
        } else {
          // Remove all baggage
          passenger.ListBaggage = [];
        }
        
        updatedPassengers[index] = passenger;
      }
      
      return { passengers: updatedPassengers };
    });
  },
  
  updateContactInfo: (data) => {
    set({ contactInfo: data });
  },
  
  setPaymentMethod: (method) => {
    set({ paymentMethod: method });
  },
  
  startSubmission: () => {
    set({ isSubmitting: true });
  },
  
  completeSubmission: () => {
    set({ 
      isSubmitting: false,
      submissionSuccess: true
    });
  },
  
  failSubmission: () => {
    set({ isSubmitting: false });
  },
  
  resetStore: () => {
    set({
      currentStep: 1,
      passengers: [],
      contactInfo: { ...initialContactInfo },
      paymentMethod: 'bank_transfer',
      isSubmitting: false,
      submissionSuccess: false,
      departFlight: null,
      returnFlight: null,
      isReturnFlight: false, // For backward compatibility
      baggageOptions: [],
      returnBaggageOptions: []
    });
  },
    loadBaggageOptions: async () => {
    const { departFlight, returnFlight } = get();
    if (!departFlight) return;
    
    try {
      set({ isLoadingBaggage: true });
      
      // Fetch baggage options for departure flight using server action
      const departOptions = await getBaggageOptions(departFlight);
      set({ baggageOptions: departOptions });
      
      // If there's a return flight, fetch its baggage options too
      if (returnFlight) {
        const returnOptions = await getBaggageOptions(returnFlight);
        set({ returnBaggageOptions: returnOptions });
      }
    } catch (error) {
      console.error('Failed to load baggage options:', error);
      set({ 
        baggageOptions: [],
        returnBaggageOptions: []
      });
    } finally {
      set({ isLoadingBaggage: false });
    }
  },

  setFlightType: (type) => {
    set({ flightType: type });
  },

  setListAircraft: (listAircraft:Aircraft[]) => {
    set({ listAircraft });
  },
  setListAirline: (listAirline: Airline[]) => {
    set({ listAirline });
  },
  setGeoCodeList: (geoCodeList: GeoCode[]) => {
    set({ geoCodeList });
  },
  setStopNums: (stopNums: number[]) => {
    set({ stopNums });
  },
}));
