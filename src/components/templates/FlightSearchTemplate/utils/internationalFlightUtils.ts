import { Flight, GeoCode, Aircraft, InternationalFlightContent } from "@/types/flight";


/**
 * Create connection information for flight display
 * @param flightItem Flight item
 * @param geoCodeList List of geocodes for airport information
 * @returns Array of connection objects
 */
export function createConnections(flightItem: Flight, geoCodeList: GeoCode[]) {
    if (!flightItem.ListSegment || flightItem.ListSegment.length <= 1) return [];

    const connections = [];
    for (let i = 0; i < flightItem.ListSegment.length - 1; i++) {
        const currentSegment = flightItem.ListSegment[i];
        const nextSegment = flightItem.ListSegment[i + 1];

        // Calculate layover time
        const currentEnd = new Date(`${currentSegment.EndDate.split('-').reverse().join('-')}T${currentSegment.EndTime}:00`);
        const nextStart = new Date(`${nextSegment.StartDate.split('-').reverse().join('-')}T${nextSegment.StartTime}:00`);

        const layoverMinutes = (nextStart.getTime() - currentEnd.getTime()) / (1000 * 60);
        const layoverHours = Math.floor(layoverMinutes / 60);
        const remainingMinutes = Math.floor(layoverMinutes % 60);

        const layoverDuration = layoverHours > 0
            ? `${layoverHours}h${remainingMinutes > 0 ? remainingMinutes + 'm' : ''}`
            : `${remainingMinutes}m`;

        const airportDetails = getAirportInfo(currentSegment.EndPoint, geoCodeList);

        connections.push({
            airport: currentSegment.EndPoint,
            duration: layoverDuration,
            waitTime: layoverDuration,
            city: airportDetails.cityName
        });
    }

    return connections;
}

/**
 * Get aircraft information
 * @param flightItem Flight item
 * @param listAircraft List of aircraft
 * @returns Aircraft information object
 */
export function getAircraftInfo(flightItem: Flight, listAircraft: Aircraft[]) {
    if (!flightItem || !flightItem.ListSegment || flightItem.ListSegment.length === 0) return null;

    const firstSegment = flightItem.ListSegment[0];
    if (!firstSegment.Plane) return null;

    const aircraft = listAircraft.find(a => a.IATA === firstSegment.Plane);
    if (!aircraft) return { code: firstSegment.Plane };

    return {
        code: firstSegment.Plane,
        manufacturer: aircraft.Manufacturer,
        model: aircraft.Model
    };
}

/**
 * Helper function to get airport information
 * @param airportCode Airport code
 * @param geoCodeList List of geocodes
 * @returns Airport information object
 */
function getAirportInfo(airportCode: string, geoCodeList: GeoCode[]) {
    const airportInfo = geoCodeList.find(geo => geo.AirportCode === airportCode);
    return {
        airportName: airportInfo?.AirportName || airportCode,
        cityName: airportInfo?.CityName || airportCode,
        countryName: airportInfo?.CountryName || ''
    };
}

/**
 * Calculate price breakdown for international flights
 * @param flight International flight content
 * @returns Price information object
 */
export function calculateFlightPrice(flight: InternationalFlightContent): {
  basePrice: number;
  taxes: number;
  totalPrice: number;
  priceFormat: string;
} {
  // Calculate base prices
  const adultBase = flight.FareAdt * flight.Adt;
  const childBase = flight.FareChd * flight.Chd;
  const infantBase = flight.FareInf * flight.Inf;

  // Calculate taxes
  const adultTax = flight.TotalFeeTaxAdt * flight.Adt;
  const childTax = flight.TotalFeeTaxChd * flight.Chd;
  const infantTax = flight.TotalFeeTaxInf * flight.Inf;

  // Calculate totals
  const basePrice = adultBase + childBase + infantBase;
  const taxes = adultTax + childTax + infantTax;
  const totalPrice = flight.TotalPrice;

  return {
    basePrice,
    taxes,
    totalPrice,
    priceFormat: flight.TotalPriceFormat
  };
}
