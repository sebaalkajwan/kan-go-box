import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Star,
  ShieldCheck,
  Recycle,
  Wrench,
  ArrowRight,
  Calendar,
  Users,
  Layers,
  Tag,
  Settings2,
  TrendingUp,
  SearchCheck,
  Package,
  CheckCircle2,
} from 'lucide-react';
import Button from '../components/Button/Button';
import Card from '../components/Card/Card';

import serviceAssembly from '../assets/service-assembly.png';
import SmartBox from '../assets/service-smart-boxes.png';
import serviceMoving from '../assets/service-moving.png';
import serviceFragile from '../assets/service-fragile.png';
import serviceQr from '../assets/service-qr.png';
import serviceStorage from '../assets/service-storage.jpg';

const DEFAULT_HIGHLIGHT_CARDS = [
  {
    id: 'certified-technicians',
    icon: 'users',
    title: 'فنيون ونجارون معتمدون',
    description:
      'كوادر محترفة مجهزة بعدة كهربائية متطورة لفك وتجميع أثاث إيكيا، الغرف الكلاسيكية، والمطابخ المعقدة بأعلى دقة.',
  },
  {
    id: 'screws-numbering',
    icon: 'tag',
    title: 'ترقيم وتغليف دقيق للمسامير',
    description:
      'فرز أدوات الربط والمسامير في أكياس مخصصة ومطابقة لكل وحدة أثاث مع ملصقات تعريفية تمنع خلط القطع.',
  },
  {
    id: 'wood-glass-wrapping',
    icon: 'layers',
    title: 'تغليف شامل للأخشاب والزجاج',
    description:
      'استخدام زوايا مقواة، فلين واقٍ، وبطانيات سميكة مخصصة لحماية الزوايا الحادة والمرايا والأسطح الحساسة.',
  },
  {
    id: 'assembly-calibration',
    icon: 'wrench',
    title: 'إعادة تركيب وضبط كامل',
    description:
      'تركيب القطع في موقعك الجديد بميزان ليزري وضبط المفصلات والسحابات لتعود للعمل بكامل جودتها السابقة.',
  },
];

const DEFAULT_PROCESS_STEPS = [
  {
    stepNumber: 1,
    icon: 'inspect',
    title: 'معاينة وفك احترافي',
    description:
      'فحص نقاط التثبيت، فك الواجهات والرفوف بدقة، وجمع المسامير في أكياس مشفرة لكل خزانة وطاولة.',
  },
  {
    stepNumber: 2,
    icon: 'pack',
    title: 'تغليف متعدد الطبقات',
    description:
      'تطبيق أغطية الحماية المبطنة والنايلون المشدود، وتثبيت واقيات الزوايا المقاومة للصدمات والاهتزاز.',
  },
  {
    stepNumber: 3,
    icon: 'install',
    title: 'تركيب وضبط في الموقع',
    description:
      'إعادة تجميع الأثاث في الغرف المحددة، وضبط توازن الأبواب والأرفف وتسليم العميل مع فحص الجودة المشترك.',
  },
];

