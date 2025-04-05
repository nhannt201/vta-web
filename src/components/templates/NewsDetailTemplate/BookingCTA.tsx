import React from "react";
import Link from "next/link";
import {
  TicketIcon,
  BuildingOffice2Icon,
  MapIcon,
} from "@heroicons/react/24/outline";

interface BookingCTAProps {
  title: string;
  subtitle: string;
  compact?: boolean;
}

const BookingCTA: React.FC<BookingCTAProps> = ({
  title,
  subtitle,
  compact = false,
}) => {
  return (
    <div
      className={`bg-white rounded-xl shadow-sm overflow-hidden border border-gray-200 ${
        compact ? "p-4" : "p-6"
      }`}
    >
      <div>
        <h3
          className={`font-bold ${
            compact ? "text-lg" : "text-xl"
          } mb-2 text-blue-700`}
        >
          {title}
        </h3>
        <p className={`${compact ? "text-sm mb-3" : "mb-4"} text-gray-600`}>
          {subtitle}
        </p>

        <div
          className={`grid ${
            compact ? "grid-cols-1 gap-2" : "grid-cols-1 md:grid-cols-3 gap-3"
          }`}
        >
          <Link
            href="/tickets"
            className="flex items-center justify-center border border-blue-600 bg-white text-blue-600 hover:bg-blue-50 transition-all duration-200 font-medium rounded-lg py-2 px-3 hover:shadow-md"
          >
            <TicketIcon className="h-5 w-5 mr-2" />
            <span>Vé tham quan</span>
          </Link>

          <Link
            href="/tours"
            className="flex items-center justify-center border border-blue-500 bg-white text-blue-500 hover:bg-blue-50 transition-all duration-200 font-medium rounded-lg py-2 px-3 hover:shadow-md"
          >
            <MapIcon className="h-5 w-5 mr-2" />
            <span>Tour du lịch</span>
          </Link>

          <Link
            href="/hotels"
            className="flex items-center justify-center border border-sky-600 bg-white text-sky-600 hover:bg-sky-50 transition-all duration-200 font-medium rounded-lg py-2 px-3 hover:shadow-md"
          >
            <BuildingOffice2Icon className="h-5 w-5 mr-2" />
            <span>Khách sạn</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default BookingCTA;
