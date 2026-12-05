import { useEffect, useState } from "react";
import { X, Plus, Pencil, Trash2, AlertTriangle } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";

const roomOptions = ["غرفة المعيشة", "غرفة النوم", "المطبخ", "المكتب"];

export default function BoxManagementModal({
  isOpen,
  onClose,
  box,
  boxes,
  onSave,
  onDelete,
}) {
  const [selectedBoxId, setSelectedBoxId] = useState(box?.id);
  const [room, setRoom] = useState("");
  const [items, setItems] = useState([]);
  const [newItem, setNewItem] = useState("");
  const [notes, setNotes] = useState("");
  const [isFragile, setIsFragile] = useState(false);

  const activeBox = boxes.find((item) => item.id === selectedBoxId) || box;

  useEffect(() => {
    if (box) {
      setSelectedBoxId(box.id);
      setRoom(box.room || "");
      setItems(box.items || []);
      setNotes(box.notes || "");
      setIsFragile(box.isFragile || false);
    }
  }, [box]);

  // منع تمرير الصفحة الخلفية عند فتح النافذة
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  if (!isOpen || !activeBox) return null;

  const addItem = () => {
    const value = newItem.trim();

    if (!value) return;

    setItems((current) => [...current, value]);
    setNewItem("");
  };

  const removeItem = (index) => {
    setItems((current) => current.filter((_, i) => i !== index));
  };

  const handleSave = () => {
    onSave({
      ...activeBox,
      room,
      items,
      notes,
      isFragile,
    });

    onClose();
  };

  const handleDelete = () => {
    const confirmed = window.confirm("هل أنت متأكد من حذف هذا الصندوق؟");

    if (confirmed) {
      onDelete(activeBox.id);
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-3 sm:p-5"
      onClick={onClose}
    >
      {/* Modal */}
      <div
        className="
          w-full
          max-w-[680px]
          max-h-[90dvh]
          overflow-y-auto
          overflow-x-hidden
          rounded-2xl
          bg-white
          p-4
          shadow-2xl
          sm:p-6
          md:p-7
        "
        dir="rtl"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Header */}
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-lg font-bold text-[#172033] sm:text-xl">
            تعديل الصناديق والطلب
          </h2>

          <button
            onClick={onClose}
            className="rounded-full p-2 text-gray-400 transition hover:bg-gray-100"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-[230px_1fr]">
          {/* QR Preview */}
          <div className="flex flex-col items-center justify-center rounded-xl bg-[#F8F9FC] p-4 sm:p-5">
            <p className="mb-4 text-sm font-semibold text-[#64748B]">
              معاينة QR للصندوق
            </p>

            <div className="rounded-xl border-2 border-dashed border-[#D8DEE8] bg-white p-3 sm:p-4">
              <QRCodeSVG value={String(activeBox.id)} size={150} level="H" />
            </div>

            <h3 className="mt-4 text-lg font-bold text-[#172033]">
              {activeBox.id}
            </h3>

            <p className="mt-1 text-sm text-[#64748B]">{activeBox.name}</p>

            <span
              className={`mt-4 rounded-full px-5 py-2 text-xs font-bold ${
                isFragile
                  ? "bg-[#FDD21E] text-[#5B4700]"
                  : "bg-[#E5F5EF] text-[#26966C]"
              }`}
            >
              {isFragile ? "قابل للكسر" : "غير قابل للكسر"}
            </span>
          </div>

          {/* Form */}
          <div className="space-y-5">
            {/* Box selector */}
            <div>
              <label className="mb-3 block text-sm font-bold text-[#64748B]">
                تحديد الصندوق
              </label>

              <div className="flex flex-wrap gap-2">
                {boxes.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedBoxId(item.id)}
                    className={`rounded-lg border px-4 py-2 text-xs font-bold transition ${
                      selectedBoxId === item.id
                        ? "border-[#0017B2] bg-[#0017B2] text-white"
                        : "border-[#E9EDF3] bg-white text-[#243B60] hover:border-[#0017B2]"
                    }`}
                  >
                    {item.id}
                  </button>
                ))}
              </div>
            </div>

            {/* Room */}
            <div>
              <label className="mb-2 block text-sm font-bold text-[#64748B]">
                اسم الغرفة
              </label>

              <select
                value={room}
                onChange={(event) => setRoom(event.target.value)}
                className="w-full rounded-lg border border-[#E9EDF3] bg-white p-3 text-sm outline-none focus:border-[#2A8FE7]"
              >
                <option value="">اختر الغرفة</option>

                {roomOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            {/* Items */}
            <div>
              <label className="mb-2 block text-sm font-bold text-[#64748B]">
                قائمة المحتويات داخل الصندوق
              </label>

              <div className="rounded-xl border border-[#A8C9E5] p-3">
                <div className="mb-3 flex flex-wrap gap-2">
                  {items.map((item, index) => (
                    <span
                      key={`${item}-${index}`}
                      className="flex items-center gap-2 rounded-full bg-[#F1F4F8] px-3 py-2 text-xs text-[#243B60]"
                    >
                      {item}

                      <button
                        type="button"
                        onClick={() => removeItem(index)}
                        className="font-bold text-[#E5484D]"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>

                <div className="flex gap-2">
                  <input
                    value={newItem}
                    onChange={(event) => setNewItem(event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter") addItem();
                    }}
                    placeholder="أضف محتوى جديداً..."
                    className="min-w-0 flex-1 rounded-lg border border-[#E9EDF3] p-2 text-sm outline-none focus:border-[#2A8FE7]"
                  />

                  <button
                    type="button"
                    onClick={addItem}
                    className="flex items-center gap-1 rounded-lg bg-[#FDD21E] px-3 text-xs font-bold text-[#172033]"
                  >
                    <Plus size={14} />
                    إضافة
                  </button>
                </div>
              </div>
            </div>

            {/* Notes */}
            <div>
              <input
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
                placeholder="ملاحظات / محتويات الطلب"
                className="w-full rounded-lg border border-[#E9EDF3] p-3 text-sm outline-none focus:border-[#2A8FE7]"
              />
            </div>

            {/* Fragile */}
            <div className="flex items-center justify-between gap-2 rounded-xl border border-[#F5E58B] bg-[#FFFBE6] p-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#8A7516] sm:text-sm">
                <AlertTriangle size={17} />
                يحتوي أدوات هشة / قابلة للكسر
              </div>

              <button
                type="button"
                onClick={() => setIsFragile((value) => !value)}
                className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                  isFragile ? "bg-[#0017B2]" : "bg-gray-300"
                }`}
              >
                <span
                  className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
                    isFragile ? "right-1" : "left-1"
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 flex flex-wrap justify-center gap-2 border-t border-[#E9EDF3] pt-5 sm:gap-3">
          <button
            onClick={onClose}
            className="rounded-lg border border-[#E9EDF3] px-4 py-3 text-sm font-bold text-[#64748B]"
          >
            إلغاء
          </button>

          <button
            onClick={handleSave}
            className="flex items-center gap-2 rounded-lg bg-[#0017B2] px-4 py-3 text-xs font-bold text-white transition hover:bg-[#00128A] sm:text-sm"
          >
            <Pencil size={16} />
            حفظ التعديلات وتحديث QR
          </button>

          <button
            onClick={handleDelete}
            className="flex items-center gap-2 rounded-lg bg-[#E5484D] px-4 py-3 text-xs font-bold text-white transition hover:bg-red-700 sm:text-sm"
          >
            <Trash2 size={16} />
            حذف الصندوق
          </button>
        </div>
      </div>
    </div>
  );
}
