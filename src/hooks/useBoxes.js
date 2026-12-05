import { useCallback, useEffect, useMemo, useState } from "react";
import {
  createBoxApi,
  deleteBoxApi,
  getBoxByIdApi,
  getBoxesApi,
  getBoxesStatsApi,
  updateBoxApi,
} from "../services/api/boxesApi";
import useBooking from "./useBooking";

const API_STATUS_TO_AR = {
  PENDING: "محجوز",
  RESERVED: "محجوز",
  PACKED: "قيد التغليف",
  IN_TRANSIT: "قيد النقل",
  DELIVERED: "تم التسليم",
};

const FILTER_TO_API_STATUS = {
  الكل: undefined,
  المحجوزة: "PENDING",
  "قيد التغليف": "PACKED",
  "قيد النقل": "IN_TRANSIT",
  "تم التسليم": "DELIVERED",
};

function formatShortCode(rawCode, fallbackId) {
  const source = String(rawCode || fallbackId || "BOX");
  const boxMatch = source.match(/(BOX-\d+)/i);
  if (boxMatch) {
    return boxMatch[1].toUpperCase();
  }
  return source.length > 14 ? `${source.slice(0, 8)}…` : source;
}

export function normalizeBoxItem(rawBox) {
  const rawStatus = String(rawBox?.status || "PENDING").toUpperCase();
  const arStatus =
    API_STATUS_TO_AR[rawStatus] || rawBox?.status || "محجوز";

  const rawId = rawBox?.boxId || rawBox?.id || "";
  const shortCode = formatShortCode(rawBox?.boxCode || rawBox?.code, rawId);
  const title = rawBox?.boxName || rawBox?.name || "صندوق نقل";

  return {
    id: rawId || shortCode,
    code: shortCode,
    fullCode: rawBox?.boxCode || rawBox?.code || rawId,
    qrPayload:
      rawBox?.qrPayload ||
      rawBox?.qrCode ||
      rawBox?.boxCode ||
      rawId ||
      shortCode,
    orderId: rawBox?.orderId || "",
    name: `${shortCode} ${title}`,
    boxName: title,
    status: arStatus,
    rawStatus,
    room: rawBox?.room || "",
    items: Array.isArray(rawBox?.contents)
      ? rawBox.contents
      : Array.isArray(rawBox?.items)
        ? rawBox.items
        : [],
    notes: rawBox?.notes || "",
    isFragile: Boolean(rawBox?.isFragile),
    deliveryDate: rawBox?.deliveryDate || rawBox?.pickupDate || "",
    deliveryTime: rawBox?.deliveryTime || "",
    duration: rawBox?.duration || "",
    pickupAddress: rawBox?.pickupAddress || "",
    dropoffAddress: rawBox?.dropoffAddress || "",
  };
}

