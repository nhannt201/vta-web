'use client';
import React, { useState } from 'react';
import { ChevronDownIcon, ChevronUpIcon, MapPinIcon, CakeIcon, SunIcon, MoonIcon } from '@heroicons/react/24/outline';
import { CalendarDaysIcon } from '@heroicons/react/24/solid';

interface ItineraryDay {
    day: number;
    title: string;
    description: string;
    activities: string[];
    meals: {
        breakfast: boolean;
        lunch: boolean;
        dinner: boolean;
    };
    accommodation: string;
    transportInfo: string;
    detailedContent: string;
}

interface TourItineraryProps {
    itinerary: ItineraryDay[];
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
        <div className="bg-white rounded-xl shadow-md p-6 mb-6">
            <h2 className="text-xl font-semibold mb-5 flex items-center">
                <CalendarDaysIcon className="h-5 w-5 text-blue-500 mr-2" />
                Lịch trình tour
            </h2>

            <div className="space-y-4">
                {itinerary.map((day) => (
                    <div key={day.day} className="border border-gray-200 rounded-lg overflow-hidden">
                        {/* Day header - always visible */}
                        <div
                            className={`flex justify-between items-center p-4 cursor-pointer ${expandedDays.includes(day.day) ? 'bg-blue-50' : 'bg-white'
                                }`}
                            onClick={() => toggleDay(day.day)}
                        >
                            <div className="flex items-center">
                                <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-semibold mr-3">
                                    {day.day}
                                </div>
                                <div>
                                    <h3 className="font-medium text-gray-800">{day.title}</h3>
                                    <p className="text-sm text-gray-600">{day.description}</p>
                                </div>
                            </div>
                            <div className="flex items-center">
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
                                    <ChevronUpIcon className="h-5 w-5 text-gray-500" />
                                ) : (
                                    <ChevronDownIcon className="h-5 w-5 text-gray-500" />
                                )}
                            </div>
                        </div>

                        {/* Day content - shown when expanded */}
                        {expandedDays.includes(day.day) && (
                            <div className="p-4 border-t border-gray-200 bg-white">
                                {/* Meal indicators for mobile */}
                                <div className="flex sm:hidden mb-4 space-x-3">
                                    <div className={`px-2 py-1 rounded text-xs ${day.meals.breakfast ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                                        <span className="flex items-center">
                                            <SunIcon className="h-3 w-3 mr-1" />
                                            Bữa sáng
                                        </span>
                                    </div>
                                    <div className={`px-2 py-1 rounded text-xs ${day.meals.lunch ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                                        <span className="flex items-center">
                                            <CakeIcon className="h-3 w-3 mr-1" />
                                            Bữa trưa
                                        </span>
                                    </div>
                                    <div className={`px-2 py-1 rounded text-xs ${day.meals.dinner ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                                        <span className="flex items-center">
                                            <MoonIcon className="h-3 w-3 mr-1" />
                                            Bữa tối
                                        </span>
                                    </div>
                                </div>

                                {/* Itinerary activities */}
                                <h4 className="font-medium text-gray-800 mb-3">Hoạt động chính:</h4>
                                <ul className="space-y-2 mb-4">
                                    {day.activities.map((activity, index) => (
                                        <li key={index} className="flex items-start">
                                            <span className="h-5 w-5 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs mr-2 mt-0.5">
                                                {index + 1}
                                            </span>
                                            <span className="text-gray-700">{activity}</span>
                                        </li>
                                    ))}
                                </ul>

                                {/* Accommodation and Transport info */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                                    <div className="flex items-start">
                                        <MapPinIcon className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
                                        <div>
                                            <p className="text-sm font-medium text-gray-700">Lưu trú:</p>
                                            <p className="text-sm text-gray-600">{day.accommodation}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start">
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-5 w-5 text-amber-500 mr-2 flex-shrink-0">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 0 1-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 0 0-3.213-9.193 2.056 2.056 0 0 0-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 0 0-10.026 0 1.106 1.106 0 0 0-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
                                        </svg>
                                        <div>
                                            <p className="text-sm font-medium text-gray-700">Phương tiện:</p>
                                            <p className="text-sm text-gray-600">{day.transportInfo}</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Detailed itinerary */}
                                <div className="mt-4 pt-4 border-t border-gray-100">
                                    <h4 className="font-medium text-gray-800 mb-3">Chi tiết lịch trình:</h4>
                                    <div
                                        className="prose prose-sm max-w-none text-gray-700"
                                        dangerouslySetInnerHTML={{ __html: day.detailedContent }}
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
