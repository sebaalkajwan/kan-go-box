import { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom';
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
} from 'lucide-react';
import Card from '../components/Card/Card';
import RouteMapLeaflet from '../components/Tracking/RouteMapLeaflet';
import useBooking from '../hooks/useBooking';
import {
  DEFAULT_TRACKING_ROUTE_COORDS,
  DEFAULT_TRACKING_STEPS,
  useOrderTracking,
} from '../hooks/useOrderTracking';

const LOCAL_AREA_COORDS = {
  الفرقان: [36.1955, 37.1315],
  'حلب الفرقان': [36.1955, 37.1315],
  'حلب - الفرقان': [36.1955, 37.1315],
  الجميلية: [36.2085, 37.1475],
  'حلب الجميلية': [36.2085, 37.1475],
  'حلب - الجميلية': [36.2085, 37.1475],
  حلب: [36.2021, 37.1343],
  دمشق: [33.5138, 36.2765],
  حمص: [34.7324, 36.7135],
  حماه: [35.1318, 36.7578],
  اللاذقية: [35.5184, 35.7831],
  طرطوس: [34.889, 35.8866],
};

function findLocalCoords(label) {
  if (!label || typeof label !== 'string') return null;
  const trimmed = label.trim();
  if (LOCAL_AREA_COORDS[trimmed]) return LOCAL_AREA_COORDS[trimmed];

  const matchedKey = Object.keys(LOCAL_AREA_COORDS).find((key) =>
    trimmed.includes(key)
  );
  return matchedKey ? LOCAL_AREA_COORDS[matchedKey] : null;
}

