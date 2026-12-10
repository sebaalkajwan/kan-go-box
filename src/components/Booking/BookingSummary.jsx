import { useEffect, useMemo } from "react";
import {
  ShieldCheck,
  RefreshCw,
  ArrowLeft,
  LoaderCircle,
  Calculator,
} from "lucide-react";
import Card from "../Card/Card";
import Button from "../Button/Button";
import useBooking from "../../hooks/useBooking";

export default function BookingSummary({
  boxes = [],
  quantities = {},
  services = [],
  selectedServices = [],
  total = 0,
}) {
  const {
    isEstimating,
    fetchEstimate,
    bubbleWrap,
    protectiveLabels,
  } = useBooking();

  // تشغيل التقدير في الخلفية فوراً دون تأخير الحساب اللحظي في الواجهة
  useEffect(() => {
    if (typeof fetchEstimate === "function") {
      fetchEstimate();
    }
  }, [quantities, selectedServices, bubbleWrap, protectiveLabels, fetchEstimate]);

  // إجمالي عدد الصناديق فوراً
  const totalBoxes = useMemo(
    () =>
      boxes.reduce(
        (sum, box) => sum + Math.max(0, Number(quantities?.[box.id]) || 0),
        0
      ),
    [boxes, quantities]
  );

  // قيمة الصناديق فوراً من الكميات والأسعار الحالية
  const boxesPrice = useMemo(
    () =>
      boxes.reduce((sum, box) => {
        const qty = Math.max(0, Number(quantities?.[box.id]) || 0);
        const unitPrice = Math.max(0, Number(box.price) || 0);
        return sum + unitPrice * qty;
      }, 0),
    [boxes, quantities]
  );

  // الخدمات المختارة وحساب سعر كل خدمة فوراً
  const selectedServicesWithPrices = useMemo(() => {
    return services
      .filter((service) => selectedServices.includes(service.id))
      .map((service) => {
        const unitPrice = Math.max(0, Number(service.price) || 0);
        return {
          ...service,
          resolvedPrice: unitPrice,
        };
      });
  }, [services, selectedServices]);

  // إجمالي الخدمات الإضافية فوراً
  const servicesPrice = useMemo(
    () =>
      selectedServicesWithPrices.reduce(
        (sum, service) => sum + (Number(service.resolvedPrice) || 0),
        0
      ),
    [selectedServicesWithPrices]
  );

  // الإجمالي النهائي الفوري
  const finalTotal = useMemo(() => {
    const liveSum = boxesPrice + servicesPrice;
    if (boxes.length > 0 || services.length > 0) {
      return liveSum;
    }
    return Math.max(0, Number(total) || 0);
  }, [boxesPrice, servicesPrice, boxes.length, services.length, total]);

  const formatPrice = (price) => {
    const num = Number(price);
    const safeNum = Number.isFinite(num) ? Math.round(num) : 0;
    return `${safeNum.toLocaleString("ar-SA")} ل.س`;
  };

  return (
    <Card
      className="
        w-full
        overflow-hidden
        rounded-[18px]
        border border-[#E5EAF2]
        bg-white
        p-0
        shadow-sm
      "
    >
      {/* عنوان الملخص */}
      <div className="flex items-center justify-between bg-[#060E2C] md:bg-[#0017B2] px-4 py-3.5 text-white">
        <span className="text-[15px] font-extrabold">ملخص تكلفة</span>
        <Calculator size={17} className="text-[#FDD21E] md:hidden" />
      </div>

      <div className="p-4 sm:p-5">
        {/* إجمالي الصناديق المختارة */}
        <div className="flex items-start justify-between gap-3 border-b border-[#E5EAF2] pb-3.5">
          <div className="text-right">
            <p className="text-[13px] font-bold text-[#1E293B]">
              إجمالي الصناديق المختارة{" "}
              <span className="font-semibold text-[#64748B]">
                ({totalBoxes} صندوق)
              </span>
            </p>
          </div>

          <span className="shrink-0 text-[15px] font-extrabold text-[#0F172A]">
            {formatPrice(boxesPrice)}
          </span>
        </div>

        {/* الخدمات المختارة */}
        <div className="divide-y divide-[#E5EAF2]">
          {selectedServicesWithPrices.length > 0 ? (
            selectedServicesWithPrices.map((service) => (
              <div
                key={service.id}
                className="flex items-start justify-between gap-3 py-3.5"
              >
                <div className="min-w-0 text-right">
                  <p className="text-[13px] font-bold text-[#1E293B]">
                    {service.name}
                  </p>
                  {service.description && (
                    <p className="mt-0.5 text-[11px] text-[#0017B2]">
                      {service.description}
                    </p>
                  )}
                </div>

                <span className="shrink-0 text-[15px] font-bold text-[#1E293B]">
                  {formatPrice(service.resolvedPrice)}
                </span>
              </div>
            ))
          ) : (
            <div className="flex items-center justify-between gap-3 py-3.5">
              <span className="text-[13px] font-medium text-[#64748B]">
                الخدمات الإضافية
              </span>
              <span className="text-[14px] font-bold text-[#1E293B]">
                {formatPrice(0)}
              </span>
            </div>
          )}
        </div>

        {/* التأمين الشامل وتتبع QR */}
        <div className="flex items-center justify-between gap-2 border-t border-[#E5EAF2] py-3.5">
          <span className="text-[12px] font-semibold text-[#334155]">
            التأمين الشامل وتتبع QR
          </span>

          <span className="rounded-[6px] border border-[#A7F3D0] bg-[#ECFDF5] px-2.5 py-0.5 text-[11px] font-bold text-[#15803D]">
            مشمول مجاناً
          </span>
        </div>

        {/* الإجمالي النهائي */}
        <div className="border-t border-[#E5EAF2] pt-4">
          <div className="flex items-center justify-between gap-3">
            <div className="text-right">
              <div className="flex items-center gap-1.5">
                <span className="text-[14px] font-extrabold text-[#1E293B]">
                  الإجمالي النهائي
                </span>
                {isEstimating && (
                  <LoaderCircle
                    size={14}
                    className="animate-spin text-[#0017B2]"
                  />
                )}
              </div>
              <p className="mt-0.5 text-[11px] font-normal text-[#64748B]">
                (شامل الضريبة)
              </p>
            </div>

            <span className="shrink-0 text-[20px] sm:text-[24px] font-black leading-8 text-[#0017B2]">
              {formatPrice(finalTotal)}
            </span>
          </div>
        </div>

        {/* زر متابعة لتأكيد الحجز */}
        <Button
          to="/booking-details"
          variant="accent"
          className="
            mt-5
            flex
            h-[50px]
            w-full
            items-center
            justify-center
            gap-2
            rounded-[12px]
            !bg-[#FDD21E]
            px-4
            text-[14px]
            font-extrabold
            !text-[#172033]
            transition
            hover:brightness-95
          "
        >
          <span>متابعة لتأكيد الحجز</span>
          <ArrowLeft size={16} />
        </Button>

        {/* مزايا الخدمة السفلية */}
        <div className="mt-3.5 grid grid-cols-2 gap-2.5">
          <div className="flex items-center justify-center gap-1.5 rounded-[10px] border border-[#E5EAF2] bg-[#F8FAFC] px-2 py-2.5 text-center">
            <ShieldCheck size={14} className="shrink-0 text-[#22A06B]" />
            <span className="text-[10px] sm:text-[11px] font-bold text-[#334155]">
              ضمان سلامة المنقولات
            </span>
          </div>

          <div className="flex items-center justify-center gap-1.5 rounded-[10px] border border-[#E5EAF2] bg-[#F8FAFC] px-2 py-2.5 text-center">
            <RefreshCw size={13} className="shrink-0 text-[#22A06B]" />
            <span className="text-[10px] sm:text-[11px] font-bold text-[#334155]">
              100% بدون كرتون مهدر
            </span>
          </div>
        </div>
      </div>
    </Card>
  );
}