export default function useBoxes(activeFilter = "الكل") {
  const { orderId, bookingRecord, formData } = useBooking();

  const [boxes, setBoxes] = useState([]);
  const [statsData, setStatsData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");

  const activeOrderId = bookingRecord?.id || orderId || "";

  const bookingFallbackBoxes = useMemo(() => {
    const rawList = Array.isArray(bookingRecord?.boxes)
      ? bookingRecord.boxes
      : [];
    return rawList.map((b) =>
      normalizeBoxItem({
        ...b,
        orderId: b?.orderId || activeOrderId,
        deliveryDate: b?.deliveryDate || formData?.date || "",
        deliveryTime: b?.deliveryTime || formData?.time || "",
        pickupAddress:
          b?.pickupAddress || bookingRecord?.pickupAddress || formData?.from || "",
        dropoffAddress:
          b?.dropoffAddress || bookingRecord?.dropoffAddress || formData?.to || "",
      })
    );
  }, [bookingRecord, activeOrderId, formData]);

  const refreshBoxes = useCallback(async () => {
    setIsLoading(true);
    setError("");
    try {
      const apiStatus = FILTER_TO_API_STATUS[activeFilter];
      const [boxesRes, statsRes] = await Promise.all([
        getBoxesApi(apiStatus ? { status: apiStatus } : {}),
        getBoxesStatsApi().catch(() => null),
      ]);

      const list = Array.isArray(boxesRes)
        ? boxesRes
        : Array.isArray(boxesRes?.boxes)
          ? boxesRes.boxes
          : Array.isArray(boxesRes?.items)
            ? boxesRes.items
            : [];

      const normalizedServer = list.map(normalizeBoxItem);

      const merged =
        normalizedServer.length > 0
          ? normalizedServer.map((srvBox) => {
              const localMatch = bookingFallbackBoxes.find(
                (fb) => fb.id === srvBox.id || fb.code === srvBox.code
              );
              return {
                ...srvBox,
                room: srvBox.room || localMatch?.room || "",
                items:
                  srvBox.items && srvBox.items.length > 0
                    ? srvBox.items
                    : localMatch?.items || [],
                deliveryDate:
                  srvBox.deliveryDate || localMatch?.deliveryDate || "",
                deliveryTime:
                  srvBox.deliveryTime || localMatch?.deliveryTime || "",
                pickupAddress:
                  srvBox.pickupAddress || localMatch?.pickupAddress || "",
                dropoffAddress:
                  srvBox.dropoffAddress || localMatch?.dropoffAddress || "",
              };
            })
          : bookingFallbackBoxes;

      const filtered = apiStatus
        ? merged.filter((b) => b.rawStatus === apiStatus)
        : merged;

      setBoxes(filtered);
      if (statsRes && typeof statsRes === "object") {
        setStatsData(statsRes);
      }
    } catch (err) {
      if (bookingFallbackBoxes.length > 0) {
        const filteredFallback = FILTER_TO_API_STATUS[activeFilter]
          ? bookingFallbackBoxes.filter(
              (b) => b.rawStatus === FILTER_TO_API_STATUS[activeFilter]
            )
          : bookingFallbackBoxes;
        setBoxes(filteredFallback);
      } else {
        const msg =
          err?.response?.data?.message ||
          err?.message ||
          "تعذر جلب بيانات الصناديق من الخادم.";
        setError(msg);
        setBoxes([]);
      }
    } finally {
      setIsLoading(false);
    }
  }, [activeFilter, bookingFallbackBoxes]);

  const fetchBoxDetails = useCallback(async (boxId) => {
    if (!boxId) return null;
    try {
      const details = await getBoxByIdApi(boxId);
      return details ? normalizeBoxItem(details) : null;
    } catch {
      return null;
    }
  }, []);

  const addBox = useCallback(
    async ({ boxName, room, isFragile, contents, targetOrderId }) => {
      const resolvedOrderId = targetOrderId || activeOrderId;
      const cleanRoom = String(room || "غرفة المعيشة").trim();
      const cleanName = String(boxName || `صندوق ${cleanRoom}`).trim();
      const cleanContents = Array.isArray(contents) ? contents : [];

      setIsSaving(true);
      setError("");
      try {
        let created = null;
        if (resolvedOrderId) {
          created = await createBoxApi({
            orderId: resolvedOrderId,
            boxName: cleanName,
            room: cleanRoom,
            isFragile: Boolean(isFragile),
            contents: cleanContents,
          });
        }

        if (created) {
          const normalized = normalizeBoxItem({
            ...created,
            room: created?.room || cleanRoom,
            contents:
              Array.isArray(created?.contents) && created.contents.length > 0
                ? created.contents
                : cleanContents,
          });
          setBoxes((prev) => [normalized, ...prev]);
          return normalized;
        }

        const localBox = normalizeBoxItem({
          id: `BOX-LOCAL-${Date.now()}`,
          code: `BOX-${String(boxes.length + 1).padStart(2, "0")}`,
          orderId: resolvedOrderId,
          boxName: cleanName,
          room: cleanRoom,
          isFragile: Boolean(isFragile),
          contents: cleanContents,
          status: "PENDING",
        });
        setBoxes((prev) => [localBox, ...prev]);
        return localBox;
      } catch {
        const localFallback = normalizeBoxItem({
          id: `BOX-LOCAL-${Date.now()}`,
          code: `BOX-${String(boxes.length + 1).padStart(2, "0")}`,
          orderId: resolvedOrderId,
          boxName: cleanName,
          room: cleanRoom,
          isFragile: Boolean(isFragile),
          contents: cleanContents,
          status: "PENDING",
        });
        setBoxes((prev) => [localFallback, ...prev]);
        return localFallback;
      } finally {
        setIsSaving(false);
      }
    },
    [activeOrderId, boxes.length]
  );

  const editBox = useCallback(
    async (updatedBox) => {
      setIsSaving(true);
      setError("");
      try {
        await updateBoxApi(updatedBox.id, {
          boxName: updatedBox.boxName || updatedBox.name,
          room: updatedBox.room,
          isFragile: Boolean(updatedBox.isFragile),
          contents: Array.isArray(updatedBox.items) ? updatedBox.items : [],
        });
        await refreshBoxes();
      } catch (err) {
        const msg =
          err?.response?.data?.message ||
          err?.message ||
          "تعذر حفظ تعديلات الصندوق.";
        setError(msg);
        throw err;
      } finally {
        setIsSaving(false);
      }
    },
    [refreshBoxes]
  );

  const removeBox = useCallback(
    async (boxId) => {
      setIsSaving(true);
      setError("");
      try {
        await deleteBoxApi(boxId);
        await refreshBoxes();
      } catch (err) {
        const statusCode = err?.response?.status;
        if (statusCode === 404 || statusCode === 405 || statusCode === 403) {
          setBoxes((current) => current.filter((item) => item.id !== boxId));
          setError(
            "تم إزالة الصندوق من العرض الحالي (حذف الصناديق غير متاح من الباك إند لهذا الحساب)."
          );
        } else {
          const msg =
            err?.response?.data?.message ||
            err?.message ||
            "تعذر حذف الصندوق.";
          setError(msg);
        }
      } finally {
        setIsSaving(false);
      }
    },
    [refreshBoxes]
  );

  useEffect(() => {
    refreshBoxes();
  }, [refreshBoxes]);

  const counts = useMemo(
    () => ({
      total: statsData?.total ?? boxes.length,
      inTransit:
        statsData?.inTransit ??
        boxes.filter((b) => b.status === "قيد النقل").length,
      reserved:
        statsData?.pending ??
        boxes.filter((b) => b.status === "محجوز").length,
      delivered:
        statsData?.delivered ??
        boxes.filter((b) => b.status === "تم التسليم").length,
    }),
    [statsData, boxes]
  );

  return {
    boxes,
    counts,
    activeOrderId,
    isLoading,
    isSaving,
    error,
    setError,
    refreshBoxes,
    fetchBoxDetails,
    addBox,
    editBox,
    removeBox,
  };
}