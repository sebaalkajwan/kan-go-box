import { useRef, useState } from "react";

import HeroSection from "../components/HeroSection/HeroSection";
import WhyChooseSection from "../components/WhyChooseSection/WhyChooseSection";
import QuoteFormSection from "../components/QuoteFormSection/QuoteFormSection";
import HowItWorksSection from "../components/HowItWorksSection/HowItWorksSection";
import MobileBottomNav from "../components/MobileBottomNav/MobileBottomNav";

const SLIDES = [
  { id: "hero-why", label: "الرئيسية ولماذا يختارنا العملاء" },
  { id: "quote", label: "هل تخطط لنقلة قريباً" },
  { id: "how-it-works", label: "كيف نعمل" },
];

export default function HomePage() {
  const [activeSlide, setActiveSlide] = useState(0);
  const touchStart = useRef({ x: 0, y: 0 });

  const handleTouchStart = (e) => {
    touchStart.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
  };

  const handleTouchEnd = (e) => {
    const deltaX = touchStart.current.x - e.changedTouches[0].clientX;
    const deltaY = touchStart.current.y - e.changedTouches[0].clientY;

    // تجاهل السحب القصير أو السحب العمودي
    if (Math.abs(deltaX) < 50) return;
    if (Math.abs(deltaX) < Math.abs(deltaY)) return;

    // السحب لليسار: الانتقال للشاشة التالية
    if (deltaX > 0) {
      setActiveSlide((current) => Math.min(current + 1, SLIDES.length - 1));
    }
    // السحب لليمين: العودة للشاشة السابقة
    else {
      setActiveSlide((current) => Math.max(current - 1, 0));
    }
  };

  return (
    <div className="w-full bg-white font-sans" dir="rtl">
      {/* Mobile Carousel + Desktop Normal Layout */}
      <div
        dir="ltr"
        className="w-full overflow-hidden touch-pan-y md:overflow-visible"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className="
            flex flex-row-reverse items-start
            w-[300%]
            transition-transform duration-500 ease-in-out
            md:!w-full md:!flex-col md:!transform-none md:!transition-none
          "
          style={{
            transform: `translate3d(-${activeSlide * 33.333333}%, 0, 0)`,
          }}
        >
          {/* 1. أقصى اليمين (البداية): Hero + لماذا يختارنا العملاء */}
          <div dir="rtl" className="w-1/3 shrink-0 md:!w-full">
            <HowItWorksSection />
          </div>

          {/* 2. المنتصف: هل تخطط لنقلة قريباً؟ */}
          <div dir="rtl" className="w-1/3 shrink-0 md:!w-full">
            <QuoteFormSection />
          </div>

          {/* 3. أقصى اليسار (النهاية): كيف نعمل */}
          <div dir="rtl" className="w-1/3 shrink-0 md:!w-full">

                        <HeroSection />
            <WhyChooseSection />
          </div>
        </div>
      </div>

      {/* Mobile Pagination */}
      <div className="flex md:hidden justify-center items-center gap-2 py-4 bg-white">
        {SLIDES.map((slide, index) => (
          <button
            key={slide.id}
            type="button"
            onClick={() => setActiveSlide(index)}
            aria-label={`الانتقال إلى ${slide.label}`}
            aria-current={activeSlide === index ? "step" : undefined}
            className={`
              h-[7px] rounded-full transition-all duration-300
              ${
                activeSlide === index
                  ? "w-6 bg-[#06188E]"
                  : "w-[7px] bg-[#CBD5E1]"
              }
            `}
          />
        ))}
      </div>
       <MobileBottomNav />
    </div>
  );
}