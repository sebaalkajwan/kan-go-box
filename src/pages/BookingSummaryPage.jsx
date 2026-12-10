import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, LoaderCircle } from "lucide-react";

import BookingSummary from "../components/Booking/BookingSummary";
import MobileBottomNav from "../components/MobileBottomNav/MobileBottomNav";
import Button from "../components/Button/Button";
import { useBookingData } from "../hooks/useBookingData";
import useBooking from "../hooks/useBooking";

export default function BookingSummaryPage() {
  const navigate = useNavigate();
  const { data, isLoading, isError } = useBookingData();

  const { quantities, selectedServices } = useBooking();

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
        <LoaderCircle className="animate-spin text-[#0017B2]" size={35} />
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="py-20 text-center text-sm font-bold text-red-500">
        حدث خطأ أثناء تحميل بيانات ملخص الحجز.
      </div>
    );
  }

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[#F8F9FB] px-4 pt-5 pb-24 font-sans overflow-x-clip"
    >
      <div className="mx-auto w-full max-w-[520px] space-y-4">
        {/* شريط علوي للرجوع إلى حاسبة الصناديق */}
        <div className="flex items-center justify-between gap-2">
          <h1 className="text-[18px] font-black text-[#0F172A]">
            ملخص الحجز والتكلفة
          </h1>

          <Button
            type="button"
            variant="outline"
            onClick={() => navigate("/booking")}
            className="h-9 rounded-full !border-[#E5EAF2] !bg-white px-3.5 text-xs font-bold !text-[#0F172A] hover:!bg-[#F4F6FA]"
          >
            <ArrowRight size={15} />
            <span>تعديل الصناديق</span>
          </Button>
        </div>

        <BookingSummary
          boxes={data.boxes}
          quantities={quantities}
          services={data.extraServices}
          selectedServices={selectedServices}
          total={total}
        />
      </div>

      <MobileBottomNav />
    </main>
  );
}