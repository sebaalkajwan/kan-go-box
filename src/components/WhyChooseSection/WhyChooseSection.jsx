import { CheckCircle2, XCircle, Check, X } from 'lucide-react';
import Button from '../Button/Button';
import Card from '../Card/Card';
import SectionHeader from '../SectionHeader/SectionHeader';

const traditionalPoints = [
  'شراء عشرات الكراتين باهظة الثمن التي تتمزق وتبتل وتُلقى في القمامة.',
  'ساعات طويلة في لصق الأشرطة وإعادة ترقيع الكراتين الضعيفة.',
  'صعوبة معرفة محتويات كل كرتون وتكدس أكوام المهملات لأيام بعد الانتقال.',
  'احتمالية عالية لكسر الأغراض الزجاجية والإلكترونية نتيجة هشاشة الورق.',
];

const innovativePoints = [
  'صناديق بلاستيكية قوية، نظيفة، تُقفل بإحكام وتحمي كافة مقتنياتك 100%.',
  'جاهزة للاستعمال مباشرة دون الحاجة لشريط لاصق أو تجهيزات معقدة.',
  'رموز QR ذكية تربط الصناديق بالهاتف لتعرف مكان كل غرض بلمسة واحدة.',
  'خدمة توصيل واستلام عند باب المنزل وصفر نفايات داخل بيتك الجديد.',
];

const targetGroups = [
  'الأسر',
  'طلاب الجامعات',
  'الموظفون',
  'المكاتب والشركات',
  'كبار السن',
  'الجمعيات',
];

export default function WhyChooseSection() {
  return (
    <section
      id="why-choose"
      dir="rtl"
      className="w-full bg-white py-12 lg:py-[96px] border border-[#EFF2FF] font-sans overflow-x-clip"
    >
      <div className="app-container max-w-[1168px] px-4 sm:px-6 flex flex-col gap-8 lg:gap-10 min-w-0">
        <SectionHeader
          title='لماذا تختار "kan Go Box"'
          subtitle="نقدم تجربة متطورة تختصر وقتك وتحافظ على منقولاتك الثمينة بأقل مجهود ممكن."
          subtitleClassName="max-w-none text-[13px] sm:text-[14px] leading-[22px] text-text-secondary"
        />

        {/* Comparison Cards Grid: النقل التقليدي على اليمين ومنظومة Kan Go Box على اليسار */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 min-w-0">
          {/* بطاقة النقل التقليدي المرهق (يمين) */}
          <Card className="!bg-[#E5EAF2]/40 rounded-[16px] border border-[#EFF2FF] p-6 lg:p-[32px] flex flex-col justify-between gap-6 min-w-0">
            <div className="flex flex-col gap-5 min-w-0">
              <div className="flex items-center justify-start gap-3 min-w-0">
                <div className="w-[40px] h-[40px] rounded-[12px] bg-[#BA1A1A]/15 flex items-center justify-center shrink-0">
                  <X
                    size={18}
                    strokeWidth={2.5}
                    className="text-[#BA1A1A]"
                  />
                </div>

                <h3 className="text-black font-sans text-[18px] font-bold leading-[28px] text-right min-w-0">
                  النقل التقليدي المرهق
                </h3>
              </div>

              <ul className="flex flex-col gap-3.5 min-w-0">
                {traditionalPoints.map((item) => (
                  <li
                    key={item}
                    dir="rtl"
                    className="flex items-start gap-2.5 text-right text-[13px] sm:text-[14px] font-normal leading-[20px] text-black min-w-0"
                  >
                    <XCircle
                      size={17}
                      strokeWidth={2}
                      className="text-[#BA1A1A] shrink-0 mt-0.5"
                    />
                    <span className="min-w-0 flex-1 text-right">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-[#BA1A1A]/20 text-right">
              <p className="text-[#BA1A1A] font-sans text-[12px] sm:text-[13px] font-bold leading-[18px]">
                هدر مالي كبير + فوضى تستمر لأسابيع
              </p>
            </div>
          </Card>

          {/* بطاقة منظومة Kan Go Box المبتكرة (يسار) */}
          <Card className="!bg-[#E5EAF2]/40 rounded-[16px] border border-[#EFF2FF] p-6 lg:p-[32px] flex flex-col justify-between gap-6 min-w-0">
            <div className="flex flex-col gap-5 min-w-0">
              <div className="flex items-center justify-start gap-3 min-w-0">
                <div className="w-[40px] h-[40px] rounded-[12px] bg-[#FEA619]/20 flex items-center justify-center shrink-0">
                  <Check
                    size={18}
                    strokeWidth={2.5}
                    className="text-[#F59E0B]"
                  />
                </div>

                <h3 className="text-black font-sans text-[18px] font-bold leading-[28px] text-right min-w-0">
                  منظومة &quot;Kan Go Box&quot; المبتكرة
                </h3>
              </div>

              <ul className="flex flex-col gap-3.5 min-w-0">
                {innovativePoints.map((item) => (
                  <li
                    key={item}
                    dir="rtl"
                    className="flex items-start gap-2.5 text-right text-[13px] sm:text-[14px] font-normal leading-[20px] text-black min-w-0"
                  >
                    <CheckCircle2
                      size={17}
                      strokeWidth={2}
                      className="text-[#F59E0B] shrink-0 mt-0.5"
                    />
                    <span className="min-w-0 flex-1 text-right">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-[#F59E0B]/30 text-right">
              <p className="text-[#F59E0B] font-sans text-[12px] sm:text-[13px] font-bold leading-[18px]">
                توفير 50% من الوقت + حماية تامة وراحة بال مطلقة
              </p>
            </div>
          </Card>
        </div>

        {/* لمن نقدم خدماتنا؟ */}
        <div className="mt-2 md:mt-4 bg-surface md:bg-transparent rounded-[24px] md:rounded-none p-6 md:p-0 md:border-t md:border-surface md:pt-8 flex flex-col gap-4 md:gap-0 min-w-0">
          <h3 className="text-center text-primary text-[16px] font-extrabold md:mb-4">
            لمن نقدم خدماتنا؟
          </h3>

          <div className="flex flex-wrap justify-center items-center gap-2 md:mb-7">
            {targetGroups.map((group) => (
              <span
                key={group}
                className="px-4 py-2 rounded-full border border-surface text-text-primary text-[11px] font-bold bg-white"
              >
                {group}
              </span>
            ))}
          </div>

          <div className="w-full md:w-auto flex justify-center">
            <Button
              to="/booking"
              variant="accent"
              className="w-full md:w-auto min-w-[120px] h-[44px] text-[13px] font-bold rounded-[12px]"
            >
              احجز الآن
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}