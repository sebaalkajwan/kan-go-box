import { useState } from "react";
import { Check, Truck, QrCode } from "lucide-react";
import { Link } from "react-router-dom";
import workerImage from "../../assets/about-team.jpg";

const housingOptions = [
  { id: "studio", title: "استوديو" },
  { id: "apartment", title: "شقة 3 غرف" },
  { id: "villa", title: "فيلا" },
];

const mobileBenefits = [
  "عروض أسعار سريعة ومناسبة",
  "بدون أي تكاليف خفية",
];

const desktopBenefits = [
  "عروض أسعار سريعة ومناسبة",
  "بدون أي تكاليف خفية",
  "تأمين شامل على المنقولات",
  "فريق محلي محترف وموثوق",
];

export default function QuoteFormSection() {
  const [selectedHousing, setSelectedHousing] = useState("apartment");

  return (
    <section
      id="quick-start"
      dir="rtl"
      className="w-full bg-[#F8FAFC] md:bg-[#F4F6FA] py-3 md:py-16 font-sans"
    >
      {/* ================= MOBILE LAYOUT (مطابق للصورة الثانية) ================= */}
      <div className="md:hidden w-full max-w-[360px] mx-auto px-4 flex flex-col gap-3.5">
        {/* 1. البطاقة الكحلية العلوية */}
        <div className="w-full rounded-[22px] bg-[#0B1D51] text-white px-4 pt-5 pb-4 shadow-[0_8px_24px_rgba(11,29,81,0.14)] flex flex-col gap-3.5">
          <h2 className="text-[18px] font-extrabold text-center leading-[1.4]">
            هل تخطط لـ <span className="text-[#FDD21E]">نقلة قريباً؟</span>
          </h2>

          <div className="w-full h-[142px] overflow-hidden rounded-[14px]">
            <img
              src={workerImage}
              alt="فريق KanGoBox أثناء تجهيز الصناديق"
              className="w-full h-full object-cover object-center"
            />
          </div>

          <div className="space-y-2 pt-0.5">
            {mobileBenefits.map((benefit, index) => (
              <div
                key={index}
                className="flex items-center justify-end gap-2.5 text-[11.5px] font-medium text-white/95"
              >
                <span>{benefit}</span>
                <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#FDD21E] text-[#0B1D51]">
                  <Check size={10} strokeWidth={3} />
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 2. بطاقة حاسبة الصناديق الذكية */}
        <div className="w-full rounded-[20px] bg-white border border-[#EEF2F7] px-4 py-4 shadow-[0_4px_18px_rgba(15,23,42,0.05)] flex flex-col gap-3">
          <div className="text-center">
            <h3 className="text-[14px] font-extrabold text-[#111827]">
              حاسبة الصناديق الذكية
            </h3>
            <p className="text-[10.5px] text-[#7E8794] mt-0.5">
              تحديد فوري لعدد صناديق ووقت النقل
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {housingOptions.map((option) => {
              const active = selectedHousing === option.id;

              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setSelectedHousing(option.id)}
                  className={`
                    h-[34px] rounded-[9px] text-[11px] font-bold
                    border transition-all
                    ${
                      active
                        ? "border-[#06188E] bg-[#EEF2FF] text-[#06188E]"
                        : "border-[#E5E7EB] bg-white text-[#374151] hover:border-[#CBD5E1]"
                    }
                  `}
                >
                  {option.title}
                </button>
              );
            })}
          </div>

          <Link
            to={`/booking?housing=${selectedHousing}`}
            className="
              w-full h-[40px]
              flex items-center justify-center
              rounded-[10px]
              bg-[#06188E] hover:bg-[#041270]
              text-white text-[12px] font-bold
              transition-colors
            "
          >
            احسب تكلفتك الآن
          </Link>
        </div>

        {/* 3. بطاقة تتبع شحنتك */}
        <div className="w-full rounded-[20px] bg-white border border-[#EEF2F7] px-4 py-3.5 shadow-[0_4px_18px_rgba(15,23,42,0.05)] flex flex-col gap-3">
          <div className="flex items-start justify-between gap-3">
            <div className="text-right">
              <h3 className="text-[13.5px] font-extrabold text-[#111827]">
                تتبع شحنتك
              </h3>
              <p className="text-[10.5px] text-[#7E8794] mt-0.5">
                تتبع حالة شحنتك لحظة بلحظة أو اتصل بفريقنا
              </p>
            </div>

            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-[#EEF2FF] text-[#1E3A8A]">
              <Truck size={18} strokeWidth={1.9} />
            </div>
          </div>

          <Link
            to="/order-tracking"
            className="
              w-full h-[36px]
              flex items-center justify-center
              rounded-[9px]
              bg-[#F3F4F6] hover:bg-[#E5E7EB]
              text-[#111827] text-[11px] font-bold
              transition-colors
            "
          >
            تتبع حالة الطلب
          </Link>
        </div>

        {/* 4. بطاقة اعرف تفاصيل صندوقك */}
        <div className="w-full rounded-[20px] bg-white border border-[#EEF2F7] px-4 py-3.5 shadow-[0_4px_18px_rgba(15,23,42,0.05)] flex flex-col gap-3">
          <div className="flex items-start justify-between gap-3">
            <div className="text-right">
              <h3 className="text-[13.5px] font-extrabold text-[#111827]">
                اعرف تفاصيل صندوقك
              </h3>
              <p className="text-[10.5px] text-[#7E8794] mt-0.5">
                امسح رمز QR لمعرفة ما داخل الصندوق
              </p>
            </div>

            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-[#FFFBEB] text-[#D97706]">
              <QrCode size={18} strokeWidth={1.9} />
            </div>
          </div>

          <Link
            to="/my-boxes"
            className="
              w-full h-[36px]
              flex items-center justify-center
              rounded-[9px]
              bg-[#F3F4F6] hover:bg-[#E5E7EB]
              text-[#111827] text-[11px] font-bold
              transition-colors
            "
          >
            تتبع تفاصيل صندوقك
          </Link>
        </div>
      </div>

      {/* ================= DESKTOP LAYOUT ================= */}
      <div className="hidden md:block max-w-[1280px] mx-auto px-8">
        <div className="grid grid-cols-[0.85fr_1.15fr] w-full overflow-hidden rounded-[24px] bg-white border border-[#E8EDF2] shadow-[0_8px_30px_rgba(15,23,42,0.06)]">
          {/* اللوحة الكحلية */}
          <div className="bg-[#10234B] text-white p-10 flex flex-col gap-6">
            <div className="space-y-3">
              <h2 className="text-[28px] font-extrabold leading-relaxed">
                هل تخطط لـ
                <span className="text-[#FDD21E]"> نقلة قريباً؟</span>
              </h2>

              <p className="text-sm text-white/75 leading-7 max-w-[430px]">
                احصل على عرض سعر سريع من خبراء النقل المحليين لدينا، واستمتع
                بتجربة انتقال مريحة وآمنة.
              </p>
            </div>

            <div className="space-y-3">
              {desktopBenefits.map((benefit, index) => (
                <div key={index} className="flex items-center gap-3 text-sm">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FDD21E] text-[#10234B]">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  <span className="text-white/90">{benefit}</span>
                </div>
              ))}
            </div>

            <div className="w-full h-[220px] overflow-hidden rounded-xl mt-auto">
              <img
                src={workerImage}
                alt="فريق KanGoBox أثناء تجهيز الصناديق"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* لوحة الحاسبة */}
          <div className="bg-white p-10 flex flex-col justify-center gap-6">
            <div className="space-y-2">
              <span className="inline-block rounded-full bg-[#FFF8DA] text-[#A88700] px-3 py-1 text-[10px] font-bold">
                ابدأ رحلتك الآن
              </span>

              <h2 className="text-2xl font-extrabold text-[#10234B]">
                خيارات البدء السريع
              </h2>

              <p className="text-xs text-[#8792A2] leading-6">
                اختر حجم منزلك لتحديد احتياجاتك من الصناديق.
              </p>
            </div>

            <div className="space-y-4">
              <div className="text-center">
                <h3 className="text-sm font-bold text-[#26364A]">
                  حاسبة الصناديق الذكية
                </h3>
                <p className="text-[11px] text-[#94A0AF] mt-1">
                  اختر نوع السكن المناسب لك
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {housingOptions.map((option) => {
                  const active = selectedHousing === option.id;

                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setSelectedHousing(option.id)}
                      className={`
                        min-w-0 rounded-xl border p-3 flex flex-col items-center
                        gap-1 transition-all
                        ${
                          active
                            ? "border-[#06188E] bg-[#EEF2FF] text-[#06188E] shadow-sm"
                            : "border-[#E8EDF2] bg-white text-[#26364A] hover:border-[#CBD5E1]"
                        }
                      `}
                    >
                      <span className="text-xs font-bold text-center">
                        {option.title}
                      </span>
                    </button>
                  );
                })}
              </div>

              <Link
                to={`/booking?housing=${selectedHousing}`}
                className="
                  w-full min-h-[46px]
                  flex items-center justify-center gap-2
                  rounded-lg
                  bg-[#06188E] hover:bg-[#041270]
                  text-white text-sm font-extrabold
                  transition-all shadow-sm
                "
              >
                احسب تكلفتك الآن
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}