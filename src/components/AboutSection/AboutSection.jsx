import { Package, Sparkles, ClipboardList } from "lucide-react";
import Card from "../Card/Card";
import SectionHeader from "../SectionHeader/SectionHeader";
import aboutBoxes from "../../assets/about-boxes.jpg";
import aboutCleaning from "../../assets/about-cleaning.png";
import abouTeam from "../../assets/about-team.jpg";

const features = [
  {
    id: 1,
    icon: Package,
    title: "صناديق بلاستيكية صلبة",
    description:
      "مصنوعة من البوليمر عالي الكثافة المقاوم للماء والصدمات، بمقابض مريحة وأقفال محكمة تمنع دخول الغبار وتتحمل أثقل المقتنيات.",
    image: aboutBoxes,
    alt: "صناديق التخزين البلاستيكية",
  },
  {
    id: 2,
    icon: Sparkles,
    title: "تعقيم فندقي دقيق",
    description:
      "تخضع كافة الصناديق لدورة غسيل وتطهير بخاري بعد كل استخدام، لضمان نظافتها لتعقيم ملابس وأوانيك وألعاب أطفالك في بيئة آمنة تماماً.",
    image: aboutCleaning,
    alt: "عملية تنظيف وتعقيم الصناديق",
  },
  {
    id: 3,
    icon: ClipboardList,
    title: "طاقم نقل محترف وموثوق",
    description:
      "فريق عمل سوري ومشرفون مدربون على أعلى معايير اللياقة والتعامل الحذر مع المقتنيات، وتقنيات فك وتركيب الأثاث بدقة متناهية.",
    image: abouTeam,
    alt: "فريق العمل أثناء نقل الصناديق",
  },
];

const statistics = [
  {
    id: "support",
    value: "24/7",
    title: "دعم ومساعدة",
    description: "مع كفالة تعويضية كاملة",
  },
  {
    id: "care",
    value: "100%",
    title: "عناية بأغراضك",
    description: "بدون تأخير أو تسويف",
  },
  {
    id: "qr",
    value: "QR",
    title: "تتبع ذكي",
    description: "في كافة أنحاء سوريا",
  },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      dir="rtl"
      className="w-full bg-white py-8 md:py-12 font-sans"
    >
      <div className="app-container max-w-[1152px] px-4 md:px-0 flex flex-col gap-6 md:gap-8">
        <SectionHeader
          title="من نحن"
          subtitle="انطلقت فكرة لوضع حد لمعاناة شراء وتجميع الكراتين الضعيفة ومخاطر كسر الأغراض الثمينة. صممنا منظومة لوجستية متكاملة تمنحك راحة البال من اللحظة الأولى وحتى الاستقرار في مسكنك أو مكتبك الجديد."
          subtitleClassName="max-w-[650px] text-[14px] leading-[22.75px] font-normal text-text-secondary"
          className="max-w-[650px] mx-auto text-center"
        />

        {/* Feature Cards: تباعد 16px بالموبايل و 24px بالديسكتوب */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <Card
                key={feature.id}
                className="bg-white rounded-[12px] border border-surface p-5 md:p-6 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col"
              >
                {/* بالموبايل الأيقونة والعنوان بسطر واحد متمركزين، وبالديسكتوب فوق بعض */}
                <div className="flex flex-row md:flex-col items-center md:items-start justify-center md:justify-start gap-2.5 md:gap-0 mb-2.5 md:mb-0">
                  <div className="w-9 h-9 md:w-10 md:h-10 bg-surface rounded-lg flex items-center justify-center md:mb-3 shrink-0">
                    <Icon size={20} className="text-primary" />
                  </div>

                  <h3 className="text-primary text-[16px] md:text-[18px] font-bold leading-[26px] md:mb-2">
                    {feature.title}
                  </h3>
                </div>

                <p className="text-black text-[13px] md:text-[14px] font-normal leading-[22px] md:leading-[22.75px] text-center md:text-right md:min-h-[91px] mb-4">
                  {feature.description}
                </p>

                <div className="w-full h-[176px] md:h-[140px] overflow-hidden rounded-[12px] mt-auto">
                  <img
                    src={feature.image}
                    alt={feature.alt}
                    className="w-full h-full object-cover"
                  />
                </div>
              </Card>
            );
          })}
        </div>

        {/* Statistics Bar */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-6 bg-text-primary text-white rounded-xl p-6 shadow-sm">
          {statistics.map((item) => (
            <div
              key={item.id}
              className="flex flex-col items-center text-center"
            >
              <span className="text-accent text-[32px] md:text-[36px] font-bold leading-[42px] md:leading-[46px] tracking-[-0.36px]">
                {item.value}
              </span>

              <h4 className="text-white text-[14px] font-semibold leading-[20px] mt-1">
                {item.title}
              </h4>

              <p className="text-surface/85 text-[14px] font-semibold leading-[20px]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
