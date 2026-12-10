import { useCallback, useMemo, useState } from "react";
import useBookingStore from "../store/useBookingStore";
import {
  createBookingApi,
  estimateBookingApi,
} from "../services/api/bookingsApi";

export const HOUSING_BOX_PRESETS = {
  apartment1: { 1: 8, 2: 8, 3: 8 },
  apartment2: { 1: 14, 2: 6, 3: 5 },
  apartment3: { 1: 20, 2: 10, 3: 8 },
};

const ROOMS_BY_HOUSING = {
  apartment1: 1,
  apartment2: 2,
  apartment3: 3,
  custom: 2,
};

const DEFAULT_ROOM_NAMES = ["غرفة المعيشة", "غرفة النوم", "المطبخ", "المكتب"];

function buildInitialBoxesFromBooking({
  orderId,
  quantities = {},
  formData = {},
  bubbleWrap = false,
  protectiveLabels = false,
}) {
  const generated = [];
  const entries = Object.entries(quantities || {}).filter(
    ([, qty]) => Number(qty) > 0,
  );

  let boxCounter = 1;

  for (const [, rawQty] of entries) {
    const qty = Number(rawQty) || 0;
    for (let i = 0; i < qty; i += 1) {
      const roomName =
        DEFAULT_ROOM_NAMES[(boxCounter - 1) % DEFAULT_ROOM_NAMES.length];
      const code = `BOX-${String(boxCounter).padStart(2, "0")}`;
      const defaultItems = [
        `${roomName} - أغراض حجز ${code}`,
        ...(bubbleWrap ? ["تغليف فقاعي وقائي - حماية إضافية"] : []),
        ...(protectiveLabels ? ["ملصقات حماية - تنبيه نقل"] : []),
      ];

      generated.push({
        id: `${orderId}-${code}`,
        code,
        fullCode: `${orderId}-${code}`,
        qrPayload: `${orderId}-${code}`,
        orderId,
        boxName: `صندوق ${roomName}`,
        name: `${code} صندوق ${roomName}`,
        room: roomName,
        items: defaultItems,
        contents: defaultItems,
        notes: formData?.notes || "",
        isFragile: Boolean(bubbleWrap || protectiveLabels),
        status: "محجوز",
        rawStatus: "PENDING",
        deliveryDate: formData?.date || "",
        deliveryTime: formData?.time || "",
        pickupAddress: formData?.from || "",
        dropoffAddress: formData?.to || "",
      });
      boxCounter += 1;
    }
  }

  // في حال لم يحدد المستخدم كميات رقمية، نُنشئ صندوقاً أساسياً واحداً مرتبطاً بالطلب
  if (generated.length === 0) {
    const code = "BOX-01";
    const defaultItems = ["غرفة المعيشة - أغراض الطلب الأساسية"];
    generated.push({
      id: `${orderId}-${code}`,
      code,
      fullCode: `${orderId}-${code}`,
      qrPayload: `${orderId}-${code}`,
      orderId,
      boxName: "صندوق غرفة المعيشة",
      name: `${code} صندوق غرفة المعيشة`,
      room: "غرفة المعيشة",
      items: defaultItems,
      contents: defaultItems,
      notes: formData?.notes || "",
      isFragile: Boolean(bubbleWrap || protectiveLabels),
      status: "محجوز",
      rawStatus: "PENDING",
      deliveryDate: formData?.date || "",
      deliveryTime: formData?.time || "",
      pickupAddress: formData?.from || "",
      dropoffAddress: formData?.to || "",
    });
  }

  return generated;
}

