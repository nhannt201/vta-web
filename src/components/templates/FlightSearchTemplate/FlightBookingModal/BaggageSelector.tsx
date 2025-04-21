import React from 'react';
import { BaggageOption, BookingPassenger } from '../../../../types/bookingTypes';
import { formatCurrency } from '@/utils/formatCurrency';
import { BriefcaseIcon, ShoppingBagIcon } from '@heroicons/react/24/outline';

interface BaggageSelectorProps {
    passenger: BookingPassenger;
    leg: number;
    route: string;
    baggageOptions: BaggageOption[];
    isLoading: boolean;
    onSelect: (passengerIndex: number, leg: number, baggage: BaggageOption | null) => void;
}

const BaggageSelector: React.FC<BaggageSelectorProps> = ({
    passenger,
    leg,
    route,
    baggageOptions,
    isLoading,
    onSelect
}) => {
    // Helper function to get the selected baggage
    const getSelectedBaggage = (): BaggageOption | undefined => {
        return passenger.ListBaggage.find(b => b.Leg === leg);
    };

    // Helper function to check if an option is selected
    const isSelected = (option?: BaggageOption | null): boolean => {
        if (!option) {
            return !getSelectedBaggage();
        }
        return getSelectedBaggage()?.Code === option.Code;
    };

    return (
        <div className="mb-4">
            <div className="flex items-center text-sm text-gray-600 mb-2">
                <span className={`${leg === 0 ? 'bg-blue-100 text-blue-800' : 'bg-indigo-100 text-indigo-800'} font-medium px-2 py-0.5 rounded mr-2`}>
                    {leg === 0 ? 'Chuyến đi' : 'Chuyến về'}
                </span>
                <span>{route}</span>
            </div>

            {isLoading ? (
                <div className="flex items-center space-x-2 text-sm text-gray-500 py-2">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-500"></div>
                    <span>Đang tải thông tin hành lý...</span>
                </div>
            ) : (
                <div className="space-y-2">
                    {/* No baggage option */}
                    <div
                        className={`flex items-center justify-between border rounded-lg p-3 cursor-pointer transition-all duration-200
              ${isSelected(null)
                                ? 'border-blue-500 bg-blue-50'
                                : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'}`}
                        onClick={() => onSelect(passenger.Index, leg, null)}
                    >
                        <div className="flex items-center">
                            <div className={`w-4 h-4 rounded-full mr-3 flex items-center justify-center
                ${isSelected(null) ? 'bg-blue-500' : 'border border-gray-300'}`}>
                                {isSelected(null) && <div className="w-2 h-2 rounded-full bg-white"></div>}
                            </div>
                            <div className="flex items-center">
                                <BriefcaseIcon className="h-5 w-5 text-gray-500 mr-2" />
                                <div>
                                    <p className="text-sm font-medium text-gray-800">Không mua thêm</p>
                                    <p className="text-xs text-gray-500">Hành lý cơ bản</p>
                                </div>
                            </div>
                        </div>
                        <div className="text-sm font-medium text-gray-500">Miễn phí</div>
                    </div>

                    {/* Baggage options */}
                    {baggageOptions.map((option, index) => (
                        <div
                            key={`${option.Code || ''}-${index}`}
                            className={`flex items-center justify-between border rounded-lg p-3 cursor-pointer transition-all duration-200
                ${isSelected(option)
                                    ? 'border-blue-500 bg-blue-50'
                                    : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'}`}
                            onClick={() => onSelect(passenger.Index, leg, option)}
                        >
                            <div className="flex items-center">
                                <div className={`w-4 h-4 rounded-full mr-3 flex items-center justify-center
                  ${isSelected(option) ? 'bg-blue-500' : 'border border-gray-300'}`}>
                                    {isSelected(option) && <div className="w-2 h-2 rounded-full bg-white"></div>}
                                </div>
                                <div className="flex items-center">
                                    <ShoppingBagIcon className="h-5 w-5 text-gray-500 mr-2" />
                                    <p className="text-sm font-medium text-gray-800">{option.Name}</p>
                                </div>
                            </div>
                            <div className="text-sm font-medium text-blue-600">
                                {formatCurrency(option.Price)} {option.Currency}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default BaggageSelector;
