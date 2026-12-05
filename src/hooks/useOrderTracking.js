import { useCallback, useEffect, useState } from 'react';
import { geocodeAddress, trackOrderByNumber } from '../services/api/tracking';

export const DEFAULT_TRACKING_STEPS = [
  {
    id: 'not-started',
    label: 'لم يبدأ بعد',
    subLabel: '09:15 ص • مكتمل',
    status: 'completed',
  },
  {
    id: 'packing',
    label: 'التغليف',
    subLabel: '11:40 ص • مكتمل',
    status: 'completed',
  },
  {
    id: 'on-the-way',
    label: 'في الطريق',
    subLabel: 'الوصول التقديري: 04:30 م',
    status: 'active',
  },
  {
    id: 'delivered',
    label: 'تم التسليم',
    subLabel: 'بانتظار الوصول',
    status: 'pending',
  },
];

export const DEFAULT_TRACKING_ROUTE_COORDS = [
  [36.2021, 37.1343], // حلب
  [35.95, 36.95],
  [35.54, 36.78],
  [34.7324, 36.7135], // حمص
  [34.2, 36.5],
  [33.5138, 36.2765], // دمشق
];

function toValidLatLng(point) {
  if (!point || typeof point !== 'object') return null;

  if (Array.isArray(point) && point.length >= 2) {
    const a = Number(point[0]);
    const b = Number(point[1]);
    if (!Number.isFinite(a) || !Number.isFinite(b)) return null;
    if (Math.abs(a) > 90 && Math.abs(b) <= 90) return [b, a];
    return [a, b];
  }

  const lat = Number(point.lat ?? point.latitude ?? point.y);
  const lng = Number(point.lng ?? point.lon ?? point.longitude ?? point.x);
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;
  if (Math.abs(lat) > 90 || Math.abs(lng) > 180) return null;

  return [lat, lng];
}

export function extractOrderCoordinates(record, fallbackCoords = DEFAULT_TRACKING_ROUTE_COORDS) {
  if (!record || typeof record !== 'object') {
    return { routeCoords: fallbackCoords, orderTruckIndex: null };
  }

  const rawRoute =
    record.routeCoords ??
    record.route ??
    record.polyline ??
    record.waypoints ??
    null;

  if (Array.isArray(rawRoute) && rawRoute.length >= 2) {
    const parsedRoute = rawRoute.map(toValidLatLng).filter(Boolean);
    if (parsedRoute.length >= 2) {
      const currentPt = toValidLatLng(
        record.currentLocation ?? record.truckLocation ?? record.location
      );
      return {
        routeCoords: parsedRoute,
        orderTruckIndex: currentPt ? parsedRoute.length - 1 : null,
      };
    }
  }

  const originPt = toValidLatLng(
    record.origin ??
      record.pickupLocation ??
      record.pickup ??
      record.fromLocation ??
      record.startLocation
  );

  const destPt = toValidLatLng(
    record.destination ??
      record.dropoffLocation ??
      record.dropoff ??
      record.toLocation ??
      record.endLocation
  );

  const currentPt = toValidLatLng(
    record.currentLocation ??
      record.truckLocation ??
      record.currentPosition ??
      record.location
  );

  if (originPt && destPt) {
    const builtRoute = currentPt ? [originPt, currentPt, destPt] : [originPt, destPt];
    return {
      routeCoords: builtRoute,
      orderTruckIndex: currentPt ? 1 : null,
    };
  }

  if (currentPt) {
    return {
      routeCoords: [
        fallbackCoords[0],
        currentPt,
        fallbackCoords[fallbackCoords.length - 1],
      ],
      orderTruckIndex: 1,
    };
  }

  return { routeCoords: fallbackCoords, orderTruckIndex: null };
}

function extractOrderAddresses(record) {
  if (!record || typeof record !== 'object') {
    return { pickupAddress: '', dropoffAddress: '' };
  }

  const source = record.order ?? record.booking ?? record.data ?? record;

  const pickupAddress =
    source.pickupAddress ??
    record.pickupAddress ??
    source.originAddress ??
    source.fromAddress ??
    '';

  const dropoffAddress =
    source.dropoffAddress ??
    record.dropoffAddress ??
    source.destinationAddress ??
    source.toAddress ??
    '';

  return {
    pickupAddress: String(pickupAddress || '').trim(),
    dropoffAddress: String(dropoffAddress || '').trim(),
  };
}

async function resolveRouteFromRecord(record, fallbackCoords) {
  const { routeCoords: directRoute, orderTruckIndex } = extractOrderCoordinates(
    record,
    fallbackCoords
  );

  if (directRoute !== fallbackCoords) {
    return { resolvedRoute: directRoute, orderTruckIndex };
  }

  const { pickupAddress, dropoffAddress } = extractOrderAddresses(record);
  if (!pickupAddress && !dropoffAddress) {
    return { resolvedRoute: fallbackCoords, orderTruckIndex: null };
  }

  const [pickupCoords, dropoffCoords] = await Promise.all([
    pickupAddress ? geocodeAddress(pickupAddress) : Promise.resolve(null),
    dropoffAddress ? geocodeAddress(dropoffAddress) : Promise.resolve(null),
  ]);

  if (pickupCoords && dropoffCoords) {
    return { resolvedRoute: [pickupCoords, dropoffCoords], orderTruckIndex: null };
  }

  if (pickupCoords) {
    return {
      resolvedRoute: [pickupCoords, fallbackCoords[fallbackCoords.length - 1]],
      orderTruckIndex: 0,
    };
  }

  if (dropoffCoords) {
    return {
      resolvedRoute: [fallbackCoords[0], dropoffCoords],
      orderTruckIndex: null,
    };
  }

  return { resolvedRoute: fallbackCoords, orderTruckIndex: null };
}