async function geocodeAddressNominatim(query) {
  const local = findLocalCoords(query);
  if (local) return local;

  try {
    const url = `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(
      `${query}, Syria`
    )}`;
    const res = await fetch(url, {
      headers: { Accept: 'application/json' },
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
    // في حال فشل الشبكة أو Nominatim نعتمد على الإحداثيات المحلية أو الافتراضية
  }
  return null;
}

function interpolateRoute(start, end) {
  if (!start || !end) return DEFAULT_TRACKING_ROUTE_COORDS;
  if (start[0] === end[0] && start[1] === end[1]) {
    return [start];
  }
  const midLat = (start[0] + end[0]) / 2;
  const midLng = (start[1] + end[1]) / 2;
  return [start, [midLat, midLng], end];
}

const DEFAULT_TRACKING_DATA = {
  pageTitle: 'حالة الطلب ومسار الشاحنة',
  statusBadge: 'في الطريق للتوصيل',
  lastUpdateText: 'آخر تحديث بواسطة كابتن الشحنة: منذ دقائق',
  routeLabel: 'حلب - الفرقان ← الجميلية',
  originLabel: 'حلب - الفرقان',
  destinationLabel: 'الجميلية',
  mapTitle: 'خريطة توضيحية للمسار',
  mapSubtitle: 'تتبع مباشر لحركة الشاحنة بين نقطة بداية الطلب ونهايته.',
  remainingDistance: '42 كم',
  estimatedArrival: '04:30 م',
  currentSpeed: '84 كم/س',
  steps: DEFAULT_TRACKING_STEPS,
  routeCoords: DEFAULT_TRACKING_ROUTE_COORDS,
  truckIndex: 1,
};

export default function OrderTrackingPage({ trackingData = null, orderNumberProp = '' }) {
  const navigate = useNavigate();
  const location = useLocation();
  const params = useParams();
  const [searchParams] = useSearchParams();
  const { bookingRecord, formData, orderId } = useBooking();

  const stateTracking = location.state?.trackingData || null;
  const stateBox = location.state?.box || null;
  const stateOrder = location.state?.order || bookingRecord || null;

  const orderNumber =
    orderNumberProp ||
    params?.orderNumber ||
    searchParams?.get('orderNumber') ||
    stateBox?.orderId ||
    stateOrder?.id ||
    orderId ||
    '';

  const derivedOrigin = useMemo(
    () =>
      stateTracking?.originLabel ||
      trackingData?.originLabel ||
      stateBox?.pickupAddress ||
      stateBox?.origin ||
      stateOrder?.pickupAddress ||
      formData?.from ||
      DEFAULT_TRACKING_DATA.originLabel,
    [stateTracking, trackingData, stateBox, stateOrder, formData]
  );

  const derivedDestination = useMemo(
    () =>
      stateTracking?.destinationLabel ||
      trackingData?.destinationLabel ||
      stateBox?.dropoffAddress ||
      stateBox?.destination ||
      stateBox?.room ||
      stateOrder?.dropoffAddress ||
      formData?.to ||
      DEFAULT_TRACKING_DATA.destinationLabel,
    [stateTracking, trackingData, stateBox, stateOrder, formData]
  );

  const [resolvedRouteCoords, setResolvedRouteCoords] = useState(() => {
    if (Array.isArray(stateTracking?.routeCoords) && stateTracking.routeCoords.length > 0) {
      return stateTracking.routeCoords;
    }
    if (Array.isArray(trackingData?.routeCoords) && trackingData.routeCoords.length > 0) {
      return trackingData.routeCoords;
    }
    const startLocal = findLocalCoords(derivedOrigin) || LOCAL_AREA_COORDS['حلب - الفرقان'];
    const endLocal = findLocalCoords(derivedDestination) || LOCAL_AREA_COORDS['الجميلية'];
    return interpolateRoute(startLocal, endLocal);
  });

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const [startCoord, endCoord] = await Promise.all([
        geocodeAddressNominatim(derivedOrigin),
        geocodeAddressNominatim(derivedDestination),
      ]);
      if (cancelled) return;
      if (startCoord || endCoord) {
        const safeStart = startCoord || findLocalCoords('حلب - الفرقان');
        const safeEnd = endCoord || findLocalCoords('الجميلية');
        setResolvedRouteCoords(interpolateRoute(safeStart, safeEnd));
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [derivedOrigin, derivedDestination]);

  const data = {
    ...DEFAULT_TRACKING_DATA,
    originLabel: derivedOrigin,
    destinationLabel: derivedDestination,
    routeLabel:
      stateTracking?.routeLabel ||
      trackingData?.routeLabel ||
      `${derivedOrigin} ← ${derivedDestination}`,
    routeCoords: resolvedRouteCoords,
    ...(trackingData && typeof trackingData === 'object' ? trackingData : {}),
    ...(stateTracking && typeof stateTracking === 'object' ? stateTracking : {}),
  };

  const {
    statusBadge,
    steps,
    truckIndex,
    lastUpdateText,
    isLoading: isRefreshing,
    error: trackError,
    refreshTracking,
  } = useOrderTracking({
    orderNumber,
    initialStatusBadge: data.statusBadge,
    initialSteps:
      Array.isArray(data.steps) && data.steps.length > 0
        ? data.steps
        : DEFAULT_TRACKING_STEPS,
    initialTruckIndex:
      typeof data.truckIndex === 'number'
        ? data.truckIndex
        : Math.max(0, data.routeCoords.length - 1),
    initialLastUpdateText: data.lastUpdateText,
    routeLength: data.routeCoords.length,
  });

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
      setTimeout(() => setCopiedShare(false), 2000);
    } catch {
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2000);
    }
  };

  const handleRefresh = () => {
    refreshTracking({ advanceDemoTruck: true });
  };

  return (
    <section
      dir="rtl"
      className="w-full bg-[#F8FAFC] py-6 sm:py-8 md:py-10 font-sans overflow-x-clip"
    >
      <div className="app-container max-w-[1280px] px-4 sm:px-6 xl:px-8 flex flex-col gap-6 sm:gap-8 md:gap-[42px] min-w-0">
        {/* شريط العنوان الرئيسي وزر مشاركة التتبع */}
        <div className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-2 border-b border-[#E2E8F0] min-w-0">
          <div className="flex flex-wrap items-center gap-3 min-w-0">
            <h1
              style={{ color: '#0F2042' }}
              className="text-[22px] sm:text-[26px] md:text-[30px] font-black leading-[30px] sm:leading-[36px] tracking-[-0.75px] text-right break-words"
            >
              {data.pageTitle}
            </h1>

            {orderNumber && (
              <button
                type="button"
                onClick={() => navigate('/my-boxes')}
                className="rounded-full bg-[#EFF6FF] border border-[#BFDBFE] px-3 py-1 text-xs font-bold text-[#0017B2] hover:bg-[#DBEAFE] transition cursor-pointer"
                dir="ltr"
              >
                #{orderNumber}
              </button>
            )}

            {statusBadge && (
              <span
                style={{
                  backgroundColor: '#FEF3C7',
                  borderColor: '#FCD34D',
                  color: '#92400E',
                }}
                className="inline-flex items-center gap-[6px] rounded-full border px-[14px] py-[4px] text-[12px] font-black leading-[16px] whitespace-nowrap shrink-0"
              >
                <span
                  style={{ backgroundColor: '#F59E0B' }}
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
              backgroundColor: '#FFFFFF',
              borderColor: '#E2E8F0',
              color: '#334155',
            }}
            className="self-start sm:self-auto inline-flex items-center justify-center gap-[8px] h-[38px] rounded-[12px] border px-[14px] py-[8px] text-[14px] font-bold leading-[20px] hover:bg-[#F1F5F9] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Share2 size={15} className="shrink-0" />
            <span>{copiedShare ? 'تم النسخ' : 'مشاركة التتبع'}</span>
          </button>
        </div>

        {trackError && (
          <div
            role="status"
            className="w-full rounded-[12px] bg-[#FFFBEB] border border-[#FDE68A] px-4 py-2.5 text-xs font-bold text-[#92400E] text-right"
          >
            {trackError}
          </div>
        )}

        {/* بطاقة مراحل تنفيذ الطلب */}
        <Card className="w-full rounded-[16px] bg-white border border-[#E2E8F0]/80 p-5 sm:p-7 md:p-[32px] flex flex-col gap-6 sm:gap-[32px] min-w-0">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 min-w-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <div
                style={{ backgroundColor: '#F0F5FC' }}
                className="w-[36px] h-[36px] rounded-[12px] flex items-center justify-center shrink-0"
              >
                <Route size={18} className="text-primary" />
              </div>
              <h2 className="text-text-primary text-[16px] sm:text-[18px] font-bold leading-[24px] text-right">
                مراحل تنفيذ الطلب
              </h2>
            </div>

            <span
              style={{ color: '#64748B' }}
              className="text-[12px] font-semibold leading-[16px] text-right"
            >
              {lastUpdateText}
            </span>
          </div>

          <div className="w-full overflow-x-auto pb-2">
            <div className="min-w-[540px] grid grid-cols-4 items-start relative">
              {steps.map((step, index) => {
                const isCompleted = step.status === 'completed';
                const isActive = step.status === 'active';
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
                            isCompleted || isActive ? '#0F2042' : '#E2E8F0',
                        }}
                        className="hidden sm:block h-[2px] w-full absolute top-[15px] left-[-50%] z-0"
                      />
                    )}

                    <div
                      style={{
                        backgroundColor: isActive
                          ? '#F59E0B'
                          : isCompleted
                          ? '#0F2042'
                          : '#F1F5F9',
                        borderColor: isActive ? '#FDE68A' : 'transparent',
                        color:
                          isActive || isCompleted ? '#FFFFFF' : '#94A3B8',
                      }}
                      className={`relative z-10 w-[32px] h-[32px] rounded-full flex items-center justify-center shrink-0 ${
                        isActive ? 'ring-4 ring-[#FEF3C7]' : ''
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
                          ? '#D97706'
                          : isCompleted
                          ? '#0F2042'
                          : '#94A3B8',
                      }}
                      className="mt-3 text-[13px] sm:text-[14px] font-bold leading-[20px]"
                    >
                      {step.label}
                    </span>

                    {step.subLabel && (
                      <span
                        style={{
                          color: isActive ? '#F59E0B' : '#94A3B8',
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

        {/* بطاقة خريطة توضيحية للمسار */}
        <Card className="w-full rounded-[16px] bg-white border border-[#E2E8F0]/80 p-5 sm:p-7 md:p-[32px] flex flex-col gap-5 min-w-0">
          <div className="w-full flex flex-col sm:flex-row sm:items-start justify-between gap-3 min-w-0">
            <div className="flex flex-col gap-1 text-right min-w-0">
              <h2 className="text-text-primary text-[16px] sm:text-[18px] font-bold leading-[24px]">
                {data.mapTitle}
              </h2>

              {data.mapSubtitle && (
                <p className="text-text-secondary text-[12px] sm:text-[13px] font-normal leading-[20px]">
                  {data.mapSubtitle}
                </p>
              )}
            </div>

            {data.routeLabel && (
              <span
                style={{
                  backgroundColor: '#FFFBEB',
                  borderColor: '#FDE68A',
                  color: '#92400E',
                }}
                className="self-start inline-flex items-center gap-1.5 rounded-full border px-[14px] py-[6px] text-[11px] font-bold whitespace-nowrap shrink-0"
              >
                <span
                  style={{ backgroundColor: '#F59E0B' }}
                  className="w-2 h-2 rounded-full shrink-0"
                />
                <span>{data.routeLabel}</span>
              </span>
            )}
          </div>

          {/* شريط بداية ونهاية الطلب الحقيقي */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 rounded-[12px] bg-[#F8FAFC] border border-[#E2E8F0] px-4 py-3 text-right">
            <div className="flex items-center gap-2 text-xs">
              <MapPin size={15} className="text-[#0017B2] shrink-0" />
              <span className="font-semibold text-[#64748B]">بداية الطلب:</span>
              <span className="font-bold text-[#0F172A] truncate">{data.originLabel}</span>
            </div>

            <div className="flex items-center gap-2 text-xs">
              <MapPin size={15} className="text-[#16A34A] shrink-0" />
              <span className="font-semibold text-[#64748B]">نهاية الطلب:</span>
              <span className="font-bold text-[#0F172A] truncate">{data.destinationLabel}</span>
            </div>
          </div>

          {/* مساحة الخريطة التفاعلية بـ Leaflet */}
          <div className="relative w-full h-[280px] sm:h-[340px] rounded-[16px] overflow-hidden border border-[#E2E8F0] bg-[#E8EEF5] min-w-0">
            <RouteMapLeaflet
              routeCoords={data.routeCoords}
              truckIndex={truckIndex}
              originLabel={data.originLabel}
              destinationLabel={data.destinationLabel}
            />
          </div>

          {/* شريط المؤشرات السفلية وزر التحديث */}
          <div className="rounded-[16px] bg-[#F8FAFC] border border-[#E2E8F0]/70 p-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 min-w-0">
            <button
              type="button"
              onClick={handleRefresh}
              disabled={isRefreshing}
              style={{
                backgroundColor: '#64748B',
                color: '#FFFFFF',
              }}
              className="inline-flex items-center justify-center gap-2 rounded-[12px] px-[16px] py-[10px] text-[12px] font-bold hover:opacity-95 transition-opacity disabled:opacity-60 cursor-pointer shrink-0"
            >
              <RefreshCw
                size={14}
                className={isRefreshing ? 'animate-spin' : ''}
              />
              <span>تحديث</span>
            </button>

            <div className="grid grid-cols-3 gap-3 sm:gap-6 flex-1 min-w-0">
              <div className="flex flex-col items-center sm:items-end gap-0.5 border-l border-[#E2E8F0] pl-3">
                <span className="text-[11px] font-semibold text-[#64748B]">
                  السرعة الحالية
                </span>
                <span className="text-[13px] sm:text-[14px] font-bold text-text-primary">
                  {data.currentSpeed}
                </span>
              </div>

              <div className="flex flex-col items-center sm:items-end gap-0.5 border-l border-[#E2E8F0] pl-3">
                <span className="text-[11px] font-semibold text-[#64748B] inline-flex items-center gap-1">
                  <Clock size={12} />
                  <span>الوقت المتوقع للوصول</span>
                </span>
                <span
                  style={{ color: '#D97706' }}
                  className="text-[13px] sm:text-[14px] font-black"
                >
                  {data.estimatedArrival}
                </span>
              </div>

              <div className="flex flex-col items-center sm:items-end gap-0.5">
                <span className="text-[11px] font-semibold text-[#64748B]">
                  المسافة المتبقية
                </span>
                <span className="text-[13px] sm:text-[14px] font-bold text-text-primary">
                  {data.remainingDistance}
                </span>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}