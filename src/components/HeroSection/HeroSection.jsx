import { ChevronLeft } from "lucide-react";
import heroImage from "../../assets/hero.png";
import mobileHeroImage from "../../assets/heroimage.png";
import Button from "../Button/Button";

export default function HeroSection() {
  return (
    <section dir="rtl" className="w-full bg-white font-sans">
      {/* ================= DESKTOP ================= */}
      <div
        className="hidden md:flex relative w-full h-[588px] items-center overflow-hidden"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="relative w-full max-w-[1440px] mx-auto px-6 lg:px-10 flex justify-start">
          <div className="w-[48%] max-w-[600px] flex flex-col items-start text-right">
            <h1 className="text-[36px] lg:text-[40px] font-extrabold text-black leading-[1.4] mb-5">
              أمان شحنتك ووقتك
              <br />
              مسؤوليتنا الكاملة.
            </h1>

            <p className="text-[14px] text-gray-600 leading-[1.9] max-w-[520px] mb-7">
              ودّع فوضى الكرتون المهدر وتلف المقتنيات. نوفر لك صناديق بلاستيكية
              معقمة، فائقة المتانة، بنظام تتبع ذكي يضمن وصول كل قطعة بأمان تام.
            </p>

            <Button
              to="/booking"
              variant="primary"
              className="min-w-[185px] h-[44px] px-6 text-[14px] font-bold rounded-[10px] shadow-md"
            >
              احسب تكلفتك واحجز الآن
            </Button>
          </div>
        </div>
      </div>

      {/* ================= MOBILE ================= */}
      <div className="md:hidden w-full px-3 pt-2.5 pb-2">
        <div className="w-full mx-auto bg-white border border-[#EEF2F7] rounded-[24px] p-3.5 shadow-[0_6px_24px_rgba(15,23,42,0.06)] flex flex-col items-center text-center gap-3.5">
          {/* صورة الشاحنة والصناديق */}
          <div className="w-full h-[175px] shrink-0 overflow-hidden rounded-[16px]">
            <img
              src={mobileHeroImage}
              alt="شاحنة Kan Go Box وصناديق النقل"
              className="w-full h-full object-cover object-center"
            />
          </div>

          {/* العنوان */}
          <h1 className="text-[19px] font-extrabold text-[#111827] leading-[1.42]">
            أمان شحنتك ووقتك مسؤوليتنا
            <br />
            الكاملة.
          </h1>

          {/* الوصف */}
          <p className="text-[11px] font-normal text-[#7E8794] leading-[1.65] max-w-[310px]">
            ودّع فوضى الكرتون وتلف المقتنيات... تتبع ذكي وضمان كامل لسلامة
            أثاثك.
          </p>

          {/* زر الحجز */}
          <Button
            to="/booking"
            variant="primary"
            className="w-full h-[44px] bg-[#06188E] hover:bg-[#041270] text-white text-[12.5px] font-bold rounded-[12px] shadow-sm flex items-center justify-center gap-1.5"
          >
            <span>احسب تكلفتك واحجز الآن</span>
            <ChevronLeft size={16} strokeWidth={2.4} />
          </Button>
        </div>
      </div>
    </section>
  );
}