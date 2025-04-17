import React from 'react';
import { CheckIcon } from '@heroicons/react/24/solid';
import { XMarkIcon } from '@heroicons/react/24/solid';

interface BookingProgressProps {
    currentStep: number;
    totalSteps: number;
    onStepClick?: (step: number) => void;
    canNavigateToStep?: (step: number) => boolean;
    isError?: boolean;
}

const BookingProgress: React.FC<BookingProgressProps> = ({
    currentStep,
    totalSteps,
    onStepClick,
    canNavigateToStep = (step) => step < currentStep, // By default, only allow navigating to completed steps
    isError = false
}) => {
    // Update steps to match the actual booking flow
    const steps = [
        { number: 1, name: 'Thông tin chuyến bay' },
        { number: 2, name: 'Thông tin hành khách' },
        { number: 3, name: 'Thông tin liên hệ' },
        { number: 4, name: 'Phương thức thanh toán' },
        { number: 5, name: 'Xác nhận đặt vé' },
        { number: 6, name: 'Đặt vé thành công' }
    ];

    const handleStepClick = (step: number) => {
        if (onStepClick && canNavigateToStep(step)) {
            onStepClick(step);
        }
    };

    return (
        <div className="py-4 px-6 border-b border-gray-200 bg-white">
            <div className="flex items-center justify-between">
                {steps.slice(0, totalSteps).map((step, index) => {
                    const isNavigable = canNavigateToStep(step.number);
                    const isCurrentStep = step.number === currentStep;
                    const isCompletedStep = step.number < currentStep;
                    const isFinalStep = step.number === totalSteps;
                    const isFinalStepWithError = isFinalStep && isError && isCurrentStep;

                    return (
                        <React.Fragment key={step.number}>
                            {/* Step indicator */}
                            <div
                                className={`flex flex-col items-center ${isNavigable ? 'cursor-pointer hover:opacity-80' : ''}`}
                                onClick={() => handleStepClick(step.number)}
                            >
                                <div
                                    className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200
                                ${isCompletedStep
                                            ? 'bg-green-500 text-white'
                                            : isFinalStepWithError
                                                ? 'bg-red-500 text-white'
                                                : isCurrentStep && isFinalStep
                                                    ? 'bg-green-500 text-white'
                                                    : isCurrentStep
                                                        ? 'bg-blue-600 text-white'
                                                        : 'bg-gray-200 text-gray-500'}`}
                                >
                                    {isCompletedStep ? (
                                        <CheckIcon className="w-5 h-5" />
                                    ) : isFinalStepWithError ? (
                                        <XMarkIcon className="w-5 h-5" />
                                    ) : (isCurrentStep && isFinalStep) ? (
                                        <CheckIcon className="w-5 h-5" />
                                    ) : (
                                        <span className="text-sm font-medium">{step.number}</span>
                                    )}
                                </div>
                                <span className={`text-xs mt-1 text-center hidden sm:block 
                                    ${isCurrentStep && !isFinalStep
                                        ? 'font-medium text-blue-500'
                                        : isFinalStepWithError
                                            ? 'font-medium text-red-500'
                                            : (isCompletedStep || (isCurrentStep && isFinalStep)) && isNavigable
                                                ? 'font-medium text-green-500'
                                                : 'text-gray-500'
                                    }`}>
                                    {step.name}
                                </span>
                            </div>

                            {/* Connector line between steps */}
                            {index < totalSteps - 1 && (
                                <div
                                    className={`flex-1 h-0.5 mx-2 ${isCompletedStep ? 'bg-green-500' : 'bg-gray-200'}`}
                                />
                            )}
                        </React.Fragment>
                    )
                })}
            </div>
        </div>
    );
};

export default BookingProgress;
