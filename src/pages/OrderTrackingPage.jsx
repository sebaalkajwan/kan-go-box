import { useEffect, useMemo, useState } from "react";
import {
  useLocation,
  useNavigate,
  useParams,
  useSearchParams,
} from "react-router-dom";

import {
  Share2,
  Route,
  Check,
  Truck,
  RefreshCw,
  CheckCircle2,
  Package,
  Clock,
  MapPin,
} from "lucide-react";

import Card from "../components/Card/Card";
import RouteMapLeaflet from "../components/Tracking/RouteMapLeaflet";
import MobileBottomNav from "../components/MobileBottomNav/MobileBottomNav";
import useBooking from "../hooks/useBooking";

import {
  DEFAULT_TRACKING_ROUTE_COORDS,
  DEFAULT_TRACKING_STEPS,
  useOrderTracking,
} from "../hooks/useOrderTracking";

/* =========================
   إحداثيات المناطق المحلية
========================= */

const LOCAL_AREA_COORDS = {
  الفرقان: [36.1955, 37.1315],
  "حلب الفرقان": [36.1955, 37.1315],
  "حلب - الفرقان": [36.1955, 37.1315],
  الجميلية: [36.2085, 37.1475],
  "حلب الجميلية": [36.2085, 37.1475],
  "حلب - الجميلية": [36.2085, 37.1475],
  حلب: [36.2021, 37.1343],
  دمشق: [33.5138, 36.2765],
  حمص: [34.7324, 36.7135],
  حماه: [35.1318, 36.7578],
  اللاذقية: [35.5184, 35.7831],
  طرطوس: [34.889, 35.8866],
};

/* =========================
   البحث عن إحداثيات محلية
========================= */

function findLocalCoords(label) {
  if (!label || typeof label !== "string") {
    return null;
  }

  const trimmed = label.trim();

  if (LOCAL_AREA_COORDS[trimmed]) {
    return LOCAL_AREA_COORDS[trimmed];
  }

  const matchedKey = Object.keys(LOCAL_AREA_COORDS).find((key) =>
    trimmed.includes(key),
  );

  return matchedKey ? LOCAL_AREA_COORDS[matchedKey] : null;
}

/* =========================
   البحث عن إحداثيات العنوان
========================= */

async function geocodeAddressNominatim(query) {
  if (!query) return null;

  const local = findLocalCoords(query);

  if (local) return local;

  try {
    const url = `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(
      `${query}, Syria`,
    )}`;

    const res = await fetch(url, {
      headers: {
        Accept: "application/json",
      },
    });

    if (!res.ok) return null;

    const results = await res.json();

    if (Array.isArray(results) && results.length > 0) {
      const lat = Number(results[0].lat);
      const lon = Number(results[0].lon);

      if (Number.isFinite(lat) && Number.isFinite(lon)) {
        return [lat, lon];
      }
    }
  } catch {
    // عند فشل الشبكة نعتمد على الإحداثيات المحلية.
  }

  return null;
}

/* =========================
   إنشاء مسار بين نقطتين
========================= */

function interpolateRoute(start, end) {
  if (!start || !end) {
    return DEFAULT_TRACKING_ROUTE_COORDS;
  }

  if (start[0] === end[0] && start[1] === end[1]) {
    return [start];
  }

  const midLat = (start[0] + end[0]) / 2;
  const midLng = (start[1] + end[1]) / 2;

  return [start, [midLat, midLng], end];
}

/* =========================
   البيانات الافتراضية للتصميم
========================= */

