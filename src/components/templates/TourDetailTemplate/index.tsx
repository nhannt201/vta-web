'use client';
import React, { useEffect, useState, Suspense, lazy } from 'react';
import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import { TourContent } from '@/types/content';
import ImageGalleryViewer from '@/components/molecules/ImageGalleryViewer';
import TourItinerary from './TourItinerary';
import TourHighlights from './TourHighlights';
import TourPolicies from './TourPolicies';
import TourOverview from './TourOverview';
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
import TourBookingFormSkeleton from './TourBookingFormSkeleton';

// Lazy load ExploreTours component
const ExploreTours = lazy(() => import('../../organisms/ExploreTours'));
const ExploreToursSkeletion = lazy(() => import('../../organisms/ExploreToursSkeletom'));
const TourBookingForm = lazy(() => import('./TourBookingForm'));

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

// Map tour types to icons with consistent styling
const getTourTypeIcon = (type: string) => {
    // Determine color scheme based on tour type
    let bgColor = 'bg-gray-50';
    let textColor = 'text-gray-600';
    let label = type.charAt(0).toUpperCase();

    switch (type.toLowerCase()) {
        case 'văn hóa':
            bgColor = 'bg-indigo-50';
            textColor = 'text-indigo-600';
            label = 'VH';
            break;
        case 'thiên nhiên':
            bgColor = 'bg-green-50';
            textColor = 'text-green-600';
            label = 'TN';
            break;
        case 'tham quan':
            bgColor = 'bg-blue-50';
            textColor = 'text-blue-600';
            label = 'TQ';
            break;
        case 'du lịch sinh thái':
            bgColor = 'bg-emerald-50';
            textColor = 'text-emerald-600';
            label = 'ST';
            break;
        case 'sông nước':
            bgColor = 'bg-cyan-50';
            textColor = 'text-cyan-600';
            label = 'SN';
            break;
    }

    return (
        <div className={`h-8 w-8 ${bgColor} rounded-full flex items-center justify-center mr-3 flex-shrink-0`}>
            <span className={`text-xs font-semibold ${textColor}`}>{label}</span>
        </div>
    );
};

// Map transportation types to icons with consistent styling
const getTransportTypeIcon = (type: string) => {
    // Determine color scheme based on transportation type
    let bgColor = 'bg-gray-50';
    let textColor = 'text-gray-600';
    let label = type.charAt(0).toUpperCase();

    switch (type.toLowerCase()) {
        case 'xe buýt':
            bgColor = 'bg-amber-50';
            textColor = 'text-amber-600';
            label = 'XB';
            break;
        case 'thuyền':
            bgColor = 'bg-blue-50';
            textColor = 'text-blue-600';
            label = 'TH';
            break;
        case 'máy bay':
            bgColor = 'bg-sky-50';
            textColor = 'text-sky-600';
            label = 'MB';
            break;
        case 'tàu hỏa':
            bgColor = 'bg-rose-50';
            textColor = 'text-rose-600';
            label = 'TH';
            break;
        case 'xe ô tô':
            bgColor = 'bg-orange-50';
            textColor = 'text-orange-600';
            label = 'OT';
            break;
    }

    return (
        <div className={`h-8 w-8 ${bgColor} rounded-full flex items-center justify-center mr-3 flex-shrink-0`}>
            <span className={`text-xs font-semibold ${textColor}`}>{label}</span>
        </div>
    );
};

