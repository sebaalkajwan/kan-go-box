import { Link } from 'react-router-dom';
import {
  Check,
  Lock,
  Heart,
  ChevronLeft,
  Phone,
  Mail,
  MapPin,
} from 'lucide-react';
import {
  FaWhatsapp,
  FaLinkedinIn,
  FaInstagram,
  FaXTwitter,
} from 'react-icons/fa6';
import logo from '../../assets/logo.svg';

const BADGES = [
  { id: 'sanitized', label: 'صناديق معقمة 100%', Icon: Check },
  { id: 'smart-lock', label: 'إقفال وتتبع ذكي', Icon: Lock },
  { id: 'eco', label: 'صديقة للبيئة', Icon: Heart },
];

const QUICK_LINKS = [
  { id: 'home', label: 'الرئيسية', to: '/' },
  { id: 'services', label: 'خدماتنا', to: '/#services' },
  { id: 'booking', label: 'الحجوزات', to: '/booking' },
  { id: 'my-boxes', label: 'صناديقي', to: '/my-boxes' },
  { id: 'tracking', label: 'حالة الطلب', to: '/tracking' },
];

const MOBILE_QUICK_LINKS = [
  { id: 'home', label: 'الرئيسية', to: '/' },
  { id: 'services-1', label: 'الخدمات', to: '/#services' },
  { id: 'services-2', label: 'خدماتنا', to: '/#services' },
  { id: 'booking', label: 'الحاسبة والحجز', to: '/booking' },
  { id: 'my-boxes', label: 'صناديقي', to: '/my-boxes' },
  { id: 'about', label: 'من نحن', to: '/#about' },
];

const FOOTER_SERVICES = [
  { id: 1, label: 'تأجير الصناديق المتينة', to: '/#services' },
  { id: 2, label: 'نقل المنازل والمكاتب', to: '/#services' },
  { id: 3, label: 'تغليف وحماية الأدوات', to: '/#services' },
  { id: 4, label: 'فك وتركيب الأثاث', to: '/#services' },
  { id: 5, label: 'التخزين المؤقت الآمن', to: '/#services' },
  { id: 6, label: 'عقود الشركات والجمعيات', to: '/#services' },
];

const CONTACT_ITEMS = [
  {
    id: 'phone',
    value: '+03010233',
    desktopValue: '+03010233 / 92000XXXX',
    href: 'tel:920000000',
    dir: 'ltr',
    Icon: Phone,
  },
  {
    id: 'address',
    value: '10031 Biowan, Address',
    desktopValue: '10031 Biowan, Address - المركز اللوجستي الذكي',
    href: null,
    dir: 'ltr',
    Icon: MapPin,
  },
  {
    id: 'email',
    value: 'info@kangobox.com',
    desktopValue: 'info@kangobox.com',
    href: 'mailto:info@kangobox.com',
    dir: 'ltr',
    Icon: Mail,
  },
];

const SOCIAL_LINKS = [
  { id: 'whatsapp', label: 'WhatsApp', href: '#', Icon: FaWhatsapp },
  { id: 'linkedin', label: 'LinkedIn', href: '#', Icon: FaLinkedinIn },
  { id: 'instagram', label: 'Instagram', href: '#', Icon: FaInstagram },
  { id: 'x', label: 'X', href: '#', Icon: FaXTwitter },
];

const LEGAL_LINKS = [
  { id: 'privacy', label: 'سياسة الخصوصية', to: '/privacy-policy' },
  { id: 'terms', label: 'الشروط والأحكام', to: '/terms' },
  { id: 'rental-policy', label: 'سياسة التأجير والإرجاع', to: '/rental-policy' },
];

function ColumnTitle({ title }) {
  return (
    <div className="flex items-center gap-2 mb-4">
      <span
        aria-hidden="true"
        className="w-[3px] h-4 rounded-full bg-accent shrink-0"
      />
      <h3 className="text-white text-[14px] font-bold">{title}</h3>
    </div>
  );
}

