'use client';
import React, { useState } from 'react';
import { ClipboardDocumentCheckIcon, ShieldCheckIcon, ClipboardDocumentListIcon } from '@heroicons/react/24/outline';
import { CreditCardIcon } from '@heroicons/react/24/outline';
import { TourPolicy } from '@/types/content';

interface TourPoliciesProps {
    regulations: TourPolicy[];
}

const TourPolicies: React.FC<TourPoliciesProps> = ({ regulations }) => {
    const [activeTab, setActiveTab] = useState(regulations.length > 0 ? regulations[0].name : '');

    // Get icon based on policy name
    const getPolicyIcon = (policyName: string) => {
        switch (policyName.toLowerCase()) {
            case 'chính sách hủy tour':
                return <ClipboardDocumentCheckIcon className="h-5 w-5 text-blue-500 mr-2 mt-0.5" />;
            case 'chính sách thanh toán':
                return <CreditCardIcon className="h-5 w-5 text-blue-500 mr-2 mt-0.5" />;
            default:
                return <ClipboardDocumentListIcon className="h-5 w-5 text-blue-500 mr-2 mt-0.5" />;
        }
    };

    return (
        <div className="bg-white rounded-xl shadow-md p-6 mb-6">
            <h2 className="text-xl font-semibold mb-5 flex items-center">
                <ShieldCheckIcon className="h-5 w-5 text-green-600 mr-2" />
                Điều khoản và quy định
            </h2>

            {/* Tab navigation */}
            <div className="border-b border-gray-200 mb-4">
                <nav className="-mb-px flex space-x-4 overflow-x-auto pb-1">
                    {regulations.map((policy) => (
                        <button
                            key={policy.name}
                            onClick={() => setActiveTab(policy.name)}
                            className={`py-2 px-3 border-b-2 text-sm font-medium whitespace-nowrap ${activeTab === policy.name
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
                            <div className="flex items-start">
                                {getPolicyIcon(policy.name)}
                                <div>
                                    <h3 className="text-base font-medium text-gray-800 mb-2">{policy.name}</h3>
                                    {policy.items.length === 1 ? (
                                        <p className="text-gray-600 whitespace-pre-line">{policy.items[0]}</p>
                                    ) : (
                                        <ul className="space-y-2">
                                            {policy.items.map((item, index) => (
                                                <li key={index} className="flex items-start">
                                                    <span className="text-blue-500 mr-2">•</span>
                                                    <span className="text-gray-600">{item}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </div>
                            </div>
                        </div>
                    )
                ))}
            </div>
        </div>
    );
};

export default TourPolicies;
