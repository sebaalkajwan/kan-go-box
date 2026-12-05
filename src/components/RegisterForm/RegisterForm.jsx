import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Phone, Eye, EyeOff, ArrowLeft } from 'lucide-react';
import useAuth from '../../hooks/useAuth';

export default function RegisterForm({ redirectTo = '/' }) {
  const navigate = useNavigate();
  const { register, isSubmitting, errorMessage, setErrorMessage } = useAuth();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});

  const validate = () => {
    const errors = {};
    if (!fullName.trim()) {
      errors.fullName = 'الاسم الكامل مطلوب.';
    }

    if (!email.trim()) {
      errors.email = 'البريد الإلكتروني مطلوب.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errors.email = 'يرجى إدخال بريد إلكتروني صحيح.';
    }

    if (!phone.trim()) {
      errors.phone = 'رقم الهاتف مطلوب.';
    }

    if (!password) {
      errors.password = 'كلمة المرور مطلوبة.';
    } else if (password.length < 6) {
      errors.password = 'كلمة المرور يجب أن تكون 6 أحرف على الأقل.';
    }

    if (!agreedToTerms) {
      errors.terms = 'يجب الموافقة على الشروط والأحكام للمتابعة.';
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
      await register({
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        password,
      });
      navigate(redirectTo, { replace: true });
    } catch {
      // رسالة الخطأ مضبوطة في useAuth عبر errorMessage
    }
  };

  return (
    <div className="w-full max-w-[540px] min-h-[698px] mx-auto rounded-[24px] border border-surface bg-white py-[44px] px-6 sm:px-[40px] flex flex-col justify-between gap-6 shadow-[0_12px_36px_rgba(15,23,42,0.06)] font-sans">
      <h1 className="text-xl sm:text-[24px] font-bold text-text-primary text-right leading-snug">
        أنشئ حساباً جديداً وابدأ حجزك معنا.
      </h1>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="w-full flex-1 flex flex-col justify-between gap-5 pt-2"
      >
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
            htmlFor="full-name"
            className="text-xs sm:text-sm font-bold text-text-primary text-right"
          >
            الاسم الكامل
          </label>
          <div className="relative w-full">
            <input
              id="full-name"
              type="text"
              autoComplete="name"
              value={fullName}
              onChange={(e) => {
                setFullName(e.target.value);
                if (fieldErrors.fullName) {
                  setFieldErrors((prev) => ({ ...prev, fullName: '' }));
                }
              }}
              placeholder="أدخل اسمك الكامل"
              disabled={isSubmitting}
              className="w-full min-h-[69px] rounded-[16px] border border-surface bg-surface/50 pt-[17px] pr-[16px] pb-[17px] pl-[44px] text-sm text-text-primary placeholder:text-text-secondary/70 focus:outline-none focus:border-primary disabled:opacity-60"
            />
            <User className="w-4 h-4 text-text-secondary absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
          {fieldErrors.fullName && (
            <span className="text-xs font-semibold text-[#DC2626] text-right">
              {fieldErrors.fullName}
            </span>
          )}
        </div>

        <div className="w-full flex flex-col gap-2">
          <label
            htmlFor="register-email"
            className="text-xs sm:text-sm font-bold text-text-primary text-right"
          >
            البريد الإلكتروني
          </label>
          <div className="relative w-full">
            <input
              id="register-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (fieldErrors.email) {
                  setFieldErrors((prev) => ({ ...prev, email: '' }));
                }
              }}
              placeholder="name@example.com"
              disabled={isSubmitting}
              className="w-full min-h-[69px] rounded-[16px] border border-surface bg-surface/50 pt-[17px] pr-[16px] pb-[17px] pl-[44px] text-sm text-text-primary placeholder:text-text-secondary/70 focus:outline-none focus:border-primary disabled:opacity-60"
            />
            <Mail className="w-4 h-4 text-text-secondary absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
          {fieldErrors.email && (
            <span className="text-xs font-semibold text-[#DC2626] text-right">
              {fieldErrors.email}
            </span>
          )}
        </div>

        <div className="w-full flex flex-col gap-2">
          <label
            htmlFor="register-phone"
            className="text-xs sm:text-sm font-bold text-text-primary text-right"
          >
            رقم الهاتف
          </label>
          <div className="relative w-full">
            <input
              id="register-phone"
              type="tel"
              dir="ltr"
              autoComplete="tel"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                if (fieldErrors.phone) {
                  setFieldErrors((prev) => ({ ...prev, phone: '' }));
                }
              }}
              placeholder="+963912345678"
              disabled={isSubmitting}
              className="w-full min-h-[69px] rounded-[16px] border border-surface bg-surface/50 pt-[17px] pr-[16px] pb-[17px] pl-[44px] text-sm text-text-primary text-right placeholder:text-text-secondary/70 focus:outline-none focus:border-primary disabled:opacity-60"
            />
            <Phone className="w-4 h-4 text-text-secondary absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
          {fieldErrors.phone && (
            <span className="text-xs font-semibold text-[#DC2626] text-right">
              {fieldErrors.phone}
            </span>
          )}
        </div>

        <div className="w-full flex flex-col gap-2">
          <label
            htmlFor="register-password"
            className="text-xs sm:text-sm font-bold text-text-primary text-right"
          >
            كلمة المرور
          </label>
          <div className="relative w-full">
            <input
              id="register-password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="new-password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (fieldErrors.password) {
                  setFieldErrors((prev) => ({ ...prev, password: '' }));
                }
              }}
              placeholder="6 أحرف على الأقل"
              disabled={isSubmitting}
              className="w-full min-h-[69px] rounded-[16px] border border-surface bg-surface/50 pt-[17px] pr-[16px] pb-[17px] pl-[44px] text-sm text-text-primary placeholder:text-text-secondary/70 focus:outline-none focus:border-primary disabled:opacity-60"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary hover:text-primary cursor-pointer"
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

        <div className="w-full flex flex-col gap-1.5 items-start">
          <label className="inline-flex items-center gap-2 cursor-pointer select-none text-xs sm:text-sm font-medium text-text-primary">
            <input
              type="checkbox"
              checked={agreedToTerms}
              onChange={(e) => {
                setAgreedToTerms(e.target.checked);
                if (fieldErrors.terms) {
                  setFieldErrors((prev) => ({ ...prev, terms: '' }));
                }
              }}
              className="w-4 h-4 rounded border-surface accent-primary cursor-pointer"
            />
            <span>أوافق على الشروط والأحكام</span>
          </label>
          {fieldErrors.terms && (
            <span className="text-xs font-semibold text-[#DC2626] text-right">
              {fieldErrors.terms}
            </span>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full min-h-[58px] rounded-[16px] bg-primary hover:bg-secondary pt-[16px] pr-[24px] pb-[16px] pl-[24px] gap-[10px] text-white font-bold text-sm sm:text-base inline-flex items-center justify-center shadow-[0_1px_2px_rgba(0,0,0,0.05)] transition-colors disabled:opacity-60 cursor-pointer"
        >
          <span>{isSubmitting ? 'جاري إنشاء الحساب...' : 'إنشاء حساب'}</span>
          <ArrowLeft className="w-4 h-4" />
        </button>

        <p className="w-full text-center text-xs sm:text-sm font-bold text-text-primary">
          عندك حساب مسبقاً؟{' '}
          <Link
            to="/login"
            className="text-primary underline underline-offset-4 hover:text-secondary"
          >
            تسجيل دخول
          </Link>
        </p>
      </form>
    </div>
  );
}