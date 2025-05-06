// import LayoutWrapper from '@/components/layouts/LayoutWrapper';
// import HotelSearchTemplateSkeleton from '@/components/templates/HotelSearchTemplate/HotelSearchTemplateSkeleton';
// import { Metadata } from 'next';
// import React, { Suspense } from 'react';

// const HotelSearchTemplate = React.lazy(
//   () => import('@/components/templates/HotelSearchTemplate'),
// );

// type Props = {
//   searchParams: Promise<{ q?: string }>;
// };
// export const generateMetadata = async ({
//   searchParams,
// }: Props): Promise<Metadata> => {
//   const query = (await searchParams).q || '';

//   return {
//     title: query ? `${query}` : `Khách sạn`,
//     description: query
//       ? `Kết quả tìm kiếm khách sạn cho "${query}" tại Vietnam Tickets`
//       : `Tìm kiếm vé máy bay, khách sạn, tour du lịch tại Vietnam Tickets`,
//   };
// };

// const HotelSearchPage = () => {
//   return (
//     <LayoutWrapper>
//       <Suspense fallback={<HotelSearchTemplateSkeleton />}>
//         <HotelSearchTemplate />
//       </Suspense>
//     </LayoutWrapper>
//   );
// };

// export default HotelSearchPage;
