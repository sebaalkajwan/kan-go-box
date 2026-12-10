import { useMemo } from "react";
import { LoaderCircle } from "lucide-react";

import SectionHeader from "../components/SectionHeader/SectionHeader";
import BoxSelector from "../components/Booking/BoxSelector";
import ExtraServices from "../components/Booking/ExtraServices";
import BookingSummary from "../components/Booking/BookingSummary";
import MobileBottomNav from "../components/MobileBottomNav/MobileBottomNav";
import Button from "../components/Button/Button";
import { useBookingData } from "../hooks/useBookingData";
import useBooking from "../hooks/useBooking";

export default function BookingPage() {
  const { data, isLoading, isError } = useBookingData();

  const {
    housingType,
    quantities,
    selectedServices,
    bubbleWrap,
    protectiveLabels,
    handleHousingChange,
    handleQuantityChange,
    handleServiceToggle,
    setBubbleWrap,
    setProtectiveLabels,
  } = useBooking();

  const total = useMemo(() => {
    if (!data) return 0;

    const boxesTotal = data.boxes.reduce(
      (sum, box) => sum + box.price * (quantities[box.id] || 0),
      0
    );

    const servicesTotal = data.extraServices
      .filter((service) => selectedServices.includes(service.id))
      .reduce((sum, service) => sum + service.price, 0);

    return boxesTotal + servicesTotal;
  }, [data, quantities, selectedServices]);

  if (isLoading) {
    return (
      <div className="min-h-[400px] flex items-center justify-center">
        <LoaderCircle className="animate-spin text-primary" size={35} />
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="py-20 text-center text-red-500">
        حدث خطأ أثناء تحميل بيانات الحجز.
      </div>
    );
  }

  return (
    <main
      dir="rtl"
      className="w-full bg-[#F8F9FB] pb-24 md:pb-10 font-sans overflow-x-clip"
    >
      <section className="bg-[#F4F6FC] border-b border-[#E5EAF1]">
        <div className="app-container py-4 md:py-5">
          <div className="hidden md:block">
            <SectionHeader
              title="حاسبة الصناديق وبيانات الحجز"
              subtitle="احسب عدد الصناديق المناسبة لاحتياجاتك وحدد خياراتك وخدماتك بكل سهولة."
            />
          </div>

          <div className="flex items-center justify-between md:justify-center max-w-[540px] mx-auto mt-1 md:mt-5 gap-1.5 sm:gap-3 text-[11px] sm:text-xs">
            <span className="inline-flex items-center gap-1.5 font-extrabold text-[#0F2042] md:text-primary shrink-0">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#FDD21E] text-[11px] font-black text-[#172033]">
                1
              </span>
              <span>حاسبة الصناديق</span>
            </span>

            <span className="h-[1px] flex-1 max-w-[36px] bg-[#CBD5E1] md:hidden" />
            <span className="hidden md:inline text-gray-300">────</span>

            <span className="inline-flex items-center gap-1 text-gray-500 shrink-0">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#E2E8F0] text-[11px] font-bold text-[#64748B]">
                2
              </span>
              <span>بيانات النقل</span>
            </span>

            <span className="h-[1px] flex-1 max-w-[36px] bg-[#CBD5E1] md:hidden" />
            <span className="hidden md:inline text-gray-300">────</span>

            <span className="inline-flex items-center gap-1 text-gray-500 shrink-0">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#E2E8F0] text-[11px] font-bold text-[#64748B]">
                3
              </span>
              <span>تأكيد الحجز</span>
            </span>
          </div>
        </div>
      </section>

      <section className="py-5 md:py-7">
        <div className="app-container min-w-0">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,2fr)_minmax(280px,1fr)] gap-6 items-start">
            <div className="min-w-0">
              <BoxSelector
                boxes={data.boxes}
                quantities={quantities}
                onQuantityChange={handleQuantityChange}
                housingType={housingType}
                onHousingChange={handleHousingChange}
                bubbleWrap={bubbleWrap}
                setBubbleWrap={setBubbleWrap}
                protectiveLabels={protectiveLabels}
                setProtectiveLabels={setProtectiveLabels}
              />

              <ExtraServices
                services={data.extraServices}
                selectedServices={selectedServices}
                onToggle={handleServiceToggle}
              />

              {/* في الموبايل ينقلك زر التالي إلى صفحة ملخص الحجز المستقلة */}
              <div className="mt-5 md:hidden">
                <Button
                  to="/booking-summary"
                  variant="accent"
                  className="flex h-[48px] w-full items-center justify-center rounded-[12px] !bg-[#FDD21E] text-sm font-extrabold !text-[#172033] shadow-xs hover:brightness-95"
                >
                  التالي
                </Button>
              </div>
            </div>

            {/* ملخص التكلفة يظهر في الشاشات الكبيرة فقط */}
            <aside className="hidden lg:block min-w-0 lg:sticky lg:top-24">
              <BookingSummary
                boxes={data.boxes}
                quantities={quantities}
                services={data.extraServices}
                selectedServices={selectedServices}
                total={total}
              />
            </aside>
          </div>
        </div>
      </section>

      <MobileBottomNav />
    </main>
  );
}