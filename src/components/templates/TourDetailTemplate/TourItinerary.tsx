'use client';
import React, { useState } from 'react';
import { ChevronDownIcon, ChevronUpIcon, MapPinIcon, CakeIcon, SunIcon, MoonIcon } from '@heroicons/react/24/outline';
import { CalendarDaysIcon } from '@heroicons/react/24/solid';
import { TourItineraryDay } from '@/types/content';
import { TruckIcon } from '@heroicons/react/24/outline';

interface TourItineraryProps {
    itinerary: TourItineraryDay[];
}

const TourItinerary: React.FC<TourItineraryProps> = ({ itinerary }) => {
    const [expandedDays, setExpandedDays] = useState<number[]>([1]); // Initial state with first day expanded

    const toggleDay = (day: number) => {
        if (expandedDays.includes(day)) {
            setExpandedDays(expandedDays.filter(d => d !== day));
        } else {
            setExpandedDays([...expandedDays, day]);
        }
    };

    return (
        <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 mb-6">
            <h2 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-5 flex items-center">
                <CalendarDaysIcon className="h-4 w-4 sm:h-5 sm:w-5 text-blue-500 mr-1.5 sm:mr-2 flex-shrink-0" />
                Lịch trình tour
            </h2>

            <div className="space-y-3 sm:space-y-4">
                {itinerary.map((day) => (
                    <div key={day.day} className="border border-gray-200 rounded-lg overflow-hidden">
                        {/* Day header - always visible */}
                        <div
                            className={`flex justify-between items-center p-3 sm:p-4 cursor-pointer ${expandedDays.includes(day.day) ? 'bg-blue-50' : 'bg-white'
                                }`}
                            onClick={() => toggleDay(day.day)}
                        >
                            <div className="flex items-center min-w-0">
                                <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-semibold mr-2 sm:mr-3 flex-shrink-0">
                                    {day.day}
                                </div>
                                <div className="min-w-0">
                                    <h3 className="font-medium text-gray-800 text-sm sm:text-base truncate">{day.title}</h3>
                                    <p className="text-xs sm:text-sm text-gray-600 truncate">{day.description}</p>
                                </div>
                            </div>
                            <div className="flex items-center ml-2">
                                {/* Meal indicators */}
                                <div className="hidden sm:flex mr-4 space-x-1">
                                    <span className={`w-6 h-6 rounded-full flex items-center justify-center ${day.meals.breakfast ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'}`} title="Bữa sáng">
                                        <SunIcon className="h-3.5 w-3.5" />
                                    </span>
                                    <span className={`w-6 h-6 rounded-full flex items-center justify-center ${day.meals.lunch ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'}`} title="Bữa trưa">
                                        <CakeIcon className="h-3.5 w-3.5" />
                                    </span>
                                    <span className={`w-6 h-6 rounded-full flex items-center justify-center ${day.meals.dinner ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'}`} title="Bữa tối">
                                        <MoonIcon className="h-3.5 w-3.5" />
                                    </span>
                                </div>
                                {/* Toggle icon */}
                                {expandedDays.includes(day.day) ? (
                                    <ChevronUpIcon className="h-5 w-5 text-gray-500 flex-shrink-0" />
                                ) : (
                                    <ChevronDownIcon className="h-5 w-5 text-gray-500 flex-shrink-0" />
                                )}
                            </div>
                        </div>

                        {/* Day content - shown when expanded */}
                        {expandedDays.includes(day.day) && (
                            <div className="p-3 sm:p-4 border-t border-gray-200 bg-white">
                                {/* Meal indicators for mobile */}
                                <div className="flex flex-wrap sm:hidden mb-3 gap-2">
                                    <div className={`px-2 py-0.5 rounded text-xs ${day.meals.breakfast ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                                        <span className="flex items-center">
                                            <SunIcon className="h-3 w-3 mr-1" />
                                            Bữa sáng
                                        </span>
                                    </div>
                                    <div className={`px-2 py-0.5 rounded text-xs ${day.meals.lunch ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                                        <span className="flex items-center">
                                            <CakeIcon className="h-3 w-3 mr-1" />
                                            Bữa trưa
                                        </span>
                                    </div>
                                    <div className={`px-2 py-0.5 rounded text-xs ${day.meals.dinner ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                                        <span className="flex items-center">
                                            <MoonIcon className="h-3 w-3 mr-1" />
                                            Bữa tối
                                        </span>
                                    </div>
                                </div>

                                {/* Itinerary activities */}
                                <h4 className="font-medium text-gray-800 mb-2 sm:mb-3 text-sm sm:text-base">Hoạt động chính:</h4>
                                <ul className="space-y-1.5 sm:space-y-2 mb-3 sm:mb-4">
                                    {day.activities.map((activity, index) => (
                                        <li key={index} className="flex items-start">
                                            <span className="h-4 w-4 sm:h-5 sm:w-5 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs mr-1.5 sm:mr-2 mt-0.5 flex-shrink-0">
                                                {index + 1}
                                            </span>
                                            <span className="text-xs sm:text-sm text-gray-700">{activity}</span>
                                        </li>
                                    ))}
                                </ul>

                                {/* Accommodation and Transport info */}
                                <div className="grid grid-cols-1 gap-2 sm:gap-4 mb-3 sm:mb-4">
                                    <div className="flex items-start">
                                        <MapPinIcon className="h-4 w-4 sm:h-5 sm:w-5 text-green-500 mr-1.5 sm:mr-2 flex-shrink-0" />
                                        <div>
                                            <p className="text-xs sm:text-sm font-medium text-gray-700">Lưu trú:</p>
                                            <p className="text-xs sm:text-sm text-gray-600">{day.accommodation}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start">
                                        <TruckIcon className="h-4 w-4 sm:h-5 sm:w-5 text-amber-500 mr-1.5 sm:mr-2 flex-shrink-0" />
                                        <div>
                                            <p className="text-xs sm:text-sm font-medium text-gray-700">Phương tiện:</p>
                                            <p className="text-xs sm:text-sm text-gray-600">{day.transportInfo}</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Detailed itinerary */}
                                <div className="mt-3 sm:mt-4 pt-2 sm:pt-4 border-t border-gray-100">
                                    <h4 className="font-medium text-gray-800 mb-2 sm:mb-3 text-sm sm:text-base">Chi tiết lịch trình:</h4>
                                    <div
                                        className="prose prose-xs sm:prose-sm max-w-none text-gray-700 text-xs sm:text-sm [&>p]:text-xs [&>p]:sm:text-sm [&>p]:mb-2 [&>p]:sm:mb-3 [&>p]:leading-relaxed"
                                        dangerouslySetInnerHTML={{ __html: day.detailedContent || '' }}
                                    />
                                </div>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TourItinerary;
