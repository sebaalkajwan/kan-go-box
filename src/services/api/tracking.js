import apiClient from "./client";

const geocodeCache = new Map();

export async function geocodeAddress(address) {
  const query = String(address || "").trim();

  if (!query) return null;

  if (geocodeCache.has(query)) {
    return geocodeCache.get(query);
  }

  try {
    const url = `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(
      query,
    )}`;

    const response = await fetch(url, {
      headers: {
        Accept: "application/json",
      },
    });

    if (!response.ok) return null;

    const results = await response.json();
    const first = Array.isArray(results) ? results[0] : null;

    const lat = Number(first?.lat);
    const lon = Number(first?.lon);

    if (!Number.isFinite(lat) || !Number.isFinite(lon)) {
      geocodeCache.set(query, null);
      return null;
    }

    const coords = [lat, lon];

    geocodeCache.set(query, coords);

    return coords;
  } catch {
    return null;
  }
}

// جلب حالة الطلب وإحداثياته من الباك إند
export async function trackOrderByNumber(orderNumber) {
  if (!orderNumber) {
    throw new Error("رقم الطلب غير موجود");
  }

  const { data } = await apiClient.get(
    `/bookings/${encodeURIComponent(orderNumber)}/tracking`,
  );

  return data?.data ?? data;
}
