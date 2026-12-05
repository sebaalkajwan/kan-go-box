import {
  Plus,
  Minus,
  Box,
  Package,
  Shirt,
  House,
  Building2,
  SlidersHorizontal,
} from "lucide-react";
import Card from "../Card/Card";
import Button from "../Button/Button";

const housingOptions = [
  { id: "apartment1", label: "شقة غرفة وصالة", icon: House },
  { id: "apartment2", label: "شقة غرفتين", icon: Building2 },
  { id: "apartment3", label: "شقة 3 غرف", icon: Building2 },
  { id: "custom", label: "تخصيص يدوي", icon: SlidersHorizontal },
];

const fallbackIcons = [Box, Package, Shirt];

export default function BoxSelector({
  boxes,
  quantities,
  onQuantityChange,
  housingType,
  onHousingChange,
  bubbleWrap,
  setBubbleWrap,
  protectiveLabels,
  setProtectiveLabels,
}) {
  return (
    <Card className="space-y-4 rounded-xl border border-[#E8EDF2] bg-white p-4 sm:p-5 shadow-none">
      <h2 className="text-base font-bold text-[#0D3043]">حاسبة الصناديق</h2>

      {/* خيارات السكن */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {housingOptions.map((option) => {
          const Icon = option.icon;
          const active = housingType === option.id;

          return (
            <Button
              key={option.id}
              type="button"
              variant="outline"
              onClick={() => onHousingChange(option.id)}
              className={`min-h-[42px] gap-1.5 rounded-lg border px-2 text-xs transition-all ${
                active
                  ? "!border-[#1688D4] !bg-[#EDF6FD] font-bold !text-[#1268B0]"
                  : "!border-[#E8EDF2] !bg-white font-normal !text-[#64748B] hover:!border-[#1688D4]"
              }`}
            >
              <Icon size={14} />
              <span>{option.label}</span>
            </Button>
          );
        })}
      </div>

      {/* الصناديق */}
      <div className="space-y-2.5">
        {boxes.map((box, index) => {
          const Icon = box.icon || fallbackIcons[index % 3];

          return (
            <div
              key={box.id}
              className="flex min-h-[66px] items-center justify-between gap-3 rounded-lg border border-[#EDF0F4] px-3 py-2 transition-colors hover:border-[#B9D7EF]"
            >
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F3F6FA] text-primary">
                  <Icon size={19} />
                </div>

                <div className="min-w-0">
                  <h3 className="text-[13px] font-bold text-[#26364A]">
                    {box.name}
                  </h3>

                  <p className="mt-1 text-[10px] text-[#7B8795]">
                    {box.description}
                  </p>

                  <p className="text-[10px] text-[#7B8795]">
                    {box.size} · {box.price} ل.س
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2" dir="ltr">
                <Button
                  type="button"
                  variant="primary"
                  onClick={() =>
                    onQuantityChange(box.id, (quantities[box.id] || 0) + 1)
                  }
                  className="!h-8 !w-8 rounded-md !bg-[#101FB7] !p-0 text-white hover:!bg-[#0D168F]"
                  aria-label="زيادة الكمية"
                >
                  <Plus size={16} />
                </Button>

                <span className="min-w-4 text-center text-sm font-bold text-[#102A57]">
                  {quantities[box.id] || 0}
                </span>

                <Button
                  type="button"
                  variant="outline"
                  onClick={() =>
                    onQuantityChange(
                      box.id,
                      Math.max(0, (quantities[box.id] || 0) - 1)
                    )
                  }
                  className="!h-8 !w-8 rounded-md !border-0 !bg-[#EDF1F6] !p-0 !text-[#64748B] hover:!bg-[#DCE5EF]"
                  aria-label="تقليل الكمية"
                >
                  <Minus size={16} />
                </Button>
              </div>
            </div>
          );
        })}
      </div>

      {/* خيارات الحماية */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#EDF0F4] pt-3">
        <label className="flex cursor-pointer items-center gap-2 text-[11px] text-[#536273]">
          <input
            type="checkbox"
            checked={bubbleWrap}
            onChange={(e) => setBubbleWrap(e.target.checked)}
            className="h-4 w-4 accent-[#1688D4]"
          />
          <span>تغليف فقاعي (Bubble Wrap)</span>
        </label>

        <label className="flex cursor-pointer items-center gap-2 text-[11px] text-[#536273]">
          <input
            type="checkbox"
            checked={protectiveLabels}
            onChange={(e) => setProtectiveLabels(e.target.checked)}
            className="h-4 w-4 accent-[#1688D4]"
          />
          <span>ملصقات حماية إضافية</span>
        </label>
      </div>
    </Card>
  );
}