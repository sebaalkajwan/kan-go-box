import { Check, Wrench } from "lucide-react";
import useBooking from "../../hooks/useBooking";
import Card from "../Card/Card";
import Button from "../Button/Button";

export default function ExtraServices({
  services = [],
  selectedServices: selectedServicesProp,
  onToggle: onToggleProp,
}) {
  const booking = useBooking();

  const selectedServices =
    selectedServicesProp ?? booking.selectedServices ?? [];
  const handleToggle = onToggleProp ?? booking.handleServiceToggle;

  const formatServicePrice = (service) => {
    const numericPrice = Number(service?.price);
    if (service?.isFree || numericPrice === 0) {
      return "مشمول مجاناً";
    }
    const prefix = service?.startingFrom || service?.isStarting ? "+" : "";
    return `${prefix}${numericPrice.toLocaleString("ar-SA")} ل.س`;
  };

  return (
    <Card
      dir="rtl"
      className="mt-6 rounded-2xl border border-[#E5EAF2] bg-white p-4 sm:p-5 shadow-sm"
    >
      {/* رأس القسم: العنوان يمين والبادج أقصى اليسار */}
      <div className="mb-4 flex items-center justify-between gap-3">
        <h3 className="flex items-center gap-2 text-[16px] sm:text-[18px] font-bold text-[#0017B2]">
          <Wrench size={18} className="shrink-0 text-[#0017B2]" />
          <span>الخدمات الإضافية (اختياري)</span>
        </h3>

        <span className="shrink-0 rounded-full bg-[#F4F6FA] px-3 py-1 text-[11px] sm:text-[12px] font-semibold text-[#1E293B]">
          خدمات احترافية حسب الطلب
        </span>
      </div>

      {/* شبكة الخدمات */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {services.map((service) => {
          const isSelected = selectedServices.includes(service.id);
          const numericPrice = Number(service?.price);
          const isFreeBadge = service?.isFree || numericPrice === 0;

          return (
            <Button
              key={service.id}
              type="button"
              variant="outline"
              onClick={() => handleToggle(service.id)}
              ariaPressed={isSelected}
              className={`group flex h-auto w-full items-center justify-start gap-3 rounded-[8px] border p-3.5 text-right font-sans transition-all ${
                isSelected
                  ? "!border-[#0017B2] !bg-[#EEF2FF]"
                  : "!border-[#E5EAF2] !bg-[#F4F6FA] hover:!border-[#0017B2]/50"
              }`}
            >
              {/* مربع التشيك أقصى اليسار */}
              <span
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-[4px] border transition-colors ${
                  isSelected
                    ? "border-[#0017B2] bg-[#0017B2] text-white"
                    : "border-[#CBD5E1] bg-white text-transparent group-hover:border-[#0017B2]/60"
                }`}
              >
                <Check size={12} strokeWidth={3} />
              </span>

              {/* العنوان + السعر أقصى اليسار + الوصف */}
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[13px] sm:text-[14px] font-bold leading-5 text-[#0017B2]">
                    {service.name}
                  </span>

                  <span
                    className={`shrink-0 whitespace-nowrap text-[12px] sm:text-[13px] font-bold ${
                      isFreeBadge
                        ? "rounded-[4px] border border-[#22A06B] bg-[#ECFDF5] px-2 py-0.5 text-[11px] text-[#22A06B]"
                        : "text-[#0017B2]"
                    }`}
                  >
                    {formatServicePrice(service)}
                  </span>
                </div>

                {service.description && (
                  <p className="mt-1 text-[12px] font-normal leading-5 text-[#475569]">
                    {service.description}
                  </p>
                )}
              </div>
            </Button>
          );
        })}
      </div>
    </Card>
  );
}