export default function Footer() {
  return (
    <footer
      dir="rtl"
      className="w-full bg-[#131B2E] md:bg-text-primary text-white py-8 px-4 md:px-0 md:pt-12 md:pb-6 font-sans"
    >
      <div className="app-container max-w-[1343px] flex flex-col gap-6 md:gap-10">
        {/* تصميم الموبايل مطابق لـ Figma */}
        <div className="flex flex-col gap-6 md:hidden">
          <div className="flex flex-col items-start gap-4">
            <Link
              to="/"
              className="inline-flex items-center py-2 overflow-visible"
            >
              <img
                src={logo}
                alt="Kan Go Box"
                className="w-[185px] h-[58px] object-contain object-right scale-[1.55] origin-right"
              />
            </Link>

            <h2 className="text-white text-[15px] font-bold">
              أمان شحنتك ووقتك مسؤوليتنا
            </h2>

            <p className="text-surface/75 text-[12px] leading-[20px]">
              المنظومة الأولى المتخصصة في تأجير الصناديق البلاستيكية الذكية
              للإيجار وخدمات النقل الحديثة الصديقة للبيئة.
            </p>
          </div>

          <hr className="border-white/10" />

          <div className="grid grid-cols-2 gap-4 items-start">
            {/* روابط سريعة */}
            <div>
              <h3 className="text-accent text-[14px] font-bold mb-3">
                روابط سريعة
              </h3>
              <ul className="flex flex-col gap-2.5 text-[12px] text-surface/85">
                {MOBILE_QUICK_LINKS.map((item) => (
                  <li key={item.id}>
                    <Link
                      to={item.to}
                      className="hover:text-accent transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* تواصل معنا */}
            <div>
              <h3 className="text-accent text-[14px] font-bold mb-3">
                تواصل معنا
              </h3>
              <div className="flex flex-col gap-3">
                {CONTACT_ITEMS.map(({ id, value, href, dir: itemDir, Icon }) => {
                  const content = (
                    <div className="flex items-center gap-2 text-[11px] text-surface/85">
                      <Icon className="w-3.5 h-3.5 text-accent shrink-0" />
                      <span dir={itemDir} className="truncate">
                        {value}
                      </span>
                    </div>
                  );

                  return href ? (
                    <a key={id} href={href}>
                      {content}
                    </a>
                  ) : (
                    <div key={id}>{content}</div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* تصميم الديسكتوب */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* العمود الأيمن: الشعار، النبذة، والشارات */}
          <div className="lg:col-span-4 flex flex-col items-start text-right gap-4">
            <Link
              to="/"
              className="inline-flex items-center bg-white rounded-[10px] px-4 py-2 overflow-visible"
            >
              <img
                src={logo}
                alt="Kan Go Box"
                className="w-[185px] lg:w-[205px] h-[60px] lg:h-[64px] object-contain object-right md:scale-[1.45] lg:scale-[1.55] origin-right"
              />
            </Link>

            <div className="inline-flex items-center gap-1.5 text-accent text-[15px] font-bold pt-2">
              <span className="w-4 h-4 rounded-full bg-accent text-text-primary inline-flex items-center justify-center shrink-0">
                <Check className="w-3 h-3 stroke-[3]" />
              </span>
              <span>أمان شحنتك ووقتك مسؤوليتنا</span>
            </div>

            <p className="text-surface/80 text-[12px] leading-[22px] max-w-[360px]">
              المنظومة الأولى المتخصصة في تقديم الصناديق البلاستيكية الذكية
              للإيجار وخدمات النقل الحديثة الصديقة للبيئة، لتجربة نقل سهلة
              وموثوقة خالية من المتاعب.
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              {BADGES.map(({ id, label, Icon }) => (
                <span
                  key={id}
                  className="inline-flex items-center gap-[6px] rounded-[8px] bg-[#0E1B48] border border-white/10 px-[12px] py-[6px] text-[11px] font-bold text-white"
                >
                  <Icon className="w-3.5 h-3.5 text-accent shrink-0" />
                  <span>{label}</span>
                </span>
              ))}
            </div>
          </div>

          {/* روابط سريعة */}
          <div className="lg:col-span-2">
            <ColumnTitle title="روابط سريعة" />
            <ul className="flex flex-col gap-2.5 text-[12px] text-surface/80">
              {QUICK_LINKS.map((item) => (
                <li key={item.id}>
                  <Link
                    to={item.to}
                    className="inline-flex items-center gap-1.5 hover:text-accent transition-colors"
                  >
                    <ChevronLeft className="w-3.5 h-3.5 text-accent/80 shrink-0" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* خدماتنا */}
          <div className="lg:col-span-3">
            <ColumnTitle title="خدماتنا" />
            <ul className="flex flex-col gap-2.5 text-[12px] text-surface/80">
              {FOOTER_SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    to={service.to}
                    className="inline-flex items-center gap-1.5 hover:text-accent transition-colors"
                  >
                    <ChevronLeft className="w-3.5 h-3.5 text-accent/80 shrink-0" />
                    <span>{service.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* تواصل معنا والنشرة البريدية */}
          <div className="lg:col-span-3 min-w-0">
            <ColumnTitle title="تواصل معنا والنشرة البريدية" />
            <div className="flex flex-col gap-3">
              {CONTACT_ITEMS.map(({ id, desktopValue, href, Icon }) => {
                const content = (
                  <div className="flex items-start gap-3 group">
                    <span className="w-[36px] h-[36px] rounded-[8px] bg-white/5 border border-white/10 inline-flex items-center justify-center text-accent shrink-0">
                      <Icon className="w-4 h-4" />
                    </span>
                    <span
                      dir="ltr"
                      className="min-w-0 flex-1 text-[12px] leading-[20px] text-surface/85 group-hover:text-accent transition-colors text-right break-words"
                    >
                      {desktopValue}
                    </span>
                  </div>
                );

                return href ? (
                  <a key={id} href={href} className="block">
                    {content}
                  </a>
                ) : (
                  <div key={id}>{content}</div>
                );
              })}

              <p className="text-[11px] text-surface/75 pt-1 leading-[20px] text-right">
                اشترك لمعرفة أحدث العروض والخدمات المتوفرة:
              </p>
            </div>
          </div>
        </div>

        {/* الشريط السفلي للديسكتوب */}
        <div className="hidden md:flex border-t border-white/10 pt-5 flex-row items-center justify-between gap-4 text-[11px] text-surface/75">
          <p className="text-right">
            2026 © <span className="font-bold text-white">Kan Go Box</span>.
            جميع الحقوق محفوظة لشركة حلول الصناديق الذكية.
          </p>

          <div className="flex items-center gap-2.5">
            {SOCIAL_LINKS.map(({ id, label, href, Icon }) => (
              <a
                key={id}
                href={href}
                aria-label={label}
                className="w-[32px] h-[32px] rounded-full bg-black border border-white/10 text-white hover:border-accent hover:text-accent inline-flex items-center justify-center transition-colors"
              >
                <Icon className="w-3.5 h-3.5" />
              </a>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {LEGAL_LINKS.map((link, index) => (
              <span key={link.id} className="inline-flex items-center gap-2">
                <Link
                  to={link.to}
                  className="hover:text-accent transition-colors"
                >
                  {link.label}
                </Link>
                {index < LEGAL_LINKS.length - 1 && (
                  <span aria-hidden="true" className="text-white/30">
                    ·
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}