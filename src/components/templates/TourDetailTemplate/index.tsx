'use client';
import React, { useEffect, useState } from 'react';
import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import { TourContent } from '@/types/content';
import ImageGalleryViewer from '@/components/molecules/ImageGalleryViewer';
import TourItinerary from './TourItinerary';
import TourHighlights from './TourHighlights';
import TourPolicies from './TourPolicies';
import TourOverview from './TourOverview';
import MobileTourBookingBottomNav from './MobileTourBookingBottomNav';
import {
    StarIcon,
    MapPinIcon,
    TagIcon,
    CalendarDaysIcon,
    UserGroupIcon,
    TruckIcon,
    ShareIcon,
} from '@heroicons/react/24/solid';
import { format, addDays, isValid, parseISO } from 'date-fns';
import TourBookingForm from './TourBookingForm';

interface TourDetailTemplateProps {
    content: TourContent;
}

// Default search params
const DEFAULT_SEARCH_PARAMS = {
    departureDate: format(new Date(), 'yyyy-MM-dd'),
    returnDate: format(addDays(new Date(), 7), 'yyyy-MM-dd'),
    adultCount: 1,
    childCount: 0,
    infantCount: 0,
};

// Map tour types to icons
const getTourTypeIcon = (type: string) => {
    switch (type.toLowerCase()) {
        case 'văn hóa':
            return <div className="h-8 w-8 bg-indigo-50 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 text-indigo-600">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0 0 12 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75Z" />
                </svg>
            </div>;
        case 'thiên nhiên':
            return <div className="h-8 w-8 bg-green-50 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 text-green-600">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5m-9-6h.008v.008H12v-.008ZM12 15h.008v.008H12V15Zm0 2.25h.008v.008H12v-.008ZM9.75 15h.008v.008H9.75V15Zm0 2.25h.008v.008H9.75v-.008ZM7.5 15h.008v.008H7.5V15Zm0 2.25h.008v.008H7.5v-.008Zm6.75-4.5h.008v.008h-.008v-.008Zm0 2.25h.008v.008h-.008V15Zm0 2.25h.008v.008h-.008v-.008Zm2.25-4.5h.008v.008H16.5v-.008Zm0 2.25h.008v.008H16.5V15Z" />
                </svg>
            </div>;
        case 'tham quan':
            return <div className="h-8 w-8 bg-blue-50 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 text-blue-600">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
                </svg>
            </div>;
        case 'du lịch sinh thái':
            return <div className="h-8 w-8 bg-emerald-50 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 text-emerald-600">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
                </svg>
            </div>;
        case 'sông nước':
            return <div className="h-8 w-8 bg-cyan-50 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 text-cyan-600">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9" />
                </svg>
            </div>;
        default:
            return <div className="h-8 w-8 bg-gray-50 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 text-gray-600">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 6.75V15m6-6v8.25m.503 3.498 4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 0 0-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0Z" />
                </svg>
            </div>;
    }
};

// Map transportation types to icons
const getTransportTypeIcon = (type: string) => {
    switch (type.toLowerCase()) {
        case 'xe buýt':
            return <div className="h-8 w-8 bg-amber-50 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 text-amber-600">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 0 1-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 0 0-3.213-9.193 2.056 2.056 0 0 0-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 0 0-10.026 0 1.106 1.106 0 0 0-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
                </svg>
            </div>;
        case 'thuyền':
            return <div className="h-8 w-8 bg-blue-50 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 text-blue-600">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z" />
                </svg>
            </div>;
        case 'máy bay':
            return <div className="h-8 w-8 bg-sky-50 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 text-sky-600">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5" />
                </svg>
            </div>;
        default:
            return <div className="h-8 w-8 bg-gray-50 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                <TruckIcon className="h-4 w-4 text-gray-600" />
            </div>;
    }
};

