import apiClient from './client';

function extractAuthPayload(responseData) {
  const root = responseData && typeof responseData === 'object' ? responseData : {};
  const data = root.data && typeof root.data === 'object' ? root.data : root;
  const normalizedUser =
    data.user && typeof data.user === 'object'
      ? data.user
      : data.email || data.fullName || data.id
      ? data
      : null;

  return {
    success: root.success ?? true,
    message: root.message || '',
    accessToken: data.accessToken || '',
    refreshToken: data.refreshToken || '',
    user: normalizedUser,
    raw: root,
  };
}

export async function registerRequest({ fullName, email, phone, password }) {
  const { data } = await apiClient.post('/auth/register', {
    fullName,
    email,
    phone,
    password,
  });
  return extractAuthPayload(data);
}

export async function loginRequest({ email, password }) {
  const { data } = await apiClient.post('/auth/login', {
    email,
    password,
  });
  return extractAuthPayload(data);
}

export async function refreshTokenRequest(refreshToken) {
  const { data } = await apiClient.post('/auth/refresh', {
    refreshToken,
  });
  return extractAuthPayload(data);
}

export async function forgotPasswordRequest(email) {
  const { data } = await apiClient.post('/auth/forgot-password', {
    email,
  });
  return {
    success: data?.success ?? true,
    message:
      data?.data?.message ||
      data?.message ||
      'تم إرسال طلب استعادة كلمة المرور.',
    raw: data,
  };
}

export async function resetPasswordRequest({ token, newPassword }) {
  const { data } = await apiClient.post('/auth/reset-password', {
    token,
    newPassword,
  });
  return {
    success: data?.success ?? true,
    message: data?.message || 'تم تحديث كلمة المرور بنجاح.',
    raw: data,
  };
}

export async function logoutRequest() {
  const { data } = await apiClient.post('/auth/logout');
  return {
    success: data?.success ?? true,
    message: data?.message || 'تم تسجيل الخروج من الجهاز الحالي.',
    raw: data,
  };
}

export async function logoutAllRequest() {
  const { data } = await apiClient.post('/auth/logout-all');
  return {
    success: data?.success ?? true,
    message: data?.message || 'تم تسجيل الخروج من جميع الأجهزة.',
    raw: data,
  };
}

export async function getSessionsRequest() {
  const { data } = await apiClient.get('/auth/sessions');
  const list = Array.isArray(data?.data)
    ? data.data
    : Array.isArray(data?.data?.sessions)
    ? data.data.sessions
    : Array.isArray(data)
    ? data
    : [];
  return {
    success: data?.success ?? true,
    sessions: list,
    raw: data,
  };
}

export async function revokeSessionRequest(sessionId) {
  const { data } = await apiClient.delete(
    `/auth/sessions/${encodeURIComponent(sessionId)}`
  );
  return {
    success: data?.success ?? true,
    message: data?.message || 'تم إنهاء الجلسة بنجاح.',
    raw: data,
  };
}

export async function changePasswordRequest({ currentPassword, newPassword }) {
  const { data } = await apiClient.patch('/auth/change-password', {
    currentPassword,
    newPassword,
  });
  return {
    success: data?.success ?? true,
    message: data?.message || 'تم تغيير كلمة المرور بنجاح.',
    raw: data,
  };
}

export async function getCurrentUserRequest() {
  const { data } = await apiClient.get('/auth/me');
  const profile = data?.data && typeof data.data === 'object' ? data.data : null;
  return {
    success: data?.success ?? true,
    user: profile,
    raw: data,
  };
}