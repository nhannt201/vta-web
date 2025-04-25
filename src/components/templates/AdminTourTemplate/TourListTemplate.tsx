// 'use client';
// import React, { useMemo } from 'react';
// import { Edit, Trash2, Eye } from 'lucide-react';
// import { PlusIcon } from '@heroicons/react/24/outline';
// import { mockTourData } from '@/data/mock/tours';
// import { TourContent } from '@/types/content';
// import AdminListTemplate from '@/components/templates/AdminListTemplate';
// import Button from '@/components/atoms/Button';

// function TourListTemplate() {
//     // Extract unique tour types for filter options
//     const tourTypes = useMemo(() => {
//         const types = Array.from(new Set(mockTourData.flatMap(tour => tour.tourType)));
//         return types;
//     }, []);

//     // Handle tour deletion
//     const handleDeleteTour = (tourId: string | number) => {
//         if (confirm('Bạn có chắc chắn muốn xóa tour này?')) {
//             // Here would be the API call to delete
//             alert('Chức năng này sẽ được thêm sau!');
//             console.log('Delete tour id', tourId)
//         }
//     };

//     return (
//         <AdminListTemplate
//             title="Quản lý tour du lịch"
//             headerActions={[
//                 {
//                     label: 'Thêm tour',
//                     icon: <PlusIcon className="h-5 w-5" />,
//                     href: '/admin/tours/create',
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
//                     id: "tourType",
//                     name: "tourType",
//                     label: "Loại tour",
//                     type: "select",
//                     options: [
//                         { value: 'all', label: 'Tất cả' },
//                         ...tourTypes.map(type => ({ value: type, label: type }))
//                     ],
//                     defaultValue: 'all'
//                 }
//             ]}
//             sortOptions={[
//                 { value: 'createdAt-desc', label: 'Mới nhất' },
//                 { value: 'createdAt-asc', label: 'Cũ nhất' },
//                 { value: 'price-asc', label: 'Giá thấp đến cao' }
//             ]}
//             defaultSortOption="createdAt-desc"
//             columns={[
//                 {
//                     key: "title",
//                     header: "Tên tour",
//                     renderCell: (tour: TourContent) => (
//                         <div className="text-sm font-medium text-gray-900">{tour.title}</div>
//                     )
//                 },
//                 {
//                     key: "location",
//                     header: "Điểm đến",
//                     renderCell: (tour: TourContent) => (
//                         <div className="text-sm text-gray-500">{tour.location}</div>
//                     )
//                 },
//                 {
//                     key: "tourType",
//                     header: "Loại tour",
//                     renderCell: (tour: TourContent) => (
//                         <div className="flex flex-wrap gap-1">
//                             {tour.tourType.slice(0, 2).map((type, index) => (
//                                 <span key={index} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
//                                     {type}
//                                 </span>
//                             ))}
//                             {tour.tourType.length > 2 && (
//                                 <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
//                                     +{tour.tourType.length - 2}
//                                 </span>
//                             )}
//                         </div>
//                     )
//                 },
//                 {
//                     key: "duration",
//                     header: "Thời gian",
//                     renderCell: (tour: TourContent) => (
//                         <div className="text-sm text-gray-900">
//                             {tour.duration.days} ngày {tour.duration.nights} đêm
//                         </div>
//                     )
//                 },
//                 {
//                     key: "price",
//                     header: "Giá",
//                     renderCell: (tour: TourContent) => (
//                         <div className="text-sm text-gray-900">
//                             {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(tour.price)}
//                             {tour.discount && (
//                                 <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-red-100 text-red-800">
//                                     -{tour.discount}%
//                                 </span>
//                             )}
//                         </div>
//                     )
//                 },
//                 {
//                     key: "actions",
//                     header: "Thao tác",
//                     renderCell: (tour: TourContent) => (
//                         <div className="flex justify-end space-x-2">
//                             <Button
//                                 variant="outline"
//                                 className="p-1 rounded-full text-blue-600 hover:bg-blue-50"
//                                 href={`/admin/tours/edit/${tour.slug.join('/')}`}
//                             >
//                                 <Edit size={18} />
//                             </Button>
//                             <Button
//                                 variant="outline"
//                                 className="p-1 rounded-full text-green-600 hover:bg-green-50"
//                                 href={`/admin/tours/view/${tour.slug.join('/')}`}
//                             >
//                                 <Eye size={18} />
//                             </Button>
//                             <Button
//                                 variant="outline"
//                                 className="p-1 rounded-full text-red-600 hover:bg-red-50"
//                                 onClick={() => handleDeleteTour(tour.id)}
//                             >
//                                 <Trash2 size={18} />
//                             </Button>
//                         </div>
//                     )
//                 }
//             ]}
//             data={mockTourData}
//             emptyMessage="Không tìm thấy tour nào phù hợp"
//             idField="id"
//         />
//     );
// }

// export default TourListTemplate;
