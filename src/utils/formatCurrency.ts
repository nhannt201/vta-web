export const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
    maximumFractionDigits: 0,
  }).format(value);
};

/**
 * Formats currency value with abbreviated format for compact display
 * Example: 1,000 -> 1K, 1,500,000 -> 1.5M
 * @param value Number value to format
 * @param showDecimal Whether to show decimal places in abbreviated format
 * @returns Formatted currency string
 */
export const formatAbbreviatedCurrency = (
  value: number,
  showDecimal: boolean = false,
) => {
  if (value === 0) return '0';

  if (value < 1000) {
    return value.toString();
  } else if (value < 1000000) {
    const abbreviated = value / 1000;
    return showDecimal
      ? `${abbreviated.toFixed(1).replace(/\.0$/, '')}K`
      : `${Math.floor(abbreviated)}K`;
  } else {
    const abbreviated = value / 1000000;
    return showDecimal
      ? `${abbreviated.toFixed(1).replace(/\.0$/, '')}M`
      : `${Math.floor(abbreviated)}M`;
  }
};