function TourDetailTemplate({ content }: TourDetailTemplateProps) {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const [isClient, setIsClient] = useState(false);

    // State for image gallery - collect all unique images
    const allImages = content.images;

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
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
                {/* Gallery - Full width at top */}
                <div className="mb-4 sm:mb-6 rounded-xl overflow-hidden shadow-md">
                    <ImageGalleryViewer images={allImages} title={content.title} />
                </div>

                {/* Two-column layout for content and booking form */}
                <div className="flex flex-col lg:flex-row gap-4 sm:gap-6 relative">
                    {/* Left column: Tour information */}
                    <div className="w-full lg:w-2/3">
                        {/* Tour overview - with title, stars, tags and location */}
                        <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 mb-4 sm:mb-6">
                            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                                {/* Tour info section */}
                                <div className="flex-grow">
                                    <div className="flex justify-between items-start sm:items-center mb-2">
                                        <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 pr-2">
                                            {content.title}
                                        </h1>

                                        {/* Share button - positioned cleanly at top right */}
                                        <button
                                            onClick={shareContent}
                                            className="ml-2 p-1.5 sm:p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors flex-shrink-0"
                                            title="Chia sẻ"
                                            aria-label="Chia sẻ"
                                        >
                                            <ShareIcon className="h-4 w-4 sm:h-5 sm:w-5 text-gray-600" />
                                        </button>
                                    </div>

                                    {/* Star rating */}
                                    <div className="flex items-center mb-2 sm:mb-3">
                                        {[...Array(content.starRating)].map((_, i) => (
                                            <StarIcon key={i} className="h-3 w-3 sm:h-4 sm:w-4 text-yellow-400" />
                                        ))}
                                        <span className="text-gray-500 text-xs sm:text-sm ml-1 sm:ml-2">
                                            {content.starRating}/5
                                        </span>
                                    </div>

                                    {/* Location */}
                                    <p className="flex items-center text-gray-600 text-xs sm:text-sm mb-3 sm:mb-4">
                                        <MapPinIcon className="h-3.5 w-3.5 sm:h-5 sm:w-5 mr-1 text-red-500 flex-shrink-0" />
                                        {content.location}
                                    </p>
                                </div>
                            </div>

                            {/* Keywords as tags */}
                            {content.keywords.length > 0 && (
                                <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-4 sm:mb-5">
                                    {content.keywords.map((keyword, index) => (
                                        <span
                                            key={index}
                                            className="inline-flex items-center px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800"
                                        >
                                            <TagIcon className="h-2.5 w-2.5 sm:h-3 sm:w-3 mr-0.5 sm:mr-1 text-gray-500" />
                                            {keyword}
                                        </span>
                                    ))}
                                </div>
                            )}

                            {/* Tour details */}
                            <div className="border-t border-gray-100 pt-4 sm:pt-5">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-4 sm:mb-5">
                                    {/* Duration */}
                                    <div className="flex items-center">
                                        <CalendarDaysIcon className="h-4 w-4 sm:h-5 sm:w-5 text-blue-500 mr-1.5 sm:mr-2 flex-shrink-0" />
                                        <div>
                                            <p className="text-xs sm:text-sm text-gray-500">Thời gian:</p>
                                            <p className="text-xs sm:text-sm font-medium">
                                                {content.duration.days} ngày {content.duration.nights} đêm
                                            </p>
                                        </div>
                                    </div>

                                    {/* Group size */}
                                    <div className="flex items-center">
                                        <UserGroupIcon className="h-4 w-4 sm:h-5 sm:w-5 text-green-500 mr-1.5 sm:mr-2 flex-shrink-0" />
                                        <div>
                                            <p className="text-xs sm:text-sm text-gray-500">Quy mô đoàn:</p>
                                            <p className="text-xs sm:text-sm font-medium">
                                                {content.groupSize.min} - {content.groupSize.max} khách
                                            </p>
                                        </div>
                                    </div>

                                    {/* Departure location */}
                                    <div className="flex items-center">
                                        <MapPinIcon className="h-4 w-4 sm:h-5 sm:w-5 text-red-500 mr-1.5 sm:mr-2 flex-shrink-0" />
                                        <div>
                                            <p className="text-xs sm:text-sm text-gray-500">Điểm khởi hành:</p>
                                            <p className="text-xs sm:text-sm font-medium">
                                                {content.departureLocations.join(', ')}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Tour guide language */}
                                    <div className="flex items-center">
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 sm:w-5 sm:h-5 text-purple-500 mr-1.5 sm:mr-2 flex-shrink-0">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 0 0 6-6v-1.5m-6 7.5a6 6 0 0 1-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 0 1-3-3V4.5a3 3 0 1 1 6 0v8.25a3 3 0 0 1-3 3Z" />
                                        </svg>
                                        <div>
                                            <p className="text-xs sm:text-sm text-gray-500">Ngôn ngữ hướng dẫn:</p>
                                            <p className="text-xs sm:text-sm font-medium">
                                                {content.tourGuide.language.join(', ')}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <h2 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4">Tổng quan</h2>
                                {/* Use dangerouslySetInnerHTML for HTML content */}
                                <div
                                    className="prose prose-xs sm:prose-sm max-w-none text-gray-700 [&>p]:text-xs [&>p]:sm:text-sm [&>p]:mb-2 [&>p]:sm:mb-3 [&>p]:leading-relaxed"
                                    dangerouslySetInnerHTML={{ __html: content.overview }}
                                />
                            </div>
                        </div>

                        {/* Tour types and transportation */}
                        <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 mb-4 sm:mb-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
                                {/* Tour types */}
                                <div>
                                    <h2 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4 flex items-center">
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 sm:w-5 sm:h-5 text-indigo-600 mr-1.5 sm:mr-2 flex-shrink-0">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M9.568 3H5.25A2.25 2.25 0 0 0 3 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 0 0 5.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 0 0 9.568 3Z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 6h.008v.008H6V6Z" />
                                        </svg>
                                        Loại hình tour
                                    </h2>
                                    <div className="space-y-1.5 sm:space-y-2">
                                        {content.tourType.map((type, index) => (
                                            <div key={index} className="flex items-center py-0.5 sm:py-1">
                                                <div className={`h-6 w-6 sm:h-8 sm:w-8 rounded-full flex items-center justify-center mr-2 sm:mr-3 flex-shrink-0 ${getTourTypeIcon(type).props.className.match(/bg-[a-z]+-50/)[0]
                                                    }`}>
                                                    <span className={`text-xs sm:text-sm font-semibold ${getTourTypeIcon(type).props.children.props.className.match(/text-[a-z]+-600/)[0]
                                                        }`}>
                                                        {getTourTypeIcon(type).props.children.props.children}
                                                    </span>
                                                </div>
                                                <span className="text-xs sm:text-sm text-gray-700">{type}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Transportation types */}
                                <div>
                                    <h2 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4 flex items-center">
                                        <TruckIcon className="h-4 w-4 sm:h-5 sm:w-5 text-amber-600 mr-1.5 sm:mr-2 flex-shrink-0" />
                                        Phương tiện di chuyển
                                    </h2>
                                    <div className="space-y-1.5 sm:space-y-2">
                                        {content.transportationType.map((type, index) => (
                                            <div key={index} className="flex items-center py-0.5 sm:py-1">
                                                <div className={`h-6 w-6 sm:h-8 sm:w-8 rounded-full flex items-center justify-center mr-2 sm:mr-3 flex-shrink-0 ${getTransportTypeIcon(type).props.className.match(/bg-[a-z]+-50/)[0]
                                                    }`}>
                                                    <span className={`text-xs sm:text-sm font-semibold ${getTransportTypeIcon(type).props.children.props.className.match(/text-[a-z]+-600/)[0]
                                                        }`}>
                                                        {getTransportTypeIcon(type).props.children.props.children}
                                                    </span>
                                                </div>
                                                <span className="text-xs sm:text-sm text-gray-700">{type}</span>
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
                            childCategories={content.childCategories}
                            price={content.price}
                        />

                        {/* Tour Policies */}
                        <TourPolicies regulations={content.regulations} />
                    </div>

                    {/* Right column: Booking form */}
                    <div className="w-full lg:w-1/3">
                        <div className="lg:sticky lg:top-24">
                            <Suspense fallback={<TourBookingFormSkeleton />}>
                                <TourBookingForm
                                    price={content.price}
                                    childCategories={content.childCategories}
                                    discount={content.discount}
                                    duration={content.duration}
                                    departureLocations={content.departureLocations}
                                    pickupLocations={content.pickupLocations || []}
                                    tourInfo={content}  // Add this prop to pass the full tour info
                                />
                            </Suspense>
                        </div>
                    </div>
                </div>

                {/* Explore Tours Section - load only when client has mounted */}
                {isClient && (
                    <div className="mt-12">
                        <Suspense fallback={<ExploreToursSkeletion />}>
                            <ExploreTours />
                        </Suspense>
                    </div>
                )}
            </div>
        </div>
    );
}

export default TourDetailTemplate;
