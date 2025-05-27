'use server';

import React from 'react';

interface ServerFlightSearchProps {
    flightUrl: string;
    apiKey: string;
    className?: string;
}

/**
 * Server-rendered skeleton for the Datacom Flight Plugin
 * This component renders the initial HTML structure that will be hydrated by the client-side script
 */
export default function ServerFlightSearch({
    flightUrl,
    apiKey,
    className = ''
}: ServerFlightSearchProps) {
    return (
        <div className={`datacom-ssr-container ${className}`}>
            <div
                id="dtc-plugin"
                data-flight-url={flightUrl}
                data-key={apiKey}
                className="w-full min-h-screen"
            >
                {/* Initial SSR skeleton that will be replaced by Datacom script */}
                <div className="datacom-ssr-skeleton p-4 rounded-lg bg-white shadow-sm">
                    <div className="flex flex-col md:flex-row md:items-center justify-between p-4 border-b border-gray-200">
                        <h2 className="text-xl font-semibold text-blue-800 mb-4 md:mb-0">Tìm kiếm vé máy bay</h2>

                        <div className="flex space-x-2 text-sm">
                            <div className="bg-blue-50 text-blue-700 px-3 py-1.5 rounded-full font-medium">Một chiều</div>
                            <div className="bg-gray-100 text-gray-600 px-3 py-1.5 rounded-full">Khứ hồi</div>
                            <div className="bg-gray-100 text-gray-600 px-3 py-1.5 rounded-full">Nhiều chặng</div>
                        </div>
                    </div>

                    <div className="p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        {/* Điểm đi */}
                        <div className="border border-gray-200 rounded-lg p-3">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Điểm đi</label>
                            <div className="h-8 bg-gray-100 rounded animate-pulse"></div>
                        </div>

                        {/* Điểm đến */}
                        <div className="border border-gray-200 rounded-lg p-3">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Điểm đến</label>
                            <div className="h-8 bg-gray-100 rounded animate-pulse"></div>
                        </div>

                        {/* Ngày đi */}
                        <div className="border border-gray-200 rounded-lg p-3">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Ngày đi</label>
                            <div className="h-8 bg-gray-100 rounded animate-pulse"></div>
                        </div>

                        {/* Hành khách */}
                        <div className="border border-gray-200 rounded-lg p-3">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Hành khách</label>
                            <div className="h-8 bg-gray-100 rounded animate-pulse"></div>
                        </div>
                    </div>

                    <div className="p-4 flex justify-center md:justify-end">
                        <div className="bg-blue-600 text-white font-medium rounded-lg py-2.5 px-6 text-center inline-block">
                            Tìm kiếm
                        </div>
                    </div>

                    <div className="p-4 flex justify-center items-center text-sm text-gray-500">
                        <div>Đang tải dữ liệu tìm kiếm...</div>
                    </div>
                </div>
            </div>
        </div>
    );
}
