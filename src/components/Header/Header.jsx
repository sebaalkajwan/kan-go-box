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
      className="fixed top-0 inset-x-0 z-50 w-full bg-white border-b border-surface font-sans shadow-[0_1px_2px_0_rgba(0,0,0,0.04)]"
    >
      <div className="max-w-[1440px] mx-auto min-h-[64px] md:min-h-[80px] px-4 md:px-8 lg:px-10 xl:px-[120px] py-3 md:py-[10px] flex items-center">
        <div className="w-full max-w-[1233px] min-h-[40px] md:min-h-[64px] mx-auto flex items-center justify-between gap-[12px] xl:gap-[16px]">
          <Link
            to="/"
            className="h-[50px] md:h-[64px] flex items-center shrink-0"
            onClick={() => setMobileMenuOpen(false)}
          >
            <img
              src={logo}
              alt="Kan Go Box"
              className="w-[131px] h-[50px] md:w-[180px] lg:w-[200px] xl:w-[262px] md:h-[64px] object-contain"
            />
          </Link>

          <nav className="hidden md:flex items-center h-[40px] gap-[8px] lg:gap-[12px] xl:gap-[24px] me-auto">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.id}
                to={link.path}
                end={link.path === '/'}
                className={({ isActive }) =>
                  `h-[40px] px-[8px] lg:px-[10px] xl:px-[14px] py-[8px] rounded-[9999px] inline-flex items-center justify-center text-[14px] lg:text-[16px] font-bold leading-[24px] transition-colors whitespace-nowrap ${
                    isActive
                      ? 'text-primary underline underline-offset-4 decoration-2'
                      : 'text-text-primary hover:text-secondary'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden md:flex items-center h-[44px] gap-[8px] lg:gap-[12px] shrink-0">
            <Button to="/login" variant="accent">
              تسجيل دخول
            </Button>
            <Button to="/register" variant="primary">
              إنشاء حساب
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden w-[40px] h-[40px] rounded-[12px] bg-surface border border-[#E2E6F0] text-primary hover:bg-surface/80 inline-flex items-center justify-center shrink-0"
            aria-label="فتح القائمة"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-surface px-4 py-4 space-y-3 shadow-md max-h-[calc(100vh-74px)] overflow-y-auto">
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
                      ? 'bg-primary/10 text-primary'
                      : 'text-text-primary hover:bg-surface/40'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="pt-3 border-t border-surface flex flex-col gap-[12px]">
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