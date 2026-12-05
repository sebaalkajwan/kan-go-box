import { useMemo } from "react";
import { LoaderCircle } from "lucide-react";

import SectionHeader from "../components/SectionHeader/SectionHeader";
import BoxSelector from "../components/Booking/BoxSelector";
import ExtraServices from "../components/Booking/ExtraServices";
import BookingSummary from "../components/Booking/BookingSummary";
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
    <main dir="rtl" className="w-full bg-[#F8F9FB] font-sans">
      <section className="bg-[#F4F6FC] border-b border-[#E5EAF1]">
        <div className="app-container py-5">
          <SectionHeader
            title="حاسبة الصناديق وبيانات الحجز"
            subtitle="احسب عدد الصناديق المناسبة لاحتياجاتك وحدد خياراتك وخدماتك بكل سهولة."
          />

          <div className="flex items-center justify-center max-w-[500px] mx-auto mt-5 gap-3 text-xs">
            <span className="font-bold text-primary">① حاسبة الصناديق</span>
            <span className="text-gray-300">────</span>
            <span className="text-gray-500">② بيانات وعناوين النقل</span>
            <span className="text-gray-300">────</span>
            <span className="text-gray-500">③ مراجعة وتأكيد الحجز</span>
          </div>
        </div>
      </section>

      <section className="py-7">
        <div className="app-container">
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
            </div>

            <aside className="min-w-0 lg:sticky lg:top-24">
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
    </main>
  );
}