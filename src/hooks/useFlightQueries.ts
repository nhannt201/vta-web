import { useQuery } from '@tanstack/react-query';
import { getFlightData, getFlightPricesData } from '@/actions/flightActions';
import { getBaggageOptions } from '@/actions/baggageActions';
import { FlightContent, FlightSearchResponse } from '@/types/flight';

/**
 * Interface for flight search parameters
 */
export interface FlightSearchParams {
  origin: string;
  destination: string;
  departDate: Date;
  returnDate?: Date;
  adults: number;
  children: number;
  infants: number;
  enabled?: boolean;
}

/**
 * Interface for flight prices parameters
 */
export interface FlightPricesParams {
  origin: string;
  destination: string;
  departDate: Date;
  returnDate?: Date;
  enabled?: boolean;
}

/**
 * Hook để tìm kiếm chuyến bay
 * @param params Object chứa các tham số tìm kiếm chuyến bay
 */
export const useFlightSearch = ({
  origin,
  destination,
  departDate,
  returnDate,
  adults,
  children,
  infants,
  enabled = true,
}: FlightSearchParams) => {
  return useQuery<FlightSearchResponse, Error>({
    queryKey: [
      'flights',
      origin,
      destination,
      departDate?.toISOString(),
      returnDate ? returnDate.toISOString() : null,
      adults,
      children,
      infants,
    ],
    queryFn: () =>
      getFlightData(
        origin,
        destination,
        departDate,
        returnDate,
        adults,
        children,
        infants,
      ),
    enabled, // Chỉ gọi API khi enabled = true
    staleTime: 5 * 60 * 1000, // Cache 5 phút
    refetchOnWindowFocus: false,
  });
};

/**
 * Hook để lấy dữ liệu giá vé máy bay theo ngày
 * @param params Object chứa các tham số lấy giá vé
 */
export const useFlightPrices = ({
  origin,
  destination,
  departDate,
  returnDate,
  enabled = false,
}: FlightPricesParams) => {
  return useQuery({
    queryKey: [
      'flightPrices',
      origin,
      destination,
      departDate?.toISOString(),
      returnDate ? returnDate.toISOString() : null,
    ],
    queryFn: () =>
      getFlightPricesData(origin, destination, departDate, returnDate),
    enabled,
    staleTime: 10 * 60 * 1000, // Cache 10 phút
    refetchOnWindowFocus: false,
  });
};

/**
 * Hook để lấy thông tin hành lý cho một chuyến bay
 * @param flight Dữ liệu chuyến bay
 * @param enabled Có kích hoạt query hay không
 */
export const useBaggageOptions = (
  flight: FlightContent | null,
  enabled: boolean = true,
) => {
  return useQuery({
    queryKey: [
      'baggage',
      flight?.Session,
      flight?.FareDataId,
      // Nếu là chuyến bay quốc tế, sử dụng FlightValue của chuyến bay đầu tiên
      flight
        ? 'ListFlight' in flight
          ? flight.ListFlight[0]?.FlightValue
          : flight.FlightValue
        : undefined,
    ],
    queryFn: () => {
      if (!flight) {
        return Promise.resolve([]);
      }
      return getBaggageOptions(flight);
    },
    enabled: !!flight && enabled, // Chỉ gọi khi có dữ liệu chuyến bay và enabled = true
    staleTime: 10 * 60 * 1000, // Cache 10 phút
    refetchOnWindowFocus: false,
  });
};

/**
 * Hook tổng hợp cho việc quản lý dữ liệu flight
 * Export tất cả các hooks liên quan đến flight
 */
export const useFlightQueries = {
  useFlightSearch,
  useFlightPrices,
  useBaggageOptions,
};

export default useFlightQueries;
