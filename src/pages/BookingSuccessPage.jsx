import { useEffect, useMemo, useState } from "react";
import { CheckCircle2, Package, CreditCard, Copy, Check } from "lucide-react";
import useBooking from "../hooks/useBooking";
import { useBookingData } from "../hooks/useBookingData";
import { getBookingByIdApi } from "../services/api/bookingsApi";
import Card from "../components/Card/Card";
import Button from "../components/Button/Button";

export default function BookingSuccessPage() {
  const { data, isLoading, isError } = useBookingData();

  const {
    orderId,
    bookingRecord,
    formData,
    quantities,
    selectedServices,
    estimate,
    paymentMethod,
  } = useBooking();

  const [remoteBooking, setRemoteBooking] = useState(bookingRecord || null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const targetId = bookingRecord?.id || orderId;
    if (!targetId) return;

    let active = true;
    getBookingByIdApi(targetId)
      .then((res) => {
        if (!active || !res) return;
        const record = res.booking || res.data || res;
        if (record && typeof record === "object") {
          setRemoteBooking((prev) => ({ ...(prev || {}), ...record }));
        }
      })
      .catch(() => {
        // نعتمد البيانات المحلية المخزنة من الحجز المؤكد عند تعذر الجلب الإضافي
      });

    return () => {
      active = false;
    };
  }, [bookingRecord?.id, orderId]);

  const activeBooking = remoteBooking || bookingRecord || null;
  const displayOrderId =
    activeBooking?.orderNumber || activeBooking?.id || orderId;

  const boxes = data?.boxes ?? [];
  const services = data?.extraServices ?? [];

  const boxItems = useMemo(() => {
    return boxes
      .filter((box) => Number(quantities?.[box.id]) > 0)
      .map((box) => {
        const qty = Number(quantities[box.id]);
        const unitPrice = Number(box.price) || 0;
        return {
          id: box.id,
          name: box.name ?? box.title ?? box.label ?? `الصندوق ${box.id}`,
          subtitle: box.subtitle ?? box.description ?? box.dimensions ?? "",
          quantity: qty,
          unitPrice,
          lineTotal: unitPrice * qty,
        };
      });
  }, [boxes, quantities]);

  const serviceItems = useMemo(() => {
    const apiServices = Array.isArray(estimate?.services)
      ? estimate.services
      : [];

    return services
      .filter((service) => selectedServices?.includes(service.id))
      .map((service) => {
        const matchedApi = apiServices.find(
          (item) => String(item.serviceId ?? item.id) === String(service.id)
        );
        const resolvedUnitPrice =
          matchedApi?.total !== undefined &&
          matchedApi?.total !== null &&
          Number(matchedApi.total) > 0
            ? Number(matchedApi.total)
            : Number(service.price) || 0;

        return {
          id: service.id,
          name:
            service.name ??
            service.title ??
            service.label ??
            `الخدمة ${service.id}`,
          subtitle: service.description ?? service.subtitle ?? "",
          quantity: 1,
          unitPrice: resolvedUnitPrice,
          lineTotal: resolvedUnitPrice,
        };
      });
  }, [services, selectedServices, estimate]);

  const items = useMemo(
    () => [...boxItems, ...serviceItems],
    [boxItems, serviceItems]
  );

  const subtotal = useMemo(() => {
    const localSum = items.reduce((sum, item) => sum + item.lineTotal, 0);
    const apiSubtotal =
      activeBooking?.subtotal ??
      estimate?.subtotal ??
      (estimate?.boxesCost !== undefined && estimate?.servicesTotal !== undefined
        ? Number(estimate.boxesCost) + Number(estimate.servicesTotal)
        : null);

    if (apiSubtotal !== null && Number.isFinite(Number(apiSubtotal)) && Number(apiSubtotal) > 0) {
      return Number(apiSubtotal);
    }
    return localSum;
  }, [items, activeBooking, estimate]);

  const totalDue = useMemo(() => {
    const apiTotal =
      activeBooking?.totalAmount ??
      activeBooking?.totalPrice ??
      estimate?.estimatedTotal;

    if (apiTotal !== undefined && apiTotal !== null && Number.isFinite(Number(apiTotal)) && Number(apiTotal) > 0) {
      return Number(apiTotal);
    }
    return subtotal;
  }, [activeBooking, estimate, subtotal]);

  if (!displayOrderId) {
    return (
      <main
        dir="rtl"
        className="flex min-h-[70vh] items-center justify-center bg-[#F8F9FB] p-5 font-sans"
      >
        <Card className="max-w-md w-full rounded-2xl border border-[#E5EAF2] bg-white p-7 text-center shadow-sm">
          <h1 className="mb-4 text-xl font-bold text-[#1E293B]">
            لا يوجد حجز مؤكد حالياً
          </h1>
          <Button to="/booking" variant="primary" className="w-full">
            العودة إلى الحجز
          </Button>
        </Card>
      </main>
    );
  }

  if (isLoading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center font-sans text-sm text-[#64748B]">
        جاري تحميل تفاصيل الحجز...
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="py-20 text-center font-sans text-sm font-semibold text-red-600">
        حدث خطأ أثناء تحميل تفاصيل الحجز.
      </div>
    );
  }

  const formatPrice = (price) =>
    `${Number(price || 0).toLocaleString("ar-SA")} ل.س`;

  const formatSchedule = (dateVal, timeVal, fallbackIso) => {
    if (dateVal) {
      const dateObj = new Date(`${dateVal}T00:00:00`);
      const formattedDate = Number.isNaN(dateObj.getTime())
        ? dateVal
        : dateObj.toLocaleDateString("ar-SA", {
            weekday: "long",
            day: "numeric",
            month: "long",
          });
      return timeVal ? `${formattedDate} ${timeVal}` : formattedDate;
    }

    if (fallbackIso) {
      const dt = new Date(fallbackIso);
      if (!Number.isNaN(dt.getTime())) {
        return dt.toLocaleString("ar-SA", {
          weekday: "long",
          day: "numeric",
          month: "long",
          hour: "2-digit",
          minute: "2-digit",
        });
      }
    }

    return "غير محدد";
  };

  const pickupAddress =
    activeBooking?.pickupAddress || formData?.from || "غير محدد";
  const dropoffAddress =
    activeBooking?.dropoffAddress || formData?.to || "غير محدد";

  const pickupSchedule = formatSchedule(
    formData?.date,
    formData?.time,
    activeBooking?.pickupScheduledAt || activeBooking?.scheduledAt
  );
  const dropoffSchedule = formatSchedule(
    formData?.date,
    formData?.time,
    activeBooking?.dropoffScheduledAt || activeBooking?.scheduledAt
  );

  const resolvedPaymentMethod =
    activeBooking?.paymentMethod || paymentMethod || "الدفع عند الاستلام";

  const copyOrderId = async () => {
    try {
      await navigator.clipboard.writeText(String(displayOrderId));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const trackingTarget = `/tracking?order=${encodeURIComponent(
    String(displayOrderId)
  )}`;

  return (
    <main dir="rtl" className="min-h-screen bg-[#F8F9FB] py-10 px-4 font-sans">
      <div className="mx-auto max-w-[600px]">
        {/* رأس التأكيد */}
        <div className="mb-6 text-center">
          <div className="mx-auto mb-3.5 flex h-14 w-14 items-center justify-center rounded-full bg-[#E5F7EE]">
            <CheckCircle2 size={32} className="text-[#22A06B]" />
          </div>

          <h1 className="text-2xl sm:text-[26px] font-extrabold text-[#0F172A]">
            تم تأكيد حجزك بنجاح!
          </h1>
        </div>

        {/* بطاقة الفاتورة والتفاصيل */}
        <Card className="rounded-2xl border border-[#E5EAF2] bg-white p-5 sm:p-7 shadow-sm">
          {/* رقم الطلب المرجعي */}
          <div className="mb-6 flex items-center justify-between gap-3 rounded-[10px] bg-[#F4F6FA] px-4 py-3.5">
            <div className="flex items-center gap-2 text-[13px] sm:text-sm font-bold text-[#1E293B]">
              <Package size={17} className="shrink-0 text-[#1E293B]" />
              <span>رقم الطلب المرجعي:</span>
            </div>

            <Button
              type="button"
              variant="outline"
              onClick={copyOrderId}
              className="!h-auto !border-0 !bg-transparent !p-0 text-[13px] sm:text-sm font-extrabold text-[#0F172A] hover:!bg-transparent"
            >
              <span dir="ltr">#{displayOrderId}</span>
              {copied ? (
                <Check size={15} className="text-[#22A06B]" />
              ) : (
                <Copy size={15} className="text-[#64748B]" />
              )}
            </Button>
          </div>

          {/* تفاصيل الفاتورة وملخص الحجز */}
          <div className="mb-6">
            <div className="mb-4 flex items-center justify-between gap-2">
              <h2 className="text-[15px] sm:text-base font-bold text-[#0F172A]">
                تفاصيل الفاتورة وملخص الحجز
              </h2>

              <span className="rounded-[6px] bg-[#F4F6FA] px-2.5 py-1 text-[11px] font-semibold text-[#64748B]">
                فاتورة ضريبية مبسطة
              </span>
            </div>

            {/* رؤوس الأعمدة */}
            <div className="grid grid-cols-[2.2fr_0.7fr_1fr_1fr] gap-2 border-b border-[#E5EAF2] pb-2.5 text-[11px] font-bold text-[#64748B]">
              <span>البند / الوصف</span>
              <span className="text-center">الكمية</span>
              <span className="text-center">سعر الوحدة</span>
              <span className="text-left">الإجمالي</span>
            </div>

            {/* بنود الصناديق والخدمات */}
            <div className="divide-y divide-[#F1F5F9]">
              {items.map((item) => (
                <div
                  key={`${item.id}-${item.name}`}
                  className="grid grid-cols-[2.2fr_0.7fr_1fr_1fr] items-center gap-2 py-3.5 text-[12px]"
                >
                  <div className="min-w-0">
                    <p className="font-bold text-[#0F172A]">{item.name}</p>
                    {item.subtitle && (
                      <p className="mt-0.5 text-[10px] text-[#64748B]">
                        {item.subtitle}
                      </p>
                    )}
                  </div>

                  <span className="text-center font-semibold text-[#334155]">
                    {item.quantity}
                  </span>

                  <span className="text-center text-[#475569]">
                    {formatPrice(item.unitPrice)}
                  </span>

                  <span className="text-left font-bold text-[#0F172A]">
                    {formatPrice(item.lineTotal)}
                  </span>
                </div>
              ))}
            </div>

            {/* ملخص الفاتورة والإجمالي المستحق */}
            <div className="mt-4 rounded-[10px] border border-[#E5EAF2] bg-[#FAFBFD] p-4">
              <div className="flex items-center justify-between text-xs text-[#64748B]">
                <span>المجموع الفرعي:</span>
                <span className="font-semibold text-[#1E293B]">
                  {formatPrice(subtotal)}
                </span>
              </div>

              <div className="mt-2.5 flex items-center justify-between border-b border-[#E5EAF2] pb-3 text-xs">
                <span className="text-[#64748B]">
                  التأمين الشامل وملصقات QR الذكية:
                </span>
                <span className="font-bold text-[#22A06B]">مشمول مجاناً</span>
              </div>

              <div className="mt-3 flex items-center justify-between">
                <span className="text-sm font-extrabold text-[#0F172A]">
                  إجمالي الفاتورة المستحقة:
                </span>
                <span className="text-lg sm:text-xl font-extrabold text-[#0F172A]">
                  {formatPrice(totalDue)}
                </span>
              </div>
            </div>
          </div>

          {/* عنوان ومواعيد النقل */}
          <div className="mb-6 border-t border-[#E5EAF2] pt-5">
            <h2 className="mb-4 text-[15px] sm:text-base font-bold text-[#0F172A]">
              عنوان ومواعيد النقل
            </h2>

            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-[10px] bg-[#F8F9FB] px-4 py-3 text-xs">
                <div className="flex items-center gap-2 font-bold text-[#0F172A]">
                  <span className="h-2 w-2 rounded-full bg-[#0017B2]" />
                  <span>عنوان الاستلام:</span>
                  <span className="font-semibold text-[#334155]">
                    {pickupAddress}
                  </span>
                </div>
                <span className="text-[11px] text-[#64748B]">
                  موعد التسليم: {pickupSchedule}
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 rounded-[10px] bg-[#F8F9FB] px-4 py-3 text-xs">
                <div className="flex items-center gap-2 font-bold text-[#0F172A]">
                  <span className="h-2 w-2 rounded-full bg-[#22A06B]" />
                  <span>عنوان التوصيل:</span>
                  <span className="font-semibold text-[#334155]">
                    {dropoffAddress}
                  </span>
                </div>
                <span className="text-[11px] text-[#64748B]">
                  موعد النقل: {dropoffSchedule}
                </span>
              </div>
            </div>
          </div>

          {/* طريقة الدفع */}
          <div className="border-t border-[#E5EAF2] pt-5">
            <h2 className="mb-3 text-[15px] sm:text-base font-bold text-[#0F172A]">
              طريقة الدفع
            </h2>

            <div className="flex items-center justify-between rounded-[10px] border border-[#E5EAF2] bg-white px-4 py-3 text-xs sm:text-sm text-[#475569]">
              <span>{resolvedPaymentMethod}</span>
              <CreditCard size={17} className="text-[#64748B]" />
            </div>
          </div>

          {/* زر تتبع حالة الطلب */}
          <Button
            to="/order-tracking"
            variant="primary"
            className="mt-6 flex h-12 w-full items-center justify-center rounded-[10px] bg-[#0017B2] text-sm font-bold text-white hover:bg-[#0017B2]/90"
          >
            تتبع حالة الطلب
          </Button>
        </Card>
      </div>
    </main>
  );
}