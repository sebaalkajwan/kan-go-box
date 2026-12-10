import { ChevronLeft } from 'lucide-react';
import SectionHeader from '../components/SectionHeader/SectionHeader';
import ServiceBadge from '../components/Services/ServiceBadge';
import ServiceBanner from '../components/Services/ServiceBanner';
import ServiceCard from '../components/Services/ServiceCard';
import ServiceCtaBanner from '../components/Services/ServiceCtaBanner';
import MobileBottomNav from '../components/MobileBottomNav/MobileBottomNav';

import SmartBox from '../assets/about-boxes.jpg';
import serviceMoving from '../assets/about-team.jpg';
import serviceAssembly from '../assets/service-assembly.png';
import serviceFragile from '../assets/service-fragile.png';
import serviceQr from '../assets/service-qr.png';
import serviceStorage from '../assets/service-moving.png';
import HeroServies from '../assets/heroServies.png';

const detailedServices = [
  {
    id: 'smart-boxes',
    badge: 'الخدمة الأساسية',
    badgeVariant: 'info',
    metaLabel: 'تأجير بأيام أو أسابيع',
    title: 'تأجير الصناديق البلاستيكية الذكية',
    image: SmartBox,
    imageAlt: 'صناديق بلاستيكية زرقاء مكدسة داخل غرفة معيشة',
    description:
      'صناديق بلاستيكية متينة ومعقمة، مقاومة للماء والكسر ومصممة للإغلاق المحكم. نصل بها إلى بيتك ونستعيدها بعد انتهائك دون أدنى هدر للكرتون.',
    highlights: [
      'قابلة للرص بأمان وسهلة التحميل',
      'تغنيك عن شراء وتجميع الكراتين المجهدة',
      'صديقة للبيئة وقابلة للتدوير 100%',
    ],
    to: '/booking?service=boxes',
  },
  {
    id: 'organized-moving',
    badge: 'الأكثر طلباً',
    badgeVariant: 'warning',
    metaLabel: 'داخل وبين المحافظات السورية',
    title: 'النقل السكني والتجاري المنظم',
    image: serviceMoving,
    imageAlt: 'شاحنة نقل مجهزة وفريق عمل ينقل الصناديق',
    description:
      'أسطول من سيارات النقل المغلقة والنظيفة مع طاقم مدرب ومحترف على أصول المناولة السليمة لضمان وصول منزلك أو مكتبك الجديد دون تلف.',
    highlights: [
      'شاحنات مجهزة بروافع وحواجز حماية داخلية',
      'فريق منظم يلتزم بالمواعيد المحددة بدقة',
      'خدمات للمنازل والفلل والمكاتب والشركات',
    ],
    to: '/booking?service=moving',
  },
  {
    id: 'disassembly-packing',
    badge: 'فنيون معتمدون',
    badgeVariant: 'info',
    metaLabel: 'شامل الأدوات والمعدات',
    title: 'فك وتغليف وتركيب الأثاث',
    image: serviceAssembly,
    imageAlt: 'فنيون يقومون بتركيب وفك الأثاث بدقة',
    description:
      'نجارون وفنيون متخصصون في فك غرف النوم والمطابخ والستائر وتركيبها باحترافية متناهية مع ضمان سلامة المسامير والمفصلات.',
    highlights: [
      'فحص شامل للقطع قبل البدء في تفكيكها',
      'تغليف كامل للأخشاب والأسطح الحساسة',
      'إعادة تركيب وضبط كامل في المنزل الجديد',
    ],
    to: '/booking?service=assembly',
  },
  {
    id: 'fragile-packing',
    badge: 'حماية قصوى',
    badgeVariant: 'info',
    metaLabel: 'باقة مواد تغليف آمنة',
    title: 'تغليف حماية الأدوات الهشة والزجاج',
    image: serviceFragile,
    imageAlt: 'تغليف الأغراض القابلة للكسر بمواد حماية',
    description:
      'رعاية فائقة للأواني المنزلية، الكريستال، اللوحات الثمينة، والشاشات باستخدام أحدث أغطية الفقاعات الهوائية والفواصل الإسفنجية المتطورة.',
    highlights: [
      'فواصل كرتونية مخصصة للكؤوس والأطباق',
      'أكياس هوائية لامتصاص الاهتزازات أثناء النقل',
      'ملصقات تنبيه فورية (قابل للكسر) باللون المميز',
    ],
    to: '/booking?service=fragile',
  },
  {
    id: 'qr-tracking',
    badge: 'تقنية حصرية',
    badgeVariant: 'warning',
    metaLabel: 'مدمج مجاناً مع الباقات',
    title: 'نظام التتبع والفرز الذكي برمز QR',
    image: serviceQr,
    imageAlt: 'ملصق رمز QR على صندوق بلاستيكي',
    description:
      'ملصق QR ذكي لكل صندوق يرتبط بتطبيق هاتفك؛ حدد الغرفة المستهدفة ومحتويات الصندوق لتجد كل غرض في مكانه دون عناء فتح كل الصناديق.',
    highlights: [
      'فرز آلي حسب الغرفة (المطبخ، الصالة، الغرف)',
      'مسح سريع بالهاتف يوضح قائمة الأغراض كاملة',
      'توزيع منظم يسهل عمل فريق التحميل في الوجهة',
    ],
    to: '/booking?service=qr',
  },
  {
    id: 'temporary-storage',
    badge: 'مساحات مرنة',
    badgeVariant: 'info',
    metaLabel: 'مستودعات مؤمنة بالكامل',
    title: 'التخزين المؤقت والآمن للأثاث',
    image: serviceStorage,
    imageAlt: 'تخزين الصناديق في مستودع نظيف ومنظم',
    description:
      'هل تنتظر اكتمال أعمال تشطيب بيتك الجديد؟ نوفر مستودعات معزولة ومحمية بنظام مراقبة كاميرات 24/7 لحفظ صناديقك وأثاثك للمدة التي ترغب بها.',
    highlights: [
      'تحكم بدرجات الحرارة والرطوبة ومكافحة الآفات',
      'تخزين أسبوعي أو شهري بأسعار مرنة',
      'إمكانية التوصيل في أي وقت تختاره لاحقاً',
    ],
    to: '/booking?service=storage',
  },
];

