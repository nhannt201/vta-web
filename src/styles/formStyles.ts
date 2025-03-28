
// Standard form styling constants to ensure consistency across the application
export const formStyles = {
  // Input fields with standardized colors and focus states
  input: "w-full pl-8 sm:pl-10 pr-8 sm:pr-10 py-2 sm:py-3 text-xs sm:text-sm border border-gray-300 focus:border-gray-500 rounded-lg focus:outline-none focus:ring-1 focus:ring-gray-500 transition-all",
  
  // Dropdown fields with consistent styling
  dropdown: "w-full pl-8 sm:pl-10 pr-8 sm:pr-10 py-2 sm:py-3 text-xs sm:text-sm border border-gray-300 rounded-lg cursor-pointer flex items-center",
  
  // Icon container with standardized sizing and positioning
  iconContainer: "absolute left-2 sm:left-3 top-1/2 transform -translate-y-1/2 flex items-center justify-center w-4 h-4 sm:w-5 sm:h-5 bg-blue-100 rounded-full",
  
  // Icon with consistent sizing
  icon: "h-2 w-2 sm:h-2.5 sm:w-2.5 text-blue-700",
  
  // Dropdown container with z-index and overflow handling
  dropdownContainer: "absolute z-50 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg",
  
  // Search button with consistent styling and softer blue
  searchButton: "cursor-pointer bg-blue-500 hover:bg-blue-600 text-white py-2 sm:py-3 px-4 sm:px-8 text-sm sm:text-base rounded-full shadow-md hover:shadow-lg transition-all w-full sm:w-auto sm:min-w-32 md:w-44",
  
  // For suggestion items in dropdown lists
  suggestionItem: "p-2 sm:p-3 hover:bg-gray-100 cursor-pointer",
  
  // Selected suggestion item
  selectedSuggestionItem: "bg-blue-50",
};

// Button styles for passenger/guest adjustment controls
export const counterButtonStyles = {
  // Enabled button with border
  enabled: "w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-gray-600 hover:bg-gray-100 border border-gray-300",
  
  // Disabled button with lighter colors
  disabled: "w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-gray-300 cursor-not-allowed border border-gray-200",
};
