import cloneDeep from 'lodash/cloneDeep';
import uniqBy from 'lodash/uniqBy';
import uniq from 'lodash/uniq';
import sortBy from 'lodash/sortBy';
import minBy from 'lodash/minBy';
import maxBy from 'lodash/maxBy';
import isEmpty from 'lodash/isEmpty';
import forEach from 'lodash/forEach';
import {
  FlightSearchResponse,
  DomesticFlightContent,
  InternationalFlightContent,
  FlightContent,
} from '@/types/flight';
import groupBy from 'lodash/groupBy';

export const DEFAULT_RESPONSE = {
  FlightType: 'domestic' as 'international' | 'domestic', // Explicitly type as the union type required
  Currency: null,
  Adt: 1,
  Chd: 0,
  Inf: 0,
  Session: null,
  MinDuration: 0,
  MinDurationFormat: '0p',
  MaxDuration: 0,
  MaxDurationFormat: '0p',
  MinPrice: 0,
  MinPriceFormat: '0',
  MaxPrice: 0,
  MaxPriceFormat: '0',
  StopNums: [],
  ListAirline: [],
  ListAircraft: [],
  ListGeoCode: [],
  DomesticDatas: [],
  InternationalDatas: [],
  StatusCode: 500,
  StatusDes: 'Error fetching flight data',
};

/**
 * Function to generate token based on source and key values from API
 */
export function generateToken(source: string, key: string): string {
  // Implement XOR encryption algorithm
  const xorEncrypt = (charCode: number, index: number, keyCode: number) =>
    (charCode ^ keyCode) + index;

  // Encrypt each character of the source string with the key
  const encryptedBytes = source.split('').map((char, index) => {
    const charCode = char.charCodeAt(0);
    const keyCode = key.charCodeAt(index % key.length);
    return xorEncrypt(charCode, index, keyCode) % 256;
  });

  // Convert byte array to string
  const byteArrayToString = (byteArray: number[]) =>
    String.fromCharCode(...byteArray);
  const encryptedString = byteArrayToString(encryptedBytes);

  // Base64 encode
  return Buffer.from(encryptedString).toString('base64');
}

/**
 * Extract encryption variables from OnloadJs
 */
export function extractEncryptionVariables(onloadJs: string): {
  sourceVar: string;
  keyVar: string;
} {
  // Find DTC.Encrypt.complexEncryptJS declaration
  const encryptPattern = /DTC\.Encrypt\s*=\s*{[^}]*complexEncryptJS[^}]*}/;
  const encryptMatch = onloadJs.match(encryptPattern);

  if (!encryptMatch) {
    throw new Error('Encryption method not found in OnloadJs');
  }

  // Find two adjacent variable declarations
  const varPattern =
    /var\s+([a-zA-Z0-9]+)\s*=\s*['"]([^'"]+)['"]\s*;?\s*var\s+([a-zA-Z0-9]+)\s*=\s*['"]([^'"]+)['"]/;
  const varMatch = onloadJs.match(varPattern);

  if (!varMatch) {
    throw new Error('Required variables not found in OnloadJs');
  }

  // Get variable names and values
  const firstVarName = varMatch[1];
  const firstVarValue = varMatch[2];
  const secondVarName = varMatch[3];
  const secondVarValue = varMatch[4];

  // Find variable used in xorEncrypt and split map
  const keyVarPattern = new RegExp(
    `const\\s+keyCode\\s*=\\s*(${firstVarName}|${secondVarName})\\.charCodeAt`,
  );
  const sourceVarPattern = new RegExp(
    `(${firstVarName}|${secondVarName})\\.split\\(\\'\\'\\'\\)\\.map`,
  );

  const keyVarMatch = encryptMatch[0].match(keyVarPattern);
  const sourceVarMatch = encryptMatch[0].match(sourceVarPattern);

  // Determine which variable is the source and which is the key
  let keyVar, sourceVar;
  if (!keyVarMatch || !sourceVarMatch) {
    // Use second variable as key (common pattern)
    keyVar = secondVarValue;
    sourceVar = firstVarValue;
  } else {
    const keyVarName = keyVarMatch[1];
    const sourceVarName = sourceVarMatch[1];

    // Determine values based on variable names
    keyVar = keyVarName === firstVarName ? firstVarValue : secondVarValue;
    sourceVar = sourceVarName === firstVarName ? firstVarValue : secondVarValue;
  }

  return { sourceVar, keyVar };
}

