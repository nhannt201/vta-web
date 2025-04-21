import React, { useState } from 'react';

interface ColorPickerProps {
    onSelect: (color: string) => void;
}

const ColorPicker: React.FC<ColorPickerProps> = ({ onSelect }) => {
    const [isOpen, setIsOpen] = useState(false);

    const colors = [
        '#000000', '#5c5c5c', '#929292', '#c7c7c7', '#ffffff',
        '#ff0000', '#ff9900', '#ffff00', '#00ff00', '#00ffff',
        '#0000ff', '#9900ff', '#ff00ff', '#663300', '#336600',
    ];

    return (
        <div className="relative">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="px-2 py-1 bg-white border border-gray-300 rounded flex items-center"
                title="Text Color"
            >
                <span className="h-3 w-3 bg-blue-500 rounded-sm mr-1"></span>
                <span>Color</span>
            </button>

            {isOpen && (
                <div className="absolute top-full left-0 mt-1 bg-white border border-gray-300 rounded shadow-lg p-2 z-10">
                    <div className="grid grid-cols-5 gap-1">
                        {colors.map((color) => (
                            <button
                                key={color}
                                onClick={() => {
                                    onSelect(color);
                                    setIsOpen(false);
                                }}
                                className="h-5 w-5 rounded-sm border border-gray-300"
                                style={{ backgroundColor: color }}
                                title={color}
                            />
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default ColorPicker;
