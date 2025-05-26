'use client';
import React from 'react';

const FlightSearchTemplateSkeleton: React.FC = () => {
    return (
        <div className="min-h-screen animate-pulse">
            <div className="container mx-auto pb-8">
                {/* Search Form Skeleton - Desktop only */}
                <div className="hidden lg:block mb-6 bg-white p-4 rounded-xl shadow-md border border-gray-200">
                    <div className="space-y-4">
                        {/* Trip type tabs */}
                        <div className="flex space-x-4">
                            <div className="h-10 bg-gray-200 rounded-lg w-24"></div>
                            <div className="h-10 bg-gray-200 rounded-lg w-24"></div>
                        </div>

                        {/* Search inputs */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                            <div className="h-14 bg-gray-200 rounded-lg"></div>
                            <div className="h-14 bg-gray-200 rounded-lg"></div>
                            <div className="h-14 bg-gray-200 rounded-lg"></div>
                            <div className="h-14 bg-gray-200 rounded-lg"></div>
                        </div>

                        {/* Passengers and search button */}
                        <div className="flex justify-between items-center">
                            <div className="h-12 bg-gray-200 rounded-lg w-32"></div>
                            <div className="h-12 bg-blue-200 rounded-lg w-32"></div>
                        </div>
                    </div>
                </div>

                <div className="lg:flex gap-6">
                    {/* Filter Panel Skeleton - Desktop only */}
                    <div className="hidden lg:block lg:w-1/4 mb-6 lg:mb-0">
                        <div className="bg-white rounded-xl shadow-md border border-gray-200 p-4">
                            <div className="space-y-6">
                                {/* Filter header */}
                                <div className="flex justify-between items-center">
                                    <div className="h-6 bg-gray-200 rounded w-20"></div>
                                    <div className="h-6 bg-gray-200 rounded w-16"></div>
                                </div>

                                {/* Price range filter */}
                                <div className="space-y-3">
                                    <div className="h-5 bg-gray-200 rounded w-24"></div>
                                    <div className="h-6 bg-gray-200 rounded w-full"></div>
                                    <div className="flex justify-between">
                                        <div className="h-4 bg-gray-200 rounded w-16"></div>
                                        <div className="h-4 bg-gray-200 rounded w-16"></div>
                                    </div>
                                </div>

                                {/* Airlines filter */}
                                <div className="space-y-3">
                                    <div className="h-5 bg-gray-200 rounded w-28"></div>
                                    <div className="space-y-2">
                                        {[1, 2, 3, 4].map(i => (
                                            <div key={i} className="flex items-center space-x-2">
                                                <div className="h-4 w-4 bg-gray-200 rounded"></div>
                                                <div className="h-4 bg-gray-200 rounded flex-1"></div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Departure time filter */}
                                <div className="space-y-3">
                                    <div className="h-5 bg-gray-200 rounded w-32"></div>
                                    <div className="grid grid-cols-2 gap-2">
                                        {[1, 2, 3, 4].map(i => (
                                            <div key={i} className="h-10 bg-gray-200 rounded"></div>
                                        ))}
                                    </div>
                                </div>

                                {/* Stops filter */}
                                <div className="space-y-3">
                                    <div className="h-5 bg-gray-200 rounded w-20"></div>
                                    <div className="space-y-2">
                                        {[1, 2, 3].map(i => (
                                            <div key={i} className="flex items-center space-x-2">
                                                <div className="h-4 w-4 bg-gray-200 rounded"></div>
                                                <div className="h-4 bg-gray-200 rounded w-24"></div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Flight List Skeleton */}
                    <div className="w-full lg:w-3/4">
                        {/* Results count */}
                        <div className="pb-4">
                            <div className="h-6 bg-gray-200 rounded w-48"></div>
                        </div>

                        {/* Flight cards */}
                        <div className="space-y-4">
                            {[1, 2, 3, 4, 5].map(i => (
                                <div key={i} className="bg-white rounded-xl shadow-md border border-gray-200 p-6">
                                    <div className="flex justify-between items-start">
                                        {/* Flight info */}
                                        <div className="flex-1 space-y-4">
                                            {/* Airline and flight number */}
                                            <div className="flex items-center space-x-3">
                                                <div className="h-8 w-8 bg-gray-200 rounded"></div>
                                                <div className="h-5 bg-gray-200 rounded w-24"></div>
                                            </div>

                                            {/* Flight route */}
                                            <div className="flex items-center space-x-4">
                                                <div className="text-center space-y-1">
                                                    <div className="h-6 bg-gray-200 rounded w-16"></div>
                                                    <div className="h-4 bg-gray-200 rounded w-12"></div>
                                                </div>
                                                <div className="flex-1 relative">
                                                    <div className="h-1 bg-gray-200 rounded"></div>
                                                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                                                        <div className="h-6 w-6 bg-gray-200 rounded-full"></div>
                                                    </div>
                                                </div>
                                                <div className="text-center space-y-1">
                                                    <div className="h-6 bg-gray-200 rounded w-16"></div>
                                                    <div className="h-4 bg-gray-200 rounded w-12"></div>
                                                </div>
                                            </div>

                                            {/* Duration and stops */}
                                            <div className="flex items-center space-x-4">
                                                <div className="h-4 bg-gray-200 rounded w-20"></div>
                                                <div className="h-4 bg-gray-200 rounded w-16"></div>
                                            </div>
                                        </div>

                                        {/* Price and book button */}
                                        <div className="text-right space-y-3">
                                            <div className="space-y-1">
                                                <div className="h-6 bg-gray-200 rounded w-24"></div>
                                                <div className="h-4 bg-gray-200 rounded w-16"></div>
                                            </div>
                                            <div className="h-10 bg-blue-200 rounded-lg w-24"></div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Mobile Bottom Navigation Skeleton */}
            <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4">
                <div className="flex justify-between items-center">
                    <div className="h-10 bg-gray-200 rounded w-20"></div>
                    <div className="h-10 bg-gray-200 rounded w-20"></div>
                    <div className="h-10 bg-blue-200 rounded w-24"></div>
                </div>
            </div>
        </div>
    );
};

export default FlightSearchTemplateSkeleton;
