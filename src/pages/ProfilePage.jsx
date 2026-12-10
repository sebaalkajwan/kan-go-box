import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut } from 'lucide-react';
import useAuth from '../hooks/useAuth';
import MobileBottomNav from '../components/MobileBottomNav/MobileBottomNav';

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
      className="w-full max-w-[1024px] mx-auto px-4 sm:px-6 md:px-10 pt-8 md:pt-28 pb-24 md:pb-14 font-[Cairo,sans-serif] overflow-x-clip"
    >
      <div className="flex flex-col items-center text-center gap-5 md:gap-6">
        {/* رأس الملف الشخصي: دائرة الحرف بالأعلى للموبايل وبجانب العنوان للديسكتوب */}
        <div className="flex flex-col items-center gap-2">
          <div className="flex flex-col md:flex-row items-center justify-center gap-3 flex-wrap">
            <span
              aria-hidden="true"
              className="w-[56px] h-[56px] sm:w-[64px] sm:h-[64px] rounded-full bg-[#0017B2] border-2 border-[#FDD21E] text-white font-bold text-xl inline-flex items-center justify-center shrink-0 md:order-2"
            >
              {initial}
            </span>

            <h1 className="text-[22px] sm:text-[32px] font-extrabold md:font-bold leading-[32px] sm:leading-[42px] text-[#0017B2] md:order-1">
              أهلاً {fullName}
            </h1>
          </div>

          <p className="text-xs sm:text-sm font-medium text-[#475569]">
            إليك تفاصيل حسابك وإعداداتك الشخصية
          </p>
        </div>

        {/* بطاقة معلومات الحساب */}
        <div className="w-full max-w-[448px] rounded-[18px] md:rounded-[16px] bg-white border border-[#E5EAF2] p-5 sm:p-[32px] flex flex-col gap-[14px] md:gap-[16px] shadow-[0_8px_24px_rgba(15,23,42,0.04)] text-right">
          <div className="pb-3 border-b border-[#E5EAF2] flex items-center justify-between">
            <h2 className="text-base sm:text-lg font-extrabold md:font-bold text-[#0017B2]">
              معلومات الحساب
            </h2>
            {isSubmitting && (
              <span className="text-xs font-medium text-[#64748B]">
                جاري التحديث...
              </span>
            )}
          </div>

          <div className="w-full rounded-[12px] bg-[#F4F6FA] border border-[#E5EAF2] p-[12px] flex flex-col gap-[4px]">
            <span className="text-xs font-medium text-[#64748B]">
              الاسم الكامل
            </span>
            <span className="text-sm font-bold text-[#0017B2] break-words">
              {fullName}
            </span>
          </div>

          <div className="w-full rounded-[12px] bg-[#F4F6FA] border border-[#E5EAF2] p-[12px] flex flex-col gap-[4px]">
            <span className="text-xs font-medium text-[#64748B]">
              البريد الإلكتروني
            </span>
            <span className="text-sm font-bold text-[#0017B2] break-all">
              {email}
            </span>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            disabled={isSubmitting}
            className="w-full h-[46px] md:h-[44px] mt-1 rounded-[10px] md:rounded-[8px] bg-[#0017B2] hover:bg-[#00128C] px-[20px] py-[12px] text-white font-bold text-sm inline-flex items-center justify-center gap-[8px] transition-colors disabled:opacity-60 cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>{isSubmitting ? 'جاري التنفيذ...' : 'تسجيل الخروج'}</span>
          </button>
        </div>
      </div>

      <MobileBottomNav />
    </section>
  );
}