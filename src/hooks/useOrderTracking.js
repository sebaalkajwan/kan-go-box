import { useCallback, useEffect, useRef, useState } from "react";
import { io } from "socket.io-client";
import { trackOrderByNumber } from "../services/api/tracking";
import { getStoredTokens, refreshAccessToken } from "../services/api/client";

export const DEFAULT_TRACKING_STEPS = [
  {
    id: "not-started",
    label: "لم يبدأ بعد",
    subLabel: "بانتظار البدء",
    status: "pending",
  },
  {
    id: "packing",
    label: "التغليف",
    subLabel: "بانتظار التغليف",
    status: "pending",
  },
  {
    id: "on-the-way",
    label: "في الطريق",
    subLabel: "بانتظار الانطلاق",
    status: "pending",
  },
  {
    id: "delivered",
    label: "تم التسليم",
    subLabel: "بانتظار الوصول",
    status: "pending",
  },
];

export const DEFAULT_TRACKING_ROUTE_COORDS = [
  [36.1955, 37.1315],
  [36.2021, 37.1343],
  [36.2085, 37.1475],
];

function toValidLatLng(point) {
  if (!point || typeof point !== "object") return null;

  const lat = Number(
    Array.isArray(point) ? point[0] : (point.latitude ?? point.lat),
  );

  const lng = Number(
    Array.isArray(point)
      ? point[1]
      : (point.longitude ?? point.lng ?? point.lon),
  );

  if (
    !Number.isFinite(lat) ||
    !Number.isFinite(lng) ||
    Math.abs(lat) > 90 ||
    Math.abs(lng) > 180
  ) {
    return null;
  }

  return [lat, lng];
}

function getTrackingCoordinates(data) {
  const pickup =
    toValidLatLng(data?.pickup) ||
    toValidLatLng({
      latitude: data?.pickupLatitude,
      longitude: data?.pickupLongitude,
    });

  const dropoff =
    toValidLatLng(data?.dropoff) ||
    toValidLatLng({
      latitude: data?.dropoffLatitude,
      longitude: data?.dropoffLongitude,
    });

  const mover =
    toValidLatLng(data?.moverLocation) ||
    toValidLatLng({
      latitude: data?.moverLatitude,
      longitude: data?.moverLongitude,
    });

  return {
    routeCoords: pickup && dropoff ? [pickup, dropoff] : null,
    truckLocation: mover,
  };
}

export function mapStageToTracking(stage) {
  const normalized = String(stage || "").toUpperCase();

  const stages = {
    NOT_STARTED: 0,
    PENDING: 0,
    PACKING: 1,
    ON_THE_WAY: 2,
    IN_TRANSIT: 2,
    DELIVERED: 3,
  };

  if (!(normalized in stages)) return null;

  const activeIndex = stages[normalized];

  const labels = [
    { id: "not-started", label: "لم يبدأ بعد" },
    { id: "packing", label: "التغليف" },
    { id: "on-the-way", label: "في الطريق" },
    { id: "delivered", label: "تم التسليم" },
  ];

  const steps = labels.map((item, index) => ({
    ...item,
    subLabel:
      index < activeIndex
        ? "مكتمل"
        : index === activeIndex
          ? "جاري التنفيذ"
          : "بانتظار التنفيذ",
    status:
      index < activeIndex
        ? "completed"
        : index === activeIndex
          ? "active"
          : "pending",
  }));

  const badges = {
    NOT_STARTED: "بانتظار البدء",
    PENDING: "بانتظار البدء",
    PACKING: "قيد التغليف",
    ON_THE_WAY: "في الطريق للتوصيل",
    IN_TRANSIT: "في الطريق للتوصيل",
    DELIVERED: "تم التسليم",
  };

  return {
    statusBadge: badges[normalized],
    steps,
    // الخريطة ظاهرة في جميع المراحل
    mapVisible: true,
  };
}

