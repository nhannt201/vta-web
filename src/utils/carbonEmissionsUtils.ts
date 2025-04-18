/**
 * Utility functions for calculating and displaying carbon emissions for flights
 */

/**
 * Calculate the estimated carbon emissions for a flight
 * @param distanceKm - Flight distance in kilometers
 * @param isEconomyClass - Whether the passenger is flying economy (true) or business/first (false)
 * @returns Carbon emissions in kilograms of CO2
 */
export function calculateFlightEmissions(distanceKm: number, isEconomyClass: boolean = true): number {
  // Average emission factors (kg CO2 per passenger kilometer)
  // These are simplified estimates based on industry averages
  const economyEmissionFactor = 0.082; // kg CO2 per passenger km for economy
  const businessEmissionFactor = 0.168; // kg CO2 per passenger km for business/first
  
  const emissionFactor = isEconomyClass ? economyEmissionFactor : businessEmissionFactor;
  
  // Calculate emissions
  const emissions = distanceKm * emissionFactor;
  
  // Round to 1 decimal place
  return Math.round(emissions * 10) / 10;
}

/**
 * Estimate flight distance based on duration
 * @param durationMinutes - Flight duration in minutes
 * @returns Estimated distance in kilometers
 */
export function estimateDistanceFromDuration(durationMinutes: number): number {
  // Average speeds for different flight durations
  // Short flights (<2h): ~700 km/h including takeoff/landing
  // Medium flights (2-6h): ~800 km/h
  // Long flights (>6h): ~850 km/h
  let averageSpeed: number;
  
  if (durationMinutes < 120) {
    averageSpeed = 700;
  } else if (durationMinutes < 360) {
    averageSpeed = 800;
  } else {
    averageSpeed = 850;
  }
  
  // Convert duration from minutes to hours and calculate distance
  const durationHours = durationMinutes / 60;
  return durationHours * averageSpeed;
}

/**
 * Extract duration in minutes from duration format string
 * @param durationFormat - Duration string in format "Xh Ym" or similar
 * @returns Duration in minutes
 */
export function extractDurationMinutes(durationFormat: string): number {
  // Handle empty/undefined input
  if (!durationFormat) return 0;
  
  // Standardize format by replacing alternative formats
  const standardizedFormat = durationFormat
    .toLowerCase()
    .replace(/giờ/g, 'h')
    .replace(/phút/g, 'm');
  
  // Extract hours and minutes
  const hoursMatch = standardizedFormat.match(/(\d+)\s*h/);
  const minutesMatch = standardizedFormat.match(/(\d+)\s*m/);
  
  const hours = hoursMatch ? parseInt(hoursMatch[1], 10) : 0;
  const minutes = minutesMatch ? parseInt(minutesMatch[1], 10) : 0;
  
  return hours * 60 + minutes;
}

/**
 * Get the carbon emissions category and corresponding CSS classes
 * @param emissions - Carbon emissions in kg CO2
 * @returns Object with category label and CSS classes
 */
export function getEmissionsCategory(emissions: number): { 
  label: string; 
  textClass: string; 
  bgClass: string;
  iconClass: string;
} {
  if (emissions <= 100) {
    return {
      label: 'Phát thải thấp',
      textClass: 'text-green-700',
      bgClass: 'bg-green-50',
      iconClass: 'text-green-600'
    };
  } else if (emissions <= 250) {
    return {
      label: 'Phát thải trung bình',
      textClass: 'text-amber-700',
      bgClass: 'bg-amber-50',
      iconClass: 'text-amber-600'
    };
  } else {
    return {
      label: 'Phát thải cao',
      textClass: 'text-red-700',
      bgClass: 'bg-red-50',
      iconClass: 'text-red-600'
    };
  }
}
