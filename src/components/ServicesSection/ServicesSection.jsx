import {
  Box,
  Truck,
  PackageCheck,
  Wrench,
  Warehouse,
  QrCode,
} from "lucide-react";

import Button from "../Button/Button";
import Card from "../Card/Card";
import SectionHeader from "../SectionHeader/SectionHeader";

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
  "المكاتب والشركات",
  "كبار السن",
  "الجمعيات",
];

export default function ServicesSection() {
  return (
    <section
      id="services"
      dir="rtl"
      className="w-full bg-white py-10 md:py-16 font-sans"
    >
      <div className="app-container max-w-[1152px] px-4 md:px-0">
        <SectionHeader
          title="خدماتنا"
          subtitle="حلول لوجستية متكاملة مصممة خصيصاً لتجربة نقل مريحة وفعالة من المنازل."
          subtitleClassName="max-w-none text-[12px] md:text-[13px] leading-6 text-text-primary"
          className="mb-6 md:mb-8"
        />

        {/* Services Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <Card
                key={service.id}
                className="min-h-[175px] md:min-h-[185px] bg-white border border-surface rounded-[16px] md:rounded-xl p-5 flex flex-col items-center text-center shadow-[0_3px_12px_rgba(0,0,0,0.04)] hover:shadow-md hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-11 h-11 bg-surface rounded-xl flex items-center justify-center mb-3">
                  <Icon size={22} strokeWidth={2} className="text-primary" />
                </div>

                <h3 className="text-text-primary text-[15px] font-extrabold mb-2">
                  {service.title}
                </h3>

                <p className="text-text-secondary text-[12px] md:text-[11px] leading-[19px]">
                  {service.description}
                </p>
              </Card>
            );
          })}
        </div>

        {/* Target Groups: مطابق لصندوق الموبايل (rounded-24px, p-6, gap-4, bg-surface) */}
        <div className="mt-6 md:mt-8 bg-surface md:bg-transparent rounded-[24px] md:rounded-none p-6 md:p-0 md:border-t md:border-surface md:pt-6 flex flex-col gap-4 md:gap-0">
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
