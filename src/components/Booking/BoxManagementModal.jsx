import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  X,
  Plus,
  Trash2,
  AlertTriangle,
  PencilLine,
  DoorOpen,
} from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { createBoxApi, updateBoxApi } from "../../services/api/boxesApi";
import { normalizeBoxItem } from "../../hooks/useBoxes";
import useBooking from "../../hooks/useBooking";

export default function BoxManagementModal({
  isOpen,
  onClose,
  box,
  boxes = [],
  onSave,
  onAdd,
  onDelete,
  initialMode = "edit",
}) {
  const navigate = useNavigate();
  const { orderId, bookingRecord } = useBooking();
  const initializedForOpenRef = useRef(false);

  const resolvedOrderId = useMemo(
    () =>
      box?.orderId ||
      boxes.find((b) => b?.orderId)?.orderId ||
      bookingRecord?.id ||
      orderId ||
      "",
    [box, boxes, bookingRecord, orderId]
  );

  const [mode, setMode] = useState(initialMode);
  const [selectedBoxId, setSelectedBoxId] = useState(box?.id || "");
  const [roomOptions, setRoomOptions] = useState([
    "غرفة نوم",
    "مطبخ",
    "غرفة المعيشة",
    "المكتب",
  ]);
  const [room, setRoom] = useState("غرفة المعيشة");
  const [isAddingRoom, setIsAddingRoom] = useState(false);
  const [newRoomName, setNewRoomName] = useState("");
  const [items, setItems] = useState([]);
  const [isAddingItem, setIsAddingItem] = useState(false);
  const [newItemTitle, setNewItemTitle] = useState("");
  const [newItemRoom, setNewItemRoom] = useState("غرفة المعيشة");
  const [newItemNote, setNewItemNote] = useState("");
  const [notes, setNotes] = useState("");
  const [isFragile, setIsFragile] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [apiError, setApiError] = useState("");

  const activeBox = useMemo(
    () => boxes.find((item) => item.id === selectedBoxId) || box || boxes[0],
    [boxes, selectedBoxId, box]
  );

  const hydrateFromBox = (target) => {
    if (!target) return;
    setSelectedBoxId(target.id);
    const boxRoom = target.room || "غرفة المعيشة";
    setRoomOptions((prev) =>
      boxRoom && !prev.includes(boxRoom) ? [boxRoom, ...prev] : prev
    );
    setRoom(boxRoom);
    setNewItemRoom(boxRoom);
    setItems(Array.isArray(target.items) ? [...target.items] : []);
    setNotes(target.notes || "");
    setIsFragile(Boolean(target.isFragile));
    setIsAddingItem(false);
    setIsAddingRoom(false);
    setNewItemTitle("");
    setNewItemNote("");
    setNewRoomName("");
    setApiError("");
  };

  useEffect(() => {
    if (!isOpen) {
      initializedForOpenRef.current = false;
      return;
    }

    if (initializedForOpenRef.current) return;
    initializedForOpenRef.current = true;

    if (initialMode === "create") {
      setMode("create");
      setRoom("غرفة نوم");
      setNewItemRoom("غرفة نوم");
      setItems([]);
      setNotes("");
      setIsFragile(false);
      setIsAddingItem(false);
      setIsAddingRoom(false);
      setNewItemTitle("");
      setNewItemNote("");
      setNewRoomName("");
      setApiError("");
    } else {
      setMode("edit");
      hydrateFromBox(box || boxes[0]);
    }
  }, [isOpen, initialMode, box, boxes]);

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const switchToCreateMode = (e) => {
    e?.stopPropagation?.();
    setMode("create");
    setRoom("غرفة نوم");
    setNewItemRoom("غرفة نوم");
    setItems([]);
    setNotes("");
    setIsFragile(false);
    setIsAddingItem(false);
    setIsAddingRoom(false);
    setNewItemTitle("");
    setNewItemNote("");
    setNewRoomName("");
    setApiError("");
  };

  const switchToEditMode = (e) => {
    e?.stopPropagation?.();
    setMode("edit");
    if (activeBox) hydrateFromBox(activeBox);
  };

  const selectRoomEverywhere = (selected) => {
    setRoom(selected);
    setNewItemRoom(selected);
    setRoomOptions((prev) =>
      prev.includes(selected) ? prev : [selected, ...prev]
    );
  };

  const handleConfirmNewRoom = () => {
    const trimmed = newRoomName.trim();
    if (!trimmed) {
      setIsAddingRoom(false);
      return;
    }
    selectRoomEverywhere(trimmed);
    setNewRoomName("");
    setIsAddingRoom(false);
  };

  const openAddItemBox = () => {
    setIsAddingItem(true);
    setNewItemRoom(room || "غرفة نوم");
  };

  const handleConfirmNewItem = () => {
    const title = newItemTitle.trim();
    if (!title) {
      setIsAddingItem(false);
      return;
    }
    const chosenItemRoom = newItemRoom || room || "غرفة نوم";
    selectRoomEverywhere(chosenItemRoom);

    const details = [chosenItemRoom, newItemNote.trim()]
      .filter(Boolean)
      .join(" · ");
    const formattedEntry = details ? `${title} - ${details}` : title;

    setItems((current) => [...current, formattedEntry]);
    setNewItemTitle("");
    setNewItemNote("");
    setIsAddingItem(false);
  };

  const removeItem = (index) => {
    setItems((current) => current.filter((_, i) => i !== index));
  };

  const buildUpdatedQrPayload = (baseId, targetRoom, targetItems, fragileFlag) => {
    const rawBase = String(baseId || "BOX");
    const stamp = Date.now().toString(36).slice(-4);
    const meta = [
      targetRoom,
      `${targetItems.length}i`,
      fragileFlag ? "F" : "N",
      stamp,
    ]
      .filter(Boolean)
      .join("|");
    return `${rawBase}::${meta}`;
  };

  const goToBoxContentsPage = (
    targetBox,
    nextQrPayload,
    finalRoom,
    finalItems,
    finalFragile
  ) => {
    const safeId = targetBox?.id || `BOX-${Date.now()}`;
    const idParam = encodeURIComponent(safeId);
    const qrParam = encodeURIComponent(nextQrPayload);
    onClose();
    navigate(`/my-boxes/${idParam}?qr=${qrParam}`, {
      replace: false,
      state: {
        box: {
          ...targetBox,
          id: safeId,
          room: finalRoom,
          items: finalItems,
          contents: finalItems,
          notes,
          isFragile: finalFragile,
          qrPayload: nextQrPayload,
        },
      },
    });
  };

  const handleSaveAndUpdateQr = async () => {
    setIsSubmitting(true);
    setApiError("");

    const chosenRoom = room || newItemRoom || "غرفة نوم";
    const chosenBoxName =
      mode === "create"
        ? `صندوق ${chosenRoom}`
        : activeBox?.boxName || activeBox?.name || `صندوق ${chosenRoom}`;

    const cleanContents = items.map((item) =>
      typeof item === "string" ? item : item?.name || String(item)
    );

    try {
      if (mode === "create") {
        let createdBox = null;

        if (typeof onAdd === "function") {
          try {
            createdBox = await onAdd({
              orderId: resolvedOrderId,
              boxName: chosenBoxName,
              room: chosenRoom,
              isFragile,
              contents: cleanContents,
            });
          } catch {
            createdBox = null;
          }
        } else if (resolvedOrderId) {
          try {
            const rawCreated = await createBoxApi({
              orderId: resolvedOrderId,
              boxName: chosenBoxName,
              room: chosenRoom,
              isFragile,
              contents: cleanContents,
            });
            createdBox = rawCreated ? normalizeBoxItem(rawCreated) : null;
          } catch {
            createdBox = null;
          }
        }

        const nextIndex = boxes.length + 1;
        const targetBox = createdBox || {
          id: `NEW-BOX-${Date.now()}`,
          code: `BOX-${String(nextIndex).padStart(2, "0")}`,
          boxName: chosenBoxName,
          name: `BOX-${String(nextIndex).padStart(2, "0")} ${chosenBoxName}`,
          status: "محجوز",
          rawStatus: "PENDING",
        };

        const nextQr = buildUpdatedQrPayload(
          targetBox.id,
          chosenRoom,
          cleanContents,
          isFragile
        );

        goToBoxContentsPage(
          targetBox,
          nextQr,
          chosenRoom,
          cleanContents,
          isFragile
        );
        return;
      }

      const baseTarget = activeBox || {
        id: `BOX-${Date.now()}`,
        code: "BOX-01",
      };

      const nextQrPayload = buildUpdatedQrPayload(
        baseTarget.qrPayload || baseTarget.id,
        chosenRoom,
        cleanContents,
        isFragile
      );

      const updatedPayload = {
        ...baseTarget,
        boxName: chosenBoxName,
        name: `${baseTarget.code || "BOX"} ${chosenBoxName}`,
        room: chosenRoom,
        items: cleanContents,
        contents: cleanContents,
        notes,
        isFragile,
        qrPayload: nextQrPayload,
      };

      if (typeof onSave === "function") {
        try {
          await onSave(updatedPayload);
        } catch {
          // نتابع الانتقال مع البيانات المحدثة حتى لو رفض السيرفر التعديل
        }
      } else if (baseTarget.id) {
        try {
          await updateBoxApi(baseTarget.id, {
            boxName: chosenBoxName,
            room: chosenRoom,
            isFragile,
            contents: cleanContents,
          });
        } catch {
          // نتابع الانتقال مع البيانات المحدثة
        }
      }

      goToBoxContentsPage(
        updatedPayload,
        nextQrPayload,
        chosenRoom,
        cleanContents,
        isFragile
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!activeBox) return;
    const confirmed = window.confirm("هل أنت متأكد من حذف هذا الصندوق؟");
    if (!confirmed) return;

    setIsSubmitting(true);
    setApiError("");
    try {
      if (typeof onDelete === "function") {
        await onDelete(activeBox.id);
      }
      onClose();
    } catch (err) {
      setApiError(
        err?.response?.data?.message || err?.message || "تعذر حذف الصندوق."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const previewCode = mode === "create" ? "NEW-BOX" : activeBox?.code || "BOX";
  const previewTitle =
    room || activeBox?.boxName || activeBox?.name || "صندوق نقل";
  const previewQrValue = String(
    mode === "create"
      ? `${previewCode}-${room}-${items.length}-${isFragile ? "fragile" : "normal"}`
      : activeBox?.qrPayload || activeBox?.id || previewCode
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-3 sm:p-5 font-sans"
      onClick={onClose}
    >
      <div
        dir="rtl"
        className="max-h-[92dvh] w-full max-w-[780px] overflow-x-hidden overflow-y-auto rounded-[16px] border border-[#F3F4F6] bg-white p-5 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)] sm:p-6"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-[#F1F5F9] pb-3.5">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              aria-label="إغلاق"
              className="inline-flex h-[30px] w-[30px] cursor-pointer items-center justify-center rounded-[8px] text-[#94A3B8] hover:bg-gray-100"
            >
              <X size={18} />
            </button>

            <button
              type="button"
              onClick={switchToCreateMode}
              className={`inline-flex h-[30px] cursor-pointer items-center gap-1 rounded-[8px] border px-3.5 py-1.5 text-xs font-bold ${
                mode === "create"
                  ? "border-[#0017B2] bg-[#0017B2] text-white"
                  : "border-[#E5EAF2] bg-white text-[#0F172A] hover:bg-[#F4F6FA]"
              }`}
            >
              <Plus size={14} />
              <span>إضافة صندوق جديد</span>
            </button>

            <button
              type="button"
              onClick={switchToEditMode}
              className={`inline-flex h-[30px] cursor-pointer items-center gap-1 rounded-[8px] border px-3.5 py-1.5 text-xs font-bold ${
                mode === "edit"
                  ? "border-[#E5EAF2] bg-[#F4F6FA] text-[#0F172A]"
                  : "border-[#E5EAF2] bg-white text-[#475569] hover:bg-[#F4F6FA]"
              }`}
            >
              <PencilLine size={13} />
              <span>تعديل صندوق حالي</span>
            </button>
          </div>

          <h2 className="text-lg sm:text-xl font-bold text-[#0F172A]">
            تعديل الصناديق والطلب
          </h2>
        </div>

        {apiError ? (
          <div
            role="alert"
            className="mb-4 rounded-[10px] border border-[#FECACA] bg-[#FEF2F2] px-3.5 py-2.5 text-xs font-bold text-[#B91C1C]"
          >
            {apiError}
          </div>
        ) : null}

        <div className="grid grid-cols-1 gap-6 md:grid-cols-[260px_1fr]">
          <div className="flex flex-col items-center justify-center rounded-[16px] bg-[#F9FAFB] px-5 py-6 text-center">
            <p className="mb-3 text-xs font-semibold text-[#64748B]">
              معاينة QR للصندوق
            </p>

            <div className="rounded-[14px] border border-dashed border-[#CBD5E1] bg-white p-4">
              <QRCodeSVG value={previewQrValue} size={144} level="H" />
            </div>

            <h3
              className="mt-4 text-base font-extrabold text-[#0F172A]"
              dir="ltr"
            >
              {previewCode}
            </h3>

            <p className="mt-1 text-base font-bold text-[#0F172A]">
              {previewTitle}
            </p>

            <span
              className={`mt-4 rounded-full px-5 py-1.5 text-xs font-bold ${
                isFragile
                  ? "bg-[#FDD21E] text-[#172033]"
                  : "bg-[#E5F5EF] text-[#22A06B]"
              }`}
            >
              {isFragile ? "قابل للكسر" : "غير قابل للكسر"}
            </span>
          </div>

          <div className="space-y-4 text-right">
            {mode === "edit" && boxes.length > 0 ? (
              <div>
                <label className="mb-2 block text-xs font-bold text-[#64748B]">
                  تعداد الصندوق
                </label>

                <div className="flex flex-wrap gap-2">
                  {boxes.map((item) => {
                    const isSelected = activeBox?.id === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => hydrateFromBox(item)}
                        className={`inline-flex h-[30px] cursor-pointer items-center rounded-[8px] border px-3.5 py-1.5 text-xs font-bold transition ${
                          isSelected
                            ? "border-[#0A145A] bg-[#0A145A] text-white"
                            : "border-[#E2E8F0] bg-white text-[#1E40AF] hover:bg-[#F8FAFC]"
                        }`}
                      >
                        {item.code}
                        {item.room ? ` · ${item.room}` : ""}
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : null}

            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setIsAddingRoom((prev) => !prev)}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-[6px] bg-[#F1F5F9] px-2.5 py-1 text-[11px] font-bold text-[#0017B2] hover:bg-[#E2E8F0]"
                >
                  <DoorOpen size={13} />
                  <span>+ إضافة غرفة</span>
                </button>
                <label className="text-xs font-bold text-[#64748B]">
                  اسم الغرفة
                </label>
              </div>

              <div className="flex flex-wrap items-center gap-2 rounded-[10px] border border-[#E2E8F0] bg-white px-3 py-2">
                {roomOptions.map((option) => {
                  const active = room === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => selectRoomEverywhere(option)}
                      className={`cursor-pointer rounded-[6px] px-3 py-1 text-xs font-semibold transition ${
                        active
                          ? "bg-[#0017B2] text-white"
                          : "bg-[#F1F5F9] text-[#475569] hover:bg-[#E2E8F0]"
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>

              {isAddingRoom ? (
                <div className="mt-2 flex gap-2">
                  <input
                    value={newRoomName}
                    onChange={(event) => setNewRoomName(event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter") {
                        event.preventDefault();
                        handleConfirmNewRoom();
                      }
                    }}
                    placeholder="اكتبي اسم الغرفة (مثلاً: غرفة نوم، مطبخ)..."
                    autoFocus
                    className="min-w-0 flex-1 rounded-[8px] border border-[#CBD5E1] px-3 py-1.5 text-xs outline-none focus:border-[#0017B2]"
                  />
                  <button
                    type="button"
                    onClick={handleConfirmNewRoom}
                    className="inline-flex h-8 cursor-pointer items-center rounded-[8px] bg-[#FDD21E] px-3 text-xs font-bold text-[#172033]"
                  >
                    إضافة
                  </button>
                </div>
              ) : null}
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#64748B]">
                قائمة المحتويات داخل الصندوق
              </label>

              <div className="space-y-3 rounded-[12px] border border-[#E5EAF2] bg-white p-3">
                <div className="flex flex-wrap gap-2">
                  {items.map((item, index) => (
                    <span
                      key={`${String(item)}-${index}`}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#F1F5F9] px-3 py-1.5 text-xs font-semibold text-[#1E293B]"
                    >
                      <span>
                        "
                        {typeof item === "string"
                          ? item
                          : item?.name || "غرض"}
                        "
                      </span>
                      <button
                        type="button"
                        onClick={() => removeItem(index)}
                        className="cursor-pointer font-bold text-[#64748B] hover:text-[#E5484D]"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>

                {isAddingItem ? (
                  <div className="space-y-2.5 rounded-[10px] border border-[#CBD5E1] bg-[#F8F9FC] p-3">
                    <input
                      value={newItemTitle}
                      onChange={(event) => setNewItemTitle(event.target.value)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter") {
                          event.preventDefault();
                          handleConfirmNewItem();
                        }
                      }}
                      placeholder="اسم الغرض (مثال: مفرش سرير / أواني)..."
                      autoFocus
                      className="w-full rounded-[8px] border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs outline-none focus:border-[#0017B2]"
                    />

                    <div>
                      <span className="mb-1.5 block text-[11px] font-bold text-[#475569]">
                        تحديد الغرفة:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {roomOptions.map((option) => {
                          const selectedForItem = newItemRoom === option;
                          return (
                            <button
                              key={`item-room-${option}`}
                              type="button"
                              onClick={() => {
                                setNewItemRoom(option);
                                setRoom(option);
                              }}
                              className={`cursor-pointer rounded-[6px] px-2.5 py-1 text-[11px] font-bold transition ${
                                selectedForItem
                                  ? "bg-[#0017B2] text-white"
                                  : "border border-[#E2E8F0] bg-white text-[#334155] hover:bg-[#F1F5F9]"
                              }`}
                            >
                              {option}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <input
                        value={newItemNote}
                        onChange={(event) => setNewItemNote(event.target.value)}
                        onKeyDown={(event) => {
                          if (event.key === "Enter") {
                            event.preventDefault();
                            handleConfirmNewItem();
                          }
                        }}
                        placeholder="ملاحظة إضافية (اختياري)..."
                        className="min-w-0 flex-1 rounded-[8px] border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs outline-none focus:border-[#0017B2]"
                      />
                      <button
                        type="button"
                        onClick={handleConfirmNewItem}
                        className="inline-flex h-8 cursor-pointer items-center rounded-[8px] bg-[#FDD21E] px-3.5 text-xs font-bold text-[#172033]"
                      >
                        تأكيد الإضافة
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={openAddItemBox}
                    className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-[8px] bg-[#FDD21E] px-3.5 text-xs font-bold text-[#172033]"
                  >
                    <Plus size={14} />
                    <span>إضافة غرض</span>
                  </button>
                )}
              </div>
            </div>

            <div>
              <input
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
                placeholder="مدة الإيجار / ملاحظات الطلب"
                className="w-full rounded-[10px] border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-xs text-[#1E293B] outline-none focus:border-[#0017B2] placeholder:text-[#94A3B8]"
              />
            </div>

            <div className="flex min-h-[46px] items-center justify-between gap-2 rounded-[12px] border border-[#FDD21E] bg-[#FDD21E]/20 px-3.5 py-2.5">
              <button
                type="button"
                role="switch"
                aria-checked={isFragile}
                onClick={() => setIsFragile((value) => !value)}
                className={`relative flex h-6 w-12 shrink-0 cursor-pointer items-center rounded-full px-1 transition ${
                  isFragile
                    ? "justify-start bg-[#0A145A]"
                    : "justify-end bg-gray-300"
                }`}
              >
                <span className="px-1 text-[10px] font-bold text-white">
                  {isFragile ? "ON" : "OFF"}
                </span>
                <span className="h-4 w-4 rounded-full bg-white shadow-xs" />
              </button>

              <div className="flex items-center gap-2 text-xs font-bold text-[#92400E]">
                <span>يحتوي أدوات هشة / قابلة للكسر</span>
                <AlertTriangle size={16} className="text-[#F59E0B]" />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 pt-1">
          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            className="inline-flex h-[36px] cursor-pointer items-center rounded-[12px] border border-[#E2E8F0] bg-white px-5 py-2.5 text-xs font-bold text-[#475569]"
          >
            إلغاء
          </button>

          <button
            type="button"
            onClick={handleSaveAndUpdateQr}
            disabled={isSubmitting}
            className="inline-flex h-[36px] cursor-pointer items-center rounded-[12px] bg-[#0017B2] px-6 py-2.5 text-xs font-bold text-white hover:bg-[#0017B2]/90"
          >
            {isSubmitting ? "جاري الحفظ..." : "حفظ التعديلات وتحديث QR"}
          </button>

          {mode === "edit" ? (
            <button
              type="button"
              onClick={handleDelete}
              disabled={isSubmitting}
              className="inline-flex h-[36px] cursor-pointer items-center gap-2 rounded-[12px] bg-[#E5484D] px-5 py-2.5 text-xs font-bold text-white hover:opacity-95"
            >
              <Trash2 size={15} />
              <span>حذف الصندوق</span>
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}