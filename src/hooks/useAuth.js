import { useCallback, useEffect, useState } from 'react';
import {
  clearStoredSession,
  getStoredTokens,
  getStoredUser,
  setStoredSession,
} from '../services/api/client';
import {
  changePasswordRequest,
  forgotPasswordRequest,
  getCurrentUserRequest,
  getSessionsRequest,
  loginRequest,
  logoutAllRequest,
  logoutRequest,
  registerRequest,
  resetPasswordRequest,
  revokeSessionRequest,
} from '../services/api/authApi';

const AUTH_SYNC_EVENT = 'kango-auth-change';

export function getApiErrorMessage(error, fallback = 'حدث خطأ، يرجى المحاولة مرة أخرى.') {
  return (
    error?.response?.data?.message ||
    error?.message ||
    fallback
  );
}

function notifyAuthChange() {
  window.dispatchEvent(new Event(AUTH_SYNC_EVENT));
}

export default function useAuth() {
  const [user, setUser] = useState(() => getStoredUser());
  const [tokens, setTokens] = useState(() => getStoredTokens());
  const [sessions, setSessions] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    const handleSync = () => {
      setUser(getStoredUser());
      setTokens(getStoredTokens());
    };

    window.addEventListener(AUTH_SYNC_EVENT, handleSync);
    window.addEventListener('storage', handleSync);
    return () => {
      window.removeEventListener(AUTH_SYNC_EVENT, handleSync);
      window.removeEventListener('storage', handleSync);
    };
  }, []);

  const resetLocalSession = useCallback(() => {
    clearStoredSession();
    setUser(null);
    setTokens({ accessToken: '', refreshToken: '' });
    setSessions([]);
    notifyAuthChange();
  }, []);

  const persistSession = useCallback((authPayload) => {
    setStoredSession({
      accessToken: authPayload.accessToken,
      refreshToken: authPayload.refreshToken,
      user: authPayload.user,
    });
    setUser(authPayload.user || null);
    setTokens({
      accessToken: authPayload.accessToken || '',
      refreshToken: authPayload.refreshToken || '',
    });
    notifyAuthChange();
  }, []);

  const login = useCallback(
    async ({ email, password }) => {
      setIsSubmitting(true);
      setErrorMessage('');
      try {
        const result = await loginRequest({ email, password });
        persistSession(result);
        return result;
      } catch (err) {
        const msg = getApiErrorMessage(err, 'تعذر تسجيل الدخول، تحققي من البيانات.');
        setErrorMessage(msg);
        throw err;
      } finally {
        setIsSubmitting(false);
      }
    },
    [persistSession]
  );

  const register = useCallback(
    async ({ fullName, email, phone, password }) => {
      setIsSubmitting(true);
      setErrorMessage('');
      try {
        const result = await registerRequest({
          fullName,
          email,
          phone,
          password,
        });
        persistSession(result);
        return result;
      } catch (err) {
        const msg = getApiErrorMessage(err, 'تعذر إنشاء الحساب، يرجى مراجعة الحقول.');
        setErrorMessage(msg);
        throw err;
      } finally {
        setIsSubmitting(false);
      }
    },
    [persistSession]
  );

  const fetchCurrentUser = useCallback(async () => {
    setIsSubmitting(true);
    setErrorMessage('');
    try {
      const result = await getCurrentUserRequest();
      if (result.user) {
        const currentTokens = getStoredTokens();
        setStoredSession({
          accessToken: currentTokens.accessToken,
          refreshToken: currentTokens.refreshToken,
          user: result.user,
        });
        setUser(result.user);
        notifyAuthChange();
      }
      return result.user;
    } catch (err) {
      if (err?.response?.status === 401) {
        resetLocalSession();
      }
      const msg = getApiErrorMessage(err, 'تعذر جلب بيانات الحساب.');
      setErrorMessage(msg);
      throw err;
    } finally {
      setIsSubmitting(false);
    }
  }, [resetLocalSession]);

  const logout = useCallback(async () => {
    setIsSubmitting(true);
    setErrorMessage('');
    try {
      await logoutRequest();
    } catch {
      // نمسح الجلسة محلياً حتى لو انتهت صلاحية التوكن في الخادم
    } finally {
      resetLocalSession();
      setIsSubmitting(false);
    }
  }, [resetLocalSession]);

  const logoutAll = useCallback(async () => {
    setIsSubmitting(true);
    setErrorMessage('');
    try {
      await logoutAllRequest();
      resetLocalSession();
    } catch (err) {
      const msg = getApiErrorMessage(err, 'تعذر تسجيل الخروج من جميع الأجهزة.');
      setErrorMessage(msg);
      throw err;
    } finally {
      setIsSubmitting(false);
    }
  }, [resetLocalSession]);

  const fetchSessions = useCallback(async () => {
    setIsSubmitting(true);
    setErrorMessage('');
    try {
      const result = await getSessionsRequest();
      setSessions(result.sessions);
      return result.sessions;
    } catch (err) {
      const msg = getApiErrorMessage(err, 'تعذر جلب الجلسات النشطة.');
      setErrorMessage(msg);
      throw err;
    } finally {
      setIsSubmitting(false);
    }
  }, []);

  const revokeSession = useCallback(async (sessionId) => {
    setIsSubmitting(true);
    setErrorMessage('');
    try {
      const result = await revokeSessionRequest(sessionId);
      setSessions((prev) => prev.filter((s) => String(s.id) !== String(sessionId)));
      return result;
    } catch (err) {
      const msg = getApiErrorMessage(err, 'تعذر إنهاء الجلسة المحددة.');
      setErrorMessage(msg);
      throw err;
    } finally {
      setIsSubmitting(false);
    }
  }, []);

  const changePassword = useCallback(
    async ({ currentPassword, newPassword }) => {
      setIsSubmitting(true);
      setErrorMessage('');
      try {
        const result = await changePasswordRequest({
          currentPassword,
          newPassword,
        });
        resetLocalSession();
        return result;
      } catch (err) {
        const msg = getApiErrorMessage(err, 'تعذر تغيير كلمة المرور.');
        setErrorMessage(msg);
        throw err;
      } finally {
        setIsSubmitting(false);
      }
    },
    [resetLocalSession]
  );

  const forgotPassword = useCallback(async (email) => {
    setIsSubmitting(true);
    setErrorMessage('');
    try {
      return await forgotPasswordRequest(email);
    } catch (err) {
      const msg = getApiErrorMessage(err, 'تعذر إرسال طلب استعادة كلمة المرور.');
      setErrorMessage(msg);
      throw err;
    } finally {
      setIsSubmitting(false);
    }
  }, []);

  const resetPassword = useCallback(async ({ token, newPassword }) => {
    setIsSubmitting(true);
    setErrorMessage('');
    try {
      return await resetPasswordRequest({ token, newPassword });
    } catch (err) {
      const msg = getApiErrorMessage(err, 'تعذر إعادة تعيين كلمة المرور.');
      setErrorMessage(msg);
      throw err;
    } finally {
      setIsSubmitting(false);
    }
  }, []);

  return {
    user,
    sessions,
    accessToken: tokens.accessToken,
    refreshToken: tokens.refreshToken,
    isAuthenticated: Boolean(tokens.accessToken || user),
    isSubmitting,
    errorMessage,
    setErrorMessage,
    login,
    register,
    fetchCurrentUser,
    logout,
    logoutAll,
    fetchSessions,
    revokeSession,
    changePassword,
    forgotPassword,
    resetPassword,
  };
}