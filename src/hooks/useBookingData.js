import { boxes } from "../constants/bookingData";
import { useServices } from "./useServices";

export function useBookingData() {
  const servicesQuery = useServices();

  return {
    ...servicesQuery,
    data: servicesQuery.data
      ? {
          boxes,
          extraServices: servicesQuery.data,
        }
      : undefined,
  };
}
