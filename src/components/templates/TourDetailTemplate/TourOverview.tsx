'use client';
import React from 'react';
import { CurrencyDollarIcon, CheckCircleIcon, XCircleIcon, UserGroupIcon } from '@heroicons/react/24/outline';
import { ChildPriceCategory } from '@/types/content';

interface AdditionalFee {
    name: string;
    description: string;
    amount: number;
    isOptional: boolean;
    currency: string;
}

interface TourOverviewProps {
    priceIncludes: string[];
    priceExcludes: string[];
    additionalFees: AdditionalFee[];
    childCategories?: ChildPriceCategory[];
    price?: number; // Base price needed to calculate child percentages
}

const TourOverview: React.FC<TourOverviewProps> = ({
    priceIncludes,
    priceExcludes,
    additionalFees,
    childCategories = [],
    price = 0
}) => {
    return (
        <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 mb-4 sm:mb-6">
            <h2 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-5 flex items-center">
                <CurrencyDollarIcon className="h-4 w-4 sm:h-5 sm:w-5 text-green-600 mr-1.5 sm:mr-2 flex-shrink-0" />
                Thông tin giá tour
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-4 sm:mb-6">
                {/* Price includes */}
                <div className="space-y-1">
                    <h3 className="text-sm sm:text-base font-medium text-green-700 mb-2 sm:mb-3 pb-1.5 sm:pb-2 border-b border-gray-100">
                        Giá tour bao gồm
                    </h3>
                    <ul className="space-y-1.5 sm:space-y-2">
                        {priceIncludes.map((item, index) => (
                            <li key={index} className="flex items-start">
                                <CheckCircleIcon className="h-4 w-4 sm:h-5 sm:w-5 text-green-500 mr-1.5 sm:mr-2 flex-shrink-0 mt-0.5" />
                                <span className="text-xs sm:text-sm text-gray-700">{item}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Price excludes */}
                <div className="space-y-1">
                    <h3 className="text-sm sm:text-base font-medium text-red-700 mb-2 sm:mb-3 pb-1.5 sm:pb-2 border-b border-gray-100">
                        Giá tour không bao gồm
                    </h3>
                    <ul className="space-y-1.5 sm:space-y-2">
                        {priceExcludes.map((item, index) => (
                            <li key={index} className="flex items-start">
                                <XCircleIcon className="h-4 w-4 sm:h-5 sm:w-5 text-red-500 mr-1.5 sm:mr-2 flex-shrink-0 mt-0.5" />
                                <span className="text-xs sm:text-sm text-gray-700">{item}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            {/* Child pricing categories */}
            {childCategories && childCategories.length > 0 && (
                <div className="mt-4 sm:mt-6 mb-4 sm:mb-6">
                    <h3 className="text-sm sm:text-base font-medium text-gray-800 mb-3 sm:mb-4 flex items-center">
                        <UserGroupIcon className="h-4 w-4 sm:h-5 sm:w-5 text-blue-500 mr-1.5 sm:mr-2 flex-shrink-0" />
                        Giá tour cho trẻ em
                    </h3>

                    {/* Desktop view - Table */}
                    <div className="hidden sm:block overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th scope="col" className="px-3 py-2.5 sm:py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-1/4 sm:w-1/5">
                                        Độ tuổi
                                    </th>
                                    <th scope="col" className="px-3 py-2.5 sm:py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-1/4 sm:w-1/5">
                                        Giá tiền
                                    </th>
                                    <th scope="col" className="px-3 py-2.5 sm:py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-2/4 sm:w-3/5">
                                        Mô tả
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {childCategories.map((category, index) => (
                                    <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                                        <td className="px-3 py-2.5 sm:py-3 text-xs sm:text-sm font-medium text-gray-900">
                                            {category.ageFrom} - {category.ageTo} tuổi
                                        </td>
                                        <td className="px-3 py-2.5 sm:py-3 text-xs sm:text-sm text-gray-500">
                                            {category.price
                                                ? `${category.price.toLocaleString()}₫`
                                                : category.pricePercent
                                                    ? `${category.pricePercent}% (${Math.round(price * category.pricePercent / 100).toLocaleString()}₫)`
                                                    : 'Liên hệ'
                                            }
                                        </td>
                                        <td className="px-3 py-2.5 sm:py-3 text-xs sm:text-sm text-gray-500">
                                            {category.description || '-'}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Mobile view - Cards */}
                    <div className="sm:hidden space-y-3">
                        {childCategories.map((category, index) => (
                            <div key={index} className="bg-gray-50 p-3 rounded-lg border border-gray-200">
                                <div className="mb-1.5">
                                    <span className="text-xs uppercase font-medium text-gray-500">Độ tuổi</span>
                                    <div className="font-medium text-xs">{category.ageFrom} - {category.ageTo} tuổi</div>
                                </div>
                                <div className="mb-1.5">
                                    <span className="text-xs uppercase font-medium text-gray-500">Giá tiền</span>
                                    <div className="text-blue-600 font-medium text-xs">
                                        {category.price
                                            ? `${category.price.toLocaleString()}₫`
                                            : category.pricePercent
                                                ? `${category.pricePercent}% (${Math.round(price * category.pricePercent / 100).toLocaleString()}₫)`
                                                : 'Liên hệ'
                                        }
                                    </div>
                                </div>
                                {category.description && (
                                    <div>
                                        <span className="text-xs uppercase font-medium text-gray-500">Mô tả</span>
                                        <div className="text-xs text-gray-600">{category.description}</div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Additional fees if any */}
            {additionalFees && additionalFees.length > 0 && (
                <div className="mt-4 sm:mt-6">
                    <h3 className="text-sm sm:text-base font-medium text-gray-800 mb-3 sm:mb-4 flex items-center">
                        Chi phí bổ sung (Tùy chọn)
                    </h3>

                    {/* Desktop view - Table */}
                    <div className="hidden sm:block overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th scope="col" className="px-3 py-2.5 sm:py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-1/5">
                                        Dịch vụ
                                    </th>
                                    <th scope="col" className="px-3 py-2.5 sm:py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-2/5 sm:w-3/5">
                                        Mô tả
                                    </th>
                                    <th scope="col" className="px-3 py-2.5 sm:py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider w-1/5 sm:w-1/10">
                                        Giá tiền
                                    </th>
                                    <th scope="col" className="px-3 py-2.5 sm:py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider w-1/5 sm:w-1/10">
                                        Loại
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {additionalFees.map((fee, index) => (
                                    <tr key={index} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                                        <td className="px-3 py-2.5 sm:py-3 text-xs sm:text-sm text-gray-900 font-medium">
                                            {fee.name}
                                        </td>
                                        <td className="px-3 py-2.5 sm:py-3 text-xs sm:text-sm text-gray-500 break-words">
                                            {fee.description}
                                        </td>
                                        <td className="px-3 py-2.5 sm:py-3 text-xs sm:text-sm text-gray-900 text-right whitespace-nowrap">
                                            {fee.amount.toLocaleString()} {fee.currency}
                                        </td>
                                        <td className="px-3 py-2.5 sm:py-3 text-xs sm:text-sm text-center whitespace-nowrap">
                                            <span
                                                className={`inline-flex rounded-full px-2 text-xs font-semibold leading-5 ${fee.isOptional
                                                    ? 'bg-blue-100 text-blue-800'
                                                    : 'bg-amber-100 text-amber-800'
                                                    }`}
                                            >
                                                {fee.isOptional ? 'Tùy chọn' : 'Bắt buộc'}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Mobile view - Cards */}
                    <div className="sm:hidden space-y-3">
                        {additionalFees.map((fee, index) => (
                            <div key={index} className="bg-gray-50 p-3 rounded-lg border border-gray-200">
                                <div className="flex justify-between items-start mb-1.5">
                                    <div className="font-medium text-xs text-gray-900">{fee.name}</div>
                                    <span
                                        className={`inline-flex rounded-full px-1.5 py-0.5 text-xs font-semibold ${fee.isOptional
                                            ? 'bg-blue-100 text-blue-800'
                                            : 'bg-amber-100 text-amber-800'
                                            }`}
                                    >
                                        {fee.isOptional ? 'Tùy chọn' : 'Bắt buộc'}
                                    </span>
                                </div>
                                <div className="mb-1.5 text-xs text-gray-600">{fee.description}</div>
                                <div className="font-medium text-xs text-blue-600">
                                    {fee.amount.toLocaleString()} {fee.currency}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default TourOverview;
