'use client';
import React, { useState } from 'react';
import { ClipboardDocumentCheckIcon, ShieldCheckIcon, ClipboardDocumentListIcon } from '@heroicons/react/24/outline';

interface TourRegulations {
    cancellationPolicy: string;
    paymentPolicy: string;
    childrenPolicy: string;
    otherPolicies?: string[];
}

interface TourPoliciesProps {
    regulations: TourRegulations;
}

const TourPolicies: React.FC<TourPoliciesProps> = ({ regulations }) => {
    const [activeTab, setActiveTab] = useState('cancellation');

    return (
        <div className="bg-white rounded-xl shadow-md p-6 mb-6">
            <h2 className="text-xl font-semibold mb-5 flex items-center">
                <ShieldCheckIcon className="h-5 w-5 text-green-600 mr-2" />
                Điều khoản và quy định
            </h2>

            {/* Tab navigation */}
            <div className="border-b border-gray-200 mb-4">
                <nav className="-mb-px flex space-x-4 overflow-x-auto pb-1">
                    <button
                        onClick={() => setActiveTab('cancellation')}
                        className={`py-2 px-3 border-b-2 text-sm font-medium whitespace-nowrap ${activeTab === 'cancellation'
                                ? 'border-blue-600 text-blue-600'
                                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                            }`}
                    >
                        Chính sách hủy tour
                    </button>
                    <button
                        onClick={() => setActiveTab('payment')}
                        className={`py-2 px-3 border-b-2 text-sm font-medium whitespace-nowrap ${activeTab === 'payment'
                                ? 'border-blue-600 text-blue-600'
                                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                            }`}
                    >
                        Thanh toán
                    </button>
                    <button
                        onClick={() => setActiveTab('children')}
                        className={`py-2 px-3 border-b-2 text-sm font-medium whitespace-nowrap ${activeTab === 'children'
                                ? 'border-blue-600 text-blue-600'
                                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                            }`}
                    >
                        Trẻ em
                    </button>
                    {regulations.otherPolicies && regulations.otherPolicies.length > 0 && (
                        <button
                            onClick={() => setActiveTab('other')}
                            className={`py-2 px-3 border-b-2 text-sm font-medium whitespace-nowrap ${activeTab === 'other'
                                    ? 'border-blue-600 text-blue-600'
                                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                }`}
                        >
                            Quy định khác
                        </button>
                    )}
                </nav>
            </div>

            {/* Tab content */}
            <div className="p-1">
                {activeTab === 'cancellation' && (
                    <div className="space-y-4">
                        <div className="flex items-start">
                            <ClipboardDocumentCheckIcon className="h-5 w-5 text-blue-500 mr-2 mt-0.5" />
                            <div>
                                <h3 className="text-base font-medium text-gray-800 mb-2">Chính sách hủy tour</h3>
                                <p className="text-gray-600 whitespace-pre-line">{regulations.cancellationPolicy}</p>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'payment' && (
                    <div className="space-y-4">
                        <div className="flex items-start">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-5 w-5 text-blue-500 mr-2 mt-0.5">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 0 0 2.25-2.25V6.75A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25v10.5A2.25 2.25 0 0 0 4.5 19.5Z" />
                            </svg>
                            <div>
                                <h3 className="text-base font-medium text-gray-800 mb-2">Chính sách thanh toán</h3>
                                <p className="text-gray-600 whitespace-pre-line">{regulations.paymentPolicy}</p>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'children' && (
                    <div className="space-y-4">
                        <div className="flex items-start">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-5 w-5 text-blue-500 mr-2 mt-0.5">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
                            </svg>
                            <div>
                                <h3 className="text-base font-medium text-gray-800 mb-2">Chính sách cho trẻ em</h3>
                                <p className="text-gray-600 whitespace-pre-line">{regulations.childrenPolicy}</p>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'other' && regulations.otherPolicies && (
                    <div className="space-y-4">
                        <div className="flex items-start">
                            <ClipboardDocumentListIcon className="h-5 w-5 text-blue-500 mr-2 mt-0.5" />
                            <div>
                                <h3 className="text-base font-medium text-gray-800 mb-2">Các quy định khác</h3>
                                <ul className="space-y-2">
                                    {regulations.otherPolicies.map((policy, index) => (
                                        <li key={index} className="flex items-start">
                                            <span className="text-blue-500 mr-2">•</span>
                                            <span className="text-gray-600">{policy}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default TourPolicies;
