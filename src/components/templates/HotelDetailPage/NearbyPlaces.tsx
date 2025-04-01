import React from "react";
import { MapPinIcon } from "@heroicons/react/24/outline";
import { NearbyPlace } from "@/types/content";

interface NearbyPlacesProps {
  nearbyPlaces: NearbyPlace[];
  coordinates?: { lat: number; lng: number };
}

const NearbyPlaces: React.FC<NearbyPlacesProps> = ({
  nearbyPlaces,
  coordinates,
}) => {
  // Hàm lấy màu background tùy theo loại địa điểm
  const getPlaceTypeColor = (type: string): string => {
    const colorMap: Record<string, string> = {
      attraction: "bg-blue-100 text-blue-800",
      restaurant: "bg-orange-100 text-orange-800",
      shop: "bg-green-100 text-green-800",
      transport: "bg-purple-100 text-purple-800",
      beach: "bg-cyan-100 text-cyan-800",
      other: "bg-gray-100 text-gray-800",
    };

    return colorMap[type] || colorMap["other"];
  };

  // Hàm lấy icon tùy theo loại địa điểm
  const getPlaceTypeIcon = (type: string): JSX.Element => {
    // Có thể thay bằng các icon cụ thể cho mỗi loại
    return <MapPinIcon className="h-4 w-4 flex-shrink-0" />;
  };

  if (!nearbyPlaces || nearbyPlaces.length === 0) {
    return null;
  }

  return (
    <div className="bg-white rounded-xl shadow-md p-6 mb-6">
      <h2 className="text-xl font-semibold mb-4">Địa điểm gần khách sạn</h2>

      <div className="space-y-4">
        {coordinates && (
          <div className="h-48 md:h-64 bg-gray-100 rounded-lg mb-4 relative overflow-hidden">
            <iframe
              src={`https://maps.google.com/maps?q=${coordinates.lat},${coordinates.lng}&z=15&output=embed`}
              className="absolute inset-0 w-full h-full"
              frameBorder="0"
              allowFullScreen
              title="Hotel location map"
            ></iframe>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {nearbyPlaces.map((place, index) => (
            <div
              key={index}
              className="flex items-start p-3 rounded-lg border border-gray-100 hover:bg-gray-50 transition"
            >
              <div
                className={`p-2 rounded-lg mr-3 ${getPlaceTypeColor(
                  place.type
                )} bg-opacity-20 flex-shrink-0`}
              >
                {getPlaceTypeIcon(place.type)}
              </div>
              <div>
                <div className="flex items-center mb-1">
                  <h3 className="font-medium text-gray-800">{place.name}</h3>
                  <span
                    className={`ml-2 px-2 py-0.5 rounded-full text-xs ${getPlaceTypeColor(
                      place.type
                    )}`}
                  >
                    {place.distance}
                  </span>
                </div>
                {place.description && (
                  <p className="text-sm text-gray-600">{place.description}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NearbyPlaces;