export function mapStageToTracking(stage, routeLength) {
  const normalized = String(stage || '').trim().toUpperCase();
  const maxIdx = Math.max(0, routeLength - 1);

  if (normalized === 'DELIVERED') {
    return {
      statusBadge: 'تم التسليم',
      truckIndex: maxIdx,
      steps: [
        { id: 'not-started', label: 'لم يبدأ بعد', subLabel: 'مكتمل', status: 'completed' },
        { id: 'packing', label: 'التغليف', subLabel: 'مكتمل', status: 'completed' },
        { id: 'on-the-way', label: 'في الطريق', subLabel: 'مكتمل', status: 'completed' },
        { id: 'delivered', label: 'تم التسليم', subLabel: 'تم التسليم بنجاح', status: 'active' },
      ],
    };
  }

  if (normalized === 'ON_THE_WAY' || normalized === 'IN_TRANSIT') {
    return {
      statusBadge: 'في الطريق للتوصيل',
      truckIndex: Math.min(2, maxIdx),
      steps: DEFAULT_TRACKING_STEPS,
    };
  }

  if (normalized === 'PACKING') {
    return {
      statusBadge: 'قيد التغليف',
      truckIndex: Math.min(1, maxIdx),
      steps: [
        { id: 'not-started', label: 'لم يبدأ بعد', subLabel: 'مكتمل', status: 'completed' },
        { id: 'packing', label: 'التغليف', subLabel: 'جاري التغليف', status: 'active' },
        { id: 'on-the-way', label: 'في الطريق', subLabel: 'بانتظار الانطلاق', status: 'pending' },
        { id: 'delivered', label: 'تم التسليم', subLabel: 'بانتظار الوصول', status: 'pending' },
      ],
    };
  }

  if (normalized === 'NOT_STARTED' || normalized === 'PENDING') {
    return {
      statusBadge: 'بانتظار البدء',
      truckIndex: 0,
      steps: [
        { id: 'not-started', label: 'لم يبدأ بعد', subLabel: 'بانتظار البدء', status: 'active' },
        { id: 'packing', label: 'التغليف', subLabel: 'لاحقاً', status: 'pending' },
        { id: 'on-the-way', label: 'في الطريق', subLabel: 'لاحقاً', status: 'pending' },
        { id: 'delivered', label: 'تم التسليم', subLabel: 'لاحقاً', status: 'pending' },
      ],
    };
  }

  return null;
}

export function useOrderTracking({
  orderNumber = '',
  initialStatusBadge = 'في الطريق للتوصيل',
  initialSteps = DEFAULT_TRACKING_STEPS,
  initialTruckIndex = 2,
  initialLastUpdateText = 'آخر تحديث بواسطة كابتن الشحنة: منذ دقائق',
  initialRouteCoords = DEFAULT_TRACKING_ROUTE_COORDS,
} = {}) {
  const [trackingRecord, setTrackingRecord] = useState(null);
  const [routeCoords, setRouteCoords] = useState(initialRouteCoords);
  const [statusBadge, setStatusBadge] = useState(initialStatusBadge);
  const [steps, setSteps] = useState(initialSteps);
  const [truckIndex, setTruckIndex] = useState(initialTruckIndex);
  const [lastUpdateText, setLastUpdateText] = useState(initialLastUpdateText);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const refreshTracking = useCallback(
    async ({ advanceDemoTruck = false } = {}) => {
      setIsLoading(true);
      setError('');

      try {
        if (orderNumber) {
          const data = await trackOrderByNumber(orderNumber);
          setTrackingRecord(data);

          const { resolvedRoute, orderTruckIndex } = await resolveRouteFromRecord(
            data,
            initialRouteCoords
          );
          setRouteCoords(resolvedRoute);

          const mapped = mapStageToTracking(data?.stage, resolvedRoute.length);
          if (mapped) {
            setStatusBadge(mapped.statusBadge);
            setSteps(mapped.steps);
            setTruckIndex(
              typeof orderTruckIndex === 'number' ? orderTruckIndex : mapped.truckIndex
            );
          } else if (typeof orderTruckIndex === 'number') {
            setTruckIndex(orderTruckIndex);
          } else if (advanceDemoTruck) {
            setTruckIndex((prev) =>
              prev + 1 < resolvedRoute.length ? prev + 1 : prev
            );
          }

          setLastUpdateText('آخر تحديث بواسطة كابتن الشحنة: الآن');
        } else if (advanceDemoTruck) {
          setTruckIndex((prev) => (prev + 1 < routeCoords.length ? prev + 1 : prev));
          setLastUpdateText('آخر تحديث بواسطة كابتن الشحنة: الآن');
        }
      } catch (err) {
        const message =
          err?.response?.data?.message ||
          err?.message ||
          'تعذر جلب حالة الطلب المباشرة، يتم عرض أحدث حالة متاحة.';
        setError(message);

        if (advanceDemoTruck) {
          setTruckIndex((prev) => (prev + 1 < routeCoords.length ? prev + 1 : prev));
          setLastUpdateText('آخر تحديث بواسطة كابتن الشحنة: الآن');
        }
      } finally {
        setIsLoading(false);
      }
    },
    [orderNumber, initialRouteCoords, routeCoords.length]
  );

  useEffect(() => {
    if (orderNumber) {
      refreshTracking({ advanceDemoTruck: false });
    }
  }, [orderNumber, refreshTracking]);

  return {
    trackingRecord,
    routeCoords,
    statusBadge,
    steps,
    truckIndex,
    lastUpdateText,
    isLoading,
    error,
    refreshTracking,
  };
}