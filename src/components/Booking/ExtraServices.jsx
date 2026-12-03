import { Check, Sparkles } from "lucide-react";

export default function ExtraServices({
  services,
  selectedServices,
  onToggle,
}) {
  return (
    <section className="mt-6">
      <h3 className="text-[#101FA5] font-bold text-base mb-3 flex items-center gap-1">
        <Sparkles size={16} />
        الخدمات الإضافية (اختياري)
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {services.map((service) => {
          const selected = selectedServices.includes(service.id);

          return (
            <button
              key={service.id}
              type="button"
              onClick={() => onToggle(service.id)}
              className={`w-full text-right bg-white border rounded-lg p-3 flex items-start gap-2 transition-all ${
                selected
                  ? "border-[#1688D4] bg-[#F0F7FF]"
                  : "border-[#E9EDF3] hover:border-[#A8C9E5]"
              }`}
            >
              <span
                className={`w-4 h-4 rounded-sm border flex items-center justify-center shrink-0 mt-0.5 ${
                  selected
                    ? "bg-[#101FB7] border-[#101FB7] text-white"
                    : "border-[#CBD5E1] text-transparent"
                }`}
              >
                <Check size={11} />
              </span>

              <span className="flex-1 min-w-0">
                <span className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold text-[#243B60]">
                    {service.name}
                  </span>

                  <span className="text-[10px] font-bold text-[#1745A0] whitespace-nowrap">
                    {service.price} ر.س
                  </span>
                </span>

                <span className="block text-[10px] leading-5 text-[#778395] mt-1">
                  {service.description}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
