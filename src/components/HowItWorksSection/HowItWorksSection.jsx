import { ShoppingCart, Package, Truck } from 'lucide-react';
import Card from '../Card/Card';
import SectionHeader from '../SectionHeader/SectionHeader';

const STEPS = [
  {
    id: 1,
    stepNumber: '1',
    title: 'احسب واحجز',
    description:
      'حدد عدد الغرف والصناديق المطلوبة عبر حاسبتنا الذكية، وحدد موعد وتاريخ التوصيل المناسب لك.',
    Icon: ShoppingCart,
  },
  {
    id: 2,
    stepNumber: '2',
    title: 'استلم الصناديق ورتّب أغراضك',
    description:
      'نوصل الصناديق النظيفة والمعقمة حتى عتبة بابك، وخذ وقتك الكافي لترتيب وتصنيف مقتنياتك براحة تامة.',
    Icon: Package,
  },
  {
    id: 3,
    stepNumber: '3',
    title: 'النقل والتركيب في المكان الجديد',
    description:
      'يقوم فريقنا بنقل كل الصناديق والمقتنيات بعناية فائقة للمقر الجديد، ونستلم الصناديق الفارغة بعد الانتهاء.',
    Icon: Truck,
  },
];

export default function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      dir="rtl"
      className="w-full bg-[#F4F6FA] md:border-t md:border-surface py-8 md:py-[96px] font-sans"
    >
      <div className="w-full max-w-[1280px] mx-auto px-[16px] md:px-[32px] flex flex-col items-center gap-6 md:gap-12">
        <SectionHeader
          title="كيف نعمل"
          subtitle="3 خطوات بسيطة ومدروسة تفصلك عن انتقال سلس ومريح"
        />

        <div className="w-full max-w-[1216px] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[24px] lg:gap-[32px] justify-items-center">
          {STEPS.map(({ id, stepNumber, title, description, Icon }) => (
            <Card
              key={id}
              className="w-full max-w-[361px] md:max-w-[384px] md:min-h-[319.5px] rounded-[16px] md:rounded-[24px] border border-[#E2E6F0] md:border-surface bg-white p-[24px] md:p-8 flex flex-col items-center justify-center text-center gap-[16px] shadow-[0_6px_24px_rgba(15,23,42,0.04)]"
            >
              <span className="w-[36px] h-[36px] md:w-[44px] md:h-[44px] rounded-full md:rounded-[16px] bg-accent text-text-primary font-bold text-sm md:text-base inline-flex items-center justify-center shrink-0">
                {stepNumber}
              </span>

              <div className="w-[64px] h-[64px] md:w-[80px] md:h-[80px] rounded-[9999px] bg-surface/60 text-primary inline-flex items-center justify-center shrink-0">
                <Icon className="w-7 h-7 md:w-8 md:h-8 stroke-[2]" />
              </div>

              <h3 className="text-base md:text-xl font-bold text-text-primary leading-snug">
                {title}
              </h3>

              <p className="text-xs md:text-sm font-normal text-text-secondary leading-[1.7] max-w-[310px]">
                {description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}