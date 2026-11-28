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
      dir="rtl"
      className="w-full bg-[#F4F6FA] border-t border-[#F3F4F6] pt-[96px] pb-[96px] font-[Cairo]"
    >
      <div className="w-full max-w-[1280px] mx-auto px-[32px] flex flex-col items-center gap-12">
        <SectionHeader
          title="كيف نعمل"
          subtitle="3 خطوات بسيطة ومدروسة تفصلك عن انتقال سلس ومريح"
        />

        <div className="w-full max-w-[1216px] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[32px] justify-items-center">
          {STEPS.map(({ id, stepNumber, title, description, Icon }) => (
            <Card
              key={id}
              className="w-full max-w-[384px] min-h-[319.5px] rounded-[24px] border border-[#E5E7EB] bg-[#FFFFFF] p-8 flex flex-col items-center justify-center text-center gap-4 shadow-[0_6px_24px_rgba(15,23,42,0.04)]"
            >
              <span className="w-[44px] h-[44px] rounded-[16px] bg-[#FDD21E] text-[#000000] font-bold text-base inline-flex items-center justify-center shrink-0">
                {stepNumber}
              </span>

              <div className="w-[80px] h-[80px] rounded-[9999px] bg-[#EFF6FF] text-[#0017B2] inline-flex items-center justify-center shrink-0">
                <Icon className="w-8 h-8 stroke-[2]" />
              </div>

              <h3 className="text-lg sm:text-xl font-bold text-[#000000] leading-snug">
                {title}
              </h3>

              <p className="text-sm font-normal text-[#4B5563] leading-[1.7] max-w-[310px]">
                {description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}