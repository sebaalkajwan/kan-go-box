import {
  Package,
  UserRound,
  Phone,
  CalendarDays,
  Clock,
  MapPin,
  FileText,
  ArrowLeft,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import useBookingStore from "../store/useBookingStore";

export default function BookingDetailsPage() {
  const navigate = useNavigate();

  // قراءة البيانات والدوال من Zustand
  const formData = useBookingStore((state) => state.formData);
  const updateFormData = useBookingStore((state) => state.updateFormData);

  // تحديث بيانات الحقول
  const handleChange = (e) => {
    const { name, value } = e.target;

    updateFormData({
      [name]: value,
    });
  };

  // التحقق من البيانات وتأكيد الحجز
  const handleConfirm = () => {
    // قراءة أحدث البيانات مباشرة من Zustand
    const currentFormData = useBookingStore.getState().formData;

    const requiredFields = [
      { name: "fullName", label: "اسم الشخص" },
      { name: "phone", label: "رقم الهاتف" },
      { name: "date", label: "تاريخ الطلب" },
      { name: "time", label: "الوقت" },
      { name: "from", label: "عنوان الانطلاق" },
      { name: "to", label: "عنوان الوصول" },
    ];

    const missingFields = requiredFields.filter(
      (field) => !String(currentFormData?.[field.name] ?? "").trim(),
    );

    if (missingFields.length > 0) {
      const missingNames = missingFields.map((field) => field.label).join("، ");

      alert(`يرجى تعبئة الحقول التالية: ${missingNames}`);

      return;
    }

    // تأكيد الحجز
    const orderId = useBookingStore.getState().confirmBooking();

    if (!orderId) {
      alert("حدث خطأ أثناء تأكيد الحجز، يرجى المحاولة مجدداً.");
      return;
    }

    // الانتقال إلى صفحة نجاح الحجز
    navigate("/booking-success");
  };

  // حقول البيانات الشخصية
  const fields = [
    {
      name: "fullName",
      label: "اسم الشخص",
      placeholder: "محمد أحمد العلي",
      icon: UserRound,
      type: "text",
    },
    {
      name: "phone",
      label: "رقم الهاتف",
      placeholder: "05XXXXXXXX",
      icon: Phone,
      type: "tel",
    },
    {
      name: "date",
      label: "تاريخ الطلب",
      icon: CalendarDays,
      type: "date",
    },
    {
      name: "time",
      label: "الوقت",
      icon: Clock,
      type: "time",
    },
  ];

  const inputClass =
    "w-full h-11 rounded-lg border border-gray-200 bg-white px-3 text-sm text-gray-700 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10 placeholder:text-gray-400";

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[#F8F9FB] py-10 md:py-16 font-sans"
    >
      <div className="mx-auto w-full max-w-[900px] px-4">
        <section className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-6 md:p-5">
          {/* عنوان القسم */}
          <div className="mb-6 flex items-center gap-2 border-b border-gray-100 pb-4">
            <Package size={21} className="text-primary" />

            <h1 className="text-lg font-bold text-gray-800">
              بيانات الشخص والنقل
            </h1>
          </div>

          {/* البيانات الشخصية */}
          <div className="grid grid-cols-1 gap-x-3 gap-y-5 md:grid-cols-4">
            {fields.map((field) => {
              const Icon = field.icon;

              return (
                <div key={field.name} className="min-w-0">
                  <label
                    htmlFor={field.name}
                    className="mb-2 flex items-center gap-1 text-xs font-semibold text-gray-700"
                  >
                    <Icon size={14} />
                    {field.label}
                  </label>

                  <input
                    id={field.name}
                    name={field.name}
                    type={field.type}
                    value={formData?.[field.name] ?? ""}
                    onChange={handleChange}
                    placeholder={field.placeholder || ""}
                    className={inputClass}
                    dir={field.name === "phone" ? "ltr" : "auto"}
                  />
                </div>
              );
            })}
          </div>

          {/* عناوين النقل */}
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            {/* عنوان الانطلاق */}
            <div>
              <label
                htmlFor="from"
                className="mb-2 flex items-center gap-1 text-xs font-semibold text-gray-700"
              >
                <MapPin size={14} />
                من
              </label>

              <input
                id="from"
                name="from"
                type="text"
                value={formData?.from ?? ""}
                onChange={handleChange}
                placeholder="حدد موقع الانطلاق"
                className={`${inputClass} bg-[#F4F6F9]`}
              />
            </div>

            {/* عنوان الوصول */}
            <div>
              <label
                htmlFor="to"
                className="mb-2 flex items-center gap-1 text-xs font-semibold text-gray-700"
              >
                <MapPin size={14} />
                إلى
              </label>

              <input
                id="to"
                name="to"
                type="text"
                value={formData?.to ?? ""}
                onChange={handleChange}
                placeholder="حدد موقع الوصول"
                className={`${inputClass} bg-[#F4F6F9]`}
              />
            </div>
          </div>

          {/* ملاحظات إضافية */}
          <div className="mt-6">
            <label
              htmlFor="notes"
              className="mb-2 flex items-center gap-1 text-xs font-semibold text-gray-700"
            >
              <FileText size={14} />
              ملاحظات إضافية
            </label>

            <textarea
              id="notes"
              name="notes"
              value={formData?.notes ?? ""}
              onChange={handleChange}
              placeholder="أدخل أي ملاحظات إضافية هنا..."
              rows={2}
              className="w-full resize-none rounded-lg border border-gray-200 bg-white p-3 text-sm text-gray-700 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10 placeholder:text-gray-400"
            />
          </div>

          {/* زر تأكيد الحجز */}
          <button
            type="button"
            onClick={handleConfirm}
            className="mt-7 flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-primary text-sm font-bold text-white transition hover:bg-primary/90"
          >
            تأكيد الحجز
            <ArrowLeft size={18} />
          </button>
        </section>
      </div>
    </main>
  );
}
