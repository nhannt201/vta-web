import React, { useState, useEffect } from "react";
import { format } from "date-fns";
import { getDefaultSearchParams } from "@/utils/queryParamsUtils";

interface MobileSearchHotelProps {
  initialValues: any;
  onSubmit: (values: any) => void;
  onClose: () => void;
}

const MobileSearchHotel: React.FC<MobileSearchHotelProps> = ({
  initialValues,
  onSubmit,
  onClose,
}) => {
  // Initialize state with safe default values
  const [formValues, setFormValues] = useState(() => {
    const defaults = getDefaultSearchParams();

    return {
      location: initialValues?.location || "",
      checkInDate: initialValues?.checkInDate || defaults.checkIn,
      checkOutDate: initialValues?.checkOutDate || defaults.checkOut,
      rooms: initialValues?.rooms || defaults.rooms,
      guests: initialValues?.guests || defaults.guests,
    };
  });

  // Update our local state when initialValues changes
  useEffect(() => {
    if (initialValues) {
      setFormValues((prev) => ({
        ...prev,
        location: initialValues.location || prev.location,
        checkInDate: initialValues.checkInDate || prev.checkInDate,
        checkOutDate: initialValues.checkOutDate || prev.checkOutDate,
        rooms: initialValues.rooms || prev.rooms,
        guests: initialValues.guests || prev.guests,
      }));
    }
  }, [initialValues]);

  // Simple form rendering with controlled inputs
  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-auto p-4 pb-20">
        <div className="space-y-4">
          {/* Location input */}
          <div>
            <label className="block text-sm font-medium mb-1">Địa điểm</label>
            <input
              type="text"
              value={formValues.location}
              onChange={(e) =>
                setFormValues({ ...formValues, location: e.target.value })
              }
              className="w-full p-2 border rounded-lg"
              placeholder="Nhập địa điểm"
            />
          </div>

          {/* Date inputs */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium mb-1">
                Ngày nhận phòng
              </label>
              <input
                type="date"
                value={formValues.checkInDate}
                onChange={(e) =>
                  setFormValues({ ...formValues, checkInDate: e.target.value })
                }
                className="w-full p-2 border rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">
                Ngày trả phòng
              </label>
              <input
                type="date"
                value={formValues.checkOutDate}
                onChange={(e) =>
                  setFormValues({ ...formValues, checkOutDate: e.target.value })
                }
                className="w-full p-2 border rounded-lg"
              />
            </div>
          </div>

          {/* Rooms and guests */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium mb-1">Số phòng</label>
              <input
                type="number"
                min={1}
                value={formValues.rooms}
                onChange={(e) =>
                  setFormValues({
                    ...formValues,
                    rooms: Number(e.target.value),
                  })
                }
                className="w-full p-2 border rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Số khách</label>
              <input
                type="number"
                min={1}
                value={formValues.guests}
                onChange={(e) =>
                  setFormValues({
                    ...formValues,
                    guests: Number(e.target.value),
                  })
                }
                className="w-full p-2 border rounded-lg"
              />
            </div>
          </div>

          {/* Search button */}
          <button
            onClick={() => onSubmit(formValues)}
            className="w-full py-3 bg-blue-600 text-white font-medium rounded-lg mt-4"
          >
            Tìm kiếm
          </button>
        </div>
      </div>

      <div className="sticky bottom-0 left-0 right-0 p-4 bg-white border-t mt-4">
        <button
          onClick={onClose}
          className="w-full py-3 border border-gray-300 text-gray-700 font-medium rounded-lg"
        >
          Đóng
        </button>
      </div>
    </div>
  );
};

export default MobileSearchHotel;
