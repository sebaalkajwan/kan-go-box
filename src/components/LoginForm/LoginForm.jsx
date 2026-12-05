import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Eye, EyeOff, ArrowLeft } from 'lucide-react';
import useAuth from '../../hooks/useAuth';
import Button from '../Button/Button'; // عدّلي المسار إذا كان Button في مجلد مختلف

export default function LoginForm({ redirectTo = '/' }) {
  const navigate = useNavigate();
  const { login, isSubmitting, errorMessage, setErrorMessage } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});

  const validate = () => {
    const errors = {};
    if (!email.trim()) {
      errors.email = 'البريد الإلكتروني مطلوب.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errors.email = 'يرجى إدخال بريد إلكتروني صحيح.';
    }

    if (!password) {
      errors.password = 'كلمة المرور مطلوبة.';
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (errorMessage) {
      setErrorMessage('');
    }
    if (!validate()) return;

    try {
      await login({
        email: email.trim(),
        password,
        rememberMe,
      });
      navigate(redirectTo, { replace: true });
    } catch {
      // رسالة الخطأ مضبوطة في useAuth عبر errorMessage
    }
  };

  return (
    <div className="w-full max-w-[512px] mx-auto rounded-[24px] bg-white p-6 sm:p-[40px] flex flex-col gap-[24px] shadow-[0_12px_36px_rgba(15,23,42,0.06)] font-sans">
      <h1 className="text-xl sm:text-[24px] font-bold text-text-primary text-right leading-snug">
        ادخل على حسابك وكمل حجزك معنا.
      </h1>

      <form onSubmit={handleSubmit} noValidate className="w-full flex flex-col gap-[24px]">
        {errorMessage && (
          <div
            role="alert"
            className="w-full rounded-[12px] bg-[#FEF2F2] border border-[#FECACA] px-4 py-3 text-xs sm:text-sm font-bold text-[#B91C1C] text-right"
          >
            {errorMessage}
          </div>
        )}

        <div className="w-full flex flex-col gap-2">
          <label
            htmlFor="email"
            className="text-xs sm:text-sm font-bold text-text-primary text-right"
          >
            البريد الإلكتروني
          </label>
          <div className="relative w-full">
            <input
              id="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (fieldErrors.email) {
                  setFieldErrors((prev) => ({ ...prev, email: '' }));
                }
              }}
              placeholder="example@gmail.com"
              disabled={isSubmitting}
              className="w-full h-[46px] rounded-[12px] border border-surface bg-white pr-4 pl-11 text-sm text-text-primary placeholder:text-text-secondary/60 focus:outline-none focus:border-primary disabled:opacity-60"
            />
            <Mail className="w-4 h-4 text-text-primary absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
          {fieldErrors.email && (
            <span className="text-xs font-semibold text-[#DC2626] text-right">
              {fieldErrors.email}
            </span>
          )}
        </div>

        <div className="w-full flex flex-col gap-2">
          <label
            htmlFor="password"
            className="text-xs sm:text-sm font-bold text-text-primary text-right"
          >
            كلمة المرور
          </label>
          <div className="relative w-full">
            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (fieldErrors.password) {
                  setFieldErrors((prev) => ({ ...prev, password: '' }));
                }
              }}
              placeholder="secretPassword123"
              disabled={isSubmitting}
              className="w-full h-[46px] rounded-[12px] border border-surface bg-white pr-4 pl-11 text-sm text-text-primary placeholder:text-text-secondary/60 focus:outline-none focus:border-primary disabled:opacity-60"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-primary hover:text-primary cursor-pointer"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
          {fieldErrors.password && (
            <span className="text-xs font-semibold text-[#DC2626] text-right">
              {fieldErrors.password}
            </span>
          )}
        </div>

        <div className="w-full flex items-center justify-between gap-4">
          <label className="inline-flex items-center gap-2 cursor-pointer select-none text-xs sm:text-sm font-bold text-text-primary">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="w-4 h-4 rounded accent-primary cursor-pointer"
            />
            <span>تذكرني</span>
          </label>

          <Link
            to="/forgot-password"
            className="text-xs sm:text-sm font-bold text-primary hover:underline"
          >
            نسيت كلمة المرور؟
          </Link>
        </div>

        <Button
          type="submit"
          variant="primary"
          disabled={isSubmitting}
          className="w-full h-[52px] rounded-[16px] pt-[14px] pr-[24px] pb-[14px] pl-[24px] gap-[10.01px] text-sm sm:text-base inline-flex items-center justify-center"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{isSubmitting ? 'جاري تسجيل الدخول...' : 'تسجيل دخول'}</span>
        </Button>

        <p className="w-full text-center text-xs sm:text-sm font-bold text-text-primary">
          لسا ما عندك حساب؟{' '}
          <Link
            to="/register"
            className="text-primary underline underline-offset-4"
          >
            أنشئ حساب جديد
          </Link>
        </p>
      </form>
    </div>
  );
}