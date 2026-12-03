import Card from "../Card/Card";
import Button from "../Button/Button";
import { ShieldCheck, Truck, ArrowLeft, CheckCircle2 } from "lucide-react";

export default function BookingSummary({
  boxes,
  quantities,
  services,
  selectedServices,
  total,
}) {
  // إجمالي عدد الصناديق
  const totalBoxes = boxes.reduce(
    (sum, box) => sum + (quantities[box.id] || 0),
    0,
  );

  // قيمة الصناديق
  const boxesPrice = boxes.reduce(
    (sum, box) => sum + box.price * (quantities[box.id] || 0),
    0,
  );

  // الخدمات المختارة
  const selectedServicesList = services.filter((service) =>
    selectedServices.includes(service.id),
  );

  const servicesPrice = selectedServicesList.reduce(
    (sum, service) => sum + service.price,
    0,
  );

  const formatPrice = (price) => `${price.toLocaleString("ar-SA")} ر.س`;

  return (
    <Card
      className="
        w-full
        overflow-hidden
        rounded-xl
        border border-gray-200
        bg-white
        p-0
        shadow-sm
      "
    >
      {/* عنوان الملخص */}
      <div className="bg-primary px-4 py-3 text-center">
        <h3 className="text-sm font-bold text-white">ملخص تكلفة</h3>
      </div>

      <div className="p-4">
        {/* إجمالي الصناديق */}
        <div className="flex items-start justify-between gap-2 border-b border-gray-100 pb-3">
          <div className="text-right">
            <p className="text-xs font-semibold text-gray-700">
              إجمالي الصناديق المختارة
            </p>

            <p className="mt-1 text-[10px] text-gray-400">
              ({totalBoxes} صندوق)
            </p>
          </div>

          <span className="shrink-0 text-xs font-bold text-gray-800">
            {formatPrice(boxesPrice)}
          </span>
        </div>

        {/* الخدمات المختارة */}
        <div className="space-y-3 py-3">
          {selectedServicesList.length > 0 ? (
            selectedServicesList.map((service) => (
              <div
                key={service.id}
                className="flex items-start justify-between gap-2"
              >
                <div className="min-w-0 text-right">
                  <p className="text-xs font-semibold text-gray-700">
                    {service.name}
                  </p>

                  {service.description && (
                    <p className="mt-1 text-[10px] text-gray-400">
                      {service.description}
                    </p>
                  )}
                </div>

                <span className="shrink-0 text-xs font-bold text-gray-800">
                  {formatPrice(service.price)}
                </span>
              </div>
            ))
          ) : (
            <div className="flex justify-between">
              <span className="text-xs text-gray-500">الخدمات الإضافية</span>

              <span className="text-xs font-bold text-gray-800">
                {formatPrice(0)}
              </span>
            </div>
          )}
        </div>

        {/* التأمين والتتبع */}
        <div className="flex items-center justify-between gap-2 border-t border-gray-100 py-3">
          <span className="text-[10px] font-medium text-gray-600">
            التأمين الشامل وتتبع QR
          </span>

          <span className="rounded border border-green-200 bg-green-50 px-2 py-1 text-[10px] font-bold text-green-600">
            مشمول مجاناً
          </span>
        </div>

        {/* الإجمالي النهائي */}
        <div className="border-t border-gray-200 pt-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm font-extrabold text-primary">
              الإجمالي النهائي
            </span>

            <span className="text-lg font-extrabold text-primary">
              {formatPrice(total)}
            </span>
          </div>

          <p className="mt-1 text-left text-[10px] text-gray-400">
            (شامل الضريبة)
          </p>
        </div>

        {/* زر متابعة الحجز */}
        <Button
          to="/booking-details"
          variant="accent"
          className="
            mt-5
            flex
            h-11
            w-full
            items-center
            justify-center
            gap-2
            rounded-lg
            text-xs
            font-bold
          "
        >
          <ArrowLeft size={15} />
          متابعة لتأكيد الحجز
        </Button>

        {/* مزايا الخدمة */}
        <div className="mt-4 grid grid-cols-2 gap-2">
          <div className="flex items-center justify-center gap-1 rounded-md border border-gray-100 bg-gray-50 px-2 py-2">
            <ShieldCheck size={13} className="text-green-600" />

            <span className="text-[9px] font-medium text-gray-600">
              ضمان سلامة المنقولات
            </span>
          </div>

          <div className="flex items-center justify-center gap-1 rounded-md border border-gray-100 bg-gray-50 px-2 py-2">
            <Truck size={13} className="text-green-600" />

            <span className="text-[9px] font-medium text-gray-600">
              100% بدون تكاليف مخفية
            </span>
          </div>
        </div>
      </div>
    </Card>
  );
}
