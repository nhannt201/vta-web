export const bookingConfig = {
  maxRooms: 5,
  maxGuests: 10,
  minNights: 1,
  maxNights: 30,
  defaultNights: 1,
  bookingTimeThreshold: 24, // Số giờ tối thiểu trước khi đặt phòng
  checkInTime: '14:00',
  checkOutTime: '12:00',
  priceDisclaimer:
    'Giá phòng có thể dao động vào các dịp lễ và thời điểm cao điểm. Giá niêm yết có thể chưa bao gồm thuế và phí dịch vụ.',
  preventSameDayCheckout: true,
  defaultMinNights: 1, // Số đêm tối thiểu mặc định
  enforceNextDayCheckout: true, // Luôn đảm bảo ngày checkout là ngày tiếp theo nếu chọn cùng ngày
};

export const amenitiesIcons: Record<string, string> = {
  'Wifi miễn phí': 'wifi',
  'Hồ bơi': 'pool',
  Spa: 'spa',
  'Phòng gym': 'gym',
  'Nhà hàng': 'restaurant',
  Bar: 'bar',
  'Bãi biển riêng': 'beach',
  'Điều hòa': 'ac',
  'TV màn hình phẳng': 'tv',
  'Mini bar': 'minibar',
  'Dịch vụ phòng 24/7': 'room-service',
  'Đỗ xe miễn phí': 'parking',
  'Bồn tắm': 'bathtub',
  'Ban công riêng': 'balcony',
  'Nhà hàng sao Michelin': 'michelin',
  'Dịch vụ đưa đón sân bay': 'airport-shuttle',
};
