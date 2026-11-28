import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../../constants/navLinks';
import Button from '../Button/Button';
import logo from '../../assets/logo.svg';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header
      dir="rtl"
      className="sticky top-0 z-50 w-full bg-[#FFFFFF] border-b border-gray-100 font-[Cairo]"
    >
      <div className="max-w-[1440px] mx-auto min-h-[80px] px-4 md:px-10 xl:px-[120px] py-[10px] flex items-center justify-between gap-[10px]">
        <div className="w-full max-w-[1233px] min-h-[64px] mx-auto flex items-center justify-between gap-[32px]">
          <Link
            to="/"
            className="h-[64px] flex items-center shrink-0"
            onClick={() => setMobileMenuOpen(false)}
          >
            <img
              src={logo}
              alt="Kan Go Box"
              className="w-[262px] h-[64px] object-contain"
            />
          </Link>

          <div className="hidden lg:flex flex-1 items-center justify-between h-[64px] w-[910px] gap-[32px]]">
            <nav className="flex items-center h-[40px] gap-[32px] ">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.id}
                  to={link.path}
                  end={link.path === '/'}
                  className={({ isActive }) =>
                    `h-[40px] px-[12px] xl:px-[16px] py-[8px] rounded-[9999px] inline-flex items-center justify-center text-[16px] font-bold leading-[24px] transition-colors whitespace-nowrap ${
                      isActive
                        ? 'text-[#0017B2] underline underline-offset-4 decoration-2'
                        : 'text-[#000000] hover:text-[#2A8FE7]'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>

            <div className="flex items-center h-[44px] gap-[12px]  shrink-0">
              <Button to="/login" variant="accent">
                تسجيل دخول
              </Button>
              <Button to="/register" variant="primary">
                إنشاء حساب
              </Button>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden h-[40px] px-[12px] py-[8px] rounded-[8px] text-[#0017B2] hover:bg-gray-100 inline-flex items-center justify-center"
            aria-label="فتح القائمة"
          >
            {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 px-6 py-4 space-y-3 shadow-md">
          <nav className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.id}
                to={link.path}
                end={link.path === '/'}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `px-[16px] py-[8px] rounded-[8px] font-bold text-[16px] leading-[24px] ${
                    isActive
                      ? 'bg-[#0017B2]/10 text-[#0017B2]'
                      : 'text-black hover:bg-gray-50'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="pt-3 border-t border-gray-100 flex flex-col gap-[12px]">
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
          </div>
        </div>
      )}
    </header>
  );
}