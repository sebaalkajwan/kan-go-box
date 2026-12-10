import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams, useSearchParams } from "react-router-dom";
import {
  ArrowRight,
  QrCode,
  AlertTriangle,
  Package,
  Truck,
  Wrench,
  ChevronLeft,
  Flower2,
  Sofa,
  Lamp,
  Image as ImageIcon,
  Cable,
} from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { getBoxByIdApi, getBoxByQrApi } from "../services/api/boxesApi";
import { normalizeBoxItem } from "../hooks/useBoxes";
import Card from "../components/Card/Card";
import Button from "../components/Button/Button";
import BoxManagementModal from "../components/Booking/BoxManagementModal";
import MobileBottomNav from "../components/MobileBottomNav/MobileBottomNav";

const ITEM_ICONS = [Flower2, Sofa, Lamp, ImageIcon, Cable];

function parseContentEntry(entry, idx) {
  if (typeof entry === "string") {
    const [titlePart, subtitlePart] = entry.split(" - ");
    return {
      id: `${idx}-${entry}`,
      title: titlePart || entry,
      subtitle: subtitlePart || "عنصر مسجل داخل الصندوق",
    };
  }
  return {
    id: entry?.id || `${idx}-${entry?.name || entry?.title || "item"}`,
    title: entry?.name || entry?.title || "غرض مسجل",
    subtitle: entry?.description || entry?.note || "عنصر مسجل داخل الصندوق",
  };
}