const DEFAULT_TRACKING_DATA = {
  pageTitle: "حالة الطلب ومسار الشاحنة",
  statusBadge: "بانتظار انطلاق الشاحنة",
  lastUpdateText: "بانتظار تحديث موقع الشاحنة",
  routeLabel: "حلب - الفرقان ← الجميلية",
  originLabel: "حلب - الفرقان",
  destinationLabel: "الجميلية",
  mapTitle: "خريطة توضيحية للمسار",
  mapSubtitle: "تتبع مباشر لحركة الشاحنة بين نقطة بداية الطلب ونهايته.",
  remainingDistance: "—",
  estimatedArrival: "—",
  currentSpeed: "—",
  steps: DEFAULT_TRACKING_STEPS,
  routeCoords: DEFAULT_TRACKING_ROUTE_COORDS,
  truckIndex: 0,
};

/* =========================
   صفحة تتبع الطلب
========================= */

export default function OrderTrackingPage({
  trackingData = null,
  orderNumberProp = "",
}) {
  const navigate = useNavigate();
  const location = useLocation();
  const params = useParams();
  const [searchParams] = useSearchParams();

  const { bookingRecord, formData, orderId } = useBooking();

  /* =========================
     تحديد بيانات الطلب
  ========================= */

  const stateTracking = location.state?.trackingData ?? null;
  const stateBox = location.state?.box ?? null;

  const stateOrder = location.state?.order ?? bookingRecord ?? null;

  const orderNumber =
    orderNumberProp ||
    params?.orderNumber ||
    searchParams?.get("orderNumber") ||
    stateBox?.orderId ||
    stateOrder?.orderNumber ||
    stateOrder?.id ||
    orderId ||
    "";

  /* =========================
     عنوان الاستلام والتسليم
  ========================= */

  const derivedOrigin = useMemo(() => {
    return (
      stateTracking?.originLabel ||
      trackingData?.originLabel ||
      stateBox?.pickupAddress ||
      stateBox?.origin ||
      stateOrder?.pickupAddress ||
      formData?.from ||
      DEFAULT_TRACKING_DATA.originLabel
    );
  }, [stateTracking, trackingData, stateBox, stateOrder, formData]);

  const derivedDestination = useMemo(() => {
    return (
      stateTracking?.destinationLabel ||
      trackingData?.destinationLabel ||
      stateBox?.dropoffAddress ||
      stateBox?.destination ||
      stateBox?.room ||
      stateOrder?.dropoffAddress ||
      formData?.to ||
      DEFAULT_TRACKING_DATA.destinationLabel
    );
  }, [stateTracking, trackingData, stateBox, stateOrder, formData]);

  /* =========================
     تحديد المسار على الخريطة
  ========================= */

  const [resolvedRouteCoords, setResolvedRouteCoords] = useState(() => {
    if (
      Array.isArray(stateTracking?.routeCoords) &&
      stateTracking.routeCoords.length > 0
    ) {
      return stateTracking.routeCoords;
    }

    if (
      Array.isArray(trackingData?.routeCoords) &&
      trackingData.routeCoords.length > 0
    ) {
      return trackingData.routeCoords;
    }

    const startLocal =
      findLocalCoords(derivedOrigin) || LOCAL_AREA_COORDS["حلب - الفرقان"];

    const endLocal =
      findLocalCoords(derivedDestination) || LOCAL_AREA_COORDS["الجميلية"];

    return interpolateRoute(startLocal, endLocal);
  });

  useEffect(() => {
    let cancelled = false;

    async function resolveRoute() {
      const [startCoord, endCoord] = await Promise.all([
        geocodeAddressNominatim(derivedOrigin),
        geocodeAddressNominatim(derivedDestination),
      ]);

      if (cancelled) return;

      if (startCoord && endCoord) {
        setResolvedRouteCoords(interpolateRoute(startCoord, endCoord));
      }
    }

    resolveRoute();

    return () => {
      cancelled = true;
    };
  }, [derivedOrigin, derivedDestination]);

  /* =========================
     تجميع بيانات الصفحة
  ========================= */

  const data = {
    ...DEFAULT_TRACKING_DATA,
    ...(trackingData || {}),
    ...(stateTracking || {}),
    originLabel: derivedOrigin,
    destinationLabel: derivedDestination,
    routeLabel:
      stateTracking?.routeLabel ||
      trackingData?.routeLabel ||
      `${derivedOrigin} ← ${derivedDestination}`,
    routeCoords: resolvedRouteCoords,
  };

  /* =========================
     بيانات التتبع المباشر
  ========================= */

  const {
    trackingRecord,
    routeCoords,
    truckLocation,
    statusBadge,
    steps,
    lastUpdateText,
    isLoading,
    error,
    mapVisible,
    isLive,
    refreshTracking,
  } = useOrderTracking({
    orderNumber,
    initialStatusBadge: data.statusBadge,
    initialSteps: data.steps,
    initialLastUpdateText: data.lastUpdateText,
    initialRouteCoords: data.routeCoords,
  });

  /* =========================
     مشاركة رابط التتبع
  ========================= */

  const [copiedShare, setCopiedShare] = useState(false);

  useEffect(() => {
    const previousTitle = document.title;

    document.title = `${data.pageTitle} | Kan Go Box`;

    return () => {
      document.title = previousTitle;
    };
  }, [data.pageTitle]);

  const handleShare = async () => {
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(window.location.href);
      }

      setCopiedShare(true);

      setTimeout(() => {
        setCopiedShare(false);
      }, 2000);
    } catch {
      setCopiedShare(false);
    }
  };

  const handleRefresh = () => {
    refreshTracking();
  };

  const renderMapSection = (isMobileOverlay = false) => {
    if (mapVisible) {
      return (
        <div
          className={`relative w-full overflow-hidden bg-[#E8EEF5] min-w-0 ${
            isMobileOverlay
              ? "h-[280px] rounded-none border-b border-[#E2E8F0]"
              : "h-[280px] sm:h-[340px] rounded-[16px] border border-[#E2E8F0]"
          }`}
        >
          <RouteMapLeaflet
            routeCoords={routeCoords?.length ? routeCoords : data.routeCoords}
            truckLocation={truckLocation}
            originLabel={data.originLabel}
            destinationLabel={data.destinationLabel}
          />

          {isMobileOverlay && (
            <button
              type="button"
              onClick={handleShare}
              className="md:hidden absolute top-3 right-3 z-[400] inline-flex items-center gap-1.5 rounded-full bg-white/95 border border-[#E2E8F0] px-3.5 py-2 text-xs font-extrabold text-[#0F2042] shadow-sm active:scale-95 transition cursor-pointer"
            >
              <Share2 size={14} className="text-[#0017B2] shrink-0" />
              <span>{copiedShare ? "تم النسخ" : "مشاركة التتبع"}</span>
            </button>
          )}
        </div>
      );
    }

    return (
      <div
        className={`w-full bg-[#F8FAFC] text-center ${
          isMobileOverlay
            ? "py-10 px-5 border-b border-[#E2E8F0]"
            : "rounded-[16px] border border-[#E2E8F0] px-5 py-10"
        }`}
      >
        <Truck size={30} className="mx-auto mb-3 text-[#94A3B8]" />
        <p className="text-sm font-bold text-[#64748B]">
          {statusBadge === "تم التسليم"
            ? "تم تسليم الطلب بنجاح"
            : "ستظهر الخريطة عند انطلاق الشاحنة"}
        </p>
      </div>
    );
  };

  return (
    <section
      dir="rtl"
      className="w-full bg-[#F8FAFC] md:py-8 lg:py-10 pb-24 md:pb-10 font-sans overflow-x-clip"
    >
      {/* ==================== نسخة الموبايل (مطابقة للفيغما) ==================== */}
      <div className="md:hidden flex flex-col w-full min-w-0">
        {renderMapSection(true)}

        <div className="relative z-10 -mt-5 rounded-t-[28px] bg-white px-4 pt-2.5 pb-6 flex flex-col gap-5 shadow-[0_-6px_24px_rgba(15,32,66,0.08)] min-w-0">
          {/* مقبض البطاقة السفلية */}
          <div className="w-10 h-1 rounded-full bg-[#CBD5E1] mx-auto" />

          {/* العنوان + رقم الطلب + شارة الحالة */}
          <div className="flex items-start justify-between gap-2 min-w-0">
            <div className="flex flex-col gap-1 min-w-0 text-right">
              <h1 className="text-[19px] font-black leading-[26px] text-[#0F2042] break-words">
                {data.pageTitle}
              </h1>

              {orderNumber && (
                <button
                  type="button"
                  onClick={() => navigate("/my-boxes")}
                  className="self-start text-xs font-bold text-[#64748B] hover:text-[#0017B2] transition cursor-pointer"
                >
                  رقم الطلب:{" "}
                  <span className="font-mono font-extrabold text-[#334155]">
                    {orderNumber}
                  </span>
                </button>
              )}
            </div>

            {statusBadge && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FEF3C7] border border-[#FDE68A] px-3 py-1 text-[11px] font-extrabold text-[#92400E] whitespace-nowrap shrink-0">
                <span className="w-2 h-2 rounded-full bg-[#F59E0B] shrink-0" />
                <span>{statusBadge}</span>
              </span>
            )}
          </div>

          {error && (
            <div
              role="status"
              className="w-full rounded-[12px] bg-[#FFFBEB] border border-[#FDE68A] px-3.5 py-2 text-xs font-bold text-[#92400E] text-right"
            >
              {error}
            </div>
          )}

          {/* مراحل تنفيذ الطلب الأفقية */}
          <div className="w-full py-1">
            <div className="grid grid-cols-4 items-start">
              {steps.map((step, index) => {
                const isCompleted = step.status === "completed";
                const isActive = step.status === "active";
                const hasNext = index < steps.length - 1;

                return (
                  <div
                    key={step.id || index}
                    className="relative flex flex-col items-center text-center px-1 min-w-0"
                  >
                    {hasNext && (
                      <div
                        aria-hidden="true"
                        style={{
                          backgroundColor:
                            isCompleted || isActive ? "#0017B2" : "#E2E8F0",
                        }}
                        className="h-[2px] w-full absolute top-[15px] right-[50%] z-0"
                      />
                    )}

                    <div
                      style={{
                        backgroundColor: isActive
                          ? "#F59E0B"
                          : isCompleted
                            ? "#0017B2"
                            : "#F1F5F9",
                        borderColor: isActive ? "#FDE68A" : "transparent",
                        color: isActive || isCompleted ? "#FFFFFF" : "#94A3B8",
                      }}
                      className={`relative z-10 w-[30px] h-[30px] rounded-full flex items-center justify-center shrink-0 ${
                        isActive ? "ring-4 ring-[#FEF3C7]" : ""
                      }`}
                    >
                      {isCompleted ? (
                        <Check size={14} strokeWidth={2.5} />
                      ) : isActive ? (
                        <Truck size={14} strokeWidth={2.2} />
                      ) : index === 1 ? (
                        <Package size={14} strokeWidth={2.2} />
                      ) : (
                        <CheckCircle2 size={14} strokeWidth={2.2} />
                      )}
                    </div>

                    <span
                      style={{
                        color: isActive
                          ? "#D97706"
                          : isCompleted
                            ? "#0F2042"
                            : "#94A3B8",
                      }}
                      className="mt-2 text-[11px] font-bold leading-[15px] line-clamp-1"
                    >
                      {step.label}
                    </span>

                    {step.subLabel && (
                      <span className="mt-0.5 text-[10px] font-medium text-[#64748B] leading-[13px] line-clamp-1">
                        {step.subLabel}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* المؤشرات الثلاثة */}
          <div className="grid grid-cols-3 rounded-[16px] bg-[#F8FAFC] border border-[#E2E8F0] py-3 px-1 text-center">
            <div className="flex flex-col items-center justify-center gap-1 px-1">
              <span className="text-[10px] font-semibold text-[#64748B]">
                المسافة المتبقية
              </span>
              <span className="text-[13px] font-extrabold text-[#0F2042]">
                {data.remainingDistance}
              </span>
            </div>

            <div className="flex flex-col items-center justify-center gap-1 px-1 border-x border-[#E2E8F0]">
              <span className="text-[10px] font-semibold text-[#64748B]">
                الوقت المتوقع
              </span>
              <span className="text-[13px] font-extrabold text-[#0F2042]">
                {data.estimatedArrival}
              </span>
            </div>

            <div className="flex flex-col items-center justify-center gap-1 px-1">
              <span className="text-[10px] font-semibold text-[#64748B]">
                السرعة الحالية
              </span>
              <span className="text-[13px] font-extrabold text-[#0F2042]">
                {data.currentSpeed}
              </span>
            </div>
          </div>

          {/* زر تحديث حالة التتبع */}
          <button
            type="button"
            onClick={handleRefresh}
            disabled={isLoading}
            className="w-full h-[48px] rounded-[14px] bg-[#0017B2] hover:bg-[#00128C] text-white text-[14px] font-extrabold inline-flex items-center justify-center gap-2 transition-colors disabled:opacity-60 cursor-pointer"
          >
            <RefreshCw size={16} className={isLoading ? "animate-spin" : ""} />
            <span>{isLoading ? "جارٍ التحديث..." : "تحديث حالة التتبع"}</span>
          </button>
        </div>
      </div>

      {/* ==================== نسخة التابلت والديسكتوب ==================== */}
      <div className="hidden md:flex app-container max-w-[1280px] px-6 xl:px-8 flex-col gap-8 lg:gap-[42px] min-w-0">
        {/* شريط العنوان */}
        <div className="w-full flex items-center justify-between gap-3 py-2 border-b border-[#E2E8F0] min-w-0">
          <div className="flex flex-wrap items-center gap-3 min-w-0">
            <h1
              style={{ color: "#0F2042" }}
              className="text-[26px] lg:text-[30px] font-black leading-[36px] tracking-[-0.75px] text-right break-words"
            >
              {data.pageTitle}
            </h1>

            {orderNumber && (
              <button
                type="button"
                onClick={() => navigate("/my-boxes")}
                className="rounded-full bg-[#EFF6FF] border border-[#BFDBFE] px-3 py-1 text-xs font-bold text-[#0017B2] hover:bg-[#DBEAFE] transition cursor-pointer"
                dir="ltr"
              >
                #{orderNumber}
              </button>
            )}

            {statusBadge && (
              <span
                style={{
                  backgroundColor: "#FEF3C7",
                  borderColor: "#FCD34D",
                  color: "#92400E",
                }}
                className="inline-flex items-center gap-[6px] rounded-full border px-[14px] py-[4px] text-[12px] font-black leading-[16px] whitespace-nowrap shrink-0"
              >
                <span
                  style={{ backgroundColor: "#F59E0B" }}
                  className="w-2 h-2 rounded-full shrink-0"
                />
                <span>{statusBadge}</span>
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleShare}
            style={{
              backgroundColor: "#FFFFFF",
              borderColor: "#E2E8F0",
              color: "#334155",
            }}
            className="inline-flex items-center justify-center gap-[8px] h-[38px] rounded-[12px] border px-[14px] py-[8px] text-[14px] font-bold leading-[20px] hover:bg-[#F1F5F9] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Share2 size={15} className="shrink-0" />
            <span>{copiedShare ? "تم النسخ" : "مشاركة التتبع"}</span>
          </button>
        </div>

        {error && (
          <div
            role="status"
            className="w-full rounded-[12px] bg-[#FFFBEB] border border-[#FDE68A] px-4 py-2.5 text-xs font-bold text-[#92400E] text-right"
          >
            {error}
          </div>
        )}

        {/* مراحل تنفيذ الطلب */}
        <Card className="w-full rounded-[16px] bg-white border border-[#E2E8F0]/80 p-7 lg:p-[32px] flex flex-col gap-[32px] min-w-0">
          <div className="flex items-center justify-between gap-2 min-w-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <div
                style={{ backgroundColor: "#F0F5FC" }}
                className="w-[36px] h-[36px] rounded-[12px] flex items-center justify-center shrink-0"
              >
                <Route size={18} className="text-primary" />
              </div>

              <h2 className="text-text-primary text-[18px] font-bold leading-[24px] text-right">
                مراحل تنفيذ الطلب
              </h2>
            </div>

            <span
              style={{ color: "#64748B" }}
              className="text-[12px] font-semibold leading-[16px] text-right"
            >
              {lastUpdateText}
            </span>
          </div>

          <div className="w-full py-2">
            <div className="grid grid-cols-4 items-start">
              {steps.map((step, index) => {
                const isCompleted = step.status === "completed";
                const isActive = step.status === "active";
                const hasNext = index < steps.length - 1;

                return (
                  <div
                    key={step.id || index}
                    className="relative flex flex-col items-center text-center px-2 min-w-0"
                  >
                    {hasNext && (
                      <div
                        aria-hidden="true"
                        style={{
                          backgroundColor:
                            isCompleted || isActive ? "#0F2042" : "#E2E8F0",
                        }}
                        className="h-[2px] w-full absolute top-[15px] right-[50%] z-0"
                      />
                    )}

                    <div
                      style={{
                        backgroundColor: isActive
                          ? "#F59E0B"
                          : isCompleted
                            ? "#0F2042"
                            : "#F1F5F9",
                        borderColor: isActive ? "#FDE68A" : "transparent",
                        color: isActive || isCompleted ? "#FFFFFF" : "#94A3B8",
                      }}
                      className={`relative z-10 w-[32px] h-[32px] rounded-full flex items-center justify-center shrink-0 ${
                        isActive ? "ring-4 ring-[#FEF3C7]" : ""
                      }`}
                    >
                      {isCompleted ? (
                        <Check size={15} strokeWidth={2.5} />
                      ) : isActive ? (
                        <Truck size={15} strokeWidth={2.2} />
                      ) : index === 1 ? (
                        <Package size={15} strokeWidth={2.2} />
                      ) : (
                        <CheckCircle2 size={15} strokeWidth={2.2} />
                      )}
                    </div>

                    <span
                      style={{
                        color: isActive
                          ? "#D97706"
                          : isCompleted
                            ? "#0F2042"
                            : "#94A3B8",
                      }}
                      className="mt-3 text-[14px] font-bold leading-[20px]"
                    >
                      {step.label}
                    </span>

                    {step.subLabel && (
                      <span
                        style={{
                          color: isActive ? "#F59E0B" : "#94A3B8",
                        }}
                        className="mt-1 text-[11px] font-medium leading-[16px]"
                      >
                        {step.subLabel}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </Card>

        {/* خريطة المسار */}
        <Card className="w-full rounded-[16px] bg-white border border-[#E2E8F0]/80 p-7 lg:p-[32px] flex flex-col gap-5 min-w-0">
          <div className="w-full flex items-start justify-between gap-3 min-w-0">
            <div className="flex flex-col gap-1 text-right min-w-0">
              <h2 className="text-text-primary text-[18px] font-bold leading-[24px]">
                {data.mapTitle}
              </h2>

              {data.mapSubtitle && (
                <p className="text-text-secondary text-[13px] font-normal leading-[20px]">
                  {data.mapSubtitle}
                </p>
              )}

              <span
                className={`inline-flex items-center gap-2 text-xs font-bold mt-2 ${
                  isLive ? "text-green-600" : "text-amber-600"
                }`}
              >
                <span
                  className={`w-2 h-2 rounded-full ${
                    isLive ? "bg-green-500" : "bg-amber-500"
                  }`}
                />
                {isLive ? "التتبع المباشر متصل" : "بانتظار الاتصال المباشر"}
              </span>
            </div>

            {data.routeLabel && (
              <span
                style={{
                  backgroundColor: "#FFFBEB",
                  borderColor: "#FDE68A",
                  color: "#92400E",
                }}
                className="self-start inline-flex items-center gap-1.5 rounded-full border px-[14px] py-[6px] text-[11px] font-bold whitespace-nowrap shrink-0"
              >
                <span
                  style={{ backgroundColor: "#F59E0B" }}
                  className="w-2 h-2 rounded-full shrink-0"
                />
                <span>{data.routeLabel}</span>
              </span>
            )}
          </div>

          {/* بداية ونهاية الطلب */}
          <div className="grid grid-cols-2 gap-2.5 rounded-[12px] bg-[#F8FAFC] border border-[#E2E8F0] px-4 py-3 text-right">
            <div className="flex items-center gap-2 text-xs">
              <MapPin size={15} className="text-[#0017B2] shrink-0" />
              <span className="font-semibold text-[#64748B]">بداية الطلب:</span>
              <span className="font-bold text-[#0F172A] truncate">
                {data.originLabel}
              </span>
            </div>

            <div className="flex items-center gap-2 text-xs">
              <MapPin size={15} className="text-[#16A34A] shrink-0" />
              <span className="font-semibold text-[#64748B]">نهاية الطلب:</span>
              <span className="font-bold text-[#0F172A] truncate">
                {data.destinationLabel}
              </span>
            </div>
          </div>

          {renderMapSection(false)}

          {/* المؤشرات السفلية */}
          <div className="rounded-[16px] bg-[#F8FAFC] border border-[#E2E8F0]/70 p-4 flex items-center justify-between gap-4 min-w-0">
            <button
              type="button"
              onClick={handleRefresh}
              disabled={isLoading}
              style={{
                backgroundColor: "#64748B",
                color: "#FFFFFF",
              }}
              className="inline-flex items-center justify-center gap-2 rounded-[12px] px-[16px] py-[10px] text-[12px] font-bold hover:opacity-95 transition-opacity disabled:opacity-60 cursor-pointer shrink-0"
            >
              <RefreshCw
                size={14}
                className={isLoading ? "animate-spin" : ""}
              />
              <span>{isLoading ? "جارٍ التحديث..." : "تحديث"}</span>
            </button>

            <div className="grid grid-cols-3 gap-6 flex-1 min-w-0">
              <div className="flex flex-col items-end gap-0.5 border-l border-[#E2E8F0] pl-3">
                <span className="text-[11px] font-semibold text-[#64748B]">
                  السرعة الحالية
                </span>
                <span className="text-[14px] font-bold text-text-primary">
                  {data.currentSpeed}
                </span>
              </div>

              <div className="flex flex-col items-end gap-0.5 border-l border-[#E2E8F0] pl-3">
                <span className="text-[11px] font-semibold text-[#64748B] inline-flex items-center gap-1">
                  <Clock size={12} />
                  <span>الوقت المتوقع للوصول</span>
                </span>
                <span
                  style={{ color: "#D97706" }}
                  className="text-[14px] font-black"
                >
                  {data.estimatedArrival}
                </span>
              </div>

              <div className="flex flex-col items-end gap-0.5">
                <span className="text-[11px] font-semibold text-[#64748B]">
                  المسافة المتبقية
                </span>
                <span className="text-[14px] font-bold text-text-primary">
                  {data.remainingDistance}
                </span>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* الشريط السفلي الثابت للموبايل فقط */}
      <MobileBottomNav />
    </section>
  );
}