function TourDetailTemplate({ content }: TourDetailTemplateProps) {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const [isClient, setIsClient] = useState(false);

    // State for image gallery - collect all unique images
    const allImages = content.images;

    // Calculate discounted price
    const discountedPrice = content.discount
        ? content.price * (1 - content.discount / 100)
        : content.price;

    // Initialize booking parameters from URL query params
    useEffect(() => {
        setIsClient(true);
        // Improved date validation and parsing
        const validateDateString = (dateStr: string | null): boolean => {
            if (typeof dateStr !== 'string') return false;

            // Try to parse the date - ensure it works with YYYY-MM-DD format
            try {
                const parsedDate = parseISO(dateStr);
                return isValid(parsedDate);
            } catch {
                return false;
            }
        };

        // Improved invalid parameter check - only redirect if parameters exist but are invalid
        const hasInvalidParams =
            (searchParams.get('departureDate') &&
                !validateDateString(searchParams.get('departureDate'))) ||
            (searchParams.get('returnDate') &&
                !validateDateString(searchParams.get('returnDate'))) ||
            (searchParams.get('adults') &&
                isNaN(parseInt(searchParams.get('adults')!))) ||
            (searchParams.get('children') &&
                isNaN(parseInt(searchParams.get('children')!))) ||
            (searchParams.get('infants') &&
                isNaN(parseInt(searchParams.get('infants')!)));

        // Only redirect if explicitly invalid parameters are provided
        if (hasInvalidParams) {
            console.log('Fixing invalid URL parameters');

            // Create new URLSearchParams object to build the updated query string
            const updatedParams = new URLSearchParams();

            // Go through all existing params and copy them
            searchParams.forEach((value, key) => {
                updatedParams.set(key, value);
            });

            // Fix the invalid parameters
            if (searchParams.get('departureDate') && !validateDateString(searchParams.get('departureDate'))) {
                updatedParams.set('departureDate', DEFAULT_SEARCH_PARAMS.departureDate);
            }

            if (searchParams.get('returnDate') && !validateDateString(searchParams.get('returnDate'))) {
                updatedParams.set('returnDate', DEFAULT_SEARCH_PARAMS.returnDate);
            }

            if (searchParams.get('adults') && isNaN(parseInt(searchParams.get('adults')!))) {
                updatedParams.set('adults', DEFAULT_SEARCH_PARAMS.adultCount.toString());
            }

            if (searchParams.get('children') && isNaN(parseInt(searchParams.get('children')!))) {
                updatedParams.set('children', DEFAULT_SEARCH_PARAMS.childCount.toString());
            }

            if (searchParams.get('infants') && isNaN(parseInt(searchParams.get('infants')!))) {
                updatedParams.set('infants', DEFAULT_SEARCH_PARAMS.infantCount.toString());
            }

            // Replace the URL with the fixed parameters
            router.replace(`${pathname}?${updatedParams.toString()}`);
        }
    }, [searchParams, router, pathname]);

    const shareContent = () => {
        if (navigator.share) {
            navigator
                .share({
                    title: content.title,
                    text: content.description,
                    url: window.location.href,
                })
                .catch(error => console.log('Error sharing', error));
        } else {
            // Fallback to copy link to clipboard
            navigator.clipboard
                .writeText(window.location.href)
                .then(() => alert('Đã sao chép link vào clipboard'))
                .catch(error => console.log('Error copying link', error));
        }
    };

    // Only render if we're on the client (to avoid hydration mismatch)
    if (!isClient) {
        return <div className="min-h-screen bg-white animate-pulse"></div>;
    }

    return (
        <div className="bg-white min-h-screen pb-16 lg:pb-6">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
                {/* Gallery - Full width at top */}
                <div className="mb-6 rounded-xl overflow-hidden shadow-md">
                    <ImageGalleryViewer images={allImages} title={content.title} />
                </div>

                {/* Two-column layout for content and booking form */}
                <div className="flex flex-col lg:flex-row gap-6 relative">
                    {/* Left column: Tour information */}
                    <div className="w-full lg:w-2/3">
                        {/* Tour overview - with title, stars, tags and location */}
                        <div className="bg-white rounded-xl shadow-md p-6 mb-6">
                            <div className="flex flex-col sm:flex-row gap-4">
                                {/* Tour info section */}
                                <div className="flex-grow">
                                    <div className="flex justify-between items-center mb-2">
                                        <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
                                            {content.title}
                                        </h1>

                                        {/* Share button - positioned cleanly at top right */}
                                        <button
                                            onClick={shareContent}
                                            className="ml-4 p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors flex-shrink-0"
                                            title="Chia sẻ"
                                            aria-label="Chia sẻ"
                                        >
                                            <ShareIcon className="h-5 w-5 text-gray-600" />
                                        </button>
                                    </div>

                                    {/* Star rating */}
                                    <div className="flex items-center mb-3">
                                        {[...Array(content.starRating)].map((_, i) => (
                                            <StarIcon key={i} className="h-4 w-4 text-yellow-400" />
                                        ))}
                                        <span className="text-gray-500 text-sm ml-2">
                                            {content.starRating}/5
                                        </span>
                                    </div>

                                    {/* Location */}
                                    <p className="flex items-center text-gray-600 mb-4">
                                        <MapPinIcon className="h-5 w-5 mr-1 text-red-500" />
                                        {content.location}
                                    </p>
                                </div>
                            </div>

                            {/* Keywords as tags */}
                            {content.keywords.length > 0 && (
                                <div className="flex flex-wrap gap-2 mb-5">
                                    {content.keywords.map((keyword, index) => (
                                        <span
                                            key={index}
                                            className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800"
                                        >
                                            <TagIcon className="h-3 w-3 mr-1 text-gray-500" />
                                            {keyword}
                                        </span>
                                    ))}
                                </div>
                            )}

                            {/* Tour details */}
                            <div className="border-t border-gray-100 pt-5">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
                                    {/* Duration */}
                                    <div className="flex items-center">
                                        <CalendarDaysIcon className="h-5 w-5 text-blue-500 mr-2" />
                                        <div>
                                            <p className="text-sm text-gray-500">Thời gian:</p>
                                            <p className="font-medium">
                                                {content.duration.days} ngày {content.duration.nights} đêm
                                            </p>
                                        </div>
                                    </div>

                                    {/* Group size */}
                                    <div className="flex items-center">
                                        <UserGroupIcon className="h-5 w-5 text-green-500 mr-2" />
                                        <div>
                                            <p className="text-sm text-gray-500">Quy mô đoàn:</p>
                                            <p className="font-medium">
                                                {content.groupSize.min} - {content.groupSize.max} khách
                                            </p>
                                        </div>
                                    </div>

                                    {/* Departure location */}
                                    <div className="flex items-center">
                                        <MapPinIcon className="h-5 w-5 text-red-500 mr-2" />
                                        <div>
                                            <p className="text-sm text-gray-500">Điểm khởi hành:</p>
                                            <p className="font-medium">
                                                {content.departureLocations.join(', ')}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Tour guide language */}
                                    <div className="flex items-center">
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-purple-500 mr-2">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 0 0 6-6v-1.5m-6 7.5a6 6 0 0 1-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 0 1-3-3V4.5a3 3 0 1 1 6 0v8.25a3 3 0 0 1-3 3Z" />
                                        </svg>
                                        <div>
                                            <p className="text-sm text-gray-500">Ngôn ngữ hướng dẫn:</p>
                                            <p className="font-medium">
                                                {content.tourGuide.language.join(', ')}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <h2 className="text-xl font-semibold mb-4">Tổng quan</h2>
                                {/* Use dangerouslySetInnerHTML for HTML content */}
                                <div
                                    className="prose prose-sm max-w-none text-gray-700"
                                    dangerouslySetInnerHTML={{ __html: content.overview }}
                                />
                            </div>
                        </div>

                        {/* Tour types and transportation */}
                        <div className="bg-white rounded-xl shadow-md p-6 mb-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* Tour types */}
                                <div>
                                    <h2 className="text-lg font-semibold mb-4 flex items-center">
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-indigo-600 mr-2">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M9.568 3H5.25A2.25 2.25 0 0 0 3 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 0 0 5.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 0 0 9.568 3Z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 6h.008v.008H6V6Z" />
                                        </svg>
                                        Loại hình tour
                                    </h2>
                                    <div className="space-y-2">
                                        {content.tourType.map((type, index) => (
                                            <div key={index} className="flex items-center py-1">
                                                {getTourTypeIcon(type)}
                                                <span className="text-gray-700">{type}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Transportation types */}
                                <div>
                                    <h2 className="text-lg font-semibold mb-4 flex items-center">
                                        <TruckIcon className="h-5 w-5 text-amber-600 mr-2" />
                                        Phương tiện di chuyển
                                    </h2>
                                    <div className="space-y-2">
                                        {content.transportationType.map((type, index) => (
                                            <div key={index} className="flex items-center py-1">
                                                {getTransportTypeIcon(type)}
                                                <span className="text-gray-700">{type}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Tour Highlights */}
                        <TourHighlights highlights={content.highlights} />

                        {/* Tour Itinerary */}
                        <TourItinerary itinerary={content.itinerary} />

                        {/* Tour overview in detail */}
                        <TourOverview
                            priceIncludes={content.priceIncludes}
                            priceExcludes={content.priceExcludes}
                            additionalFees={content.additionalFees}
                        />

                        {/* Tour Policies */}
                        <TourPolicies regulations={content.regulations} />
                    </div>

                    {/* Right column: Booking form */}
                    <div className="w-full lg:w-1/3">
                        <div className="lg:sticky lg:top-24">
                            <TourBookingForm
                                price={content.price}
                                discount={content.discount}
                                duration={content.duration}
                                departureDates={content.departureDates}
                                returnDates={content.returnDates}
                                departureLocations={content.departureLocations}
                                pickupLocations={content.pickupLocations || []}
                                groupSize={content.groupSize}
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Mobile booking navigation - Update to use correct props */}
            {/* Remove this comment and uncomment the component with fixed props */}
            {/* <MobileTourBookingBottomNav
                tourId={content.id}
                price={content.price}
                discount={content.discount}
            /> */}
        </div>
    );
}

export default TourDetailTemplate;
