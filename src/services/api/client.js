import axios from "axios";

import useAuthStore, {
  getMemoryAccessToken,
  setMemoryAccessToken,
} from "../../store/useAuthStore";

export const DEFAULT_API_BASE_URL =
  "https://kangobox-backend-production.up.railway.app/api/v1";

export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || DEFAULT_API_BASE_URL;

const AUTH_SYNC_EVENT = "kango-auth-change";

function emitAuthSync() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(AUTH_SYNC_EVENT));
  }
}

// قراءة التوكنات المخزنة
export function getStoredTokens() {
  const storeState = useAuthStore.getState();

  return {
    accessToken: getMemoryAccessToken() || storeState.accessToken || "",

    refreshToken: storeState.refreshToken || "",
  };
}

// حفظ الجلسة
export function setStoredSession({ accessToken, refreshToken, user }) {
  useAuthStore.getState().setSession({
    accessToken,
    refreshToken,
    user,
  });

  emitAuthSync();
}

// مسح الجلسة
export function clearStoredSession() {
  setMemoryAccessToken("");

  useAuthStore.getState().clearSession();

  emitAuthSync();
}

export function getStoredUser() {
  return useAuthStore.getState().user || null;
}

// إنشاء Axios
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

// إضافة التوكن تلقائياً
apiClient.interceptors.request.use((config) => {
  const { accessToken } = getStoredTokens();

  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }

  return config;
});

// منع تنفيذ أكثر من طلب تجديد في الوقت نفسه
let refreshPromise = null;

// تجديد التوكن
export async function refreshAccessToken() {
  const { refreshToken } = getStoredTokens();

  if (!refreshToken) {
    clearStoredSession();
    throw new Error("انتهت جلسة الدخول، يرجى تسجيل الدخول مجدداً");
  }

  if (!refreshPromise) {
    refreshPromise = axios
      .post(`${API_BASE_URL}/auth/refresh`, {
        refreshToken,
      })
      .then((res) => {
        const payload = res.data?.data || res.data || {};

        const nextAccessToken = payload.accessToken || "";
        const nextRefreshToken = payload.refreshToken || refreshToken;

        if (!nextAccessToken) {
          throw new Error("لم يتم استلام Access Token جديد");
        }

        setStoredSession({
          accessToken: nextAccessToken,
          refreshToken: nextRefreshToken,
          user: payload.user,
        });

        return nextAccessToken;
      })
      .catch((error) => {
        clearStoredSession();
        throw error;
      })
      .finally(() => {
        refreshPromise = null;
      });
  }

  return refreshPromise;
}

// معالجة انتهاء صلاحية التوكن
apiClient.interceptors.response.use(
  (response) => response,

  async (error) => {
    const originalRequest = error.config || {};
    const status = error.response?.status;

    const url = originalRequest.url || "";

    const isAuthEndpoint =
      url.includes("/auth/login") ||
      url.includes("/auth/register") ||
      url.includes("/auth/refresh");

    if (status === 401 && !originalRequest._retry && !isAuthEndpoint) {
      originalRequest._retry = true;

      try {
        const newAccessToken = await refreshAccessToken();

        originalRequest.headers = originalRequest.headers || {};

        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;

        return apiClient(originalRequest);
      } catch (refreshError) {
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  },
);

export default apiClient;
