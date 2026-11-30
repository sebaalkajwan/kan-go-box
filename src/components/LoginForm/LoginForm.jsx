import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Eye, EyeOff, ArrowLeft } from 'lucide-react';

export default function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <div className="w-full max-w-[512px] mx-auto rounded-[24px] bg-white p-6 sm:p-[40px] flex flex-col gap-[24px] shadow-[0_12px_36px_rgba(15,23,42,0.06)] font-sans">
      <h1 className="text-xl sm:text-[24px] font-bold text-text-primary text-right leading-snug">
        ادخل على حسابك وكمل حجزك معنا.
      </h1>

      <form onSubmit={handleSubmit} className="w-full flex flex-col gap-[24px]">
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
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="example@gmail.com"
              className="w-full h-[46px] rounded-[12px] border border-surface bg-white pr-4 pl-11 text-sm text-text-primary placeholder:text-text-secondary/60 focus:outline-none focus:border-primary"
            />
            <Mail className="w-4 h-4 text-text-primary absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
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
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="secretPassword123"
              className="w-full h-[46px] rounded-[12px] border border-surface bg-white pr-4 pl-11 text-sm text-text-primary placeholder:text-text-secondary/60 focus:outline-none focus:border-primary"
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

        <button
          type="submit"
          className="w-full h-[52px] rounded-[16px] bg-primary pt-[14px] pr-[24px] pb-[14px] pl-[24px] gap-[10.01px] text-white font-bold text-sm sm:text-base inline-flex items-center justify-center transition-opacity hover:opacity-95 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>تسجيل دخول</span>
        </button>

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