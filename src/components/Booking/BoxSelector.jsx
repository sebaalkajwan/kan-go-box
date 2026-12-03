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
    <section className="bg-white border border-[#E8EDF2] rounded-xl p-4 sm:p-5 space-y-4">
      <h2 className="font-bold text-[#0D3043] text-base">حاسبة الصناديق</h2>

      {/* خيارات السكن */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {housingOptions.map((option) => {
          const Icon = option.icon;
          const active = housingType === option.id;

          return (
            <button
              key={option.id}
              type="button"
              onClick={() => onHousingChange(option.id)}
              className={`min-h-[42px] px-2 rounded-lg border flex items-center justify-center gap-1.5 text-xs transition-all ${
                active
                  ? "border-[#1688D4] bg-[#EDF6FD] text-[#1268B0] font-bold"
                  : "border-[#E8EDF2] text-[#64748B] hover:border-[#1688D4]"
              }`}
            >
              <Icon size={14} />
              <span>{option.label}</span>
            </button>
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
              className="min-h-[66px] border border-[#EDF0F4] rounded-lg px-3 py-2 flex items-center justify-between gap-3 hover:border-[#B9D7EF] transition-colors"
            >
              {/* معلومات الصندوق */}
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-lg bg-[#F3F6FA] text-primary flex items-center justify-center shrink-0">
                  <Icon size={19} />
                </div>

                <div className="min-w-0">
                  <h3 className="text-[13px] font-bold text-[#26364A]">
                    {box.name}
                  </h3>

                  <p className="text-[10px] text-[#7B8795] mt-1">
                    {box.description}
                  </p>

                  <p className="text-[10px] text-[#7B8795]">
                    {box.size} · {box.price} ر.س
                  </p>
                </div>
              </div>

              {/* التحكم بالكمية */}
              <div className="flex items-center gap-2 shrink-0" dir="ltr">
                <button
                  type="button"
                  onClick={() =>
                    onQuantityChange(box.id, (quantities[box.id] || 0) + 1)
                  }
                  className="w-8 h-8 rounded-md bg-[#101FB7] text-white flex items-center justify-center hover:bg-[#0D168F]"
                  aria-label="زيادة الكمية"
                >
                  <Plus size={16} />
                </button>

                <span className="min-w-4 text-center text-sm font-bold text-[#102A57]">
                  {quantities[box.id] || 0}
                </span>

                <button
                  type="button"
                  onClick={() =>
                    onQuantityChange(
                      box.id,
                      Math.max(0, (quantities[box.id] || 0) - 1),
                    )
                  }
                  className="w-8 h-8 rounded-md bg-[#EDF1F6] text-[#64748B] flex items-center justify-center hover:bg-[#DCE5EF]"
                  aria-label="تقليل الكمية"
                >
                  <Minus size={16} />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* خيارات الحماية */}
      <div className="border-t border-[#EDF0F4] pt-3 flex flex-wrap items-center justify-between gap-3">
        <label className="flex items-center gap-2 cursor-pointer text-[11px] text-[#536273]">
          <input
            type="checkbox"
            checked={bubbleWrap}
            onChange={(e) => setBubbleWrap(e.target.checked)}
            className="accent-[#1688D4] w-4 h-4"
          />
          <span>تغليف فقاعي (Bubble Wrap)</span>
        </label>

        <label className="flex items-center gap-2 cursor-pointer text-[11px] text-[#536273]">
          <input
            type="checkbox"
            checked={protectiveLabels}
            onChange={(e) => setProtectiveLabels(e.target.checked)}
            className="accent-[#1688D4] w-4 h-4"
          />
          <span>ملصقات حماية إضافية</span>
        </label>
      </div>
    </section>
  );
}
