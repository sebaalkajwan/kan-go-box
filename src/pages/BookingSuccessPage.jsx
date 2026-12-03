import { CheckCircle2, Package, CreditCard, Copy } from "lucide-react";

import useBookingStore from "../store/useBookingStore";
import { useBookingData } from "../hooks/useBookingData";
import Button from "../components/Button/Button";

export default function BookingSuccessPage() {
  const { data, isLoading, isError } = useBookingData();

  // قراءة بيانات الحجز من Zustand
  const orderId = useBookingStore((state) => state.orderId);
  const formData = useBookingStore((state) => state.formData);
  const quantities = useBookingStore((state) => state.quantities);
  const selectedServices = useBookingStore((state) => state.selectedServices);
  const paymentMethod = useBookingStore((state) => state.paymentMethod);

  // في حال عدم وجود حجز مؤكد
  if (!orderId) {
    return (
      <main
        dir="rtl"
        className="min-h-[70vh] flex items-center justify-center bg-[#F8F9FB] p-5"
      >
        <div className="text-center">
          <h1 className="text-xl font-bold mb-4">لا يوجد حجز مؤكد حالياً</h1>

          <Button to="/booking" variant="primary">
            العودة إلى الحجز
          </Button>
        </div>
      </main>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-[400px] flex items-center justify-center">
        جاري تحميل تفاصيل الحجز...
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="py-20 text-center text-red-500">
        حدث خطأ أثناء تحميل تفاصيل الحجز.
      </div>
    );
  }

  const boxes = data.boxes ?? [];
  const services = data.extraServices ?? [];

  // تفاصيل الصناديق
  const boxItems = boxes
    .filter((box) => Number(quantities?.[box.id]) > 0)
    .map((box) => ({
      id: box.id,
      name: box.name ?? box.title ?? box.label ?? `الصندوق ${box.id}`,
      quantity: Number(quantities[box.id]),
      price: Number(box.price) || 0,
    }));

  // تفاصيل الخدمات الإضافية
  const serviceItems = services
    .filter((service) => selectedServices?.includes(service.id))
    .map((service) => ({
      id: service.id,
      name:
        service.name ??
        service.title ??
        service.label ??
        `الخدمة ${service.id}`,
      quantity: 1,
      price: Number(service.price) || 0,
    }));

  const items = [...boxItems, ...serviceItems];

  // حساب إجمالي الفاتورة
  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const formatPrice = (price) => `${price.toLocaleString("ar-SA")} ر.س`;

  const formatDate = (date) => {
    if (!date) return "غير محدد";

    return new Date(`${date}T00:00:00`).toLocaleDateString("ar-SA");
  };

  // نسخ رقم الطلب
  const copyOrderId = async () => {
    try {
      await navigator.clipboard.writeText(orderId);
      alert("تم نسخ رقم الطلب بنجاح");
    } catch {
      alert(`رقم الطلب: ${orderId}`);
    }
  };

  return (
    <main dir="rtl" className="min-h-screen bg-[#F8F9FB] py-10 px-4 font-sans">
      <div className="mx-auto max-w-[576px]">
        {/* Success Header */}
        <div className="mb-7 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#E5F7EE]">
            <CheckCircle2 size={38} className="text-[#22A06B]" />
          </div>

          <h1 className="text-2xl font-extrabold text-text-primary">
            تم تأكيد حجزك بنجاح!
          </h1>
        </div>

        {/* Confirmation Card */}
        <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-7">
          {/* Order Number */}
          <div className="mb-7 flex flex-wrap items-center justify-between gap-3 rounded-lg bg-[#F3F5F9] p-4">
            <div className="flex items-center gap-2 text-sm font-bold text-text-primary">
              <Package size={18} />
              رقم الطلب المرجعي:
            </div>

            <button
              type="button"
              onClick={copyOrderId}
              className="flex items-center gap-2 font-bold text-primary"
            >
              <span dir="ltr">#{orderId}</span>
              <Copy size={15} />
            </button>
          </div>

          {/* Invoice */}
          <div className="mb-7">
            <h2 className="mb-5 text-base font-bold text-text-primary">
              تفاصيل الفاتورة وملخص الحجز
            </h2>

            <div className="grid grid-cols-[2fr_0.7fr_1fr_1fr] gap-2 border-b border-gray-100 pb-3 text-[11px] font-bold text-text-secondary sm:text-xs">
              <span>البند / الوصف</span>
              <span className="text-center">الكمية</span>
              <span className="text-center">سعر الوحدة</span>
              <span className="text-left">الإجمالي</span>
            </div>

            {items.map((item) => (
              <div
                key={`${item.id}-${item.name}`}
                className="grid grid-cols-[2fr_0.7fr_1fr_1fr] gap-2 border-b border-gray-100 py-4 text-[11px] sm:text-xs"
              >
                <span className="font-bold text-text-primary">{item.name}</span>

                <span className="text-center text-text-secondary">
                  {item.quantity}
                </span>

                <span className="text-center text-text-secondary">
                  {formatPrice(item.price)}
                </span>

                <span className="text-left font-bold text-text-primary">
                  {formatPrice(item.price * item.quantity)}
                </span>
              </div>
            ))}

            <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4">
              <span className="font-bold text-text-primary">
                إجمالي الفاتورة المستحقة
              </span>

              <span className="text-xl font-extrabold text-text-primary">
                {formatPrice(total)}
              </span>
            </div>
          </div>

          {/* Addresses */}
          <div className="mb-7 border-t border-gray-100 pt-6">
            <h2 className="mb-5 text-base font-bold text-text-primary">
              عنوان ومواعيد النقل
            </h2>

            <div className="space-y-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2 text-sm font-bold text-text-primary">
                  <span className="h-2 w-2 rounded-full bg-primary" />
                  عنوان الاستلام:
                </div>

                <span className="text-sm text-text-secondary">
                  {formData?.from || "غير محدد"}
                </span>
              </div>

              <div className="flex items-center justify-between gap-3 text-xs text-text-secondary">
                <span>موعد الاستلام:</span>

                <span>
                  {formatDate(formData?.date)} - {formData?.time || "غير محدد"}
                </span>
              </div>

              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2 text-sm font-bold text-text-primary">
                  <span className="h-2 w-2 rounded-full bg-[#22A06B]" />
                  عنوان التوصيل:
                </div>

                <span className="text-sm text-text-secondary">
                  {formData?.to || "غير محدد"}
                </span>
              </div>

              <div className="flex items-center justify-between gap-3 text-xs text-text-secondary">
                <span>موعد التوصيل:</span>

                <span>
                  {formatDate(formData?.date)} - {formData?.time || "غير محدد"}
                </span>
              </div>
            </div>
          </div>

          {/* Payment */}
          <div className="border-t border-gray-100 pt-6">
            <h2 className="mb-4 text-base font-bold text-text-primary">
              طريقة الدفع
            </h2>

            <div className="flex items-center gap-2 rounded-lg bg-[#F4F6F9] p-4 text-sm text-text-secondary">
              <CreditCard size={18} />
              {paymentMethod || "الدفع عند الاستلام"}
            </div>
          </div>

          {/* Track Order */}
          <Button
            to="/tracking"
            variant="primary"
            className="mt-7 flex h-12 w-full items-center justify-center rounded-lg text-sm font-bold"
          >
            تتبع حالة الطلب
          </Button>
        </section>
      </div>
    </main>
  );
}