/**
 * Hợp nhất nhiều kết quả tìm kiếm chuyến bay thành một
 * Sử dụng Lodash để tối ưu việc xử lý dữ liệu
 */
export function mergeFlightResponses(
  responses: FlightSearchResponse[],
  origin: string,
  destination: string,
): FlightSearchResponse {
  if (isEmpty(responses)) {
    return DEFAULT_RESPONSE;
  }

  // Tạo response ban đầu từ response đầu tiên
  const mergedResponse = cloneDeep(responses[0]);

  // Kết hợp tất cả responses thành một
  forEach(responses.slice(1), response => {
    // Kết hợp danh sách hãng bay (không trùng lặp dựa trên Code)
    mergedResponse.ListAirline = uniqBy(
      [...(mergedResponse.ListAirline || []), ...(response.ListAirline || [])],
      'Code',
    );

    // Kết hợp danh sách máy bay (không trùng lặp dựa trên IATA)
    mergedResponse.ListAircraft = uniqBy(
      [
        ...(mergedResponse.ListAircraft || []),
        ...(response.ListAircraft || []),
      ],
      'IATA',
    );

    // Kết hợp danh sách mã địa lý (không trùng lặp dựa trên AirportCode)
    mergedResponse.ListGeoCode = uniqBy(
      [...(mergedResponse.ListGeoCode || []), ...(response.ListGeoCode || [])],
      'AirportCode',
    );

    // Kết hợp danh sách chuyến bay nội địa (không trùng lặp dựa trên Id)
    mergedResponse.DomesticDatas = uniqBy(
      [
        ...(mergedResponse.DomesticDatas || []),
        ...(response.DomesticDatas || []),
      ],
      'Id',
    );

    // Kết hợp danh sách chuyến bay quốc tế (không trùng lặp dựa trên Id)
    mergedResponse.InternationalDatas = uniqBy(
      [
        ...(mergedResponse.InternationalDatas || []),
        ...(response.InternationalDatas || []),
      ],
      'Id',
    );

    // Kết hợp StopNums không trùng lặp
    mergedResponse.StopNums = uniq([
      ...(mergedResponse.StopNums || []),
      ...(response.StopNums || []),
    ]);
  });
  // Sắp xếp chuyến bay nội địa: chuyến đi trước, chuyến về sau
  if (!isEmpty(mergedResponse.DomesticDatas)) {
    // Phân loại chuyến bay theo chiều đi và chiều về
    const flightsByDirection = groupBy(
      mergedResponse.DomesticDatas,
      (flight: DomesticFlightContent) => {
        // Domestic flights have StartPoint and EndPoint directly
        // Nếu là chuyến đi (origin -> destination)
        if (flight.StartPoint === origin && flight.EndPoint === destination) {
          return 'outbound';
        }
        // Nếu là chuyến về (destination -> origin)
        else if (
          flight.StartPoint === destination &&
          flight.EndPoint === origin
        ) {
          return 'inbound';
        }
        // Các chuyến bay khác (nếu có)
        else {
          return 'other';
        }
      },
    );

    // Sắp xếp mỗi nhóm chuyến bay theo giá
    const outboundFlights = sortBy(
      flightsByDirection.outbound || [],
      'TotalPrice',
    );
    const inboundFlights = sortBy(
      flightsByDirection.inbound || [],
      'TotalPrice',
    );
    const otherFlights = sortBy(flightsByDirection.other || [], 'TotalPrice');

    // Kết hợp theo thứ tự: chuyến đi trước, chuyến về sau
    mergedResponse.DomesticDatas = [
      ...outboundFlights,
      ...inboundFlights,
      ...otherFlights,
    ];

    // Cập nhật giá min/max từ tất cả các chuyến bay
    const allFlights = mergedResponse.DomesticDatas;
    const minFlight = minBy(allFlights, 'TotalPrice');
    const maxFlight = maxBy(allFlights, 'TotalPrice');

    if (minFlight) {
      mergedResponse.MinPrice = minFlight.TotalPrice;
      mergedResponse.MinPriceFormat = minFlight.TotalPriceFormat;
    }

    if (maxFlight) {
      mergedResponse.MaxPrice = maxFlight.TotalPrice;
      mergedResponse.MaxPriceFormat = maxFlight.TotalPriceFormat;
    }
  }
  // Sắp xếp chuyến bay quốc tế: chuyến đi trước, chuyến về sau
  if (!isEmpty(mergedResponse.InternationalDatas)) {
    // For international flights, use the first flight in ListFlight to determine origin/destination
    const flightsByDirection = groupBy(
      mergedResponse.InternationalDatas,
      (flight: InternationalFlightContent) => {
        // Extract StartPoint and EndPoint from the first flight in ListFlight
        const startPoint = flight.ListFlight?.[0]?.StartPoint;
        const endPoint = flight.ListFlight?.[0]?.EndPoint;

        if (startPoint === origin && endPoint === destination) {
          return 'outbound';
        } else if (startPoint === destination && endPoint === origin) {
          return 'inbound';
        } else {
          return 'other';
        }
      },
    );

    const outboundFlights = sortBy(
      flightsByDirection.outbound || [],
      'TotalPrice',
    );
    const inboundFlights = sortBy(
      flightsByDirection.inbound || [],
      'TotalPrice',
    );
    const otherFlights = sortBy(flightsByDirection.other || [], 'TotalPrice');

    mergedResponse.InternationalDatas = [
      ...outboundFlights,
      ...inboundFlights,
      ...otherFlights,
    ];
  }
  // Cập nhật thông tin thời gian bay từ tất cả các chuyến bay
  const allFlights = [
    ...(mergedResponse.DomesticDatas || []),
    ...(mergedResponse.InternationalDatas || []),
  ];

  if (!isEmpty(allFlights)) {
    // Use a custom function to get duration values because the property names differ between flight types
    const getDuration = (flight: FlightContent): number => {
      return 'Duration' in flight
        ? flight.Duration
        : 'TotalDuration' in flight
          ? flight.TotalDuration
          : 0;
    };

    // Find min/max flights by duration using the custom function
    const minDurationFlight = allFlights.reduce(
      (prev, curr) => (getDuration(prev) < getDuration(curr) ? prev : curr),
      allFlights[0],
    );

    const maxDurationFlight = allFlights.reduce(
      (prev, curr) => (getDuration(prev) > getDuration(curr) ? prev : curr),
      allFlights[0],
    );

    if (minDurationFlight) {
      // Set MinDuration based on flight type
      if ('Duration' in minDurationFlight) {
        mergedResponse.MinDuration = minDurationFlight.Duration;
        mergedResponse.MinDurationFormat = minDurationFlight.DurationFormat;
      } else if ('TotalDuration' in minDurationFlight) {
        mergedResponse.MinDuration = minDurationFlight.TotalDuration;
        mergedResponse.MinDurationFormat =
          minDurationFlight.TotalDurationFormat;
      }
    }

    if (maxDurationFlight) {
      // Set MaxDuration based on flight type
      if ('Duration' in maxDurationFlight) {
        mergedResponse.MaxDuration = maxDurationFlight.Duration;
        mergedResponse.MaxDurationFormat = maxDurationFlight.DurationFormat;
      } else if ('TotalDuration' in maxDurationFlight) {
        mergedResponse.MaxDuration = maxDurationFlight.TotalDuration;
        mergedResponse.MaxDurationFormat =
          maxDurationFlight.TotalDurationFormat;
      }
    }
  }

  return mergedResponse;
}