export default function useBooking() {
  const housingType = useBookingStore((state) => state.housingType);
  const quantities = useBookingStore((state) => state.quantities);
  const selectedServices = useBookingStore((state) => state.selectedServices);
  const bubbleWrap = useBookingStore((state) => state.bubbleWrap);
  const protectiveLabels = useBookingStore((state) => state.protectiveLabels);
  const formData = useBookingStore((state) => state.formData);
  const estimate = useBookingStore((state) => state.estimate);
  const orderId = useBookingStore((state) => state.orderId);
  const bookingRecord = useBookingStore((state) => state.bookingRecord);
  const createdAt = useBookingStore((state) => state.createdAt);
  const status = useBookingStore((state) => state.status);
  const paymentMethod = useBookingStore((state) => state.paymentMethod);

  const updateBookingStore = useBookingStore((state) => state.updateBooking);
  const updateFormDataStore = useBookingStore((state) => state.updateFormData);
  const setEstimateStore = useBookingStore((state) => state.setEstimate);
  const setBookingResultStore = useBookingStore(
    (state) => state.setBookingResult,
  );
  const clearBookingStore = useBookingStore((state) => state.clearBooking);

  const [isEstimating, setIsEstimating] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingError, setBookingError] = useState("");

  const totalBoxesCount = useMemo(
    () =>
      Object.values(quantities || {}).reduce(
        (sum, qty) => sum + (Number(qty) || 0),
        0,
      ),
    [quantities],
  );

  const handleHousingChange = useCallback(
    (type) => {
      updateBookingStore({
        housingType: type,
        ...(type !== "custom" && HOUSING_BOX_PRESETS[type]
          ? { quantities: HOUSING_BOX_PRESETS[type] }
          : {}),
      });
    },
    [updateBookingStore],
  );

  const handleQuantityChange = useCallback(
    (id, value) => {
      const currentQuantities = useBookingStore.getState().quantities || {};
      updateBookingStore({
        housingType: "custom",
        quantities: {
          ...currentQuantities,
          [id]: Math.max(0, Number(value) || 0),
        },
      });
    },
    [updateBookingStore],
  );

  const handleServiceToggle = useCallback(
    (id) => {
      const currentServices = useBookingStore.getState().selectedServices || [];
      const updatedServices = currentServices.includes(id)
        ? currentServices.filter((item) => item !== id)
        : [...currentServices, id];

      updateBookingStore({
        selectedServices: updatedServices,
      });
    },
    [updateBookingStore],
  );

  const setBubbleWrap = useCallback(
    (value) => updateBookingStore({ bubbleWrap: value }),
    [updateBookingStore],
  );

  const setProtectiveLabels = useCallback(
    (value) => updateBookingStore({ protectiveLabels: value }),
    [updateBookingStore],
  );

  const updateFormData = useCallback(
    (updates) => updateFormDataStore(updates),
    [updateFormDataStore],
  );

  const fetchEstimate = useCallback(async () => {
    const state = useBookingStore.getState();
    const boxesCount = Object.values(state.quantities || {}).reduce(
      (sum, qty) => sum + (Number(qty) || 0),
      0,
    );

    const servicesPayload = (state.selectedServices || []).map((serviceId) => ({
      serviceId: String(serviceId),
      quantity: 1,
    }));

    setIsEstimating(true);
    setBookingError("");
    try {
      const result = await estimateBookingApi({
        boxesCount,
        services: servicesPayload,
      });
      setEstimateStore(result);
      return result;
    } catch (err) {
      const msg =
        err?.response?.data?.message ||
        err?.message ||
        "تعذر احتساب تقدير التكلفة.";
      setBookingError(msg);
      return null;
    } finally {
      setIsEstimating(false);
    }
  }, [setEstimateStore]);

  const submitBooking = useCallback(async () => {
    const state = useBookingStore.getState();
    const currentForm = state.formData || {};

    const boxesCount = Object.values(state.quantities || {}).reduce(
      (sum, qty) => sum + (Number(qty) || 0),
      0,
    );

    const scheduledIso =
      currentForm.date && currentForm.time
        ? new Date(`${currentForm.date}T${currentForm.time}:00`).toISOString()
        : new Date().toISOString();

    const pickupLatitude = Number(currentForm.pickupLatitude);
    const pickupLongitude = Number(currentForm.pickupLongitude);

    const dropoffLatitude = Number(currentForm.dropoffLatitude);
    const dropoffLongitude = Number(currentForm.dropoffLongitude);

    const validCoordinates = [
      pickupLatitude,
      pickupLongitude,
      dropoffLatitude,
      dropoffLongitude,
    ].every(Number.isFinite);

    const hasAllCoordinates = [
      currentForm.pickupLatitude,
      currentForm.pickupLongitude,
      currentForm.dropoffLatitude,
      currentForm.dropoffLongitude,
    ].every((value) => value !== null && value !== undefined && value !== "");

    if (!validCoordinates || !hasAllCoordinates) {
      setBookingError("يرجى تحديد موقعي الاستلام والتسليم على الخريطة.");
      return null;
    }
    const parsedPickupFloor = Number(currentForm.pickupFloor);

    const parsedDropoffFloor = Number(currentForm.dropoffFloor);
    const parsedRoomsCount = Number(currentForm.roomsCount);
    const trimmedNotes = String(currentForm.notes || "").trim();

    const payload = {
      customerName: String(currentForm.fullName || "").trim(),
      customerPhone: String(currentForm.phone || "").trim(),
      pickupAddress: String(currentForm.from || "").trim(),
      dropoffAddress: String(currentForm.to || "").trim(),
      pickupLatitude: Number(currentForm.pickupLatitude),
      pickupLongitude: Number(currentForm.pickupLongitude),

      dropoffLatitude: Number(currentForm.dropoffLatitude),
      dropoffLongitude: Number(currentForm.dropoffLongitude),
      pickupFloor: Number.isFinite(parsedPickupFloor) ? parsedPickupFloor : 0,
      dropoffFloor: Number.isFinite(parsedDropoffFloor)
        ? parsedDropoffFloor
        : 0,
      roomsCount:
        Number.isFinite(parsedRoomsCount) && parsedRoomsCount > 0
          ? parsedRoomsCount
          : ROOMS_BY_HOUSING[state.housingType] || 2,
      boxesCount: Math.max(1, boxesCount),
      pickupScheduledAt: scheduledIso,
      scheduledAt: scheduledIso,
      ...(trimmedNotes ? { notes: trimmedNotes } : {}),
      services: (state.selectedServices || []).map((serviceId) => ({
        serviceId: String(serviceId),
        quantity: 1,
      })),
    };

    setIsSubmitting(true);
    setBookingError("");

    try {
      const created = await createBookingApi(payload);
      const resolvedOrderNumber =
        created?.orderNumber ||
        created?.id ||
        `KGB-${Math.floor(10000 + Math.random() * 90000)}`;

      const serverBoxes = Array.isArray(created?.boxes) ? created.boxes : [];
      const fallbackBoxes = buildInitialBoxesFromBooking({
        orderId: resolvedOrderNumber,
        quantities: state.quantities,
        formData: currentForm,
        bubbleWrap: state.bubbleWrap,
        protectiveLabels: state.protectiveLabels,
      });

      const enrichedRecord = {
        ...(created && typeof created === "object" ? created : {}),
        id: resolvedOrderNumber,
        orderNumber: resolvedOrderNumber,
        pickupAddress: payload.pickupAddress,
        dropoffAddress: payload.dropoffAddress,
        boxes: serverBoxes.length > 0 ? serverBoxes : fallbackBoxes,
        pickupLatitude: payload.pickupLatitude,
        pickupLongitude: payload.pickupLongitude,
        dropoffLatitude: payload.dropoffLatitude,
        dropoffLongitude: payload.dropoffLongitude,
      };

      setBookingResultStore({
        orderId: resolvedOrderNumber,
        bookingRecord: enrichedRecord,
        status: "confirmed",
      });

      return resolvedOrderNumber;
    } catch (err) {
      const msg =
        err?.response?.data?.message ||
        err?.message ||
        "حدث خطأ أثناء تأكيد الحجز.";
      setBookingError(msg);
      throw err;
    } finally {
      setIsSubmitting(false);
    }
  }, [setBookingResultStore]);

  return {
    housingType,
    quantities,
    totalBoxesCount,
    selectedServices,
    bubbleWrap,
    protectiveLabels,
    formData,
    estimate,
    orderId,
    bookingRecord,
    createdAt,
    status,
    paymentMethod,
    isEstimating,
    isSubmitting,
    bookingError,
    setBookingError,
    handleHousingChange,
    handleQuantityChange,
    handleServiceToggle,
    setBubbleWrap,
    setProtectiveLabels,
    updateBooking: updateBookingStore,
    updateFormData,
    fetchEstimate,
    submitBooking,
    clearBooking: clearBookingStore,
  };
}
