'use client';
import React, { useState } from 'react';
import clsx from 'clsx';

export interface TabItem {
    id: string;
    label: React.ReactNode;
    content: React.ReactNode;
}

interface TabContainerProps {
    tabs: TabItem[];
    defaultActiveTab?: string;
    className?: string;
}

const TabContainer: React.FC<TabContainerProps> = ({
    tabs,
    defaultActiveTab,
    className
}) => {
    const [activeTab, setActiveTab] = useState(defaultActiveTab || (tabs.length > 0 ? tabs[0].id : ''));

    if (!tabs || tabs.length === 0) {
        return null;
    }

    return (
        <div className={clsx('space-y-6', className)}>
            {/* Tab navigation */}
            <div className="border-b border-gray-200">
                <nav className="-mb-px flex space-x-6">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={clsx(
                                'py-2 px-1 text-sm font-medium border-b-2',
                                activeTab === tab.id
                                    ? 'border-blue-500 text-blue-600'
                                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                            )}
                            aria-current={activeTab === tab.id ? 'page' : undefined}
                        >
                            {tab.label}
                        </button>
                    ))}
                </nav>
            </div>

            {/* Tab content */}
            {tabs.map((tab) => (
                <div
                    key={tab.id}
                    className={clsx(activeTab === tab.id ? 'block' : 'hidden')}
                    role="tabpanel"
                    aria-labelledby={`tab-${tab.id}`}
                >
                    {tab.content}
                </div>
            ))}
        </div>
    );
};

export default TabContainer;
