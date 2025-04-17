import { useMutation, useQuery } from '@tanstack/react-query';
import { getFlightData, getFlightPricesData } from '@/actions/flightActions';
import { getBaggageOptions } from '@/actions/baggageActions';
import { FlightContent, FlightSearchResponse } from '@/types/flight';

/**
 * Hook để tìm kiếm chuyến bay
 * @param origin Mã sân bay đi
 * @param destination Mã sân bay đến
 * @param departDate Ngày đi
 * @param returnDate Ngày về (tùy chọn, cho chuyến khứ hồi)
 * @param adults Số lượng người lớn
 * @param children Số lượng trẻ em
 * @param infants Số lượng em bé
 */
export const useFlightSearch = (
  origin: string,
  destination: string,
  departDate: Date,
  returnDate: Date | undefined,
  adults: number,
  children: number,
  infants: number,
  enabled: boolean = true
) => {
  return useQuery<FlightSearchResponse, Error>({
    queryKey: ['flights', origin, destination, departDate.toISOString(), returnDate?.toISOString(), adults, children, infants],
    queryFn: () => getFlightData(
      origin,
      destination,
      departDate,
      returnDate,
      adults,
      children,
      infants
    ),
    enabled, // Chỉ gọi API khi enabled = true
    staleTime: 5 * 60 * 1000, // Cache 5 phút
    refetchOnWindowFocus: false,
  });
};

/**
 * Hook để lấy dữ liệu giá vé máy bay theo ngày
 * @param origin Mã sân bay đi
 * @param destination Mã sân bay đến
 * @param departDate Ngày đi tham chiếu
 * @param returnDate Ngày về tham chiếu (tùy chọn)
 */
export const useFlightPrices = (
  origin: string,
  destination: string,
  departDate: Date,
  returnDate?: Date
) => {
  return useQuery({
    queryKey: ['flightPrices', origin, destination, departDate.toISOString(), returnDate?.toISOString()],
    queryFn: () => getFlightPricesData(
      origin,
      destination,
      departDate,
      returnDate
    ),
    staleTime: 10 * 60 * 1000, // Cache 10 phút
    refetchOnWindowFocus: false,
  });
};

/**
 * Hook để lấy thông tin hành lý cho một chuyến bay
 * @param flight Dữ liệu chuyến bay
 * @param enabled Có kích hoạt query hay không
 */
export const useBaggageOptions = (flight: FlightContent | null, enabled: boolean = true) => {
  return useQuery({
    queryKey: ['baggage', flight?.Session, flight?.FareDataId, 
      // Nếu là chuyến bay quốc tế, sử dụng FlightValue của chuyến bay đầu tiên
      flight ? ('ListFlight' in flight ? flight.ListFlight[0]?.FlightValue : flight.FlightValue) : undefined],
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
  useBaggageOptions
};

export default useFlightQueries;
