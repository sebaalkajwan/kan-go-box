import apiClient from "./client";

/**
 * تقدير تكلفة الحجز (عام بدون توكن)
 * POST /api/v1/bookings/estimate
 */
export async function estimateBookingApi({ boxesCount, services = [] }) {
  const { data } = await apiClient.post("/bookings/estimate", {
    boxesCount: Number(boxesCount) || 0,
    services,
  });
  return data?.data ?? data;
}

/**
 * إنشاء حجز جديد للعميل المسجل
 * POST /api/v1/bookings
 */
export async function createBookingApi(payload) {
  const { data } = await apiClient.post("/bookings", payload);
  return data?.data ?? data;
}

/**
 * جلب حجوزات العميل الحالي
 * GET /api/v1/bookings
 */
export async function getMyBookingsApi(params = {}) {
  const { data } = await apiClient.get("/bookings", { params });
  return data?.data ?? data;
}

/**
 * جلب تفاصيل حجز محدد
 * GET /api/v1/bookings/:id
 */
export async function getBookingByIdApi(id) {
  const { data } = await apiClient.get(`/bookings/${encodeURIComponent(id)}`);
  return data?.data ?? data;
}