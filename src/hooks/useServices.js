import { useQuery } from "@tanstack/react-query";
import { getServices } from "../services/servicesApi";

export function useServices() {
  return useQuery({
    queryKey: ["services"],
    queryFn: getServices,
    staleTime: 5 * 60 * 1000,
    retry: 1,
  });
}
