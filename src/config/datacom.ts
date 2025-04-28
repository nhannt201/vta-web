/**
 * Cấu hình chung cho ứng dụng
 */
export const DATACOM_CONFIG = {
  productKey: 'nuyewgk1l2gybkl',
  baseUrl: 'https://plugin.datacom.vn',
  domain: 'vietnam-tickets.web4s.com.vn',
  headers: {
    Accept: '*/*',
    'Accept-Language': 'vi-VN,vi;q=0.9,en-US;q=0.8,en;q=0.7',
    'Cache-Control': 'no-cache',
    Connection: 'keep-alive',
    'Content-Type': 'application/json',
    Origin: 'https://vietnam-tickets.web4s.com.vn',
    Pragma: 'no-cache',
    Referer: 'https://vietnam-tickets.web4s.com.vn/',
    'User-Agent':
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/135.0.0.0 Safari/537.36',
    'sec-ch-ua':
      '"Google Chrome";v="135", "Not-A.Brand";v="8", "Chromium";v="135"',
    'sec-ch-ua-mobile': '?0',
    'sec-ch-ua-platform': '"Windows"',
  },
};
/**
 * Các kiểu dữ liệu sử dụng trong ứng dụng
 */
import { FlightDayOption } from '@/types/flightDay';

export interface FlightSearchRequest {
  ListGeoCode: string[];
  Adt: number;
  Chd: number;
  Inf: number;
  ListFlight: FlightInfo[];
}

export interface FlightInfo {
  StartPoint: string;
  EndPoint: string;
  DepartDate: string;
  Airline: string;
  Leg?: number; // Optional parameter for international flights (0: departure, 1: return)
  LabelDay?: string; // Format: "27-04-2025"
  LabelDate?: string; // Format: "Chủ nhật, 27-04-2025"
  ListDays?: FlightDayOption[]; // Array of day options for international searches
}
