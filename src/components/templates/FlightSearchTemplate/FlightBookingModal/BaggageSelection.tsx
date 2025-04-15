import React, { useState } from 'react';
import { FlightContent } from '@/types/flight';
import { BaggageOption, BookingPassenger } from './types';
import { formatCurrency } from '@/utils/formatCurrency';
import { BriefcaseIcon, CheckCircleIcon } from '@heroicons/react/24/outline';
import Button from '@/components/atoms/Button';

interface BaggageSelectionProps {
    flight: FlightContent;
    passengers: BookingPassenger[];
    onBaggageSelect: (passengerId: number, legIndex: number, baggage: BaggageOption | null) => void;
    onNext: () => void;
    isLoading?: boolean;
    baggageOptions: BaggageOption[];
}

const BaggageSelection: React.FC<BaggageSelectionProps> = ({
    flight,
    passengers,
    onBaggageSelect,
    onNext,
    isLoading = false,
    baggageOptions = []
}) => {
    const [activePassengerIndex, setActivePassengerIndex] = useState(0);

    // Get included baggage info from flight segments
    const getIncludedBaggageInfo = (): React.ReactNode => {
        if (!flight.ListSegment || flight.ListSegment.length === 0) {
            return <p>Không có thông tin hành lý</p>;
        }

        return (
            <>
                {flight.ListSegment.map((segment, index) => (
                    <div key={index} className="flex items-center text-sm text-blue-700 mb-1 last:mb-0">
                        <CheckCircleIcon className="h-4 w-4 mr-2 flex-shrink-0" />
                        <span>
                            {segment.HandBaggage ? `Xách tay: ${segment.HandBaggage}` : 'Hành lý xách tay 7kg'}
                            {segment.AllowanceBaggage && segment.AllowanceBaggage !== '0kg' &&
                                `, Ký gửi: ${segment.AllowanceBaggage}`
                            }
                        </span>
                    </div>
                ))}
            </>
        );
    };

    // Check if a particular option is selected
    const isOptionSelected = (option: BaggageOption): boolean => {
        const activePassenger = passengers[activePassengerIndex];
        if (!activePassenger || !activePassenger.baggageOptions[0]) {
            return option.code === 'NO_BAG'; // Default to no baggage
        }
        return activePassenger.baggageOptions[0]?.code === option.code;
    };

    // Check if we should allow selection (infants don't need baggage)
    const shouldAllowBaggageSelection = (): boolean => {
        return passengers[activePassengerIndex]?.type !== 'INF';
    };

    // Create the no baggage option
    const noBagOption: BaggageOption = {
        airline: flight.Airline,
        leg: 0,
        route: `${flight.StartPoint}${flight.EndPoint}`,
        code: "NO_BAG",
        currency: flight.Currency || "VND",
        name: "Không mua thêm hành lý",
        price: 0,
        value: "NO_BAG"
    };

    // Handle baggage selection
    const handleBaggageSelect = (baggage: BaggageOption | null) => {
        onBaggageSelect(activePassengerIndex, 0, baggage);
    };

    // Render loading state
    const renderLoadingState = () => (
        <div className="py-6 text-center">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-gray-200 border-t-blue-600 mb-3"></div>
            <p className="text-gray-600">Đang tải thông tin hành lý...</p>
        </div>
    );

    // Render default no baggage option
    const renderDefaultOption = () => (
        <div className="space-y-3">
            <div
                className="p-3 border border-blue-500 bg-blue-50 rounded-lg"
            >
                <div className="flex items-center justify-between">
                    <div className="flex items-center">
                        <div className="w-5 h-5 rounded-full border border-blue-500 bg-blue-500 flex-shrink-0 mr-3 flex items-center justify-center">
                            <CheckCircleIcon className="h-4 w-4 text-white" />
                        </div>
                        <div>
                            <h4 className="text-sm font-medium text-gray-800">Không mua thêm hành lý</h4>
                            <div className="text-xs text-gray-500 mt-1">
                                Chỉ sử dụng hành lý xách tay được phép
                            </div>
                        </div>
                    </div>
                    <div className="font-medium">
                        Miễn phí
                    </div>
                </div>
            </div>
        </div>
    );

    return (
        <div className="flex flex-col">
            {/* Passenger selector tabs */}
            <div className="flex overflow-x-auto mb-4 border-b border-gray-200">
                {passengers.map((passenger, index) => (
                    <button
                        key={index}
                        className={`px-4 py-2 whitespace-nowrap ${activePassengerIndex === index
                            ? 'border-b-2 border-blue-600 text-blue-600 font-medium'
                            : 'text-gray-600'
                            }`}
                        onClick={() => setActivePassengerIndex(index)}
                    >
                        {passenger.type === 'ADT' ? 'Người lớn' :
                            passenger.type === 'CHD' ? 'Trẻ em' : 'Em bé'} {index + 1}
                    </button>
                ))}
            </div>

            {/* Current passenger's included baggage information */}
            <div className="bg-blue-50 p-4 rounded-lg mb-4">
                <h3 className="font-medium text-blue-800 mb-2">Hành lý đã bao gồm:</h3>
                {getIncludedBaggageInfo()}
            </div>

            {/* Baggage options */}
            <div>
                <h3 className="font-medium text-gray-800 mb-3">Lựa chọn thêm hành lý:</h3>

                {isLoading ? (
                    renderLoadingState()
                ) : !shouldAllowBaggageSelection() ? (
                    <div className="p-4 bg-gray-50 rounded-lg text-sm text-gray-600">
                        Em bé không cần mua thêm hành lý ký gửi
                    </div>
                ) : baggageOptions.length === 0 ? (
                    // Simply show the default "no additional baggage" option when there are no options
                    renderDefaultOption()
                ) : (
                    <div className="space-y-3">
                        {/* No baggage option */}
                        <div
                            className={`p-3 border rounded-lg cursor-pointer transition-colors ${isOptionSelected(noBagOption)
                                ? 'border-blue-500 bg-blue-50'
                                : 'border-gray-200 hover:border-blue-300'
                                }`}
                            onClick={() => handleBaggageSelect(null)}
                        >
                            <div className="flex items-center justify-between">
                                <div className="flex items-center">
                                    <div className={`w-5 h-5 rounded-full border flex-shrink-0 mr-3 ${isOptionSelected(noBagOption) ? 'border-blue-500 bg-blue-500' : 'border-gray-300'
                                        }`}>
                                        {isOptionSelected(noBagOption) && (
                                            <CheckCircleIcon className="h-4 w-4 text-white" />
                                        )}
                                    </div>
                                    <div>
                                        <h4 className="text-sm font-medium text-gray-800">Không mua thêm hành lý</h4>
                                    </div>
                                </div>
                                <div className="font-medium">
                                    Miễn phí
                                </div>
                            </div>
                        </div>

                        {/* Baggage options */}
                        {baggageOptions.map((option) => (
                            <div
                                key={option.code}
                                className={`p-3 border rounded-lg cursor-pointer transition-colors ${isOptionSelected(option)
                                    ? 'border-blue-500 bg-blue-50'
                                    : 'border-gray-200 hover:border-blue-300'
                                    }`}
                                onClick={() => handleBaggageSelect(option)}
                            >
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center">
                                        <div className={`w-5 h-5 rounded-full border flex-shrink-0 mr-3 ${isOptionSelected(option) ? 'border-blue-500 bg-blue-500' : 'border-gray-300'
                                            }`}>
                                            {isOptionSelected(option) && (
                                                <CheckCircleIcon className="h-4 w-4 text-white" />
                                            )}
                                        </div>
                                        <div>
                                            <h4 className="text-sm font-medium text-gray-800">{option.name}</h4>
                                            <div className="flex items-center mt-1 text-xs text-gray-500">
                                                <BriefcaseIcon className="h-3 w-3 mr-1" />
                                                <span>Hành lý ký gửi</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="font-medium">
                                        {option.price > 0 ? formatCurrency(option.price) : 'Miễn phí'}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Navigation buttons */}
                <div className="mt-6 flex justify-end">
                    <Button
                        onClick={onNext}
                        className="px-6 py-2"
                        disabled={isLoading}
                    >
                        Tiếp tục
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default BaggageSelection;
