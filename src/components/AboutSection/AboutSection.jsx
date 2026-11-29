import { Package, Sparkles, ClipboardList } from "lucide-react";

const features = [
  {
    id: 1,
    icon: Package,
    title: "صناديق بلاستيكية صلبة",
    description:
      "مصنوعة من البوليمر عالي الكثافة المقاوم للماء والصدمات، بمقابض مريحة وأقفال محكمة تمنع دخول الغبار وتتحمل أثقل المقتنيات.",
    image: "/images/about-boxes.png",
    alt: "صناديق التخزين البلاستيكية",
  },
  {
    id: 2,
    icon: Sparkles,
    title: "تعقيم فندقي دقيق",
    description:
      "تخضع كافة الصناديق لدورة غسيل وتطهير بخاري بعد كل استخدام، لضمان نظافتها لتعقيم ملابس وأوانيك وألعاب أطفالك في بيئة آمنة تماماً.",
    image: "/images/about-cleaning.png",
    alt: "عملية تنظيف وتعقيم الصناديق",
  },
  {
    id: 3,
    icon: ClipboardList,
    title: "طاقم نقل محترف وموثوق",
    description:
      "فريق عمل سعودي ومشرفون مدربون على أعلى معايير اللياقة والتعامل الحذر مع المقتنيات، وتقنيات فك وتركيب الأثاث بدقة متناهية.",
    image: "/images/about-team.png",
    alt: "فريق العمل أثناء نقل الصناديق",
  },
];

const statistics = [
  {
    value: "QR",
    title: "تتبع ذكي",
    description: "في كافة أنحاء المملكة",
  },
  {
    value: "100%",
    title: "عناية بأغراضك",
    description: "بدون تأخير أو تسويف",
  },
  {
    value: "24/7",
    title: "دعم ومساعدة",
    description: "مع كفالة تعويضية كاملة",
  },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      dir="rtl"
      className="w-full bg-white py-12 px-4 font-[Cairo]"
    >
      <div className="max-w-[1152px] mx-auto">
        {/* Heading */}
        <div className="text-center mb-8">
          <h2 className="text-[30px] font-extrabold text-[#0017B2]">من نحن</h2>

          <div className="w-[40px] h-[3px] bg-[#FDD21E] mx-auto mt-3 mb-3 rounded-full" />

          <p className="max-w-[650px] mx-auto text-[13px] leading-[22px] text-[#333333]">
            انطلقت فكرة لوضع حد لمعاناة شراء وتجميع الكراتين الضعيفة ومخاطر كسر
            الأغراض الثمينة. صممنا منظومة لوجستية متكاملة تمنحك راحة البال من
            اللحظة الأولى وحتى الاستقرار في مسكنك أو مكتبك الجديد.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <article
                key={feature.id}
                className="bg-white rounded-xl border border-gray-100 p-4 shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <div className="flex justify-start mb-3">
                  <div className="w-10 h-10 bg-[#F0F1F4] rounded-lg flex items-center justify-center">
                    <Icon size={21} className="text-[#0017B2]" />
                  </div>
                </div>

                <h3 className="text-[#0017B2] text-[16px] font-extrabold mb-2">
                  {feature.title}
                </h3>

                <p className="text-[#333333] text-[12px] leading-[22px] min-h-[88px] mb-4">
                  {feature.description}
                </p>

                <div className="w-full h-[140px] overflow-hidden rounded-lg">
                  <img
                    src={feature.image}
                    alt={feature.alt}
                    className="w-full h-full object-cover"
                  />
                </div>
              </article>
            );
          })}
        </div>

        {/* Statistics Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 bg-[#192238] rounded-xl mt-6 px-5 py-5 shadow-sm">
          {statistics.map((item) => (
            <div
              key={item.value}
              className="flex flex-col items-center text-center"
            >
              <span className="text-[#FDD21E] text-[27px] font-extrabold leading-tight">
                {item.value}
              </span>

              <h4 className="text-white text-[13px] font-bold mt-1">
                {item.title}
              </h4>

              <p className="text-gray-200 text-[11px] mt-1">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
