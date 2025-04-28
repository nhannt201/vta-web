import { FlightDayOption, FlightInfoWithDays } from '@/types/flightDay';

/**
 * Format ngày theo định dạng dd-MM-yyyy
 * @param date Đối tượng Date cần format
 * @returns Chuỗi ngày theo định dạng dd-MM-yyyy
 */
export function formatDateDDMMYYYY(date: Date): string {
  const day = date.getDate().toString().padStart(2, '0');
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const year = date.getFullYear();
  return `${day}-${month}-${year}`;
}

/**
 * Format ngày theo định dạng ddMMyyyy (không có dấu gạch ngang)
 * @param date Đối tượng Date cần format
 * @returns Chuỗi ngày theo định dạng ddMMyyyy
 */
export function formatDateDDMMYYYYNoHyphen(date: Date): string {
  const day = date.getDate().toString().padStart(2, '0');
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const year = date.getFullYear();
  return `${day}${month}${year}`;
}

/**
 * Format ngày theo định dạng yyyy-MM-dd
 * @param date Đối tượng Date cần format
 * @returns Chuỗi ngày theo định dạng yyyy-MM-dd
 */
export function formatDateYYYYMMDD(date: Date): string {
  const day = date.getDate().toString().padStart(2, '0');
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const year = date.getFullYear();
  return `${year}-${month}-${day}`;
}

/**
 * Lấy tên thứ trong tuần bằng tiếng Việt
 * @param date Đối tượng Date
 * @returns Tên thứ trong tuần bằng tiếng Việt
 */
export function getVietnameseDayOfWeek(date: Date): string {
  const dayOfWeek = date.getDay();
  switch (dayOfWeek) {
    case 0:
      return 'Chủ nhật';
    case 1:
      return 'Thứ 2';
    case 2:
      return 'Thứ 3';
    case 3:
      return 'Thứ 4';
    case 4:
      return 'Thứ 5';
    case 5:
      return 'Thứ 6';
    case 6:
      return 'Thứ 7';
    default:
      return '';
  }
}

/**
 * Tạo thông tin về một ngày để hiển thị trong lựa chọn ngày bay
 * @param date Đối tượng Date
 * @param isFocused Có phải là ngày được chọn hay không
 * @returns Thông tin ngày bay
 */
export function createFlightDayOption(
  date: Date,
  isFocused: boolean = false,
): FlightDayOption {
  return {
    day: formatDateDDMMYYYY(date),
    dayddMMyyyy: formatDateDDMMYYYYNoHyphen(date),
    dayyyyyMMdd: formatDateYYYYMMDD(date),
    dayOffWeek: getVietnameseDayOfWeek(date),
    focus: isFocused,
    active: true,
    price: 0,
    priceFormat: '-',
    priceFull: 0,
    priceFullFormat: '-',
  };
}

/**
 * Tạo danh sách 7 ngày xung quanh ngày được chọn (3 ngày trước, ngày được chọn, 3 ngày sau)
 * @param selectedDate Ngày được chọn
 * @returns Mảng 7 ngày
 */
export function createWeekDaysOptions(selectedDate: Date): FlightDayOption[] {
  const result: FlightDayOption[] = [];

  // Tạo một bản sao của ngày được chọn để tránh thay đổi ngày ban đầu
  const currentDate = new Date(selectedDate);

  // Lùi về 3 ngày
  currentDate.setDate(currentDate.getDate() - 3);

  // Tạo 7 ngày (3 ngày trước + ngày hiện tại + 3 ngày sau)
  for (let i = 0; i < 7; i++) {
    const day = new Date(currentDate);

    // Ngày thứ 4 là ngày được chọn (0-indexed, nên 3 là index thứ 4)
    const isFocused = i === 3;

    result.push(createFlightDayOption(day, isFocused));

    // Tăng ngày lên 1
    currentDate.setDate(currentDate.getDate() + 1);
  }

  return result;
}

/**
 * Tạo thông tin chi tiết cho chuyến bay quốc tế (bao gồm ListDays)
 * @param origin Mã sân bay đi
 * @param destination Mã sân bay đến
 * @param departDate Ngày khởi hành
 * @param leg Chặng bay (0: đi, 1: về)
 * @param airline Hãng hàng không (để trống nếu không chỉ định)
 * @returns Thông tin chuyến bay có bao gồm danh sách ngày
 */
export function createFlightInfoWithDays(
  origin: string,
  destination: string,
  departDate: Date,
  leg: number = 0,
  airline: string = '',
): FlightInfoWithDays {
  const dayOfWeek = getVietnameseDayOfWeek(departDate);
  const formattedDay = formatDateDDMMYYYY(departDate);

  return {
    Leg: leg,
    LabelDay: formattedDay,
    LabelDate: `${dayOfWeek}, ${formattedDay}`,
    ListDays: createWeekDaysOptions(departDate),
    StartPoint: origin,
    EndPoint: destination,
    DepartDate: formatDateDDMMYYYYNoHyphen(departDate),
    Airline: airline,
  };
}

/**
 * Tạo thông tin cho tìm kiếm chuyến bay quốc tế
 * @param origin Mã sân bay đi
 * @param destination Mã sân bay đến
 * @param departDate Ngày đi
 * @param returnDate Ngày về (nếu là vé khứ hồi)
 * @param airline Hãng hàng không (để trống nếu không chỉ định)
 * @returns Mảng thông tin chuyến bay (1 phần tử nếu một chiều, 2 phần tử nếu khứ hồi)
 */
export function createInternationalFlightInfo(
  origin: string,
  destination: string,
  departDate: Date,
  returnDate?: Date,
  airline: string = '',
): FlightInfoWithDays[] {
  const result: FlightInfoWithDays[] = [
    createFlightInfoWithDays(origin, destination, departDate, 0, airline),
  ];

  // Thêm chuyến về nếu là khứ hồi
  if (returnDate) {
    result.push(
      createFlightInfoWithDays(destination, origin, returnDate, 1, airline),
    );
  }

  return result;
}