export default function BoxContentsPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { boxId } = useParams();
  const [searchParams] = useSearchParams();
  const qrPayload = searchParams.get("qr");

  const stateBox = location.state?.box
    ? normalizeBoxItem(location.state.box)
    : null;

  const [box, setBox] = useState(stateBox);
  const [isLoading, setIsLoading] = useState(!stateBox);
  const [error, setError] = useState("");
  const [isEditOpen, setIsEditOpen] = useState(false);

  const loadBoxDetails = async (fallbackOverride = null) => {
    const currentFallback = fallbackOverride || box || stateBox;
    setIsLoading(!currentFallback);
    setError("");

    try {
      const raw = qrPayload
        ? await getBoxByQrApi(qrPayload)
        : boxId
          ? await getBoxByIdApi(boxId)
          : null;

      if (raw) {
        const normalized = normalizeBoxItem(raw);
        setBox({
          ...normalized,
          room: currentFallback?.room || normalized.room,
          items:
            currentFallback?.items && currentFallback.items.length > 0
              ? currentFallback.items
              : normalized.items,
          isFragile:
            typeof currentFallback?.isFragile === "boolean"
              ? currentFallback.isFragile
              : normalized.isFragile,
          qrPayload: qrPayload || currentFallback?.qrPayload || normalized.qrPayload,
        });
      } else if (!currentFallback) {
        setBox(null);
        setError("لم يتم العثور على بيانات الصندوق.");
      }
    } catch (err) {
      if (!currentFallback) {
        setError(
          err?.response?.data?.message ||
            err?.message ||
            "تعذر جلب تفاصيل الصندوق."
        );
        setBox(null);
      }
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (stateBox) {
      setBox(stateBox);
    }
    loadBoxDetails(stateBox);
  }, [boxId, qrPayload]);

  const parsedItems = (box?.items || []).map(parseContentEntry);
  const activeQrValue = String(qrPayload || box?.qrPayload || box?.id || "");
  const formattedWeight =
    box?.weight !== undefined && box?.weight !== null
      ? `${box.weight} كغ`
      : box?.duration || "—";

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[#F8F9FC] px-4 pt-5 pb-24 sm:px-8 md:py-8 font-sans overflow-x-clip"
    >
      <div className="mx-auto w-full max-w-[460px] min-w-0">
        {/* الشريط العلوي: شارة QR + زر الرجوع */}
        <div className="mb-4 flex items-center justify-between gap-2">
          <div className="inline-flex h-[30px] items-center gap-[6px] rounded-full border border-[#E5EAF2] bg-white px-[12px] py-[4px] text-[11px] font-extrabold text-[#0017B2] shadow-2xs">
            <QrCode size={13} />
            <span>تم التحقق عبر QR</span>
          </div>

          <Button
            type="button"
            variant="outline"
            onClick={() => navigate("/my-boxes")}
            aria-label="رجوع"
            className="!h-9 !w-9 rounded-full !border-[#E5EAF2] !bg-white !p-0 text-[#0F172A] hover:!bg-[#F4F6FA]"
          >
            <ArrowRight size={17} />
          </Button>
        </div>

        {isLoading && (
          <Card className="rounded-[14px] border border-[#E5EAF2] bg-white p-8 text-center text-xs font-bold text-[#64748B] shadow-none">
            جاري تحميل محتويات الصندوق...
          </Card>
        )}

        {!isLoading && error && !box && (
          <Card className="rounded-[14px] border border-[#E5EAF2] bg-white p-6 text-center shadow-none">
            <p className="text-xs font-bold text-[#E5484D]">{error}</p>
            <div className="mt-4">
              <Button
                type="button"
                variant="primary"
                onClick={() => navigate("/my-boxes")}
                className="h-[38px] rounded-[10px] !bg-[#0017B2] px-4 text-xs font-bold text-white"
              >
                العودة إلى صناديقي
              </Button>
            </div>
          </Card>
        )}

        {!isLoading && box && (
          <div className="space-y-4">
            {/* بطاقة الهيرو الزرقاء */}
            <section className="rounded-[16px] bg-[#0017B2] p-[20px] text-white shadow-[0_6px_16px_-4px_rgba(0,23,178,0.25)]">
              <div className="flex items-center justify-between gap-2">
                {box.isFragile ? (
                  <span className="inline-flex h-[26px] items-center gap-[5px] rounded-full bg-[#FEA619] px-[12px] py-[4px] text-[11px] font-extrabold text-[#172033]">
                    <AlertTriangle size={12} />
                    <span>قابل للكسر</span>
                  </span>
                ) : (
                  <span />
                )}

                <span className="inline-flex h-[26px] items-center gap-[6px] rounded-full bg-white/15 px-[12px] py-[4px] text-[11px] font-bold text-white">
                  <Package size={12} />
                  <span dir="ltr">{box.code}</span>
                </span>
              </div>

              <div className="mt-3.5 flex items-center justify-between gap-3">
                <div className="min-w-0 flex-1 space-y-[5px] text-right">
                  <h1 className="text-[18px] font-black leading-snug text-white">
                    {box.room ? `${box.room} - ${box.boxName}` : box.name}
                  </h1>
                  <p className="text-[11px] leading-relaxed text-white/85">
                    {parsedItems.length} أغراض مسجلة · صندوق صديق للبيئة قابل لإعادة الاستخدام
                  </p>
                </div>

                {activeQrValue && (
                  <div className="flex h-[70px] w-[70px] shrink-0 items-center justify-center rounded-[12px] bg-white p-1.5 shadow-xs">
                    <QRCodeSVG value={activeQrValue} size={58} level="H" />
                  </div>
                )}
              </div>
            </section>

            {/* شريط الحالة (تاريخ التعبئة / الوزن / الحالة) */}
            <section className="grid min-h-[64px] grid-cols-3 items-center divide-x divide-x-reverse divide-[#E5EAF2] rounded-[14px] border border-[#E5EAF2] bg-white py-3 px-2 text-center shadow-2xs">
              <div className="px-1">
                <p className="text-[10px] font-semibold text-[#64748B]">
                  تاريخ التعبئة
                </p>
                <p className="mt-0.5 text-xs font-extrabold text-[#0F172A] truncate">
                  {box.deliveryDate || "—"}
                </p>
              </div>

              <div className="px-1">
                <p className="text-[10px] font-semibold text-[#64748B]">الوزن</p>
                <p className="mt-0.5 text-xs font-extrabold text-[#0F172A] truncate">
                  {formattedWeight}
                </p>
              </div>

              <div className="px-1">
                <p className="text-[10px] font-semibold text-[#64748B]">
                  الحالة
                </p>
                <p className="mt-0.5 text-xs font-extrabold text-[#22A06B] truncate">
                  ● {box.status}
                </p>
              </div>
            </section>

            {/* محتويات الصندوق */}
            <section className="space-y-2.5">
              <div className="flex items-center justify-between px-0.5">
                <h2 className="text-[14px] font-black text-[#0017B2]">
                  محتويات الصندوق
                </h2>
                <span className="text-xs font-bold text-[#2A8FE7]">
                  {parsedItems.length} أغراض
                </span>
              </div>

              {parsedItems.map((item, idx) => {
                const ItemIcon = ITEM_ICONS[idx % ITEM_ICONS.length];
                return (
                  <Card
                    key={item.id}
                    className="flex min-h-[70px] items-center justify-between gap-[12px] rounded-[14px] border border-[#E5EAF2] bg-white p-[14px] shadow-2xs transition hover:border-[#CBD5E1]"
                  >
                    <div className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[10px] bg-[#F4F6FA] text-[#0017B2]">
                      <ItemIcon size={18} />
                    </div>

                    <div className="min-w-0 flex-1 text-right">
                      <h3 className="text-[13px] font-extrabold text-[#0F172A] truncate">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-[11px] text-[#64748B] truncate">
                        {item.subtitle}
                      </p>
                    </div>

                    <ChevronLeft size={16} className="shrink-0 text-[#94A3B8]" />
                  </Card>
                );
              })}

              {parsedItems.length === 0 && (
                <Card className="rounded-[14px] border border-[#E5EAF2] bg-white p-6 text-center text-xs font-semibold text-[#64748B] shadow-none">
                  لا توجد أغراض مسجلة داخل هذا الصندوق بعد.
                </Card>
              )}
            </section>

            {/* أزرار الإجراء السفلية */}
            <div className="space-y-[10px] pt-2">
              <Button
                type="button"
                variant="primary"
                onClick={() => navigate("/order-tracking")}
                className="min-h-[44px] w-full gap-[8px] rounded-[12px] !bg-[#0017B2] px-[20px] py-[12px] text-xs sm:text-sm font-extrabold text-white hover:!bg-[#00128C]"
              >
                <Truck size={16} />
                <span>تتبع حالة الطلب بالكامل</span>
              </Button>

              <Button
                type="button"
                variant="outline"
                onClick={() => setIsEditOpen(true)}
                className="min-h-[42px] w-full gap-[8px] rounded-[12px] !border-[#E5EAF2] !bg-white px-[20px] py-[10px] text-xs sm:text-sm font-bold !text-[#0017B2] hover:!bg-[#F4F6FA]"
              >
                <Wrench size={15} />
                <span>الإبلاغ عن مشكلة / تعديل المحتويات</span>
              </Button>
            </div>
          </div>
        )}
      </div>

      <BoxManagementModal
        isOpen={isEditOpen}
        onClose={() => setIsEditOpen(false)}
        box={box}
        boxes={box ? [box] : []}
        onSave={async (updated) => {
          setBox(updated);
          await loadBoxDetails(updated);
        }}
        onDelete={async () => {
          navigate("/my-boxes");
        }}
      />

      <MobileBottomNav />
    </main>
  );
}