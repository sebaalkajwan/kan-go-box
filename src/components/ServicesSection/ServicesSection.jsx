import {
  Box,
  Truck,
  PackageCheck,
  Wrench,
  Warehouse,
  QrCode,
} from "lucide-react";

import Button from "../Button/Button";

const services = [
  {
    id: 1,
    icon: Box,
    title: "تأجير الصناديق القوية",
    description:
      "صناديق بلاستيكية متينة وآمنة توفر حماية مثالية لنقل الأغراض القيمة وتحافظ على سلامة الأمتعة.",
  },
  {
    id: 2,
    icon: Truck,
    title: "النقل المنظم",
    description:
      "شاحنات مجهزة وفريق نقل مدرب يضمن لك نقل أثاثك ومقتنياتك بكل سهولة وأمان واحترافية.",
  },
  {
    id: 3,
    icon: PackageCheck,
    title: "تغليف الأدوات الهشة",
    description:
      "مواد حماية عالية الجودة وتغليف احترافي يضمن سلامة مقتنياتك القابلة للكسر أثناء النقل.",
  },
  {
    id: 4,
    icon: Wrench,
    title: "فك وتركيب الأثاث",
    description:
      "فنيون متخصصون في فك وتركيب الأثاث والمطابخ والخزائن بعناية ودقة لضمان سلامتها.",
  },
  {
    id: 5,
    icon: Warehouse,
    title: "التخزين المؤقت",
    description:
      "مستودعات آمنة ومجهزة ونظيفة لتخزين أثاثك ومقتنياتك لفترات مؤقتة حسب احتياجاتك.",
  },
  {
    id: 6,
    icon: QrCode,
    title: "تتبع الصناديق برمز QR",
    description:
      "رمز استجابة سريع لكل صندوق يمنحك إمكانية تتبع مقتنياتك ومعرفة مكانها بسهولة.",
  },
];

const targetGroups = [
  "الأسر",
  "طلاب الجامعات",
  "الموظفون",
  "المطاعم والشركات",
  "كبار السن",
  "الجمعيات",
];

export default function ServicesSection() {
  return (
    <section
      id="services"
      dir="rtl"
      className="w-full bg-white px-4 py-14 md:py-16 font-[Cairo]"
    >
      <div className="max-w-[1152px] mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-8">
          <h2 className="text-[#0017B2] text-[28px] md:text-[30px] font-extrabold">
            خدماتنا
          </h2>

          <div className="w-[40px] h-[3px] bg-[#FDD21E] rounded-full mx-auto mt-3 mb-3" />

          <p className="text-[#333333] text-[12px] md:text-[13px] leading-6">
            حلول لوجستية متكاملة مصممة خصيصاً لتجربة نقل مريحة وفعالة من
            المنازل.
          </p>
        </div>

        {/* Services Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article
                key={service.id}
                className="min-h-[185px] bg-white border border-[#E9EDF3] rounded-xl p-5 flex flex-col items-center text-center shadow-[0_3px_12px_rgba(0,0,0,0.04)] hover:shadow-md hover:-translate-y-1 transition-all duration-300"
              >
                {/* Icon */}
                <div className="w-11 h-11 bg-[#F0F1F4] rounded-xl flex items-center justify-center mb-3">
                  <Icon size={22} strokeWidth={2} className="text-[#0017B2]" />
                </div>

                {/* Title */}
                <h3 className="text-[#111111] text-[15px] font-extrabold mb-2">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-[#555555] text-[11px] leading-[19px]">
                  {service.description}
                </p>
              </article>
            );
          })}
        </div>

        {/* Target Groups */}
        <div className="border-t border-[#E9EDF3] mt-8 pt-6">
          <h3 className="text-center text-[#0017B2] text-[16px] font-extrabold mb-4">
            لمن نقدم خدماتنا؟
          </h3>

          <div className="flex flex-wrap justify-center items-center gap-2 mb-7">
            {targetGroups.map((group) => (
              <span
                key={group}
                className="px-4 py-2 rounded-full border border-[#E9EDF3] text-[#333333] text-[11px] font-bold bg-white"
              >
                {group}
              </span>
            ))}
          </div>

          {/* Booking Button */}
          <div className="flex justify-center">
            <Button
              to="/booking"
              variant="accent"
              className="min-w-[120px] h-[44px] text-[13px]"
            >
              احجز الآن
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
