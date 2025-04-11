'use client';
import React, { useState } from 'react';
import { ShieldCheckIcon } from '@heroicons/react/24/outline';
import { TourPolicy } from '@/types/content';

interface TourPoliciesProps {
    regulations: TourPolicy[];
}

const TourPolicies: React.FC<TourPoliciesProps> = ({ regulations }) => {
    const [activeTab, setActiveTab] = useState(regulations.length > 0 ? regulations[0].name : '');

    return (
        <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 mb-6">
            <h2 className="text-xl font-semibold mb-5 flex items-center">
                <ShieldCheckIcon className="h-5 w-5 text-green-600 mr-2" />
                Điều khoản và quy định
            </h2>

            {/* Tab navigation - Scrollable on mobile */}
            <div className="border-b border-gray-200 mb-4">
                <nav className="-mb-px flex space-x-2 overflow-x-auto pb-1 scrollbar-hide">
                    {regulations.map((policy) => (
                        <button
                            key={policy.name}
                            onClick={() => setActiveTab(policy.name)}
                            className={`py-2 px-3 border-b-2 text-xs sm:text-sm font-medium whitespace-nowrap flex-shrink-0 transition-colors ${activeTab === policy.name
                                ? 'border-blue-600 text-blue-600'
                                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                }`}
                        >
                            {policy.name}
                        </button>
                    ))}
                </nav>
            </div>

            {/* Tab content */}
            <div className="p-1">
                {regulations.map((policy) => (
                    activeTab === policy.name && (
                        <div key={policy.name} className="space-y-4">
                            <div>
                                <h3 className="text-base font-medium text-gray-800 mb-2">{policy.name}</h3>
                                {policy.items.length === 1 ? (
                                    <p className="text-gray-600 whitespace-pre-line text-sm sm:text-base">{policy.items[0]}</p>
                                ) : (
                                    <ul className="space-y-3">
                                        {policy.items.map((item, index) => (
                                            <li key={index} className="flex items-start">
                                                <span className="text-blue-500 mr-2 mt-1 text-lg">•</span>
                                                <span className="text-gray-600 text-sm sm:text-base">{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                        </div>
                    )
                ))}
            </div>
        </div>
    );
};

export default TourPolicies;
