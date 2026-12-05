import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut } from 'lucide-react';
import useAuth from '../hooks/useAuth';

export default function ProfilePage() {
  const navigate = useNavigate();
  const {
    user,
    isAuthenticated,
    isSubmitting,
    fetchCurrentUser,
    logout,
  } = useAuth();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login', { replace: true });
      return;
    }

    fetchCurrentUser().catch((err) => {
      if (err?.response?.status === 401) {
        navigate('/login', { replace: true });
      }
    });
  }, [isAuthenticated, fetchCurrentUser, navigate]);

  const fullName = user?.fullName || user?.name || 'مستخدم Kan Go Box';
  const email = user?.email || '—';
  const initial = fullName.trim().charAt(0).toUpperCase() || 'U';

  const handleLogout = async () => {
    await logout();
    navigate('/login', { replace: true });
  };

  return (
    <section
      dir="rtl"
      className="w-full max-w-[1024px] mx-auto px-4 sm:px-6 md:px-10 pt-24 md:pt-28 pb-14 font-[Cairo,sans-serif]"
    >
      <div className="flex flex-col items-center text-center gap-6">
        <div className="flex flex-col items-center gap-2">
          <div className="flex items-center justify-center gap-3 flex-wrap">
            <h1 className="text-[26px] sm:text-[32px] font-bold leading-[42px] text-[#0017B2]">
              أهلاً {fullName}
            </h1>
            <span
              aria-hidden="true"
              className="w-[48px] h-[48px] sm:w-[64px] sm:h-[64px] rounded-full bg-[#0017B2] border-2 border-[#FDD21E] text-white font-bold text-lg sm:text-xl inline-flex items-center justify-center shrink-0"
            >
              {initial}
            </span>
          </div>
          <p className="text-xs sm:text-sm font-medium text-[#475569]">
            إليك تفاصيل حسابك وإعداداتك الشخصية
          </p>
        </div>

        <div className="w-full max-w-[448px] rounded-[16px] bg-white border border-[#E5EAF2] p-5 sm:p-[32px] flex flex-col gap-[16px] shadow-[0_8px_24px_rgba(15,23,42,0.04)] text-right">
          <div className="pb-3 border-b border-[#E5EAF2] flex items-center justify-between">
            <h2 className="text-base sm:text-lg font-bold text-[#0017B2]">
              معلومات الحساب
            </h2>
            {isSubmitting && (
              <span className="text-xs font-medium text-[#64748B]">
                جاري التحديث...
              </span>
            )}
          </div>

          <div className="w-full rounded-[12px] bg-[#F4F6FA] border border-[#E5EAF2] p-[12px] flex flex-col gap-[4px]">
            <span className="text-xs font-medium text-[#64748B]">الاسم الكامل</span>
            <span className="text-sm font-bold text-[#0017B2] break-words">
              {fullName}
            </span>
          </div>

          <div className="w-full rounded-[12px] bg-[#F4F6FA] border border-[#E5EAF2] p-[12px] flex flex-col gap-[4px]">
            <span className="text-xs font-medium text-[#64748B]">البريد الإلكتروني</span>
            <span className="text-sm font-bold text-[#0017B2] break-all">
              {email}
            </span>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            disabled={isSubmitting}
            className="w-full h-[44px] mt-1 rounded-[8px] bg-[#0017B2] px-[20px] py-[12px] text-white font-bold text-sm inline-flex items-center justify-center gap-[8px] transition-opacity hover:opacity-95 disabled:opacity-60 cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>{isSubmitting ? 'جاري التنفيذ...' : 'تسجيل الخروج'}</span>
          </button>
        </div>
      </div>
    </section>
  );
}