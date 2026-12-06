export const DEFAULT_API_BASE_URL =
  "https://kangobox-backend-production.up.railway.app/api/v1";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || DEFAULT_API_BASE_URL;

export async function getServices() {
  const response = await fetch(`${API_BASE_URL}/services`, {
    method: "GET",
    headers: {
      Accept: "application/json",
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch services: ${response.status}`);
  }

  const result = await response.json();

  if (!result.success || !Array.isArray(result.data)) {
    throw new Error("Invalid services response");
  }

  return result.data.map((service) => ({
    id: service.id,
    name: service.name,
    description: service.description,
    thumbnailUrl: service.thumbnailUrl,
    price: Number(service.price),
    pricingUnit: service.pricingUnit,
  }));
}