import {
  Users,
  Heart,
  BadgeDollarSign,
  ShieldCheck,
  Clock3,
  Truck,
} from "lucide-react";

import SectionHeader from "../SectionHeader/SectionHeader";

const FEATURES = [
  { id: 1, title: "فريق نقل خبير", Icon: Users },
  { id: 2, title: "عناية فائقة بالأثاث", Icon: Heart },
  { id: 3, title: "أسعار ثابتة وواضحة", Icon: BadgeDollarSign },
  { id: 4, title: "شاحنات نظيفة ومجهزة", Icon: Truck },
  { id: 5, title: "وصول في الموعد", Icon: Clock3 },
  { id: 6, title: "نقل مؤمن بالكامل", Icon: ShieldCheck },
];

export default function WhyChooseSection() {
  return (
    <section id="why-choose" dir="rtl" className="w-full bg-white font-sans">
      <div className="mx-auto w-full max-w-[1440px] px-4 py-3 md:px-6 md:py-[56px]">
        {/* العنوان */}
        <div className="mb-4 md:mb-8">
          <SectionHeader
            title="لماذا يختارنا العملاء"
            className="text-center"
            titleClassName="text-[17px] md:text-[22px] font-extrabold text-[#111827]"
            subtitleClassName="hidden"
          />
        </div>

        {/* المزايا */}
        <div
          className="
            grid grid-cols-3
            gap-2.5
            mx-auto max-w-[1100px]
            md:grid-cols-6 md:gap-4
          "
        >
          {FEATURES.map(({ id, title, Icon }) => (
            <div
              key={id}
              className="
                min-w-0 min-h-[88px]
                flex flex-col items-center justify-center
                gap-2 px-2 py-3
                rounded-[14px]
                border border-[#F1F5F9]
                bg-white
                shadow-[0_3px_12px_rgba(15,23,42,0.04)]
                md:border-0 md:rounded-none md:shadow-none
              "
            >
              <div
                className="
                  flex h-[34px] w-[34px]
                  md:h-[42px] md:w-[42px]
                  shrink-0 items-center justify-center
                  rounded-full bg-[#EEF2FF]
                "
              >
                <Icon
                  className="h-[16px] w-[16px] md:h-5 md:w-5 text-[#1E3A8A]"
                  strokeWidth={1.9}
                />
              </div>

              <p
                className="
                  text-center text-[10.5px] md:text-[11px]
                  font-bold leading-[1.45] text-[#1E293B]
                "
              >
                {title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}