import { Link } from 'react-router-dom';
import {
  Recycle,
  QrCode,
  ShieldCheck,
  Archive,
  Droplets,
  Gauge,
} from 'lucide-react';
import heroImage from '../../assets/hero.png';
import Button from '../Button/Button';
import Card from '../Card/Card';

const HIGHLIGHTS = [
  { id: 'eco', label: '100% بدون كرتون مهدر', Icon: Recycle },
  { id: 'qr', label: 'تتبع مباشر لكل صندوق', Icon: QrCode },
  { id: 'insurance', label: 'تأمين شامل على الشحنات', Icon: ShieldCheck },
];

export default function HeroSection() {
  return (
    <section
      dir="rtl"
      className="w-full min-h-[560px] bg-[#f4f6fa] pt-6 pb-8 lg:py-[40px] flex flex-col justify-center gap-6 lg:gap-[48px] font-sans overflow-x-clip"
    >
      <div className="app-container w-full max-w-[1233px] mx-auto px-4 lg:px-6 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-[32px] xl:gap-[40px] items-center">
        {/* العمود الأيمن: العنوان في سطرين، الوصف، الأزرار، والمزايا */}
        <div className="lg:col-span-7 min-w-0 w-full max-w-[683.33px] mx-auto lg:mx-0 lg:min-h-[434px] flex flex-col justify-center gap-4 lg:gap-5 text-right">
          <h1 className="pb-1 lg:pb-[16px] text-[28px] sm:text-3xl lg:text-[36px] xl:text-[40px] font-bold text-primary leading-[1.25] lg:leading-[1.22]">
            أمان شحنتك ووقتك
            <br />
            مسؤوليتنا الكاملة.
          </h1>

          <p className="text-[13px] sm:text-[15px] text-text-secondary lg:text-text-primary leading-[1.8] lg:leading-[1.85] max-w-[640px]">
            ودّع فوضى الكرتون المهدر وتلف المقتنيات. نوفّر لك صناديق بلاستيكية
            معقمة، فائقة المتانة، بنظام تتبع QR ذكي مع فريق نقل وتركيب معتمد
            يضمن وصول كل قطعة بأمان تام.
          </p>

          <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-[12px] pt-1">
            <Button
              to="/booking"
              variant="accent"
              className="w-full sm:w-[138px] h-[44px]"
            >
              احجز الآن
            </Button>
            <Button
              to="/"
              variant="primary"
              className="w-full sm:w-[138px] h-[44px]"
            >
              تعرف علينا
            </Button>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 sm:gap-x-6 gap-y-2 pt-1 lg:pt-2 text-[12px] sm:text-[13px] font-bold text-primary lg:text-text-primary">
            {HIGHLIGHTS.map(({ id, label, Icon }) => (
              <div key={id} className="inline-flex items-center gap-1.5 lg:gap-[4px]">
                <Icon className="w-4 h-4 text-primary shrink-0" />
                <span className="whitespace-nowrap">{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* العمود الأيسر: البطاقة البيضاء والبطاقة العائمة 99.8% */}
        <div className="lg:col-span-5 min-w-0 w-full relative pb-2 sm:pb-8 flex flex-col items-center">
          <Card className="w-full max-w-[466.67px] sm:h-[466.67px] mx-auto p-3 sm:p-[16px] flex flex-col justify-between shadow-[0_10px_30px_rgba(0,23,178,0.06)]">
            <img
              src={heroImage}
              alt="فريق Kan Go Box مع صناديق التخزين الذكية"
              className="w-full max-w-[434.67px] h-[200px] sm:h-[256px] mx-auto rounded-[8px] object-cover shadow-[0_1px_2px_rgba(0,0,0,0.05)]"
            />

            <div className="mt-3 sm:mt-0 sm:mb-[48px] w-full max-w-[434px] mx-auto min-h-[50px] rounded-[8px] bg-surface p-2 flex items-center justify-between gap-2 sm:gap-[4px] font-sans">
              <div className="inline-flex items-center gap-1.5 min-w-0">
                <Archive className="w-4 h-4 text-primary shrink-0" />
                <div className="text-right leading-[18px] min-w-0">
                  <div className="text-[11px] font-bold text-text-secondary truncate">
                    الحمولة القصوى
                  </div>
                  <div className="text-[12px] sm:text-[14px] font-bold text-primary truncate">
                    50 كجم للصندوق
                  </div>
                </div>
              </div>

              <div className="inline-flex items-center gap-1.5 min-w-0">
                <Droplets className="w-4 h-4 text-primary shrink-0" />
                <div className="text-right leading-[18px] min-w-0">
                  <div className="text-[11px] font-bold text-text-secondary truncate">
                    التعقيم الطبي
                  </div>
                  <div className="text-[12px] sm:text-[14px] font-bold text-primary truncate">
                    100% قبل التسليم
                  </div>
                </div>
              </div>
            </div>
          </Card>

          <Link
            to="/tracking"
            className="w-full sm:w-fit max-w-full min-h-[76px] sm:min-h-[80px] p-3.5 sm:p-[16px] gap-3 sm:gap-[16px] rounded-[12px] bg-white flex items-center justify-between sm:justify-start border border-surface shadow-[0_8px_10px_-6px_rgba(0,0,0,0.1),0_20px_25px_-5px_rgba(0,0,0,0.1)] mx-auto mt-3 sm:mt-0 sm:absolute sm:bottom-2 sm:right-2 lg:-right-2 transition-transform hover:-translate-y-0.5"
          >
            <div className="text-right order-1 sm:order-2">
              <div className="text-[18px] sm:text-[20px] font-extrabold text-primary leading-tight">
                99.8%
              </div>
              <p className="text-[11px] sm:text-[12px] font-medium text-text-secondary leading-snug">
                التزام صارم بمواعيد التسليم والاستلام
              </p>
            </div>

            <div className="w-[44px] h-[44px] sm:w-[48px] sm:h-[48px] rounded-[8px] bg-accent text-text-primary flex items-center justify-center shrink-0 order-2 sm:order-1">
              <Gauge className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}