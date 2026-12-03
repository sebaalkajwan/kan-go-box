import { useQuery } from "@tanstack/react-query";

import { boxes, extraServices } from "../constants/bookingData";

const fetchBookingData = async () => {
  // محاكاة طلب API
  await new Promise((resolve) => setTimeout(resolve, 300));

  return {
    boxes,
    extraServices,
  };
};

export function useBookingData() {
  return useQuery({
    queryKey: ["booking-data"],
    queryFn: fetchBookingData,
    staleTime: 5 * 60 * 1000,
  });
}
