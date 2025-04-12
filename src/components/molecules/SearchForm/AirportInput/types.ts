import { GeoCodeItem } from './data';

export interface Airport {
  code: string;
  name: string;
  city: string;
  country: string;
  countryCode?: string;
}

export interface GroupedAirports {
  title: string;
  airports: GeoCodeItem[];
}

export interface AirportInputProps {
  value: string;
  onChange: (value: string) => void;
  onSelect: (airport: Airport) => void;
  placeholder: string;
  label: string;
  airports?: any[]; // Keep for backward compatibility but don't use it
  selectedAirport: Airport | null;
  filterOutAirport?: Airport | null;
  icon?: React.ReactNode;
  isMobileView?: boolean;
  isDeparture?: boolean;
}
