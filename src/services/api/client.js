import axios from 'axios';
import useAuthStore, {
  getMemoryAccessToken,
  setMemoryAccessToken,
} from '../../store/useAuthStore';

export const DEFAULT_API_BASE_URL =
  'https://kangobox-backend-production.up.railway.app/api/v1';

export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || DEFAULT_API_BASE_URL;

const AUTH_SYNC_EVENT = 'kango-auth-change';

function emitAuthSync() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(AUTH_SYNC_EVENT));
  }
}

export function getStoredTokens() {
  const storeState = useAuthStore.getState();
  return {
    accessToken: getMemoryAccessToken() || storeState.accessToken || '',
    refreshToken: storeState.refreshToken || '',
  };
}

export function setStoredSession({ accessToken, refreshToken, user }) {
  useAuthStore.getState().setSession({
    accessToken,
    refreshToken,
    user,
  });
  emitAuthSync();
}

export function clearStoredSession() {
  setMemoryAccessToken('');
  useAuthStore.getState().clearSession();
  emitAuthSync();
}

export function getStoredUser() {
  return useAuthStore.getState().user || null;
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
              const nextAccessToken = payload.accessToken || '';
              const nextRefreshToken = payload.refreshToken || refreshToken;

              setStoredSession({
                accessToken: nextAccessToken,
                refreshToken: nextRefreshToken,
                user: payload.user,
              });

              return nextAccessToken;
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