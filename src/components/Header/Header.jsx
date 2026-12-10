import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { ChevronDown, LogOut, User, X } from "lucide-react";
import { NAV_LINKS } from "../../constants/navLinks";
import useAuth from "../../hooks/useAuth";
import Button from "../Button/Button";
import logo from "../../assets/logo.svg";

export default function Header() {
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuth();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const menuRef = useRef(null);

  const displayName = user?.fullName || user?.name || "حسابي";
  const initial = displayName.trim().charAt(0).toUpperCase() || "U";

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setAccountMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = async () => {
    setAccountMenuOpen(false);
    setMobileMenuOpen(false);
    await logout();
    navigate("/login", { replace: true });
  };

  const [animateLogo, setAnimateLogo] = useState(false);
  const wasAuthenticated = useRef(isAuthenticated);

  useEffect(() => {
    if (!wasAuthenticated.current && isAuthenticated) {
      setAnimateLogo(true);

      const timer = setTimeout(() => {
        setAnimateLogo(false);
      }, 1200);

      wasAuthenticated.current = isAuthenticated;

      return () => clearTimeout(timer);
    }

    wasAuthenticated.current = isAuthenticated;
  }, [isAuthenticated]);

  return (
    <header
      dir="rtl"
      className="fixed top-0 inset-x-0 z-50 w-full bg-white border-b border-[#F1F5F9] font-sans shadow-[0_1px_2px_0_rgba(0,0,0,0.03)]"
    >
      <div className="max-w-[1440px] mx-auto min-h-[82px] md:min-h-[88px] px-1.5 sm:px-4 md:px-6 lg:px-10 xl:px-[120px] py-2 md:py-[10px] flex items-center">
        <div className="w-full max-w-[1233px] min-h-[64px] mx-auto flex items-center justify-between gap-2 xl:gap-[16px]">
          {/* اللوغو في أقصى اليمين وبحجم كبير على الموبايل والديسكتوب */}
          <Link
            to="/"
            className="relative z-10 h-[64px] flex items-center justify-start shrink-0 overflow-visible"
            onClick={() => {
              setMobileMenuOpen(false);
              setAccountMenuOpen(false);
            }}
          >
            <img
              src={logo}
              alt="Kan Go Box"
              className={`w-[200px] sm:w-[225px] md:w-[180px] lg:w-[200px] h-[56px] sm:h-[60px] md:h-[58px] object-contain object-right scale-[2.2] sm:scale-[2.4] md:scale-[1.75] lg:scale-[1.9] origin-right pointer-events-none select-none ${
                animateLogo ? "logo-login-animation" : ""
              }`}
            />
          </Link>

          {/* روابط الديسكتوب */}
          <nav
            className="
              relative z-20
              hidden md:flex items-center
              h-[40px]
              gap-1 lg:gap-2 xl:gap-3
            "
          >
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.id}
                to={link.path}
                end={link.path === "/"}
                className={({ isActive }) =>
                  `h-[40px] px-[8px] lg:px-[10px] xl:px-[14px] py-[8px] rounded-[9999px] inline-flex items-center justify-center text-[14px] lg:text-[16px] font-bold leading-[24px] transition-colors whitespace-nowrap ${
                    isActive
                      ? "text-primary underline underline-offset-4 decoration-2"
                      : "text-text-primary hover:text-secondary"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* حساب المستخدم في الديسكتوب */}
          {isAuthenticated ? (
            <div ref={menuRef} className="hidden md:block relative z-20 shrink-0">
              <button
                type="button"
                onClick={() => setAccountMenuOpen((prev) => !prev)}
                className="inline-flex items-center gap-2.5 h-[44px] ps-1.5 pe-3 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] hover:bg-surface/60 transition-colors cursor-pointer"
                aria-expanded={accountMenuOpen}
                aria-haspopup="menu"
              >
                <span className="w-[34px] h-[34px] rounded-full bg-[#0017B2] border-2 border-[#FDD21E] text-white text-sm font-bold inline-flex items-center justify-center shrink-0">
                  {initial}
                </span>
                <span className="text-sm font-bold text-[#0017B2] max-w-[140px] truncate">
                  {displayName}
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-[#0017B2] transition-transform duration-200 ${
                    accountMenuOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {accountMenuOpen && (
                <div
                  role="menu"
                  className="w-[208px] rounded-[16px] bg-white border border-[#F3F4F6] py-[8px] shadow-lg absolute left-0 mt-2 flex flex-col z-50"
                >
                  <Link
                    to="/profile"
                    role="menuitem"
                    onClick={() => setAccountMenuOpen(false)}
                    className="px-4 py-2.5 text-[14px] font-medium text-[#0017B2] hover:bg-surface/40 inline-flex items-center justify-between"
                  >
                    <span>الملف الشخصي</span>
                    <User className="w-4 h-4" />
                  </Link>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={handleLogout}
                    className="w-full px-4 py-2.5 text-[14px] font-medium text-[#E5484D] hover:bg-[#FEF2F2] inline-flex items-center justify-between cursor-pointer"
                  >
                    <span>تسجيل الخروج</span>
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="hidden md:flex items-center h-[44px] gap-[8px] lg:gap-[12px] relative z-20 shrink-0">
              <Button to="/login" variant="accent">
                تسجيل دخول
              </Button>
              <Button to="/register" variant="primary">
                إنشاء حساب
              </Button>
            </div>
          )}

          {/* جهة اليسار في الموبايل: أيقونة البروفايل عند تسجيل الدخول، أو أزرار الدخول/إنشاء الحساب عند الخروج */}
          {isAuthenticated ? (
            <Link
              to="/profile"
              onClick={() => setMobileMenuOpen(false)}
              className="relative z-20 md:hidden w-[44px] h-[44px] inline-flex items-center justify-center text-[#06188E] hover:opacity-80 active:scale-95 transition touch-manipulation shrink-0"
              aria-label="الملف الشخصي"
            >
              <User className="w-[30px] h-[30px] pointer-events-none" strokeWidth={2.1} />
            </Link>
          ) : (
            <div className="relative z-20 flex md:hidden items-center gap-2 shrink-0">
              <Link
                to="/login"
                className="h-[34px] px-3 rounded-[8px] bg-[#FDD21E] hover:bg-[#F5C900] text-white text-[11px] font-bold inline-flex items-center justify-center whitespace-nowrap transition-colors"
              >
                تسجيل دخول
              </Link>
              <Link
                to="/register"
                className="h-[34px] px-3 rounded-[8px] bg-[#06188E] hover:bg-[#041270] text-white text-[11px] font-bold inline-flex items-center justify-center whitespace-nowrap transition-colors"
              >
                إنشاء حساب
              </Link>
            </div>
          )}
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-surface px-4 py-4 space-y-3 shadow-md max-h-[calc(100vh-74px)] overflow-y-auto">
          <div className="flex items-center justify-between">
            <span className="text-sm font-bold text-[#06188E]">القائمة</span>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="p-1 text-gray-500"
              aria-label="إغلاق القائمة"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.id}
                to={link.path}
                end={link.path === "/"}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `px-[16px] py-[8px] rounded-[8px] font-bold text-[16px] leading-[24px] ${
                    isActive
                      ? "bg-primary/10 text-primary"
                      : "text-text-primary hover:bg-surface/40"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="pt-3 border-t border-surface flex flex-col gap-[12px]">
            {isAuthenticated ? (
              <>
                <Link
                  to="/profile"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full h-[44px] rounded-[12px] bg-[#0017B2]/10 text-[#0017B2] font-bold text-sm inline-flex items-center justify-center gap-2"
                >
                  <span className="w-6 h-6 rounded-full bg-[#0017B2] border border-[#FDD21E] text-white text-xs inline-flex items-center justify-center">
                    {initial}
                  </span>
                  <span>الملف الشخصي ({displayName})</span>
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full h-[44px] rounded-[12px] bg-[#FEF2F2] text-[#E5484D] font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                  <span>تسجيل الخروج</span>
                </button>
              </>
            ) : (
              <>
                <Button
                  to="/login"
                  variant="accent"
                  className="w-full"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  تسجيل دخول
                </Button>
                <Button
                  to="/register"
                  variant="primary"
                  className="w-full"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  إنشاء حساب
                </Button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}