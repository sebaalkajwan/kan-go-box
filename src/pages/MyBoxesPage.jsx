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
} from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import useBoxes from "../hooks/useBoxes";
import Card from "../components/Card/Card";
import Button from "../components/Button/Button";
import BoxManagementModal from "../components/Booking/BoxManagementModal";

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
      label: `إجمالي الصناديق: ${counts.total}`,
      icon: Package,
      iconBoxClass: "bg-[#2A8FE7]/10 text-[#0017B2]",
    },
    {
      key: "transit",
      label: `قيد النقل: ${counts.inTransit}`,
      icon: Truck,
      iconBoxClass: "bg-[#2A8FE7]/10 text-[#2A8FE7]",
    },
    {
      key: "reserved",
      label: `المحجوزة: ${counts.reserved}`,
      icon: Bookmark,
      iconBoxClass: "bg-[#0017B2]/10 text-[#0017B2]",
    },
    {
      key: "delivered",
      label: `تم التسليم: ${counts.delivered}`,
      icon: ClipboardCheck,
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
      className="min-h-screen bg-[#F8F9FC] px-4 py-8 sm:px-8 lg:px-20 font-sans"
    >
      <div className="mx-auto max-w-[1232px]">
        <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-[22px] sm:text-[24px] font-bold text-[#0F172A]">
              إدارة صناديقي
            </h1>
            {activeOrderId && (
              <p
                className="mt-1 text-xs sm:text-sm font-medium text-[#64748B]"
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
            className="h-[44px] rounded-full !bg-[#FDD21E] px-6 text-sm font-bold !text-[#172033] shadow-xs hover:brightness-95"
          >
            <Plus size={16} />
            <span>إضافة صندوق جديد</span>
          </Button>
        </div>

        {error && (
          <div
            role="alert"
            className="mb-5 rounded-[12px] border border-[#FECACA] bg-[#FEF2F2] px-4 py-3 text-xs sm:text-sm font-bold text-[#B91C1C]"
          >
            {error}
          </div>
        )}

        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <Card
                key={stat.key}
                className="flex h-[66px] items-center justify-start gap-3 rounded-[16px] border border-[#E5EAF2] bg-white px-4 py-3 shadow-none"
              >
                <span
                  className={`flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[8px] ${stat.iconBoxClass}`}
                >
                  <Icon size={19} />
                </span>
                <span className="text-[13px] sm:text-sm font-bold text-[#0F172A]">
                  {stat.label}
                </span>
              </Card>
            );
          })}
        </div>

        <div className="mb-5 flex w-full flex-wrap items-center justify-start gap-2">
          {FILTERS.map((filter) => {
            const active = activeFilter === filter;
            return (
              <Button
                key={filter}
                type="button"
                variant={active ? "primary" : "outline"}
                onClick={() => setActiveFilter(filter)}
                className={`h-[36px] rounded-full px-4 py-[5px] text-xs font-bold ${
                  active
                    ? "!bg-[#0017B2] !text-white !border-[#0017B2]"
                    : "!bg-white !text-[#64748B] !border-[#E5EAF2] hover:!border-[#0017B2]"
                }`}
              >
                {filter}
              </Button>
            );
          })}
        </div>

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

              return (
                <Card
                  key={box.id}
                  className="flex min-h-[98px] flex-col justify-between gap-4 rounded-[16px] border border-[#E5EAF2] bg-white p-4 shadow-none md:flex-row md:items-center"
                >
                  <div className="flex w-full items-center justify-start gap-3.5 md:w-auto">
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
                          {box.boxName || box.name}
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

                        {/* شارة الغرفة */}
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#EFF6FF] px-3 py-0.5 text-[11px] font-bold text-[#0017B2]">
                          <DoorOpen size={12} />
                          <span>{roomName}</span>
                        </span>

                        {/* شارة عدد الأغراض */}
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

                  <div className="flex flex-col gap-1 text-right text-[12px] font-medium leading-[18px] text-[#64748B]">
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

                  <div className="flex shrink-0 justify-end md:justify-start">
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
    </main>
  );
}