const DEFAULT_SERVICES_DETAILS = {
  'disassembly-packing': {
    id: 'disassembly-packing',
    statusBadge: 'خدمة معتمدة واحترافية',
    ratingScore: '4.9 / 5',
    ratingMeta: '(+2,500 عملية ناجحة)',
    topHighlightBadge: 'تجهيز ونقل شامل 100%',
    title: 'فك وتغليف وتركيب الأثاث المنزلي والمكتبي',
    subtitle:
      'عناية فائقة بأدق التفاصيل على أيدي نجارين مهرة وأحدث حلول التغليف المبتكرة لضمان وصول كل قطعة بحالتها الأصلية.',
    heroImage: serviceAssembly,
    heroImageAlt: 'فريق فني متخصص في فك وتغليف وتركيب الأثاث',
    guaranteeLabel: 'ضمان النقل',
    guaranteeTitle: 'تأمين شامل للقطع',
    ecoLabel: 'مواد الحماية',
    ecoTitle: 'صديقة للبيئة',
    engineeringTitle: 'عن الخدمة ونظام العمل الهندسي',
    engineeringParagraphs: [
      'تُعد عملية فك ونقل الأثاث مرحلة محورية تتطلب حرفية هندسية عالية لتجنب أي تلف أو خلخلة في الهياكل الخشبية والمعدنية. في Kan Go Box لا نعتمد على العمالة العادية، بل نوفر فرقاً متخصصة من النجارين والفنيين المدربين على التعامل مع أحدث تصاميم الأثاث الفاخر، غرف النوم الإيطالية، المطابخ المعيارية، ومكاتب الشركات المجهزة بأنظمة الكابلات والشاشات.',
      'يتم التعامل مع كل قطعة أثاث وفق بروتوكول حماية صارم يبدأ بتوثيق المفاصل والوصلات، واستخدام أغطية ولبادات صوفية سميكة عازلة للصدمات، بالإضافة إلى شرائح الفقاعات الهوائية والنايلون الحراري المقاوم للرطوبة والغبار، مما يضمن حماية تامة ضد الخدوش والاحتكاك أثناء التحميل والمسير.',
      'كما نطبق نظام فرز وترميز دقيق لكافة قطع التثبيت والمسامير والمفصلات داخل أكياس مشفرة برمز QR ومثبتة بإحكام في كل قطعة خاصة بها، لضمان إعادة تجميع مطابقة للأصل بنسبة 100% دون فقدان أي جزء، مع إعادة موازنة الأبواب والأدراج في موقعك الجديد لتعمل بسلاسة مطلقة.',
    ],
    highlightsCards: DEFAULT_HIGHLIGHT_CARDS,
    processSectionTitle: 'مسار تنفيذ الخدمة الذكي',
    processBadgeText: '3 خطوات متكاملة',
    processSteps: DEFAULT_PROCESS_STEPS,
    bookingTo: '/booking?service=assembly',
  },
  'smart-boxes': {
    id: 'smart-boxes',
    statusBadge: 'خدمة معتمدة واحترافية',
    ratingScore: '4.9 / 5',
    ratingMeta: '(+2,500 عملية ناجحة)',
    topHighlightBadge: 'تأجير مرن بالأيام والأسابيع',
    title: 'تأجير الصناديق البلاستيكية الذكية',
    subtitle:
      'صناديق بلاستيكية متينة ومعقمة ومقاومة للماء والكسر تصل إلى باب منزلك وتُستعاد بعد الانتهاء دون أي هدر.',
    heroImage: SmartBox,
    heroImageAlt: 'صناديق بلاستيكية زرقاء مكدسة داخل غرفة معيشة',
    guaranteeLabel: 'ضمان النقل',
    guaranteeTitle: 'تأمين شامل للقطع',
    ecoLabel: 'مواد الحماية',
    ecoTitle: 'صديقة للبيئة',
    engineeringTitle: 'عن الخدمة ونظام العمل الهندسي',
    engineeringParagraphs: [
      'صُممت صناديق Kan Go Box الذكية لتكون بديلاً عملياً ومستداماً عن الكراتين الورقية التقليدية، بهيكل مقوى يتحمل الأوزان والرص المتراكم دون انبعاج أو تمزق.',
      'تخضع كل دفعة من الصناديق لعملية تعقيم وتنظيف دورية قبل التسليم، مع أقفال متكاملة تحمي المحتويات من الغبار والرطوبة خلال النقل أو التخزين المؤقت.',
    ],
    highlightsCards: DEFAULT_HIGHLIGHT_CARDS,
    processSectionTitle: 'مسار تنفيذ الخدمة الذكي',
    processBadgeText: '3 خطوات متكاملة',
    processSteps: DEFAULT_PROCESS_STEPS,
    bookingTo: '/booking?service=boxes',
  },
  'organized-moving': {
    id: 'organized-moving',
    statusBadge: 'خدمة معتمدة واحترافية',
    ratingScore: '4.9 / 5',
    ratingMeta: '(+2,500 عملية ناجحة)',
    topHighlightBadge: 'أسطول مجهز ومواعيد دقيقة',
    title: 'النقل السكني والتجاري المنظم',
    subtitle:
      'مركبات نقل مغلقة ومجهزة وطواقم مدربة لإتمام انتقال المنازل والمكاتب بأعلى درجات الانضباط والأمان.',
    heroImage: serviceMoving,
    heroImageAlt: 'شاحنة نقل مجهزة وفريق عمل ينقل الصناديق',
    guaranteeLabel: 'ضمان النقل',
    guaranteeTitle: 'تأمين شامل للقطع',
    ecoLabel: 'مواد الحماية',
    ecoTitle: 'صديقة للبيئة',
    engineeringTitle: 'عن الخدمة ونظام العمل الهندسي',
    engineeringParagraphs: [
      'نخطط لكل عملية نقل مسبقاً بحسب حجم المنقولات ومسارات الوصول لتقليل زمن المناولة وضمان انسيابية التحميل والتفريغ.',
      'تضم المركبات حواجز تثبيت داخلية ومعدات مناولة مناسبة للأحمال المتنوعة للمنازل والمنشآت التجارية.',
    ],
    highlightsCards: DEFAULT_HIGHLIGHT_CARDS,
    processSectionTitle: 'مسار تنفيذ الخدمة الذكي',
    processBadgeText: '3 خطوات متكاملة',
    processSteps: DEFAULT_PROCESS_STEPS,
    bookingTo: '/booking?service=moving',
  },
  'fragile-packing': {
    id: 'fragile-packing',
    statusBadge: 'خدمة معتمدة واحترافية',
    ratingScore: '4.9 / 5',
    ratingMeta: '(+2,500 عملية ناجحة)',
    topHighlightBadge: 'حماية قصوى للمقتنيات الحساسة',
    title: 'تغليف حماية الأدوات الهشة والزجاج',
    subtitle:
      'معالجة متخصصة للزجاج والكريستال والشاشات واللوحات الفنية باستخدام طبقات عزل متعددة الامتصاص للصدمات.',
    heroImage: serviceFragile,
    heroImageAlt: 'تغليف الأغراض القابلة للكسر بمواد حماية',
    guaranteeLabel: 'ضمان النقل',
    guaranteeTitle: 'تأمين شامل للقطع',
    ecoLabel: 'مواد الحماية',
    ecoTitle: 'صديقة للبيئة',
    engineeringTitle: 'عن الخدمة ونظام العمل الهندسي',
    engineeringParagraphs: [
      'نستخدم فواصل مخصصة وبطانات مرنة تحيط بكل قطعة قابلة للكسر لتقليل الاهتزازات الناتجة عن حركة الطريق.',
      'يتم تمييز الصناديق الحساسة بوضوح لتوجيه فرق التحميل للتعامل معها بحذر مضاعف في كل مرحلة.',
    ],
    highlightsCards: DEFAULT_HIGHLIGHT_CARDS,
    processSectionTitle: 'مسار تنفيذ الخدمة الذكي',
    processBadgeText: '3 خطوات متكاملة',
    processSteps: DEFAULT_PROCESS_STEPS,
    bookingTo: '/booking?service=fragile',
  },
  'qr-tracking': {
    id: 'qr-tracking',
    statusBadge: 'خدمة معتمدة واحترافية',
    ratingScore: '4.9 / 5',
    ratingMeta: '(+2,500 عملية ناجحة)',
    topHighlightBadge: 'فرز ذكي وتتبع رقمي سريع',
    title: 'نظام التتبع والفرز الذكي برمز QR',
    subtitle:
      'ربط كل صندوق برمز QR لتحديد الغرفة المستهدفة ومراجعة المحتويات بسهولة دون فوضى أثناء التفريغ.',
    heroImage: serviceQr,
    heroImageAlt: 'ملصق رمز QR على صندوق بلاستيكي',
    guaranteeLabel: 'ضمان النقل',
    guaranteeTitle: 'تأمين شامل للقطع',
    ecoLabel: 'مواد الحماية',
    ecoTitle: 'صديقة للبيئة',
    engineeringTitle: 'عن الخدمة ونظام العمل الهندسي',
    engineeringParagraphs: [
      'يساعد ترميز الصناديق حسب الغرفة والوظيفة على توجيه كل صندوق مباشرة إلى مكانه الصحيح في المنزل أو المكتب الجديد.',
      'يختصر هذا التنظيم وقت الترتيب بعد الانتقال ويسهّل الوصول السريع للأغراض الضرورية أولاً.',
    ],
    highlightsCards: DEFAULT_HIGHLIGHT_CARDS,
    processSectionTitle: 'مسار تنفيذ الخدمة الذكي',
    processBadgeText: '3 خطوات متكاملة',
    processSteps: DEFAULT_PROCESS_STEPS,
    bookingTo: '/booking?service=qr',
  },
  'temporary-storage': {
    id: 'temporary-storage',
    statusBadge: 'خدمة معتمدة واحترافية',
    ratingScore: '4.9 / 5',
    ratingMeta: '(+2,500 عملية ناجحة)',
    topHighlightBadge: 'مستودعات مراقبة ومؤمنة',
    title: 'التخزين المؤقت والآمن للأثاث',
    subtitle:
      'مساحات تخزين منظمة ومحمية لفترات مرنة تناسب فترات التشطيب أو السفر أو إعادة الترتيب.',
    heroImage: serviceStorage,
    heroImageAlt: 'تخزين الصناديق في مستودع نظيف ومنظم',
    guaranteeLabel: 'ضمان النقل',
    guaranteeTitle: 'تأمين شامل للقطع',
    ecoLabel: 'مواد الحماية',
    ecoTitle: 'صديقة للبيئة',
    engineeringTitle: 'عن الخدمة ونظام العمل الهندسي',
    engineeringParagraphs: [
      'تُحفظ الصناديق والأثاث داخل بيئة منظمة ومراقبة على مدار الساعة مع مراعاة شروط الحماية من الرطوبة والعوامل الخارجية.',
      'يمكن جدولة إعادة التوصيل في الموعد الذي يناسبك عند جاهزية موقعك الجديد.',
    ],
    highlightsCards: DEFAULT_HIGHLIGHT_CARDS,
    processSectionTitle: 'مسار تنفيذ الخدمة الذكي',
    processBadgeText: '3 خطوات متكاملة',
    processSteps: DEFAULT_PROCESS_STEPS,
    bookingTo: '/booking?service=storage',
  },
};