export function useOrderTracking(options = {}) {
  // دعم الاستدعاء بالشكل القديم useOrderTracking(orderNumber)
  const {
    orderNumber = "",
    initialStatusBadge = "بانتظار البدء",
    initialSteps = DEFAULT_TRACKING_STEPS,
    initialLastUpdateText = "بانتظار تحديث موقع الشاحنة",
    initialRouteCoords = DEFAULT_TRACKING_ROUTE_COORDS,
  } = typeof options === "string" ? { orderNumber: options } : options;

  const [trackingRecord, setTrackingRecord] = useState(null);

  const [routeCoords, setRouteCoords] = useState(
    initialRouteCoords?.length
      ? initialRouteCoords
      : DEFAULT_TRACKING_ROUTE_COORDS,
  );

  const [truckLocation, setTruckLocation] = useState(null);
  const [statusBadge, setStatusBadge] = useState(initialStatusBadge);
  const [steps, setSteps] = useState(initialSteps);
  const [lastUpdateText, setLastUpdateText] = useState(initialLastUpdateText);

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  // الخريطة تظهر حتى قبل انطلاق الشاحنة
  const [mapVisible, setMapVisible] = useState(true);
  const [isLive, setIsLive] = useState(false);

  const socketRef = useRef(null);
  const mountedRef = useRef(false);

  const applyTrackingData = useCallback((data) => {
    if (!data) return;

    setTrackingRecord((previous) => ({
      ...(previous || {}),
      ...data,
    }));

    const coordinates = getTrackingCoordinates(data);

    if (coordinates.routeCoords) {
      setRouteCoords(coordinates.routeCoords);
    }

    if (coordinates.truckLocation) {
      setTruckLocation(coordinates.truckLocation);
    }

    const mapped = mapStageToTracking(data.executionStage);

    if (mapped) {
      setStatusBadge(mapped.statusBadge);
      setSteps(mapped.steps);
      setMapVisible(true);
    }

    const updatedAt =
      data.moverLocation?.updatedAt || data.moverLocationUpdatedAt;

    if (updatedAt) {
      setLastUpdateText(
        `آخر تحديث: ${new Date(updatedAt).toLocaleTimeString("ar", {
          hour: "2-digit",
          minute: "2-digit",
        })}`,
      );
    }
  }, []);

  const refreshTracking = useCallback(async () => {
    if (!orderNumber) return;

    setIsLoading(true);
    setError("");

    try {
      const data = await trackOrderByNumber(orderNumber);

      if (mountedRef.current) {
        applyTrackingData(data);
      }

      return data;
    } catch (err) {
      if (mountedRef.current) {
        setError(
          err?.response?.data?.message ||
            err?.message ||
            "تعذر جلب بيانات التتبع",
        );
      }
    } finally {
      if (mountedRef.current) {
        setIsLoading(false);
      }
    }
  }, [orderNumber, applyTrackingData]);

  useEffect(() => {
    mountedRef.current = true;

    if (!orderNumber) {
      return () => {
        mountedRef.current = false;
      };
    }

    let socket = null;
    let pollTimer = null;
    let reconnectTimer = null;
    let cancelled = false;
    let refreshingToken = false;

    const stopPolling = () => {
      if (pollTimer) {
        clearInterval(pollTimer);
        pollTimer = null;
      }
    };

    const startPolling = () => {
      if (pollTimer || cancelled) return;

      pollTimer = setInterval(() => {
        refreshTracking();
      }, 5000);
    };

    const closeSocket = () => {
      if (socket) {
        socket.removeAllListeners();
        socket.disconnect();
        socket = null;
      }

      socketRef.current = null;
    };

    const connectSocket = async () => {
      if (cancelled) return;

      try {
        let { accessToken, refreshToken } = getStoredTokens();

        if (!accessToken && refreshToken) {
          accessToken = await refreshAccessToken();
        }

        if (cancelled) return;

        if (!accessToken) {
          startPolling();
          return;
        }

        closeSocket();

        socket = io(
          "https://kangobox-backend-production.up.railway.app/tracking",
          {
            auth: {
              token: accessToken,
            },
            transports: ["websocket", "polling"],
            reconnection: true,
            reconnectionAttempts: 5,
            reconnectionDelay: 2000,
          },
        );

        socketRef.current = socket;

        socket.on("connect", async () => {
          if (cancelled) return;

          try {
            const ack = await socket.emitWithAck("subscribe", {
              orderNumber,
            });

            if (cancelled) return;

            const result = ack?.data ?? ack;

            const subscribeSuccess =
              result?.ok === true || ack?.success === true;

            if (!subscribeSuccess) {
              setIsLive(false);
              setError(
                ack?.message ||
                  result?.message ||
                  "تعذر الاشتراك في تتبع الطلب",
              );
              startPolling();
              return;
            }

            setIsLive(true);
            setError("");
            stopPolling();

            const trackingData =
              result?.tracking ||
              result?.data?.tracking ||
              (result?.executionStage ? result : null);

            if (trackingData) {
              applyTrackingData(trackingData);
            }
          } catch {
            if (!cancelled) {
              setIsLive(false);
              startPolling();
            }
          }
        });

        socket.on("location", (payload) => {
          if (cancelled || payload?.orderNumber !== orderNumber) {
            return;
          }

          const location = toValidLatLng(payload.moverLocation);

          setTrackingRecord((previous) => ({
            ...(previous || {}),
            executionStage: payload.executionStage,
            moverLocation: payload.moverLocation,
          }));

          if (location) {
            setTruckLocation(location);
            setMapVisible(true);
          }

          const updatedAt = payload.moverLocation?.updatedAt;

          if (updatedAt) {
            setLastUpdateText(
              `آخر تحديث: ${new Date(updatedAt).toLocaleTimeString("ar", {
                hour: "2-digit",
                minute: "2-digit",
              })}`,
            );
          }

          const mapped = mapStageToTracking(payload.executionStage);

          if (mapped) {
            setStatusBadge(mapped.statusBadge);
            setSteps(mapped.steps);
            setMapVisible(true);
          }

          setIsLive(true);
        });

        socket.on("stage", (payload) => {
          if (cancelled || payload?.orderNumber !== orderNumber) {
            return;
          }

          const mapped = mapStageToTracking(payload.executionStage);

          if (!mapped) return;

          setStatusBadge(mapped.statusBadge);
          setSteps(mapped.steps);
          setMapVisible(true);

          setTrackingRecord((previous) => ({
            ...(previous || {}),
            executionStage: payload.executionStage,
          }));
        });

        socket.on("disconnect", () => {
          if (cancelled) return;

          setIsLive(false);
          startPolling();
        });

        socket.on("connect_error", async (err) => {
          if (cancelled) return;

          setIsLive(false);
          startPolling();

          const message = String(err?.message || "").toLowerCase();

          if (message.includes("unauthorized") && !refreshingToken) {
            refreshingToken = true;

            try {
              await refreshAccessToken();

              if (cancelled) return;

              closeSocket();

              reconnectTimer = setTimeout(() => {
                if (!cancelled) {
                  refreshingToken = false;
                  connectSocket();
                }
              }, 500);
            } catch {
              setError("انتهت جلسة الدخول، يرجى تسجيل الدخول مجدداً");
              refreshingToken = false;
            }
          }
        });
      } catch {
        if (!cancelled) {
          startPolling();
        }
      }
    };

    refreshTracking();
    connectSocket();

    return () => {
      cancelled = true;
      mountedRef.current = false;

      stopPolling();

      if (reconnectTimer) {
        clearTimeout(reconnectTimer);
      }

      if (socket) {
        socket.emit("unsubscribe", { orderNumber });
      }

      closeSocket();
    };
  }, [orderNumber, refreshTracking, applyTrackingData]);

  return {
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
  };
}
