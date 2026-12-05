import axios from 'axios';

export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  'https://87wb1gm3-3000.eun1.devtunnels.ms/api/v1';

export const AUTH_STORAGE_KEYS = {
  ACCESS_TOKEN: 'kgb_access_token',
  REFRESH_TOKEN: 'kgb_refresh_token',
  USER: 'kgb_user',
};

const AUTH_SYNC_EVENT = 'kango-auth-change';

function emitAuthSync() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(AUTH_SYNC_EVENT));
  }
}

export function getStoredTokens() {
  return {
    accessToken: localStorage.getItem(AUTH_STORAGE_KEYS.ACCESS_TOKEN) || '',
    refreshToken: localStorage.getItem(AUTH_STORAGE_KEYS.REFRESH_TOKEN) || '',
  };
}

export function setStoredSession({ accessToken, refreshToken, user }) {
  if (accessToken) {
    localStorage.setItem(AUTH_STORAGE_KEYS.ACCESS_TOKEN, accessToken);
  }
  if (refreshToken) {
    localStorage.setItem(AUTH_STORAGE_KEYS.REFRESH_TOKEN, refreshToken);
  }
  if (user !== undefined && user !== null) {
    const existingUser = getStoredUser() || {};
    const mergedUser =
      typeof user === 'object' ? { ...existingUser, ...user } : user;
    localStorage.setItem(AUTH_STORAGE_KEYS.USER, JSON.stringify(mergedUser));
  }
  emitAuthSync();
}

export function clearStoredSession() {
  localStorage.removeItem(AUTH_STORAGE_KEYS.ACCESS_TOKEN);
  localStorage.removeItem(AUTH_STORAGE_KEYS.REFRESH_TOKEN);
  localStorage.removeItem(AUTH_STORAGE_KEYS.USER);
  emitAuthSync();
}

export function getStoredUser() {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEYS.USER);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

apiClient.interceptors.request.use((config) => {
  const { accessToken } = getStoredTokens();
  if (accessToken && !config.headers.Authorization) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }
  return config;
});

let refreshPromise = null;

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config || {};
    const status = error.response?.status;
    const isAuthEndpoint =
      originalRequest.url?.includes('/auth/login') ||
      originalRequest.url?.includes('/auth/register') ||
      originalRequest.url?.includes('/auth/refresh');

    if (status === 401 && !originalRequest._retry && !isAuthEndpoint) {
      originalRequest._retry = true;
      const { refreshToken } = getStoredTokens();

      if (!refreshToken) {
        clearStoredSession();
        return Promise.reject(error);
      }

      try {
        if (!refreshPromise) {
          refreshPromise = axios
            .post(`${API_BASE_URL}/auth/refresh`, { refreshToken })
            .then((res) => {
              const payload = res.data?.data || res.data || {};
              setStoredSession({
                accessToken: payload.accessToken,
                refreshToken: payload.refreshToken || refreshToken,
                user: payload.user,
              });
              return payload.accessToken;
            })
            .finally(() => {
              refreshPromise = null;
            });
        }

        const newAccessToken = await refreshPromise;
        if (newAccessToken) {
          originalRequest.headers = originalRequest.headers || {};
          originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
          return apiClient(originalRequest);
        }
      } catch (refreshError) {
        clearStoredSession();
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default apiClient;