function renderHighlightIcon(iconKey) {
  switch (iconKey) {
    case 'tag':
      return <Tag size={17} strokeWidth={2.2} style={{ color: '#855300' }} />;
    case 'layers':
      return <Layers size={17} strokeWidth={2.2} style={{ color: '#855300' }} />;
    case 'wrench':
      return <Settings2 size={17} strokeWidth={2.2} style={{ color: '#855300' }} />;
    case 'users':
    default:
      return <Users size={17} strokeWidth={2.2} style={{ color: '#855300' }} />;
  }
}

function renderStepIcon(iconKey) {
  switch (iconKey) {
    case 'pack':
      return <Package size={16} strokeWidth={2.2} className="text-text-primary shrink-0" />;
    case 'install':
      return <CheckCircle2 size={16} strokeWidth={2.2} className="text-text-primary shrink-0" />;
    case 'inspect':
    default:
      return <SearchCheck size={16} strokeWidth={2.2} className="text-text-primary shrink-0" />;
  }
}

function normalizeServiceData(raw, fallback, slug) {
  const src = raw && typeof raw === 'object' ? raw : {};
  const paragraphs = Array.isArray(src.engineeringParagraphs)
    ? src.engineeringParagraphs
    : Array.isArray(src.engineering_paragraphs)
    ? src.engineering_paragraphs
    : fallback.engineeringParagraphs;

  const rawHighlights = Array.isArray(src.highlightsCards)
    ? src.highlightsCards
    : Array.isArray(src.highlights_cards)
    ? src.highlights_cards
    : fallback.highlightsCards;

  const rawSteps = Array.isArray(src.processSteps)
    ? src.processSteps
    : Array.isArray(src.process_steps)
    ? src.process_steps
    : fallback.processSteps;

  const normalizedSteps = rawSteps.map((step, idx) => ({
    stepNumber: step.stepNumber ?? step.step_number ?? idx + 1,
    icon: step.icon ?? 'inspect',
    title: step.title ?? '',
    description: step.description ?? '',
  }));

  return {
    id: src.id || fallback.id || slug || 'disassembly-packing',
    statusBadge:
      src.statusBadge ?? src.status_badge ?? fallback.statusBadge,
    ratingScore:
      src.ratingScore ?? src.rating_score ?? fallback.ratingScore,
    ratingMeta:
      src.ratingMeta ?? src.rating_meta ?? fallback.ratingMeta,
    topHighlightBadge:
      src.topHighlightBadge ??
      src.top_highlight_badge ??
      fallback.topHighlightBadge,
    title: src.title ?? fallback.title,
    subtitle: src.subtitle ?? src.description ?? fallback.subtitle,
    heroImage:
      src.heroImage ?? src.hero_image ?? src.image ?? fallback.heroImage,
    heroImageAlt:
      src.heroImageAlt ??
      src.hero_image_alt ??
      src.imageAlt ??
      src.title ??
      fallback.heroImageAlt,
    guaranteeLabel:
      src.guaranteeLabel ?? src.guarantee_label ?? fallback.guaranteeLabel,
    guaranteeTitle:
      src.guaranteeTitle ?? src.guarantee_title ?? fallback.guaranteeTitle,
    ecoLabel: src.ecoLabel ?? src.eco_label ?? fallback.ecoLabel,
    ecoTitle: src.ecoTitle ?? src.eco_title ?? fallback.ecoTitle,
    engineeringTitle:
      src.engineeringTitle ??
      src.engineering_title ??
      fallback.engineeringTitle,
    engineeringParagraphs: paragraphs,
    highlightsCards: rawHighlights,
    processSectionTitle:
      src.processSectionTitle ??
      src.process_section_title ??
      fallback.processSectionTitle,
    processBadgeText:
      src.processBadgeText ??
      src.process_badge_text ??
      `${normalizedSteps.length} خطوات متكاملة`,
    processSteps: normalizedSteps,
    bookingTo:
      src.bookingTo ??
      src.booking_to ??
      `/booking?service=${encodeURIComponent(src.id || slug || fallback.id)}`,
  };
}

