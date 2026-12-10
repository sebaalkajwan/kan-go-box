import { NavLink } from "react-router-dom";
import { Home, LayoutGrid, CalendarDays, Package, ClipboardList } from "lucide-react";

const NAV_ITEMS = [
  {
    key: "home",
    label: "الرئيسية",
    to: "/",
    icon: Home,
    end: true,
  },
  {
    key: "services",
    label: "خدماتنا",
    to:'/our-services',
    icon: LayoutGrid,
  },
  {
    key: "bookings",
    label: "حجوزاتي",
    to:'/booking',
    icon: CalendarDays,
  },
  {
    key: "boxes",
    label: "صناديقي",
    to:'/my-boxes',
    icon: Package,
  },
  {
    key: "tracking",
    label: "حالة الطلب",
    to: '/order-tracking',
    icon: ClipboardList,
  },
];

export default function MobileBottomNav() {
  return (
    <nav
      dir="rtl"
      aria-label="التنقل السفلي للموبايل"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-[#E2E8F0] shadow-[0_-4px_16px_rgba(15,32,66,0.06)]"
    >
      <div className="grid grid-cols-5 items-center h-[64px] px-1">
        {NAV_ITEMS.map(({ key, label, to, icon: Icon, end }) => (
          <NavLink
            key={key}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center gap-1 py-1 rounded-lg transition-colors min-w-0 ${
                isActive
                  ? "text-[#0017B2] font-extrabold"
                  : "text-[#64748B] font-semibold hover:text-[#0F2042]"
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon
                  size={20}
                  strokeWidth={isActive ? 2.4 : 1.9}
                  className="shrink-0"
                />
                <span className="text-[10px] leading-tight truncate max-w-full">
                  {label}
                </span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}