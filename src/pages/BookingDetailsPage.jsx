import {
  UserRound,
  Phone,
  CalendarDays,
  Clock,
  MapPin,
  Layers,
  Home,
  Package,
  FileText,
  ArrowLeft,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import useBooking from "../hooks/useBooking";
import Card from "../components/Card/Card";
import Button from "../components/Button/Button";

export default function BookingDetailsPage() {
  const navigate = useNavigate();
  const {
    formData,
    updateFormData,
    submitBooking,
    isSubmitting,
    bookingError,
    setBookingError,
  } = useBooking();

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (bookingError) {
      setBookingError("");
    }
    updateFormData({
      [name]: value,
    });
  };

  const handleConfirm = async (e) => {
    e.preventDefault();
    if (bookingError) {
      setBookingError("");
    }

    const requiredFields = [
      { name: "fullName", label: "اسم الشخص" },
      { name: "phone", label: "رقم الهاتف" },
      { name: "date", label: "تاريخ الطلب" },
      { name: "time", label: "الوقت" },
      { name: "from", label: "من" },
      { name: "to", label: "إلى" },
    ];

    const missingFields = requiredFields.filter(
      (field) => !String(formData?.[field.name] ?? "").trim()
    );

    if (missingFields.length > 0) {
      const missingNames = missingFields.map((field) => field.label).join("، ");
      setBookingError(`يرجى تعبئة الحقول التالية: ${missingNames}`);
      return;
    }

    try {
      const createdOrderNumber = await submitBooking();
      if (!createdOrderNumber) {
        setBookingError("حدث خطأ أثناء تأكيد الحجز، يرجى المحاولة مجدداً.");
        return;
      }
      navigate("/booking-success");
    } catch {
      // رسالة الخطأ مضبوطة مسبقاً في bookingError داخل useBooking
    }
  };

  const topFields = [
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
      placeholder: "2026/11/30",
      icon: CalendarDays,
      type: "date",
    },
    {
      name: "time",
      label: "الوقت",
      placeholder: "10:30 ص",
      icon: Clock,
      type: "time",
    },
  ];

  const inputClass =
    "w-full h-[46px] rounded-[10px] border border-[#E5EAF2] bg-[#F9F9F9] px-4 text-[13px] font-medium text-[#1E293B] outline-none transition focus:border-[#0017B2] focus:bg-white focus:ring-2 focus:ring-[#0017B2]/10 placeholder:text-[#94A3B8] disabled:opacity-60";

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[#F8F9FB] py-8 md:py-12 font-sans"
    >
      <div className="mx-auto w-full max-w-[920px] px-4">
        <Card className="rounded-[24px] border border-[#E5EAF2] bg-white p-5 sm:p-8 md:p-10 shadow-sm">
          <form onSubmit={handleConfirm} noValidate>
            {/* عنوان القسم */}
            <div className="mb-7 flex items-center gap-2.5">
              <h1 className="text-[20px] sm:text-[22px] font-bold leading-8 text-[#000000]">
                بيانات الشخص والنقل
              </h1>
              <UserRound size={21} className="text-[#000000]" />
            </div>

            {bookingError && (
              <div
                role="alert"
                className="mb-6 w-full rounded-[10px] border border-[#FECACA] bg-[#FEF2F2] px-4 py-3 text-xs sm:text-sm font-bold text-[#B91C1C] text-right"
              >
                {bookingError}
              </div>
            )}

            {/* السطر 1 */}
            <div className="grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2 md:grid-cols-4">
              {topFields.map((field) => {
                const Icon = field.icon;

                return (
                  <div key={field.name} className="min-w-0">
                    <label
                      htmlFor={field.name}
                      className="mb-2 flex items-center gap-1.5 text-[12px] font-bold text-[#1E293B]"
                    >
                      <Icon size={14} className="shrink-0 text-[#1E293B]" />
                      <span>{field.label}</span>
                    </label>

                    <input
                      id={field.name}
                      name={field.name}
                      type={field.type}
                      value={formData?.[field.name] ?? ""}
                      onChange={handleChange}
                      placeholder={field.placeholder || ""}
                      disabled={isSubmitting}
                      className={inputClass}
                      dir={field.name === "phone" ? "ltr" : "auto"}
                    />
                  </div>
                );
              })}
            </div>

            {/* السطر 2: من / إلى */}
            <div className="mt-6 grid grid-cols-1 gap-x-4 gap-y-6 md:grid-cols-2">
              <div className="min-w-0">
                <label
                  htmlFor="from"
                  className="mb-2 flex items-center gap-1.5 text-[12px] font-bold text-[#1E293B]"
                >
                  <MapPin size={14} className="shrink-0 text-[#1E293B]" />
                  <span>من</span>
                </label>

                <input
                  id="from"
                  name="from"
                  type="text"
                  value={formData?.from ?? ""}
                  onChange={handleChange}
                  placeholder="حلب - حي الشهباء"
                  disabled={isSubmitting}
                  className={inputClass}
                />
              </div>

              <div className="min-w-0">
                <label
                  htmlFor="to"
                  className="mb-2 flex items-center gap-1.5 text-[12px] font-bold text-[#1E293B]"
                >
                  <MapPin size={14} className="shrink-0 text-[#1E293B]" />
                  <span>إلى</span>
                </label>

                <input
                  id="to"
                  name="to"
                  type="text"
                  value={formData?.to ?? ""}
                  onChange={handleChange}
                  placeholder="حلب - حي الشهباء"
                  disabled={isSubmitting}
                  className={inputClass}
                />
              </div>
            </div>

            {/* السطر 3: طابق الاستلام / طابق التسليم */}
            <div className="mt-6 grid grid-cols-1 gap-x-4 gap-y-6 md:grid-cols-2">
              <div className="min-w-0">
                <label
                  htmlFor="pickupFloor"
                  className="mb-2 flex items-center gap-1.5 text-[12px] font-bold text-[#1E293B]"
                >
                  <Layers size={14} className="shrink-0 text-[#1E293B]" />
                  <span>طابق الاستلام</span>
                </label>

                <input
                  id="pickupFloor"
                  name="pickupFloor"
                  type="number"
                  min="0"
                  value={formData?.pickupFloor ?? ""}
                  onChange={handleChange}
                  placeholder="الطابق الثاني"
                  disabled={isSubmitting}
                  className={inputClass}
                />
              </div>

              <div className="min-w-0">
                <label
                  htmlFor="dropoffFloor"
                  className="mb-2 flex items-center gap-1.5 text-[12px] font-bold text-[#1E293B]"
                >
                  <Layers size={14} className="shrink-0 text-[#1E293B]" />
                  <span>طابق التسليم</span>
                </label>

                <input
                  id="dropoffFloor"
                  name="dropoffFloor"
                  type="number"
                  min="0"
                  value={formData?.dropoffFloor ?? ""}
                  onChange={handleChange}
                  placeholder="الطابق الرابع"
                  disabled={isSubmitting}
                  className={inputClass}
                />
              </div>
            </div>

            {/* السطر 4: عدد الغرف / مدة استئجار الصناديق */}
            <div className="mt-6 grid grid-cols-1 gap-x-4 gap-y-6 md:grid-cols-2">
              <div className="min-w-0">
                <label
                  htmlFor="roomsCount"
                  className="mb-2 flex items-center gap-1.5 text-[12px] font-bold text-[#1E293B]"
                >
                  <Home size={14} className="shrink-0 text-[#1E293B]" />
                  <span>عدد الغرف</span>
                </label>

                <input
                  id="roomsCount"
                  name="roomsCount"
                  type="number"
                  min="1"
                  value={formData?.roomsCount ?? ""}
                  onChange={handleChange}
                  placeholder="3 غرف"
                  disabled={isSubmitting}
                  className={inputClass}
                />
              </div>

              <div className="min-w-0">
                <label
                  htmlFor="rentalDurationDays"
                  className="mb-2 flex items-center gap-1.5 text-[12px] font-bold text-[#1E293B]"
                >
                  <Package size={14} className="shrink-0 text-[#1E293B]" />
                  <span>مدة استئجار الصناديق</span>
                </label>

                <input
                  id="rentalDurationDays"
                  name="rentalDurationDays"
                  type="text"
                  value={formData?.rentalDurationDays ?? ""}
                  onChange={handleChange}
                  placeholder="7 أيام"
                  disabled={isSubmitting}
                  className={inputClass}
                />
              </div>
            </div>

            {/* السطر 5: ملاحظات إضافية */}
            <div className="mt-6">
              <label
                htmlFor="notes"
                className="mb-2 flex items-center gap-1.5 text-[12px] font-bold text-[#1E293B]"
              >
                <FileText size={14} className="shrink-0 text-[#1E293B]" />
                <span>ملاحظات إضافية</span>
              </label>

              <input
                id="notes"
                name="notes"
                type="text"
                value={formData?.notes ?? ""}
                onChange={handleChange}
                placeholder="أدخل أي ملاحظات إضافية هنا..."
                disabled={isSubmitting}
                className={inputClass}
              />
            </div>

            {/* زر تأكيد الحجز باستخدام Button */}
            <Button
              type="submit"
              variant="primary"
              disabled={isSubmitting}
              className="mt-8 flex h-[50px] w-full items-center justify-center gap-2 rounded-[10px] text-[14px] font-bold"
            >
              <span>
                {isSubmitting ? "جاري تأكيد الحجز..." : "تأكيد الحجز"}
              </span>
              <ArrowLeft size={18} />
            </Button>
          </form>
        </Card>
      </div>
    </main>
  );
}