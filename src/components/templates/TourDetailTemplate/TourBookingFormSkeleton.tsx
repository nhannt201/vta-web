import React from 'react';

const TourBookingFormSkeleton: React.FC = () => {
    return (
        <>
            {/* Desktop version - hidden on screens below large breakpoint */}
            <div className="hidden lg:flex h-full flex-col w-full">
                {/* Booking Form Card */}
                <div className="bg-white rounded-xl shadow-lg p-6 mb-6 flex-grow flex flex-col border border-gray-200">
                    <div className="h-6 w-36 bg-gray-200 rounded animate-pulse mb-6"></div>

                    <div className="space-y-4">
                        {/* Date picker skeleton */}
                        <div className="h-12 bg-gray-200 rounded-lg animate-pulse"></div>

                        {/* Passenger selector skeleton */}
                        <div className="h-12 bg-gray-200 rounded-lg animate-pulse"></div>

                        {/* Location selector skeleton */}
                        <div className="h-12 bg-gray-200 rounded-lg animate-pulse"></div>

                        {/* Pickup location selector skeleton */}
                        <div className="h-12 bg-gray-200 rounded-lg animate-pulse"></div>
                    </div>

                    {/* Tour booking summary section skeleton */}
                    <div className="mt-4 bg-gray-200 rounded-lg p-4 space-y-2 animate-pulse">
                        <div className="flex justify-between items-center">
                            <div className="h-4 w-24 bg-gray-300 rounded"></div>
                            <div className="h-4 w-20 bg-gray-300 rounded"></div>
                        </div>

                        <div className="h-4 w-full bg-gray-300 rounded"></div>

                        <div className="pt-2 border-t border-gray-300">
                            <div className="flex justify-between items-center">
                                <div className="h-4 w-16 bg-gray-300 rounded"></div>
                                <div className="h-4 w-24 bg-gray-300 rounded"></div>
                            </div>

                            <div className="mt-2 space-y-1">
                                <div className="h-4 w-full bg-gray-300 rounded"></div>
                                <div className="h-4 w-full bg-gray-300 rounded"></div>
                            </div>
                        </div>
                    </div>

                    {/* Discount information skeleton */}
                    <div className="mt-3 bg-gray-200 rounded-lg p-3 animate-pulse">
                        <div className="h-4 w-3/4 bg-gray-300 rounded mb-2"></div>
                        <div className="h-4 w-1/2 bg-gray-300 rounded"></div>
                    </div>

                    {/* Booking button skeleton */}
                    <div className="mt-auto pt-4">
                        <div className="w-full h-12 bg-gray-300 rounded-lg animate-pulse"></div>
                    </div>
                </div>
            </div>

            {/* Mobile/tablet version */}
            <div className="lg:hidden">
                <div className="fixed bottom-0 left-0 right-0 z-10 bg-white border-t border-gray-200 p-3 shadow-lg">
                    <div className="flex items-center justify-between">
                        <div className="animate-pulse">
                            <div className="h-5 w-20 bg-gray-200 rounded mb-1"></div>
                            <div className="h-6 w-28 bg-gray-300 rounded"></div>
                        </div>
                        <div className="h-10 w-32 bg-gray-300 rounded animate-pulse"></div>
                    </div>
                </div>

                {/* Add padding at the bottom to account for the fixed navigation */}
                <div className="h-16"></div>
            </div>
        </>
    );
};

export default TourBookingFormSkeleton;
