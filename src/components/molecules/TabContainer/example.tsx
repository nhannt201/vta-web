'use client';
import React from 'react';
import TabContainer, { TabItem } from '@/components/molecules/TabContainer';

/**
 * Example component for testing TabContainer
 */
const TabContainerExample: React.FC = () => {
    // Define tabs
    const tabs: TabItem[] = [
        {
            id: 'tab1',
            label: <div>Tab 1</div>,
            content: <div className="p-4 bg-gray-100 rounded">This is content for Tab 1</div>
        },
        {
            id: 'tab2',
            label: <div>Tab 2</div>,
            content: <div className="p-4 bg-gray-100 rounded">This is content for Tab 2</div>
        },
        {
            id: 'tab3',
            label: <div>Tab 3</div>,
            content: <div className="p-4 bg-gray-100 rounded">This is content for Tab 3</div>
        }
    ];

    return (
        <div className="container mx-auto p-4">
            <h1 className="text-2xl font-bold mb-4">TabContainer Example</h1>
            <TabContainer
                tabs={tabs}
                defaultActiveTab="tab1"
            />
        </div>
    );
};

export default TabContainerExample;
