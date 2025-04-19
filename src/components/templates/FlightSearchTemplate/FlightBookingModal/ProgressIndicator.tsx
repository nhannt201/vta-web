import React from 'react';
import { CheckIcon } from '@heroicons/react/24/solid';

interface ProgressIndicatorProps {
    currentStep: number;
    steps: string[];
}

const ProgressIndicator: React.FC<ProgressIndicatorProps> = ({ currentStep, steps }) => {
    return (
        <div className="w-full mb-8">
            <div className="flex w-full items-center">
                {steps.map((step, index) => {
                    const stepNumber = index + 1;
                    // Determine if step is active, completed, or upcoming
                    const isCompleted = currentStep > stepNumber;
                    const isActive = currentStep === stepNumber;
                    const isUpcoming = currentStep < stepNumber;

                    return (
                        <React.Fragment key={stepNumber}>
                            {/* Step indicator */}
                            <div className="flex flex-col items-center">
                                <div
                                    className={`flex items-center justify-center w-8 h-8 rounded-full border-2 ${isCompleted
                                            ? 'bg-green-500 border-green-500 text-white'
                                            : isActive
                                                ? 'border-blue-500 text-blue-500'
                                                : 'border-gray-300 text-gray-300'
                                        }`}
                                >
                                    {isCompleted ? (
                                        <CheckIcon className="w-5 h-5" />
                                    ) : (
                                        <span className="text-sm font-medium">{stepNumber}</span>
                                    )}
                                </div>
                                <span
                                    className={`mt-2 text-xs ${isCompleted
                                            ? 'text-green-500'
                                            : isActive
                                                ? 'text-blue-500 font-medium'
                                                : 'text-gray-400'
                                        }`}
                                >
                                    {step}
                                </span>
                            </div>

                            {/* Connector line */}
                            {index < steps.length - 1 && (
                                <div
                                    className={`flex-grow h-0.5 mx-2 ${currentStep > stepNumber + 1
                                            ? 'bg-green-500'
                                            : currentStep > stepNumber
                                                ? 'bg-gradient-to-r from-green-500 to-gray-300'
                                                : 'bg-gray-300'
                                        }`}
                                />
                            )}
                        </React.Fragment>
                    );
                })}
            </div>
        </div>
    );
};

export default ProgressIndicator;
