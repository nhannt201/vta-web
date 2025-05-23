export const dynamic = 'force-dynamic';

import React, { Suspense } from 'react';
import FlightSearchTemplate from '@/components/templates/FlightSearchTemplate';
import Loading from '@/app/(client)/loading';
import LayoutWrapper from '@/components/layouts/LayoutWrapper';
import { parseISO } from 'date-fns';
import { parseFlightSearchParams } from '@/utils/flightParamsUtils';
import { Metadata } from 'next';

// Generate metadata for the page
export async function generateMetadata({
  searchParams,
}: {
  searchParams?: Promise<{ [key: string]: string | string[] }>;
}): Promise<Metadata> {
  // Parse parameters
  const searchParamsObj = new URLSearchParams();
  const params = (await searchParams) || {};
  Object.entries(params).forEach(([key, value]) => {
    if (typeof value === 'string') {
      searchParamsObj.set(key, value);
    } else if (Array.isArray(value)) {
      searchParamsObj.set(key, value[0] || '');
    }
  });

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || '';
  const canonicalUrl = `${baseUrl}/ve-may-bay`;

  const flightParams = parseFlightSearchParams(searchParamsObj);

  // Get origin and destination
  const origin = flightParams.origin || 'HAN';
  const destination = flightParams.destination || 'SGN';
  // Create title with airport codes
  let title = "";

  if (origin && destination && origin !== destination) {
    title = `Vé máy bay ${origin} đi ${destination}`;

    if (flightParams.returnDate) {
      title += ` - Khứ hồi`;
    } else {
      title += ` - Một chiều`;
    }
  } else {
    title = "Vé máy bay - Tìm kiếm và đặt vé máy bay giá rẻ";
  }

  return {
    title,
    description: `Tìm vé máy bay giá rẻ từ ${origin} đến ${destination}. So sánh giá vé, đặt vé nhanh chóng và tiện lợi.`,
    alternates: {
      canonical: canonicalUrl,
    },
  };
}

export default async function FlightSearchPage({
  searchParams,
}: {
  searchParams?: Promise<{ [key: string]: string | string[] }>;
}) {
  // Xử lý searchParams
  const params = (await searchParams) || {};

  const searchParamsObj = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (typeof value === 'string') {
      searchParamsObj.set(key, value);
    } else if (Array.isArray(value)) {
      searchParamsObj.set(key, value[0] || '');
    }
  });

  // Parse parameters
  const flightParams = parseFlightSearchParams(searchParamsObj);

  // Lấy thông tin tìm kiếm
  const origin = flightParams.origin || 'HAN';
  const destination = flightParams.destination || 'SGN';

  // Parse dates
  let departDate: Date;
  try {
    departDate = flightParams.departDate
      ? parseISO(flightParams.departDate)
      : new Date();
    if (isNaN(departDate.getTime())) {
      departDate = new Date();
    }
  } catch {
    departDate = new Date();
  }

  // Lấy ngày về nếu có
  let returnDate: Date | undefined;
  if (flightParams.returnDate) {
    try {
      returnDate = parseISO(flightParams.returnDate);
      if (isNaN(returnDate.getTime())) {
        returnDate = undefined;
      }
    } catch {
      returnDate = undefined;
    }
  }

  return (
    <Suspense fallback={<Loading />}>
      <LayoutWrapper>
        <FlightSearchTemplate
          initialSearchParams={{
            origin,
            destination,
            departDate,
            returnDate: returnDate,
            adults: flightParams.adults || 1,
            children: flightParams.children || 0,
            infants: flightParams.infants || 0,
            tripType: returnDate ? 'roundTrip' : 'oneWay',
          }}
        />
      </LayoutWrapper>
    </Suspense>
  );
}
