// 'use client';
// import React, { useMemo } from 'react';
// import { Edit, Trash2, Eye } from 'lucide-react';
// import { PlusIcon } from '@heroicons/react/24/outline';
// import { mockHotelData } from '@/data/mock/hotels';
// import { HotelContent, ContentItem } from '@/types/content';
// import AdminListTemplate from '@/components/templates/AdminListTemplate';
// import Button from '@/components/atoms/Button';

// function HotelListTemplate() {
//     // Explicit type guard to filter out non-hotel content items
//     const isHotelContent = (item: ContentItem): item is HotelContent => {
//         return item.contentType === 'hotel' && 'priceRange' in item && 'starHotel' in item;
//     };

//     // Get hotels data first (only valid hotel items)
//     const hotelItems = useMemo(() => {
//         return mockHotelData.filter(isHotelContent);
//     }, []);

//     // Extract unique locations for filter options
//     const locations = useMemo(() => {
//         const locationSet = new Set<string>();

//         hotelItems.forEach(hotel => {
//             const city = hotel.location.split(',')[0].trim();
//             locationSet.add(city);
//         });

//         return Array.from(locationSet);
//     }, [hotelItems]);

//     // Handle hotel deletion
//     const handleDeleteHotel = (hotelId: string | number) => {
//         if (confirm('Bạn có chắc chắn muốn xóa khách sạn này?')) {
//             // Here would be the API call to delete
//             alert('Chức năng này sẽ được thêm sau!');
//             console.log('HotelId', hotelId)
//         }
//     };

//     return (
//         <AdminListTemplate
//             title="Quản lý khách sạn"
//             headerActions={[
//                 {
//                     label: 'Thêm khách sạn',
//                     icon: <PlusIcon className="h-5 w-5" />,
//                     href: '/admin/hotels/create',
//                     variant: 'primary'
//                 }
//             ]}
//             filterOptions={[
//                 {
//                     id: "search",
//                     name: "search",
//                     label: "Tìm kiếm",
//                     type: "search",
//                     placeholder: "Tìm kiếm theo tên, địa điểm..."
//                 },
//                 {
//                     id: "location",
//                     name: "location",
//                     label: "Địa điểm",
//                     type: "select",
//                     options: [
//                         { value: 'all', label: 'Tất cả' },
//                         ...locations.map(location => ({ value: location, label: location }))
//                     ],
//                     defaultValue: 'all'
//                 }
//             ]}
//             sortOptions={[
//                 { value: 'createdAt-desc', label: 'Mới nhất' },
//                 { value: 'createdAt-asc', label: 'Cũ nhất' },
//                 { value: 'priceRange.min-asc', label: 'Giá thấp đến cao' }
//             ]}
//             defaultSortOption="createdAt-desc"
//             columns={[
//                 {
//                     key: "title",
//                     header: "Tên khách sạn",
//                     renderCell: (hotel: HotelContent) => (
//                         <div className="text-sm font-medium text-gray-900">{hotel.title}</div>
//                     )
//                 },
//                 {
//                     key: "location",
//                     header: "Địa điểm",
//                     renderCell: (hotel: HotelContent) => (
//                         <div className="text-sm text-gray-500">{hotel.location}</div>
//                     )
//                 },
//                 {
//                     key: "starHotel",
//                     header: "Đánh giá",
//                     renderCell: (hotel: HotelContent) => (
//                         <div className="flex items-center">
//                             <span className="text-sm text-gray-900">{hotel.starHotel}</span>
//                             <span className="text-yellow-400 ml-1">⭐</span>
//                         </div>
//                     )
//                 },
//                 {
//                     key: "price",
//                     header: "Giá từ",
//                     renderCell: (hotel: HotelContent) => (
//                         <div className="text-sm text-gray-900">
//                             {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(hotel.priceRange.min)}
//                         </div>
//                     )
//                 },
//                 {
//                     key: "createdAt",
//                     header: "Ngày tạo",
//                     renderCell: (hotel: HotelContent) => (
//                         <div className="text-sm text-gray-500">
//                             {new Date(hotel.createdAt).toLocaleDateString('vi-VN')}
//                         </div>
//                     )
//                 },
//                 {
//                     key: "actions",
//                     header: "Thao tác",
//                     renderCell: (hotel: HotelContent) => (
//                         <div className="flex justify-end space-x-2">
//                             <Button
//                                 variant="outline"
//                                 className="p-1 rounded-full text-blue-600 hover:bg-blue-50"
//                                 href={`/admin/hotels/edit/${hotel.slug.join('/')}`}
//                             >
//                                 <Edit size={18} />
//                             </Button>
//                             <Button
//                                 variant="outline"
//                                 className="p-1 rounded-full text-green-600 hover:bg-green-50"
//                                 href={`/admin/hotels/view/${hotel.slug.join('/')}`}
//                             >
//                                 <Eye size={18} />
//                             </Button>
//                             <Button
//                                 variant="outline"
//                                 className="p-1 rounded-full text-red-600 hover:bg-red-50"
//                                 onClick={() => handleDeleteHotel(hotel.id)}
//                             >
//                                 <Trash2 size={18} />
//                             </Button>
//                         </div>
//                     )
//                 }
//             ]}
//             data={hotelItems}
//             emptyMessage="Không tìm thấy khách sạn nào phù hợp"
//             idField="id"
//         />
//     );
// }

// export default HotelListTemplate;
