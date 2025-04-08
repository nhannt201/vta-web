import React from "react";
import Image from "next/image";
import { airlines } from "@/config/site";

interface AirlineFilterProps {
  selectedAirlines: string[];
  onChange: (airlineId: string) => void;
}

const AirlineFilter: React.FC<AirlineFilterProps> = ({
  selectedAirlines,
  onChange,
}) => {
  return (
    <div className="mb-6">
      <h4 className="font-medium mb-3">Hãng hàng không</h4>
      <div className="space-y-3">
        {airlines.map((airline) => (
          <label
            key={airline.id}
            className="flex items-center cursor-pointer group"
          >
            <input
              type="checkbox"
              className="form-checkbox h-4 w-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
              checked={selectedAirlines.includes(airline.id)}
              onChange={() => onChange(airline.id)}
            />
            <div className="ml-3 flex items-center">
              {airline.logo ? (
                <div className="relative h-6 w-6 mr-2">
                  <Image
                    src={airline.logo}
                    alt={airline.name}
                    width={24}
                    height={24}
                    className="object-contain"
                    style={{ width: "24px", height: "auto" }} // Maintain aspect ratio
                  />
                </div>
              ) : (
                <div className="h-6 w-6 bg-gray-100 rounded-full flex items-center justify-center mr-2 text-gray-500 text-xs">
                  {airline.id}
                </div>
              )}
              <span className="text-sm text-gray-700 group-hover:text-blue-600">
                {airline.name}
              </span>
            </div>
          </label>
        ))}
      </div>
    </div>
  );
};

export default AirlineFilter;
