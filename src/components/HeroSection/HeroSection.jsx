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
      className="w-full min-h-[560px] bg-[#f4f6fa] py-10 lg:py-[40px] flex flex-col justify-center gap-[48px] font-[Cairo]"
    >
      <div className="w-full max-w-[1200px] mx-auto px-4 sm:px-6 xl:px-0 grid grid-cols-1 lg:grid-cols-12 gap-[40px] items-center">
        {/* العمود الأيمن: العنوان في سطرين، الوصف، الأزرار، والمزايا */}
        <div className="lg:col-span-7 max-w-[683.33px] min-h-[434px] flex flex-col justify-center gap-5 text-right">
          <h1 className="pb-[16px] text-2xl sm:text-3xl lg:text-[36px] xl:text-[40px] font-bold text-[#0017B2] leading-[1.22]">
            أمان شحنتك ووقتك
            <br />
            مسؤوليتنا الكاملة.
          </h1>

          <p className="text-sm sm:text-[15px] text-[#1F2937] leading-[1.85] max-w-[640px]">
            ودّع فوضى الكرتون المهدر وتلف المقتنيات. نوفّر لك صناديق بلاستيكية
            معقمة، فائقة المتانة، بنظام تتبع QR ذكي مع فريق نقل وتركيب معتمد
            يضمن وصول كل قطعة بأمان تام.
          </p>

          <div className="flex flex-wrap items-center gap-[12px] pt-1">
            <Button to="/booking" variant="accent" className="w-[138px] h-[44px]">
              احجز الآن
            </Button>
            <Button to="/" variant="primary" className="w-[138px] h-[44px]">
              تعرف علينا
            </Button>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 pt-2 text-lg sm:text-[13px] font-bold text-[#111827]">
            {HIGHLIGHTS.map(({ id, label, Icon }) => (
              <div key={id} className="inline-flex items-center gap-[4px]">
                <Icon className="w-4 h-4 text-[#0017B2] shrink-0" />
                <span className="whitespace-nowrap">{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* العمود الأيسر: البطاقة البيضاء والبطاقة العائمة 99.8% */}
        <div className="lg:col-span-5 relative pb-8">
          <Card className="w-full max-w-[466.67px] sm:h-[466.67px] mx-auto p-[16px] flex flex-col justify-between shadow-[0_10px_30px_rgba(0,23,178,0.06)]">
            <img
              src={heroImage}
              alt="فريق Kan Go Box مع صناديق التخزين الذكية"
              className="w-full max-w-[434.67px] h-[256px] mx-auto rounded-[8px] object-cover shadow-[0_1px_2px_rgba(0,0,0,0.05)]"
            />

            <div className="mt-4 sm:mt-0 sm:mb-[48px] w-full max-w-[434px] mx-auto min-h-[50px] rounded-[8px] bg-[#EEEEEE] p-[8px] flex items-center justify-between gap-[4px] font-[Cairo]">
              <div className="inline-flex items-center gap-1.5">
                <Archive className="w-4 h-4 text-[#0017B2] shrink-0" />
                <div className="text-right leading-[18px]">
                  <div className="text-[11px] font-bold text-[#374151]">
                    الحمولة القصوى
                  </div>
                  <div className="text-[13px] sm:text-[14px] font-bold text-[#0017B2]">
                    50 كجم للصندوق
                  </div>
                </div>
              </div>

              <div className="inline-flex items-center gap-1.5">
                <Droplets className="w-4 h-4 text-[#0017B2] shrink-0" />
                <div className="text-right leading-[18px]">
                  <div className="text-[11px] font-bold text-[#374151]">
                    التعقيم الطبي
                  </div>
                  <div className="text-[13px] sm:text-[14px] font-bold text-[#0017B2]">
                    100% قبل التسليم
                  </div>
                </div>
              </div>
            </div>
          </Card>
<Link

  className="w-fit max-w-full min-h-[80px] p-[16px] gap-[16px] rounded-[12px] bg-[#FFFFFF] flex items-center border border-gray-100 shadow-[0_8px_10px_-6px_rgba(0,0,0,0.1),0_20px_25px_-5px_rgba(0,0,0,0.1)] mx-auto mt-3 sm:mt-0 sm:absolute sm:bottom-2 sm:right-2 lg:-right-2 transition-transform hover:-translate-y-0.5"
>
  <div className="w-[48px] h-[48px] rounded-[8px] bg-[#FDD21E] text-[#000000] flex items-center justify-center shrink-0">
    <Gauge className="w-6 h-6" />
  </div>

  <div className="text-right">
    <div className="text-[20px] font-extrabold text-[#0017B2] leading-tight">
      99.8%
    </div>
    <p className="text-[11px] sm:text-[12px] font-medium text-[#4B5563] leading-snug whitespace-nowrap">
      التزام صارم بمواعيد التسليم والاستلام
    </p>
  </div>
</Link>
        </div>
      </div>
    </section>
  );
}