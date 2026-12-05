import apiClient from './client';

const geocodeCache = new Map();

export async function geocodeAddress(address) {
  const query = String(address || '').trim();
  if (!query) return null;

  if (geocodeCache.has(query)) {
    return geocodeCache.get(query);
  }

  try {
    const url = `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(
      query
    )}`;

    const response = await fetch(url, {
      headers: {
        Accept: 'application/json',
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

export async function trackOrderByNumber(orderNumber) {
  const { data } = await apiClient.get(
    `/orders/track/${encodeURIComponent(orderNumber)}`
  );
  return data?.data ?? data;
}