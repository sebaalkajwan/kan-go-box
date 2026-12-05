import { useEffect, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import {
  Share2,
  Route,
  Check,
  Truck,
  RefreshCw,
  CheckCircle2,
  Package,
  Clock,
} from 'lucide-react';
import Card from '../components/Card/Card';
import RouteMapLeaflet from '../components/Tracking/RouteMapLeaflet';
import {
  DEFAULT_TRACKING_ROUTE_COORDS,
  DEFAULT_TRACKING_STEPS,
  useOrderTracking,
} from '../hooks/useOrderTracking';

const DEFAULT_TRACKING_DATA = {
  pageTitle: 'حالة الطلب ومسار الشاحنة',
  statusBadge: 'في الطريق للتوصيل',
  lastUpdateText: 'آخر تحديث بواسطة كابتن الشحنة: منذ دقائق',
  routeLabel: 'حلب - دمشق',
  originLabel: 'حلب',
  destinationLabel: 'دمشق',
  mapTitle: 'خريطة توضيحية للمسار',
  mapSubtitle: 'تتبع مباشر لحركة الشاحنة بين نقطة الانطلاق ووجهة التسليم النهائية.',
  remainingDistance: '42 كم',
  estimatedArrival: '04:30 م',
  currentSpeed: '84 كم/س',
  steps: DEFAULT_TRACKING_STEPS,
  routeCoords: DEFAULT_TRACKING_ROUTE_COORDS,
  truckIndex: 2,
};

export default function OrderTrackingPage({ trackingData = null, orderNumberProp = '' }) {
  const params = useParams();
  const [searchParams] = useSearchParams();

  const orderNumber =
    orderNumberProp ||
    params?.orderNumber ||
    searchParams?.get('orderNumber') ||
    '';

  const data = {
    ...DEFAULT_TRACKING_DATA,
    ...(trackingData && typeof trackingData === 'object' ? trackingData : {}),
  };

  const routeCoords =
    Array.isArray(data.routeCoords) && data.routeCoords.length > 0
      ? data.routeCoords
      : DEFAULT_TRACKING_ROUTE_COORDS;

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
    initialTruckIndex: data.truckIndex ?? 2,
    initialLastUpdateText: data.lastUpdateText,
    routeLength: routeCoords.length,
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

          {/* خط المراحل الأفقي */}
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

          {/* مساحة الخريطة التفاعلية بـ Leaflet */}
          <div className="relative w-full h-[280px] sm:h-[340px] rounded-[16px] overflow-hidden border border-[#E2E8F0] bg-[#E8EEF5] min-w-0">
            <RouteMapLeaflet
              routeCoords={routeCoords}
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