export default function ServicesPage() {
  return (
    <section
      dir="rtl"
      className="w-full bg-white pt-4 pb-24 md:py-16 font-sans overflow-x-clip"
    >
      <div className="app-container max-w-[1280px] px-3.5 sm:px-6 flex flex-col gap-6 md:gap-12 min-w-0">
        {/* Page Header (للديسكتوب) */}
        <div className="hidden md:block">
          <SectionHeader
            title="خدماتنا"
            subtitle="حلول لوجستية متكاملة مصممة خصيصاً لتجربة نقل ذكية وخالية من المتاعب"
            subtitleClassName="max-w-none text-[14px] md:text-[16px] text-[#64748B]"
          />
        </div>

        {/* Hero Banner */}
        <ServiceBanner
          image={HeroServies}
          imageAlt="فريق Kan Go Box ينظم الصناديق والأثاث"
          title="حلول متكاملة لنقل سهل ومريح"
          subtitle="اكتشف خدماتنا المصممة بعناية لتلبية جميع احتياجاتك السكنية والتجارية"
        />

        {/* Specialized Solutions Block */}
        <div className="w-full max-w-[1259px] mx-auto px-0 md:px-6 flex flex-col gap-7 md:gap-16 min-w-0">
          {/* Header Row */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3 md:gap-4 min-w-0">
            <div className="flex flex-col items-start text-right gap-2.5 md:gap-3 min-w-0">
              <ServiceBadge
                variant="warning"
                className="px-3 py-1 md:py-[7.5px] text-[11px] md:text-xs"
              >
                منظومة خدمات متكاملة
              </ServiceBadge>

              <h2 className="text-[#0F172A] md:text-black text-[20px] sm:text-[28px] lg:text-[36px] font-black md:font-bold leading-[28px] sm:leading-[38px] lg:leading-[40px] max-w-[624px]">
                حلولنا المتخصصة ليوم نقل منظم ومريح
              </h2>

              <p className="text-[#64748B] text-[12px] sm:text-[16px] font-normal leading-[19px] sm:leading-[24px] max-w-[554px]">
                تم تصميم كل خدمة لمعالجة أبرز متاعب الانتقال، ابتداءً من توفير الصناديق المتينة وحتى ترتيب وترقيم أمتعتك بأحدث الأنظمة.
              </p>

              {/* شارة معايير الجودة في الموبايل */}
              <div className="mt-0.5 inline-flex lg:hidden items-center gap-1 rounded-full bg-[#EFF6FF] border border-[#DBEAFE] px-3 py-1 text-[11px] font-bold text-[#0017B2]">
                <span>معايير الجودة</span>
                <ChevronLeft size={13} />
              </div>
            </div>

            {/* شارة الجودة الجانبية في الديسكتوب */}
            <div className="hidden lg:inline-flex self-end items-center gap-2 rounded-[12px] bg-[#E5EAF2]/95 px-4 py-2">
              <span className="w-2 h-2 rounded-full bg-[#F59E0B] shrink-0" />
              <span className="text-[#64748B] text-[12px] font-semibold leading-[16px] whitespace-nowrap">
                خدمات موثوقة ومطابقة لأعلى معايير الجودة
              </span>
            </div>
          </div>

          {/* شبكة البطاقات: عمودان في الموبايل مثل الفيغما، وثلاثة أعمدة في الديسكتوب */}
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 min-w-0">
            {detailedServices.map((service) => (
              <ServiceCard
                key={service.id}
                badge={service.badge}
                badgeVariant={service.badgeVariant}
                metaLabel={service.metaLabel}
                title={service.title}
                image={service.image}
                imageAlt={service.imageAlt}
                description={service.description}
                highlights={service.highlights}
                to={service.to}
              />
            ))}
          </div>

          {/* CTA Banner بعد البطاقات */}
          <ServiceCtaBanner />
        </div>
      </div>

      <MobileBottomNav />
    </section>
  );
}