export default function ServiceDetailsPage({ serviceData = null, isLoading = false }) {
  const { serviceId } = useParams();

  const service = useMemo(() => {
    const fallback =
      DEFAULT_SERVICES_DETAILS[serviceId] ||
      DEFAULT_SERVICES_DETAILS['disassembly-packing'];
    return normalizeServiceData(serviceData, fallback, serviceId);
  }, [serviceData, serviceId]);

  if (isLoading) {
    return (
      <section
        dir="rtl"
        className="w-full bg-white py-10 md:py-16 font-sans overflow-x-clip"
      >
        <div className="app-container max-w-[1200px] px-4 sm:px-6 flex flex-col gap-6 min-w-0">
          <div className="w-full h-[360px] md:h-[500px] rounded-[16px] bg-surface animate-pulse" />
          <div className="w-full h-[320px] rounded-[16px] bg-surface/60 animate-pulse" />
        </div>
      </section>
    );
  }

  return (
    <section
      dir="rtl"
      className="w-full bg-white py-8 md:py-14 font-sans overflow-x-clip"
    >
      <div className="app-container max-w-[1200px] px-4 sm:px-6 flex flex-col gap-6 md:gap-8 min-w-0">
        {/* شريط علوي مختصر للعودة للخدمات */}
        <div className="flex items-center justify-between gap-3 min-w-0">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-[13px] sm:text-[14px] font-bold text-primary hover:text-secondary transition-colors whitespace-nowrap"
          >
            <ArrowRight size={16} strokeWidth={2.2} className="shrink-0" />
            <span>العودة إلى الخدمات</span>
          </Link>


        </div>

        {/* بانر تفاصيل الخدمة الرئيسي */}
        <div className="relative w-full max-w-[1200px] mx-auto min-h-[380px] sm:min-h-[440px] md:h-[500px] rounded-[16px] overflow-hidden border border-[#E2E8F0] flex flex-col justify-between p-4 sm:p-6 md:p-7 min-w-0">
          {service.heroImage && (
            <img
              src={service.heroImage}
              alt={service.heroImageAlt}
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
          )}

          <div
            aria-hidden="true"
            style={{
              background:
                'linear-gradient(180deg, rgba(0, 9, 34, 0.14) 0%, rgba(0, 9, 34, 0.42) 52%, rgba(0, 9, 34, 0.88) 100%)',
            }}
            className="absolute inset-0 z-10 pointer-events-none"
          />

          {/* الصف العلوي: شارة الخدمة المعتمدة والتقييم */}
          <div className="relative z-20 flex flex-wrap items-center justify-start gap-2 min-w-0">
            {service.statusBadge && (
              <span
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.9)',
                  color: '#000000',
                }}
                className="inline-flex items-center gap-[6px] rounded-full px-[12px] py-[6px] text-[12px] font-semibold leading-[18px] shadow-[0_1px_2px_rgba(0,0,0,0.05)] backdrop-blur-md whitespace-nowrap"
              >
                <span
                  style={{ backgroundColor: '#FEA619' }}
                  className="w-2 h-2 rounded-full shrink-0"
                />
                <span>{service.statusBadge}</span>
              </span>
            )}

            {(service.ratingScore || service.ratingMeta) && (
              <span
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.9)',
                  color: '#0F2042',
                }}
                className="inline-flex items-center gap-[6px] rounded-full px-[12px] py-[6px] text-[12px] font-semibold leading-[18px] shadow-[0_1px_2px_rgba(0,0,0,0.05)] backdrop-blur-md whitespace-nowrap"
              >
                <Star
                  size={14}
                  fill="#FEA619"
                  color="#FEA619"
                  className="shrink-0"
                />
                {service.ratingScore && (
                  <span style={{ color: '#855300' }}>{service.ratingScore}</span>
                )}
                {service.ratingMeta && (
                  <span className="text-[#334155]">{service.ratingMeta}</span>
                )}
              </span>
            )}
          </div>

          {/* الصف السفلي: شارة التميز، العنوان، الوصف، وبطاقتا الضمان والبيئة */}
          <div className="relative z-20 flex flex-col lg:flex-row lg:items-end justify-between gap-4 pt-12 min-w-0">
            <div className="flex flex-col items-start text-right gap-2.5 max-w-[660px] min-w-0">
              {service.topHighlightBadge && (
                <span
                  style={{
                    backgroundColor: '#FEA619',
                    color: '#0F2042',
                  }}
                  className="inline-flex items-center rounded-[6px] px-[12px] py-[4px] text-[11px] sm:text-[12px] font-bold leading-[16px] whitespace-nowrap"
                >
                  {service.topHighlightBadge}
                </span>
              )}

              <h1
                style={{ color: '#FFFFFF' }}
                className="w-full text-[22px] sm:text-[30px] md:text-[36px] font-bold leading-[30px] sm:leading-[40px] md:leading-[45px] tracking-[0px] text-right break-words"
              >
                {service.title}
              </h1>

              {service.subtitle && (
                <p
                  style={{ color: 'rgba(255, 255, 255, 0.9)' }}
                  className="w-full max-w-[629px] text-[12px] sm:text-[14px] font-normal leading-[19px] sm:leading-[22.75px] tracking-[0px] text-right break-words"
                >
                  {service.subtitle}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-[8px] shrink-0 min-w-0">
              <div
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.15)',
                  backdropFilter: 'blur(24px)',
                }}
                className="rounded-[12px] px-[14px] sm:px-[16px] py-[10px] flex items-center gap-2.5 border border-white/15"
              >
                <ShieldCheck
                  size={18}
                  strokeWidth={2.2}
                  style={{ color: '#FEA619' }}
                  className="shrink-0"
                />
                <div className="flex flex-col text-right leading-tight">
                  <span
                    style={{ color: 'rgba(255, 255, 255, 0.8)' }}
                    className="text-[11px] font-normal leading-[16.5px]"
                  >
                    {service.guaranteeLabel}
                  </span>
                  <span
                    style={{ color: '#FFFFFF' }}
                    className="text-[12px] sm:text-[13px] font-bold"
                  >
                    {service.guaranteeTitle}
                  </span>
                </div>
              </div>

              <div
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.15)',
                  backdropFilter: 'blur(24px)',
                }}
                className="rounded-[12px] px-[14px] sm:px-[16px] py-[10px] flex items-center gap-2.5 border border-white/15"
              >
                <Recycle
                  size={18}
                  strokeWidth={2.2}
                  style={{ color: '#4ADE80' }}
                  className="shrink-0"
                />
                <div className="flex flex-col text-right leading-tight">
                  <span
                    style={{ color: 'rgba(255, 255, 255, 0.8)' }}
                    className="text-[11px] font-normal leading-[16.5px]"
                  >
                    {service.ecoLabel}
                  </span>
                  <span
                    style={{ color: '#FFFFFF' }}
                    className="text-[12px] sm:text-[13px] font-bold"
                  >
                    {service.ecoTitle}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* قسم عن الخدمة ونظام العمل الهندسي + بطاقات المزايا الأربع */}
        <Card className="rounded-[16px] bg-white border border-[#E2E8F0] p-5 sm:p-6 md:p-8 flex flex-col gap-6 min-w-0">
          <div className="flex flex-col gap-3.5 min-w-0">
            <div className="flex items-center justify-start gap-2.5 min-w-0">
              <Wrench
                size={18}
                strokeWidth={2.2}
                className="text-primary shrink-0"
              />
              <h2 className="text-text-primary text-[18px] sm:text-[22px] font-bold leading-[28px] text-right break-words">
                {service.engineeringTitle}
              </h2>
            </div>

            <div className="flex flex-col gap-3.5 min-w-0">
              {service.engineeringParagraphs.map((paragraph, index) => (
                <p
                  key={`${service.id}-p-${index}`}
                  className="text-text-secondary text-[13px] sm:text-[15px] font-normal leading-[22px] sm:leading-[26px] text-right break-words"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {/* شبكة المزايا الأربع (2x2 على الديسكتوب) */}
          {service.highlightsCards.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 min-w-0">
              {service.highlightsCards.map((item, idx) => (
                <div
                  key={item.id || `highlight-${idx}`}
                  style={{ backgroundColor: 'rgba(229, 234, 242, 0.933)' }}
                  className="rounded-[12px] p-[16px] flex flex-col items-end text-right gap-2 min-w-0"
                >
                  <div
                    style={{ backgroundColor: '#FFFFFF' }}
                    className="w-[40px] h-[40px] rounded-[8px] flex items-center justify-center shrink-0"
                  >
                    {renderHighlightIcon(item.icon)}
                  </div>

                  <h3 className="w-full text-[#000000] font-sans text-[16px] font-bold leading-[24px] text-right break-words">
                    {item.title}
                  </h3>

                  <p
                    style={{ color: '#45464E' }}
                    className="w-full font-sans text-[12px] font-normal leading-[18px] text-right break-words"
                  >
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          )}
        </Card>

        {/* قسم مسار تنفيذ الخدمة الذكي */}
        {service.processSteps.length > 0 && (
          <Card className="rounded-[16px] bg-white border border-[#E2E8F0] p-5 sm:p-6 md:p-8 flex flex-col gap-5 min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-3 min-w-0">
              <div className="flex items-center justify-start gap-2.5 min-w-0">
                <div
                  style={{ backgroundColor: '#E5EEFF' }}
                  className="w-[32px] h-[32px] rounded-[8px] flex items-center justify-center shrink-0"
                >
                  <TrendingUp
                    size={16}
                    strokeWidth={2.2}
                    className="text-primary"
                  />
                </div>

                <h2 className="text-text-primary text-[18px] sm:text-[20px] font-bold leading-[28px] text-right break-words">
                  {service.processSectionTitle}
                </h2>
              </div>

              {service.processBadgeText && (
                <span
                  style={{ backgroundColor: '#DCE9FF', color: '#0F2042' }}
                  className="inline-flex items-center rounded-full px-[10px] py-[4px] text-[11px] font-bold leading-[14px] whitespace-nowrap"
                >
                  {service.processBadgeText}
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 min-w-0">
              {service.processSteps.map((step, idx) => (
                <div
                  key={`${step.stepNumber}-${idx}`}
                  style={{ backgroundColor: 'rgba(229, 234, 242, 0.933)' }}
                  className="rounded-[12px] p-[16px] pb-[24px] flex flex-col justify-between gap-4 min-w-0"
                >
                  <div className="flex flex-col gap-3 min-w-0">
                    <div className="flex items-center justify-between gap-2 min-w-0">
                      <span
                        style={{ backgroundColor: '#FEA619', color: '#0F2042' }}
                        className="w-[28px] h-[28px] rounded-full inline-flex items-center justify-center text-[12px] font-bold shrink-0"
                      >
                        {step.stepNumber}
                      </span>

                      {renderStepIcon(step.icon)}
                    </div>

                    <h3 className="w-full text-[#000000] font-sans text-[15px] sm:text-[16px] font-bold leading-[22px] text-right break-words">
                      {step.title}
                    </h3>

                    <p
                      style={{ color: '#45464E' }}
                      className="w-full font-sans text-[12px] font-normal leading-[18px] text-right break-words"
                    >
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}
      </div>
    </section>
  );
}