/**
 * Các style dùng chung cho các form element
 * Giúp đồng bộ UI/UX của ứng dụng và dễ maintance
 */

export const formStyles = {
  // Input container
  inputContainer: "relative",

  // Input style chung
  input:
    "w-full pl-8 sm:pl-10 pr-8 sm:pr-10 py-2 sm:py-3 text-xs sm:text-sm border border-gray-300 focus:border-gray-500 rounded-lg focus:outline-none focus:ring-1 focus:ring-gray-500 transition-all",

  // Icon container bên trái input
  iconContainer:
    "absolute left-2 sm:left-3 top-1/2 transform -translate-y-1/2 flex items-center justify-center w-4 h-4 sm:w-5 sm:h-5 bg-blue-100 rounded-full",

  // Icon style
  icon: "h-2 w-2 sm:h-2.5 sm:w-2.5 text-blue-700",

  // Dropdown style
  dropdown:
    "w-full pl-8 sm:pl-10 pr-8 sm:pr-10 py-2 sm:py-3 text-xs sm:text-sm border border-gray-300 rounded-lg cursor-pointer flex items-center",

  // Dropdown container
  dropdownContainer:
    "absolute z-50 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg",

  // Button style
  button: "px-4 py-2 rounded-lg font-medium transition-colors",

  // Primary button
  primaryButton: "bg-blue-600 hover:bg-blue-700 text-white",

  // Secondary button
  secondaryButton: "bg-gray-100 hover:bg-gray-200 text-gray-700",

  // Search button
  searchButton:
    "cursor-pointer bg-blue-500 hover:bg-blue-600 text-white py-2 sm:py-3 px-4 sm:px-8 text-sm sm:text-base rounded-full shadow-md hover:shadow-lg transition-all flex items-center justify-center",

  // Label style
  label: "block text-sm font-medium text-gray-700 mb-1",
};

// Style cho các nút tăng/giảm số lượng
export const counterButtonStyles = {
  enabled:
    "w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-gray-600 hover:bg-gray-100 border border-gray-300",
  disabled:
    "w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-gray-300 cursor-not-allowed border border-gray-200",
};
