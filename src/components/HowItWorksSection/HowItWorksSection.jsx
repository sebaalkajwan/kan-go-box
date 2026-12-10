import { Link } from "react-router-dom";
import SectionHeader from "../SectionHeader/SectionHeader";
import {
  FileText,
  ClipboardCheck,
  Package,
  ArrowLeftRight,
  ShieldCheck,
} from "lucide-react";

const STEPS = [
  {
    id: 1,
    title: "طلب عرض سعر",
    description: "أرسل طلبك واحصل على سعر سريع",
    Icon: FileText,
    badgeBg: "bg-[#EEF2FF] text-[#1E3A8A]",
  },
  {
    id: 2,
    title: "تأكيد التفاصيل",
    description: "تواصل لتحديد تفاصيل النقل والموعد",
    Icon: ClipboardCheck,
    badgeBg: "bg-[#FEF9C3] text-[#CA8A04]",
  },
  {
    id: 3,
    title: "التغليف والدعم",
    description: "نوفر صناديق آمنة ومبطنة لحماية كاملة",
    Icon: Package,
    badgeBg: "bg-[#EEF2FF] text-[#1E3A8A]",
  },
  {
    id: 4,
    title: "يوم النقل",
    description: "فريق محترف في الموعد المحدد وبأمان",
    Icon: ArrowLeftRight,
    badgeBg: "bg-[#FEF9C3] text-[#CA8A04]",
  },
  {
    id: 5,
    title: "التسليم الآمن",
    description: "استلم أثاثك بسلامة وراحة بال تامة",
    Icon: ShieldCheck,
    badgeBg: "bg-[#DCFCE7] text-[#16A34A]",
  },
];

export default function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      dir="rtl"
      className="w-full bg-white md:bg-[#F3F4F8] font-sans"
    >
      <div className="mx-auto w-full max-w-[1216px] px-4 py-4 sm:px-6 md:py-10 lg:px-8">
        {/* Section Title */}
        <div className="mb-5 text-center md:mb-10">
          <SectionHeader
            title="كيف نعمل"
            subtitle="خطوات بسيطة لنقل آمن ومريح"
            className="text-center"
            titleClassName="text-[19px] md:text-[24px] font-extrabold text-[#111827]"
            subtitleClassName="text-[11px] md:text-[13px] text-[#7E8794] mt-1"
          />
        </div>

        {/* Desktop Timeline */}
        <div className="relative hidden min-h-[205px] md:block">
          <svg
            className="absolute inset-x-0 top-[35px] z-0 h-[100px] w-full"
            viewBox="0 0 1152 100"
            preserveAspectRatio="none"
            fill="none"
          >
            <path
              d="M 75 20
                 C 150 20, 150 80, 225 80
                 S 300 20, 375 20
                 S 450 80, 525 80
                 S 600 20, 675 20
                 S 750 80, 825 80
                 S 900 20, 975 20
                 S 1050 80, 1125 80"
              stroke="#C9D6DF"
              strokeWidth="2"
              strokeDasharray="3 5"
            />
          </svg>

          <div className="relative z-10 grid grid-cols-5 gap-3">
            {STEPS.map(({ id, title, description }) => {
              const isRaised = id % 2 !== 0;

              return (
                <div
                  key={id}
                  className="relative flex min-w-0 flex-col items-center"
                >
                  <div
                    className={`absolute z-20 flex h-9 w-9 items-center justify-center rounded-full border-[3px] border-[#F3F4F8] text-sm font-bold shadow-sm ${
                      id === 5
                        ? "bg-[#FDD21E] text-[#0D3043]"
                        : "bg-[#10294D] text-white"
                    }`}
                    style={{
                      top: isRaised ? "10px" : "40px",
                    }}
                  >
                    {id}
                  </div>

                  <div
                    className={`mt-[65px] flex min-h-[85px] w-full max-w-[180px] flex-col items-center justify-center rounded-xl border border-[#E8EDF2] bg-white px-2 py-3 text-center shadow-[0_2px_8px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-md ${
                      isRaised ? "translate-y-0" : "translate-y-[30px]"
                    }`}
                  >
                    <h3 className="mb-2 text-[12px] font-extrabold text-[#0D3043]">
                      {title}
                    </h3>

                    <p className="text-[10px] leading-[1.7] text-[#788493]">
                      {description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile Timeline (مطابق للصورة الثالثة) */}
        <div className="relative mx-auto max-w-[360px] md:hidden">
          <div className="space-y-3">
            {STEPS.map(({ id, title, description, Icon, badgeBg }) => {
              const isEven = id % 2 === 0;

              return (
                <div
                  key={id}
                  className="relative flex items-center justify-between gap-3 rounded-[16px] border border-[#EEF2F7] bg-white px-3.5 py-3 shadow-[0_3px_14px_rgba(15,23,42,0.04)]"
                >
                  {/* خط منقط يصل بين الكروت */}
                  {id < STEPS.length && (
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute -bottom-3 h-3 w-8 border-dashed border-[#CBD5E1] ${
                        isEven
                          ? "right-8 border-r-2 rounded-tr-lg"
                          : "left-8 border-l-2 rounded-tl-lg"
                      }`}
                    />
                  )}

                  {!isEven ? (
                    <>
                      {/* خطوات فردية: رقم على اليمين، نص في المنتصف، أيقونة على اليسار */}
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#06188E] text-[11px] font-bold text-white">
                        {id}
                      </span>

                      <div className="min-w-0 flex-1 text-right">
                        <h3 className="text-[12.5px] font-extrabold text-[#111827]">
                          {title}
                        </h3>
                        <p className="text-[10px] text-[#7E8794] mt-0.5 leading-[1.5]">
                          {description}
                        </p>
                      </div>

                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] ${badgeBg}`}
                      >
                        <Icon size={17} strokeWidth={1.9} />
                      </div>
                    </>
                  ) : (
                    <>
                      {/* خطوات زوجية: أيقونة على اليمين، نص في المنتصف، رقم على اليسار */}
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] ${badgeBg}`}
                      >
                        <Icon size={17} strokeWidth={1.9} />
                      </div>

                      <div className="min-w-0 flex-1 text-right">
                        <h3 className="text-[12.5px] font-extrabold text-[#111827]">
                          {title}
                        </h3>
                        <p className="text-[10px] text-[#7E8794] mt-0.5 leading-[1.5]">
                          {description}
                        </p>
                      </div>

                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#06188E] text-[11px] font-bold text-white">
                        {id}
                      </span>
                    </>
                  )}
                </div>
              );
            })}
          </div>

          {/* بطاقة الدعوة لاتخاذ إجراء في الأسفل */}
          <div className="mt-4 rounded-[18px] bg-[#FEFCE8] border border-[#FEF08A] px-4 py-4 text-center shadow-[0_3px_12px_rgba(250,204,21,0.12)]">
            <h3 className="text-[13.5px] font-extrabold text-[#111827]">
              جاهز لبدء رحلة الانتقال؟
            </h3>

            <Link
              to="/booking"
              className="
                mt-3 w-full h-[38px]
                flex items-center justify-center
                rounded-[10px]
                bg-[#06188E] hover:bg-[#041270]
                text-white text-[11.5px] font-bold
                transition-colors
              "
            >
              احجز خدمتك الآن
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}