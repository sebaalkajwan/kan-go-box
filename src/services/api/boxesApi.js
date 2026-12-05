import apiClient from "./client";


function unwrapResponse(res) {
  const payload = res?.data;
  if (payload && typeof payload === "object" && "data" in payload) {
    return payload.data;
  }
  return payload;
}

export async function getBoxesApi(params = {}) {
  const res = await apiClient.get("/boxes", { params });
  return unwrapResponse(res);
}

export async function getBoxesStatsApi() {
  const res = await apiClient.get("/boxes/stats");
  return unwrapResponse(res);
}

export async function getBoxByIdApi(id) {
  const res = await apiClient.get(`/boxes/${encodeURIComponent(id)}`);
  return unwrapResponse(res);
}

export async function getBoxByQrApi(qrPayload) {
  const res = await apiClient.get(`/boxes/qr/${encodeURIComponent(qrPayload)}`);
  return unwrapResponse(res);
}

export async function getBoxQrImageApi(id) {
  const res = await apiClient.get(`/boxes/${encodeURIComponent(id)}/qr`);
  return unwrapResponse(res);
}

export async function createBoxApi(boxPayload) {
  const res = await apiClient.post("/boxes", boxPayload);
  return unwrapResponse(res);
}

export async function updateBoxApi(id, updates) {
  const res = await apiClient.patch(`/boxes/${encodeURIComponent(id)}`, {
    boxName: updates.boxName,
    room: updates.room,
    isFragile: Boolean(updates.isFragile),
    contents: Array.isArray(updates.contents) ? updates.contents : [],
  });
  return unwrapResponse(res);
}

export async function deleteBoxApi(id) {
  const res = await apiClient.delete(`/boxes/${encodeURIComponent(id)}`);
  return unwrapResponse(res);
}