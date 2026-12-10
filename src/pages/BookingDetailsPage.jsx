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
import LocationPicker from "../components/Booking/LocationPicker";
import MobileBottomNav from "../components/MobileBottomNav/MobileBottomNav";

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

  const handleLocationChange = (field, coordinates) => {
    if (bookingError) {
      setBookingError("");
    }

    if (field === "pickup") {
      updateFormData({
        pickupLatitude: coordinates.latitude,
        pickupLongitude: coordinates.longitude,
      });
    }

    if (field === "dropoff") {
      updateFormData({
        dropoffLatitude: coordinates.latitude,
        dropoffLongitude: coordinates.longitude,
      });
    }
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
      (field) => !String(formData?.[field.name] ?? "").trim(),
    );

    if (missingFields.length > 0) {
      const missingNames = missingFields.map((field) => field.label).join("، ");
      setBookingError(`يرجى تعبئة الحقول التالية: ${missingNames}`);
      return;
    }

    const hasPickupCoordinates =
      Number.isFinite(Number(formData?.pickupLatitude)) &&
      Number.isFinite(Number(formData?.pickupLongitude)) &&
      formData?.pickupLatitude !== null &&
      formData?.pickupLongitude !== null;

    const hasDropoffCoordinates =
      Number.isFinite(Number(formData?.dropoffLatitude)) &&
      Number.isFinite(Number(formData?.dropoffLongitude)) &&
      formData?.dropoffLatitude !== null &&
      formData?.dropoffLongitude !== null;

    if (!hasPickupCoordinates || !hasDropoffCoordinates) {
      setBookingError(
        "يرجى تحديد موقعي الاستلام والتسليم على الخريطة قبل تأكيد الحجز.",
      );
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

  const inputClass =
    "w-full h-[46px] rounded-[12px] border border-[#E5EAF2] bg-[#F8FAFC] px-3.5 text-[13px] font-medium text-[#1E293B] outline-none transition focus:border-[#0017B2] focus:bg-white focus:ring-2 focus:ring-[#0017B2]/10 placeholder:text-[#94A3B8] disabled:opacity-60";

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[#F8F9FB] pt-5 pb-24 md:py-12 font-sans overflow-x-clip"
    >
      <div className="mx-auto w-full max-w-[920px] px-3.5 sm:px-4 min-w-0">
        <Card className="rounded-[22px] border border-[#E5EAF2] bg-white p-4 sm:p-8 md:p-10 shadow-sm min-w-0">
          <form onSubmit={handleConfirm} noValidate>
            {/* عنوان القسم */}
            <div className="mb-6 flex items-center justify-between gap-2 border-b border-[#F1F5F9] pb-3.5 md:mb-7 md:justify-start md:border-none md:pb-0">
              <div className="flex items-center gap-2">
                <Package size={19} className="text-[#0017B2] md:hidden" />
                <h1 className="text-[18px] sm:text-[22px] font-black leading-7 text-[#0F172A] md:font-bold md:text-[#000000]">
                  بيانات الشخص والنقل
                </h1>
              </div>
              <UserRound size={21} className="hidden text-[#000000] md:block" />
            </div>

            {bookingError && (
              <div
                role="alert"
                className="mb-5 w-full rounded-[12px] border border-[#FECACA] bg-[#FEF2F2] px-4 py-3 text-xs sm:text-sm font-bold text-[#B91C1C] text-right"
              >
                {bookingError}
              </div>
            )}

            {/* ==================== نسخة الموبايل ==================== */}
            <div className="space-y-4 md:hidden">
              {/* اسم الشخص */}
              <div className="min-w-0">
                <label
                  htmlFor="mobile-fullName"
                  className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-[#1E293B]"
                >
                  <UserRound size={14} className="shrink-0 text-[#0017B2]" />
                  <span>اسم الشخص</span>
                </label>
                <input
                  id="mobile-fullName"
                  name="fullName"
                  type="text"
                  value={formData?.fullName ?? ""}
                  onChange={handleChange}
                  placeholder="محمد أحمد العلي"
                  disabled={isSubmitting}
                  className={inputClass}
                />
              </div>

              {/* رقم الهاتف */}
              <div className="min-w-0">
                <label
                  htmlFor="mobile-phone"
                  className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-[#1E293B]"
                >
                  <Phone size={14} className="shrink-0 text-[#0017B2]" />
                  <span>رقم الهاتف</span>
                </label>
                <input
                  id="mobile-phone"
                  name="phone"
                  type="tel"
                  value={formData?.phone ?? ""}
                  onChange={handleChange}
                  placeholder="05XXXXXXXX"
                  disabled={isSubmitting}
                  dir="ltr"
                  className={`${inputClass} text-right`}
                />
              </div>

              {/* تاريخ الطلب + الوقت */}
              <div className="grid grid-cols-2 gap-3">
                <div className="min-w-0">
                  <label
                    htmlFor="mobile-date"
                    className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-[#1E293B]"
                  >
                    <CalendarDays size={14} className="shrink-0 text-[#0017B2]" />
                    <span className="truncate">تاريخ الطلب</span>
                  </label>
                  <input
                    id="mobile-date"
                    name="date"
                    type="date"
                    value={formData?.date ?? ""}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    className={`${inputClass} px-2.5 text-xs text-center`}
                  />
                </div>

                <div className="min-w-0">
                  <label
                    htmlFor="mobile-time"
                    className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-[#1E293B]"
                  >
                    <Clock size={14} className="shrink-0 text-[#0017B2]" />
                    <span className="truncate">الوقت</span>
                  </label>
                  <input
                    id="mobile-time"
                    name="time"
                    type="time"
                    value={formData?.time ?? ""}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    className={`${inputClass} px-2.5 text-xs text-center`}
                  />
                </div>
              </div>

              {/* من */}
              <div className="min-w-0">
                <label
                  htmlFor="mobile-from"
                  className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-[#1E293B]"
                >
                  <MapPin size={14} className="shrink-0 text-[#0017B2]" />
                  <span>من</span>
                </label>
                <input
                  id="mobile-from"
                  name="from"
                  type="text"
                  value={formData?.from ?? ""}
                  onChange={handleChange}
                  placeholder="حلب - حي الشهباء"
                  disabled={isSubmitting}
                  className={inputClass}
                />
              </div>

              {/* إلى */}
              <div className="min-w-0">
                <label
                  htmlFor="mobile-to"
                  className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-[#1E293B]"
                >
                  <MapPin size={14} className="shrink-0 text-[#16A34A]" />
                  <span>إلى</span>
                </label>
                <input
                  id="mobile-to"
                  name="to"
                  type="text"
                  value={formData?.to ?? ""}
                  onChange={handleChange}
                  placeholder="حلب - حي الشهباء"
                  disabled={isSubmitting}
                  className={inputClass}
                />
              </div>

              {/* خريطة تحديد المواقع */}
              <LocationPicker
                pickupLatitude={formData?.pickupLatitude}
                pickupLongitude={formData?.pickupLongitude}
                dropoffLatitude={formData?.dropoffLatitude}
                dropoffLongitude={formData?.dropoffLongitude}
                onLocationChange={handleLocationChange}
                disabled={isSubmitting}
              />

              {/* طابق الاستلام + طابق التسليم */}
              <div className="grid grid-cols-2 gap-3">
                <div className="min-w-0">
                  <label
                    htmlFor="mobile-pickupFloor"
                    className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-[#1E293B]"
                  >
                    <Layers size={14} className="shrink-0 text-[#0017B2]" />
                    <span className="truncate">طابق الاستلام</span>
                  </label>
                  <input
                    id="mobile-pickupFloor"
                    name="pickupFloor"
                    type="number"
                    min="0"
                    value={formData?.pickupFloor ?? ""}
                    onChange={handleChange}
                    placeholder="الطابق الثاني"
                    disabled={isSubmitting}
                    className={`${inputClass} text-center`}
                  />
                </div>

                <div className="min-w-0">
                  <label
                    htmlFor="mobile-dropoffFloor"
                    className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-[#1E293B]"
                  >
                    <Layers size={14} className="shrink-0 text-[#0017B2]" />
                    <span className="truncate">طابق التسليم</span>
                  </label>
                  <input
                    id="mobile-dropoffFloor"
                    name="dropoffFloor"
                    type="number"
                    min="0"
                    value={formData?.dropoffFloor ?? ""}
                    onChange={handleChange}
                    placeholder="الطابق الرابع"
                    disabled={isSubmitting}
                    className={`${inputClass} text-center`}
                  />
                </div>
              </div>

              {/* عدد الغرف + مدة استئجار الصناديق */}
              <div className="grid grid-cols-2 gap-3">
                <div className="min-w-0">
                  <label
                    htmlFor="mobile-roomsCount"
                    className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-[#1E293B]"
                  >
                    <Home size={14} className="shrink-0 text-[#0017B2]" />
                    <span className="truncate">عدد الغرف</span>
                  </label>
                  <input
                    id="mobile-roomsCount"
                    name="roomsCount"
                    type="number"
                    min="1"
                    value={formData?.roomsCount ?? ""}
                    onChange={handleChange}
                    placeholder="3 غرف"
                    disabled={isSubmitting}
                    className={`${inputClass} text-center`}
                  />
                </div>

                <div className="min-w-0">
                  <label
                    htmlFor="mobile-rentalDurationDays"
                    className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-[#1E293B]"
                  >
                    <Package size={14} className="shrink-0 text-[#0017B2]" />
                    <span className="truncate">مدة الاستئجار</span>
                  </label>
                  <input
                    id="mobile-rentalDurationDays"
                    name="rentalDurationDays"
                    type="text"
                    value={formData?.rentalDurationDays ?? ""}
                    onChange={handleChange}
                    placeholder="7 أيام"
                    disabled={isSubmitting}
                    className={`${inputClass} text-center`}
                  />
                </div>
              </div>

              {/* ملاحظات إضافية */}
              <div className="min-w-0">
                <label
                  htmlFor="mobile-notes"
                  className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-[#1E293B]"
                >
                  <FileText size={14} className="shrink-0 text-[#0017B2]" />
                  <span>ملاحظات إضافية</span>
                </label>
                <input
                  id="mobile-notes"
                  name="notes"
                  type="text"
                  value={formData?.notes ?? ""}
                  onChange={handleChange}
                  placeholder="أدخل أي ملاحظات إضافية هنا..."
                  disabled={isSubmitting}
                  className={inputClass}
                />
              </div>

              {/* زر تأكيد الحجز للموبايل */}
              <Button
                type="submit"
                variant="primary"
                disabled={isSubmitting}
                className="mt-5 flex h-[48px] w-full items-center justify-center gap-2 rounded-[12px] !bg-[#0017B2] text-[14px] font-extrabold text-white hover:!bg-[#00128C]"
              >
                <span>
                  {isSubmitting ? "جاري تأكيد الحجز..." : "تأكيد الحجز"}
                </span>
                <ArrowLeft size={18} />
              </Button>
            </div>

            {/* ==================== نسخة التابلت والديسكتوب ==================== */}
            <div className="hidden md:block">
              {/* السطر 1 */}
              <div className="grid grid-cols-4 gap-x-4 gap-y-6">
                <div className="min-w-0">
                  <label
                    htmlFor="fullName"
                    className="mb-2 flex items-center gap-1.5 text-[12px] font-bold text-[#1E293B]"
                  >
                    <UserRound size={14} className="shrink-0 text-[#1E293B]" />
                    <span>اسم الشخص</span>
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    value={formData?.fullName ?? ""}
                    onChange={handleChange}
                    placeholder="محمد أحمد العلي"
                    disabled={isSubmitting}
                    className={inputClass}
                  />
                </div>

                <div className="min-w-0">
                  <label
                    htmlFor="phone"
                    className="mb-2 flex items-center gap-1.5 text-[12px] font-bold text-[#1E293B]"
                  >
                    <Phone size={14} className="shrink-0 text-[#1E293B]" />
                    <span>رقم الهاتف</span>
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData?.phone ?? ""}
                    onChange={handleChange}
                    placeholder="05XXXXXXXX"
                    disabled={isSubmitting}
                    dir="ltr"
                    className={inputClass}
                  />
                </div>

                <div className="min-w-0">
                  <label
                    htmlFor="date"
                    className="mb-2 flex items-center gap-1.5 text-[12px] font-bold text-[#1E293B]"
                  >
                    <CalendarDays size={14} className="shrink-0 text-[#1E293B]" />
                    <span>تاريخ الطلب</span>
                  </label>
                  <input
                    id="date"
                    name="date"
                    type="date"
                    value={formData?.date ?? ""}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    className={inputClass}
                  />
                </div>

                <div className="min-w-0">
                  <label
                    htmlFor="time"
                    className="mb-2 flex items-center gap-1.5 text-[12px] font-bold text-[#1E293B]"
                  >
                    <Clock size={14} className="shrink-0 text-[#1E293B]" />
                    <span>الوقت</span>
                  </label>
                  <input
                    id="time"
                    name="time"
                    type="time"
                    value={formData?.time ?? ""}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    className={inputClass}
                  />
                </div>
              </div>

              {/* السطر 2: من / إلى */}
              <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-6">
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

              <LocationPicker
                pickupLatitude={formData?.pickupLatitude}
                pickupLongitude={formData?.pickupLongitude}
                dropoffLatitude={formData?.dropoffLatitude}
                dropoffLongitude={formData?.dropoffLongitude}
                onLocationChange={handleLocationChange}
                disabled={isSubmitting}
              />

              {/* السطر 3: طابق الاستلام / طابق التسليم */}
              <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-6">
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
              <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-6">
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
            </div>
          </form>
        </Card>
      </div>

      <MobileBottomNav />
    </main>
  );
}