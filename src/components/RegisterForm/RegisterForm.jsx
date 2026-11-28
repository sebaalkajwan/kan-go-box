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
    <div className="w-full max-w-[540px] min-h-[698px] mx-auto rounded-[24px] border border-[#F3F4F6] bg-[#FFFFFF] py-[44px] px-6 sm:px-[40px] flex flex-col justify-between gap-6 shadow-[0_12px_36px_rgba(15,23,42,0.06)] font-[Cairo]">
      <h1 className="text-xl sm:text-[24px] font-bold text-[#000000] text-right leading-snug">
        أنشئ حساباً جديداً وابدأ حجزك معنا.
      </h1>

      <form
        onSubmit={handleSubmit}
        className="w-full flex-1 flex flex-col justify-between gap-5 pt-2"
      >
        <div className="w-full flex flex-col gap-2">
          <label
            htmlFor="full-name"
            className="text-xs sm:text-sm font-bold text-[#000000] text-right"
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
              className="w-full min-h-[69px] rounded-[16px] border border-[#D5D9DF] bg-[#F3F4F6] pt-[17px] pr-[16px] pb-[17px] pl-[44px] text-sm text-[#000000] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#0017B2]"
            />
            <User className="w-4 h-4 text-[#6B7280] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        <div className="w-full flex flex-col gap-2">
          <label
            htmlFor="register-email"
            className="text-xs sm:text-sm font-bold text-[#000000] text-right"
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
              className="w-full min-h-[69px] rounded-[16px] border border-[#D5D9DF] bg-[#F3F4F6] pt-[17px] pr-[16px] pb-[17px] pl-[44px] text-sm text-[#000000] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#0017B2]"
            />
            <Mail className="w-4 h-4 text-[#6B7280] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        <div className="w-full flex flex-col gap-2">
          <label
            htmlFor="register-password"
            className="text-xs sm:text-sm font-bold text-[#000000] text-right"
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
              className="w-full min-h-[69px] rounded-[16px] border border-[#D5D9DF] bg-[#F3F4F6] pt-[17px] pr-[16px] pb-[17px] pl-[44px] text-sm text-[#000000] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#0017B2]"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6B7280] hover:text-[#0017B2] cursor-pointer"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <div className="w-full flex items-center justify-start">
          <label className="inline-flex items-center gap-2 cursor-pointer select-none text-xs sm:text-sm font-medium text-[#111827]">
            <input
              type="checkbox"
              checked={agreedToTerms}
              onChange={(e) => setAgreedToTerms(e.target.checked)}
              className="w-4 h-4 rounded border-[#D5D9DF] accent-[#0017B2] cursor-pointer"
            />
            <span>أوافق على الشروط والأحكام</span>
          </label>
        </div>

        <button
          type="submit"
          className="w-full min-h-[58px] rounded-[16px] bg-[#0017B2] hover:bg-[#2A8FE7] pt-[16px] pr-[24px] pb-[16px] pl-[24px] gap-[10px] text-[#FFFFFF] font-bold text-sm sm:text-base inline-flex items-center justify-center shadow-[0_1px_2px_rgba(0,0,0,0.05)] transition-colors cursor-pointer"
        >
          <span>إنشاء حساب</span>
          <ArrowLeft className="w-4 h-4" />
        </button>

        <p className="w-full text-center text-xs sm:text-sm font-bold text-[#000000]">
          عندك حساب مسبقاً؟{' '}
          <Link
            to="/login"
            className="text-[#0017B2] underline underline-offset-4 hover:text-[#2A8FE7]"
          >
            تسجيل دخول
          </Link>
        </p>
      </form>
    </div>
  );
}