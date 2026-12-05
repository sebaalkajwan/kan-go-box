import { useEffect, useMemo } from "react";
import { ShieldCheck, RefreshCw, ArrowLeft, LoaderCircle } from "lucide-react";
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
  const { estimate, isEstimating, fetchEstimate } = useBooking();

  // طلب تقدير التكلفة من الباك إند عند تغيّر الصناديق أو الخدمات
  useEffect(() => {
    const timer = setTimeout(() => {
      fetchEstimate();
    }, 250);

    return () => clearTimeout(timer);
  }, [quantities, selectedServices, fetchEstimate]);

  // إجمالي عدد الصناديق
  const totalBoxes = useMemo(
    () =>
      boxes.reduce(
        (sum, box) => sum + (Number(quantities[box.id]) || 0),
        0
      ),
    [boxes, quantities]
  );

  // قيمة الصناديق
  const boxesPrice = useMemo(() => {
    const localBoxesPrice = boxes.reduce(
      (sum, box) =>
        sum + (Number(box.price) || 0) * (Number(quantities[box.id]) || 0),
      0
    );

    if (estimate?.boxesCost !== undefined && estimate?.boxesCost !== null) {
      const apiBoxesCost = Number(estimate.boxesCost);
      return Number.isFinite(apiBoxesCost) ? apiBoxesCost : localBoxesPrice;
    }

    return localBoxesPrice;
  }, [boxes, quantities, estimate]);

  // الخدمات المختارة وحساب سعر كل خدمة
  const selectedServicesWithPrices = useMemo(() => {
    const apiServices = Array.isArray(estimate?.services)
      ? estimate.services
      : [];

    return services
      .filter((service) => selectedServices.includes(service.id))
      .map((service) => {
        const matchedApiService = apiServices.find(
          (item) =>
            String(item.serviceId ?? item.id) === String(service.id)
        );

        const apiItemPrice =
          matchedApiService?.total ??
          matchedApiService?.price ??
          matchedApiService?.unitPrice;

        const resolvedPrice =
          apiItemPrice !== undefined &&
          apiItemPrice !== null &&
          Number(apiItemPrice) > 0
            ? Number(apiItemPrice)
            : Number(service.price) || 0;

        return {
          ...service,
          resolvedPrice,
        };
      });
  }, [services, selectedServices, estimate]);

  // إجمالي الخدمات المختارة
  const servicesPrice = useMemo(() => {
    const sumFromItems = selectedServicesWithPrices.reduce(
      (sum, item) => sum + (Number(item.resolvedPrice) || 0),
      0
    );

    if (
      estimate?.servicesTotal !== undefined &&
      estimate?.servicesTotal !== null
    ) {
      const apiServicesTotal = Number(estimate.servicesTotal);
      if (Number.isFinite(apiServicesTotal) && apiServicesTotal > 0) {
        return Math.max(apiServicesTotal, sumFromItems);
      }
    }

    return sumFromItems;
  }, [selectedServicesWithPrices, estimate]);

  // الإجمالي النهائي (يضمن دائماً جمع الصناديق + الخدمات)
  const finalTotal = useMemo(() => {
    const combinedLocalTotal = boxesPrice + servicesPrice;

    if (
      estimate?.estimatedTotal !== undefined &&
      estimate?.estimatedTotal !== null
    ) {
      const apiEstimated = Number(estimate.estimatedTotal);
      if (Number.isFinite(apiEstimated) && apiEstimated > 0) {
        // إذا كان السيرفر قد أرجع estimatedTotal مساوياً للصناديق فقط بينما توجد خدمات، نجمع الخدمات
        if (servicesPrice > 0 && apiEstimated <= boxesPrice) {
          return boxesPrice + servicesPrice;
        }
        return apiEstimated;
      }
    }

    if (combinedLocalTotal > 0) {
      return combinedLocalTotal;
    }

    return Number(total) || 0;
  }, [boxesPrice, servicesPrice, estimate, total]);

  const formatPrice = (price) =>
    `${Number(price || 0).toLocaleString("ar-SA")} ل.س`;

  return (
    <Card
      className="
        w-full
        overflow-hidden
        rounded-xl
        border border-[#E5EAF2]
        bg-white
        p-0
        shadow-sm
      "
    >
      {/* عنوان الملخص */}
      <div className="bg-[#0017B2] px-4 py-3.5 text-center">
        <h3 className="text-[15px] font-bold text-white">ملخص تكلفة</h3>
      </div>

      <div className="p-4 sm:p-5">
        {/* إجمالي الصناديق المختارة */}
        <div className="flex items-start justify-between gap-3 border-b border-[#E5EAF2] pb-3.5">
          <div className="text-right">
            <p className="text-[13px] font-bold text-[#1E293B]">
              إجمالي الصناديق المختارة
            </p>
            <p className="mt-1 text-[11px] font-medium text-[#0017B2]">
              ({totalBoxes} صندوق)
            </p>
          </div>

          <span className="shrink-0 text-[15px] font-bold text-[#1E293B]">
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

          <span className="rounded-[4px] border border-[#22A06B] bg-[#ECFDF5] px-2.5 py-0.5 text-[11px] font-bold text-[#22A06B]">
            مشمول مجاناً
          </span>
        </div>

        {/* الإجمالي النهائي: العنوان يمين والسعر يسار */}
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
              <p className="mt-0.5 text-[11px] font-normal text-[#0017B2]">
                (شامل الضريبة)
              </p>
            </div>

            <span className="shrink-0 text-[22px] sm:text-[24px] font-extrabold leading-8 text-[#0017B2]">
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
            h-[52px]
            w-full
            items-center
            justify-center
            gap-2
            rounded-[8px]
            bg-[#FDD21E]
            px-4
            text-[14px]
            font-bold
            text-[#1E293B]
            transition
            hover:brightness-95
          "
        >
          <span>متابعة لتأكيد الحجز</span>
          <ArrowLeft size={16} />
        </Button>

        {/* مزايا الخدمة السفلية */}
        <div className="mt-3.5 grid grid-cols-2 gap-2.5">
          <div className="flex items-center justify-center gap-1.5 rounded-[8px] border border-[#E5EAF2] bg-white px-2 py-2.5 text-center">
            <RefreshCw size={13} className="shrink-0 text-[#22A06B]" />
            <span className="text-[10px] sm:text-[11px] font-semibold text-[#334155]">
              100% بدون كرتون مهدر
            </span>
          </div>

          <div className="flex items-center justify-center gap-1.5 rounded-[8px] border border-[#E5EAF2] bg-white px-2 py-2.5 text-center">
            <ShieldCheck size={13} className="shrink-0 text-[#22A06B]" />
            <span className="text-[10px] sm:text-[11px] font-semibold text-[#334155]">
              ضمان سلامة المنقولات
            </span>
          </div>
        </div>
      </div>
    </Card>
  );
}