import { useState } from "react";
import {
  CheckCircle2,
  Truck,
  ClipboardCheck,
  Bookmark,
  Package,
  Plus,
  DoorOpen,
  Layers,
  Calendar,
  ChevronLeft,
} from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import useBoxes from "../hooks/useBoxes";
import Card from "../components/Card/Card";
import Button from "../components/Button/Button";
import BoxManagementModal from "../components/Booking/BoxManagementModal";
import MobileBottomNav from "../components/MobileBottomNav/MobileBottomNav";

const FILTERS = [
  "الكل",
  "المحجوزة",
  "قيد التغليف",
  "قيد النقل",
  "تم التسليم",
];

const STATUS_BADGE_STYLES = {
  "قيد النقل": "bg-[#EAF3FF] text-[#2A8FE7]",
  محجوز: "bg-[#FDD21E] text-[#172033]",
  "قيد التغليف": "bg-[#F1EDFF] text-[#8064C7]",
  "تم التسليم": "bg-[#E5F5EF] text-[#22A06B]",
};

function getItemLabel(entry) {
  if (typeof entry === "string") {
    return entry.split(" - ")[0]?.trim() || entry.trim();
  }
  return entry?.name || entry?.title || "غرض";
}

export default function MyBoxesPage() {
  const [activeFilter, setActiveFilter] = useState("الكل");
  const [selectedBox, setSelectedBox] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const {
    boxes,
    counts,
    activeOrderId,
    isLoading,
    error,
    addBox,
    editBox,
    removeBox,
  } = useBoxes(activeFilter);

  const stats = [
    {
      key: "total",
      label: "إجمالي الصناديق:",
      value: counts.total,
      icon: Package,
      iconClass: "text-[#0F2042]",
      iconBoxClass: "bg-[#2A8FE7]/10 text-[#0017B2]",
    },
    {
      key: "transit",
      label: "قيد النقل:",
      value: counts.inTransit,
      icon: Truck,
      iconClass: "text-[#0F2042]",
      iconBoxClass: "bg-[#2A8FE7]/10 text-[#2A8FE7]",
    },
    {
      key: "reserved",
      label: "المحجوزة:",
      value: counts.reserved,
      icon: Bookmark,
      iconClass: "text-[#0F2042]",
      iconBoxClass: "bg-[#0017B2]/10 text-[#0017B2]",
    },
    {
      key: "delivered",
      label: "تم التسليم:",
      value: counts.delivered,
      icon: ClipboardCheck,
      iconClass: "text-[#0F2042]",
      iconBoxClass: "bg-[#22A06B]/15 text-[#22A06B]",
    },
  ];

  const handleTrackDetails = (box) => {
    setSelectedBox(box);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedBox(null);
  };

  const handleQuickAddBox = async () => {
    try {
      const created = await addBox({
        orderId: activeOrderId,
        boxName: "صندوق غرفة المعيشة",
        room: "غرفة المعيشة",
        isFragile: false,
        contents: [],
      });
      if (created) {
        setSelectedBox(created);
        setIsModalOpen(true);
      }
    } catch {
      // الخطأ معروض عبر حالة error في useBoxes
    }
  };

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[#F8F9FC] px-4 pt-6 pb-24 sm:px-8 md:py-8 lg:px-20 font-sans overflow-x-clip"
    >
      <div className="mx-auto max-w-[1232px] min-w-0">
        {/* الهيدر */}
        <div className="mb-5 flex items-start justify-between gap-3 min-w-0">
          <div className="min-w-0">
            <h1 className="text-[20px] sm:text-[24px] font-black text-[#0F172A]">
              إدارة صناديقي
            </h1>
            {activeOrderId && (
              <p
                className="mt-0.5 text-xs sm:text-sm font-medium text-[#64748B] truncate"
                dir="ltr"
              >
                #{activeOrderId} رقم الطلب
              </p>
            )}
          </div>

          <Button
            type="button"
            variant="accent"
            onClick={handleQuickAddBox}
            className="h-[40px] md:h-[44px] rounded-full !bg-[#FDD21E] px-4 md:px-6 text-xs md:text-sm font-extrabold !text-[#172033] shadow-xs hover:brightness-95 shrink-0"
          >
            <Plus size={15} />
            <span>إضافة صندوق جديد</span>
          </Button>
        </div>

        {/* رسالة الخطأ */}
        {error && (
          <div
            role="alert"
            className="mb-4 rounded-[12px] border border-[#FECACA] bg-[#FEF2F2] px-4 py-3 text-xs sm:text-sm font-bold text-[#B91C1C]"
          >
            {error}
          </div>
        )}

        {/* الإحصائيات: عمودية في الموبايل مثل الفيغما، وأفقية في الديسكتوب */}
        <div className="mb-5 flex gap-2.5 overflow-x-auto pb-1 md:grid md:grid-cols-2 lg:grid-cols-4 md:gap-4 md:overflow-visible md:pb-0">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <Card
                key={stat.key}
                className="flex min-w-[92px] flex-1 flex-col items-center justify-center gap-1.5 rounded-[14px] border border-[#E5EAF2] bg-white px-2.5 py-3 text-center shadow-none md:h-[66px] md:flex-row md:justify-start md:gap-3 md:rounded-[16px] md:px-4 md:text-right"
              >
                <span
                  className={`flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[10px] md:h-[40px] md:w-[40px] md:rounded-[8px] ${stat.iconBoxClass}`}
                >
                  <Icon size={18} className={stat.iconClass} />
                </span>

                <div className="flex flex-col items-center md:flex-row md:items-center md:gap-1.5 min-w-0">
                  <span className="text-[11px] sm:text-[13px] md:text-sm font-bold text-[#64748B] md:text-[#0F172A] whitespace-nowrap">
                    {stat.label}
                  </span>
                  <span className="text-[14px] sm:text-[15px] md:text-sm font-black text-[#0F172A]">
                    {stat.value}
                  </span>
                </div>
              </Card>
            );
          })}
        </div>

        {/* الفلاتر */}
        <div className="mb-5 flex w-full items-center justify-start gap-2 overflow-x-auto pb-1 md:flex-wrap md:overflow-visible md:pb-0">
          {FILTERS.map((filter) => {
            const active = activeFilter === filter;
            return (
              <Button
                key={filter}
                type="button"
                variant={active ? "primary" : "outline"}
                onClick={() => setActiveFilter(filter)}
                className={`h-[34px] md:h-[36px] shrink-0 rounded-full px-4 py-[5px] text-xs font-bold ${
                  active
                    ? "!bg-[#0017B2] !text-white !border-[#0017B2]"
                    : "!bg-[#F1F5F9] md:!bg-white !text-[#64748B] !border-transparent md:!border-[#E5EAF2] hover:!border-[#0017B2]"
                }`}
              >
                {filter}
              </Button>
            );
          })}
        </div>

        {/* قائمة الصناديق */}
        <div className="space-y-4">
          {isLoading && (
            <Card className="rounded-[16px] border border-[#E5EAF2] bg-white p-8 text-center text-sm text-[#64748B] shadow-none">
              جاري تحميل الصناديق...
            </Card>
          )}

          {!isLoading &&
            boxes.map((box) => {
              const boxItems = Array.isArray(box.items) ? box.items : [];
              const roomName = box.room || "غرفة غير محددة";
              const previewItems = boxItems.slice(0, 2).map(getItemLabel);
              const boxTitle = box.boxName || box.name || roomName;

              return (
                <Card
                  key={box.id}
                  className="flex flex-col justify-between gap-3.5 rounded-[18px] border border-[#E5EAF2] bg-white p-4 shadow-[0_2px_10px_rgba(15,32,66,0.03)] md:min-h-[98px] md:flex-row md:items-center md:gap-4 md:rounded-[16px] md:shadow-none"
                >
                  {/* ==================== نسخة الموبايل للكارت ==================== */}
                  <div className="flex flex-col gap-3 md:hidden min-w-0">
                    {/* الصف العلوي: اسم الصندوق + الكود + الشارات */}
                    <div className="flex items-start justify-between gap-2 min-w-0">
                      <div className="min-w-0 text-right">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span
                            className="text-xs font-extrabold text-[#0F172A]"
                            dir="ltr"
                          >
                            {box.code}
                          </span>
                          <h3 className="text-[15px] font-black text-[#0F172A] truncate">
                            {boxTitle}
                          </h3>
                        </div>

                        <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                              STATUS_BADGE_STYLES[box.status] ||
                              "bg-[#EAF3FF] text-[#2A8FE7]"
                            }`}
                          >
                            {box.status}
                          </span>

                          {box.isFragile && (
                            <span className="rounded-full bg-[#FDE8E8] px-2.5 py-0.5 text-[10px] font-bold text-[#E5484D]">
                              قابل للكسر
                            </span>
                          )}

                          <span className="inline-flex items-center gap-1 rounded-full bg-[#F1F5F9] px-2.5 py-0.5 text-[10px] font-bold text-[#475569]">
                            <DoorOpen size={11} />
                            <span>{roomName}</span>
                          </span>

                          <span className="inline-flex items-center gap-1 rounded-full bg-[#F1F5F9] px-2.5 py-0.5 text-[10px] font-bold text-[#475569]">
                            <Layers size={11} />
                            <span>{boxItems.length} أغراض</span>
                          </span>
                        </div>
                      </div>

                      <div className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[10px] border border-[#E5EAF2] bg-[#F8FAFC] text-[#334155]">
                        <Package size={17} />
                      </div>
                    </div>

                    {/* صف المدة والتاريخ والوقت */}
                    <div className="flex items-center justify-between gap-2 border-t border-[#F1F5F9] pt-2.5 text-[11px] font-semibold text-[#64748B]">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <Calendar size={13} className="text-[#94A3B8] shrink-0" />
                        <span className="truncate">
                          {[box.deliveryDate, box.deliveryTime]
                            .filter(Boolean)
                            .join(" - ") || "غير محدد"}
                        </span>
                      </div>

                      {box.duration && (
                        <span className="shrink-0 font-bold text-[#475569]">
                          المدة: {box.duration}
                        </span>
                      )}
                    </div>

                    {/* زر تتبع التفاصيل العريض */}
                    <Button
                      type="button"
                      variant="primary"
                      onClick={() => handleTrackDetails(box)}
                      className="h-[42px] w-full rounded-[12px] !bg-[#0017B2] text-xs font-extrabold text-white hover:!bg-[#00128C]"
                    >
                      <span>تتبع التفاصيل</span>
                      <ChevronLeft size={16} />
                    </Button>
                  </div>

                  {/* ==================== نسخة الديسكتوب للكارت ==================== */}
                  <div className="hidden md:flex w-auto items-center justify-start gap-3.5">
                    <div className="flex h-[64px] w-[64px] shrink-0 items-center justify-center rounded-[12px] border border-[#E5EAF2] bg-[#F1F5F9] p-1.5">
                      <QRCodeSVG
                        value={String(box.qrPayload || box.id)}
                        size={48}
                        level="M"
                      />
                    </div>

                    <div className="text-right">
                      <div className="flex flex-wrap items-center justify-start gap-2">
                        <h3 className="text-[16px] font-bold leading-[24px] text-[#0F172A]">
                          {boxTitle}
                        </h3>
                        <span
                          className="text-[13px] font-bold leading-[24px] text-[#64748B]"
                          dir="ltr"
                        >
                          {box.code}
                        </span>
                      </div>

                      <div className="mt-1.5 flex flex-wrap items-center justify-start gap-1.5">
                        <span
                          className={`rounded-full px-3 py-0.5 text-[11px] font-bold ${
                            STATUS_BADGE_STYLES[box.status] ||
                            "bg-[#EAF3FF] text-[#2A8FE7]"
                          }`}
                        >
                          {box.status}
                        </span>

                        <span className="inline-flex items-center gap-1 rounded-full bg-[#EFF6FF] px-3 py-0.5 text-[11px] font-bold text-[#0017B2]">
                          <DoorOpen size={12} />
                          <span>{roomName}</span>
                        </span>

                        <span className="inline-flex items-center gap-1 rounded-full bg-[#F1F5F9] px-3 py-0.5 text-[11px] font-bold text-[#334155]">
                          <Layers size={12} />
                          <span>{boxItems.length} أغراض</span>
                        </span>

                        {box.isFragile && (
                          <span className="rounded-full bg-[#FDE8E8] px-3 py-0.5 text-[11px] font-bold text-[#E5484D]">
                            قابل للكسر
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="hidden md:flex flex-col gap-1 text-right text-[12px] font-medium leading-[18px] text-[#64748B]">
                    {previewItems.length > 0 && (
                      <span className="text-[#334155] font-semibold">
                        المحتويات: {previewItems.join("، ")}
                        {boxItems.length > 2 ? ` +${boxItems.length - 2}` : ""}
                      </span>
                    )}
                    <div className="flex flex-wrap items-center justify-start gap-5">
                      {box.duration && <span>المدة: {box.duration}</span>}
                      {box.deliveryDate && (
                        <span>تاريخ الاستلام {box.deliveryDate}</span>
                      )}
                    </div>
                    {box.deliveryTime && <span>وقت: {box.deliveryTime}</span>}
                  </div>

                  <div className="hidden md:flex shrink-0 justify-start">
                    <Button
                      type="button"
                      variant="primary"
                      onClick={() => handleTrackDetails(box)}
                      className="h-[36px] rounded-[12px] !bg-[#0017B2] px-6 py-2 text-xs font-bold text-white shadow-[0_1px_2px_rgba(0,0,0,0.05)] hover:!bg-[#0017B2]/90"
                    >
                      تتبع التفاصيل
                    </Button>
                  </div>
                </Card>
              );
            })}

          {!isLoading && boxes.length === 0 && (
            <Card className="rounded-[16px] border border-[#E5EAF2] bg-white p-10 text-center shadow-none">
              <CheckCircle2 size={36} className="mx-auto mb-3 text-[#94A3B8]" />
              <p className="text-sm font-bold text-[#334155]">
                لا توجد صناديق لعرضها حالياً
              </p>
              <div className="mt-4">
                <Button to="/booking" variant="primary">
                  الانتقال إلى الحجوزات
                </Button>
              </div>
            </Card>
          )}
        </div>
      </div>

      <BoxManagementModal
        isOpen={isModalOpen}
        onClose={closeModal}
        box={selectedBox}
        boxes={boxes}
        onSave={editBox}
        onAdd={addBox}
        onDelete={removeBox}
      />

      <MobileBottomNav />
    </main>
  );
}