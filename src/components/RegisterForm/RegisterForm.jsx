import { useState } from 'react';
import { Link } from 'react-router-dom';
import { User, Mail, Eye, EyeOff, ArrowLeft } from 'lucide-react';

export default function RegisterForm() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <div className="w-full max-w-[540px] min-h-[698px] mx-auto rounded-[24px] border border-surface bg-white py-[44px] px-6 sm:px-[40px] flex flex-col justify-between gap-6 shadow-[0_12px_36px_rgba(15,23,42,0.06)] font-sans">
      <h1 className="text-xl sm:text-[24px] font-bold text-text-primary text-right leading-snug">
        أنشئ حساباً جديداً وابدأ حجزك معنا.
      </h1>

      <form
        onSubmit={handleSubmit}
        className="w-full flex-1 flex flex-col justify-between gap-5 pt-2"
      >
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
              onChange={(e) => setFullName(e.target.value)}
              placeholder="أدخل اسمك الكامل"
              className="w-full min-h-[69px] rounded-[16px] border border-surface bg-surface/50 pt-[17px] pr-[16px] pb-[17px] pl-[44px] text-sm text-text-primary placeholder:text-text-secondary/70 focus:outline-none focus:border-primary"
            />
            <User className="w-4 h-4 text-text-secondary absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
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
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              className="w-full min-h-[69px] rounded-[16px] border border-surface bg-surface/50 pt-[17px] pr-[16px] pb-[17px] pl-[44px] text-sm text-text-primary placeholder:text-text-secondary/70 focus:outline-none focus:border-primary"
            />
            <Mail className="w-4 h-4 text-text-secondary absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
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
              onChange={(e) => setPassword(e.target.value)}
              placeholder="6 أحرف على الأقل"
              className="w-full min-h-[69px] rounded-[16px] border border-surface bg-surface/50 pt-[17px] pr-[16px] pb-[17px] pl-[44px] text-sm text-text-primary placeholder:text-text-secondary/70 focus:outline-none focus:border-primary"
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
        </div>

        <div className="w-full flex items-center justify-start">
          <label className="inline-flex items-center gap-2 cursor-pointer select-none text-xs sm:text-sm font-medium text-text-primary">
            <input
              type="checkbox"
              checked={agreedToTerms}
              onChange={(e) => setAgreedToTerms(e.target.checked)}
              className="w-4 h-4 rounded border-surface accent-primary cursor-pointer"
            />
            <span>أوافق على الشروط والأحكام</span>
          </label>
        </div>

        <button
          type="submit"
          className="w-full min-h-[58px] rounded-[16px] bg-primary hover:bg-secondary pt-[16px] pr-[24px] pb-[16px] pl-[24px] gap-[10px] text-white font-bold text-sm sm:text-base inline-flex items-center justify-center shadow-[0_1px_2px_rgba(0,0,0,0.05)] transition-colors cursor-pointer"
        >
          <span>إنشاء حساب</span>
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