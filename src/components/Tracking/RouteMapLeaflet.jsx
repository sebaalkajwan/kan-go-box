import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

export default function RouteMapLeaflet({
  routeCoords = [
    [36.2021, 37.1343], // حلب
    [35.95, 36.95],
    [35.54, 36.78],
    [34.7324, 36.7135], // حمص
    [34.2, 36.5],
    [33.5138, 36.2765], // دمشق
  ],
  truckIndex = 2,
  originLabel = 'حلب',
  destinationLabel = 'دمشق',
  truckLabel = 'الشاحنة في المسار',
}) {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const layerGroupRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || mapRef.current) return;

    const initialCenter =
      Array.isArray(routeCoords) && routeCoords.length > 0
        ? routeCoords[Math.min(truckIndex, routeCoords.length - 1)]
        : [36.2021, 37.1343];

    const map = L.map(el, {
      center: initialCenter,
      zoom: 8,
      zoomControl: true,
      scrollWheelZoom: false,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 18,
    }).addTo(map);

    const layerGroup = L.layerGroup().addTo(map);
    mapRef.current = map;
    layerGroupRef.current = layerGroup;

    const timerId = setTimeout(() => {
      map.invalidateSize();
    }, 100);

    const resizeObserver = new ResizeObserver(() => {
      map.invalidateSize();
    });
    resizeObserver.observe(el);

    return () => {
      clearTimeout(timerId);
      resizeObserver.disconnect();
      map.remove();
      mapRef.current = null;
      layerGroupRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    const layerGroup = layerGroupRef.current;
    if (!map || !layerGroup || !Array.isArray(routeCoords) || routeCoords.length === 0) {
      return;
    }

    layerGroup.clearLayers();

    const safeIndex = Math.max(0, Math.min(truckIndex, routeCoords.length - 1));
    const completedCoords = routeCoords.slice(0, safeIndex + 1);
    const remainingCoords = routeCoords.slice(safeIndex);

    if (remainingCoords.length > 1) {
      L.polyline(remainingCoords, {
        color: '#0F2042',
        weight: 4,
        opacity: 0.45,
        dashArray: '8 8',
      }).addTo(layerGroup);
    }

    if (completedCoords.length > 1) {
      L.polyline(completedCoords, {
        color: '#F59E0B',
        weight: 5,
        opacity: 0.95,
      }).addTo(layerGroup);
    }

    const originCoord = routeCoords[0];
    const originIcon = L.divIcon({
      className: 'kgb-leaflet-pin',
      html: `<div style="width:14px;height:14px;border-radius:9999px;background:#0F2042;border:3px solid #FFFFFF;box-shadow:0 2px 6px rgba(15,32,66,0.35);"></div>`,
      iconSize: [14, 14],
      iconAnchor: [7, 7],
    });
    L.marker(originCoord, { icon: originIcon })
      .bindPopup(`نقطة الانطلاق: ${originLabel}`)
      .addTo(layerGroup);

    if (routeCoords.length > 1) {
      const destCoord = routeCoords[routeCoords.length - 1];
      const destIcon = L.divIcon({
        className: 'kgb-leaflet-pin',
        html: `<div style="width:14px;height:14px;border-radius:9999px;background:#16A34A;border:3px solid #FFFFFF;box-shadow:0 2px 6px rgba(22,163,74,0.35);"></div>`,
        iconSize: [14, 14],
        iconAnchor: [7, 7],
      });
      L.marker(destCoord, { icon: destIcon })
        .bindPopup(`وجهة التسليم: ${destinationLabel}`)
        .addTo(layerGroup);
    }

    const truckCoord = routeCoords[safeIndex];
    const truckIcon = L.divIcon({
      className: 'kgb-leaflet-truck',
      html: `<div style="width:32px;height:32px;border-radius:9999px;background:#F59E0B;border:3px solid #FFFFFF;color:#0F2042;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:13px;box-shadow:0 4px 12px rgba(245,158,11,0.45);">▲</div>`,
      iconSize: [32, 32],
      iconAnchor: [16, 16],
    });
    L.marker(truckCoord, { icon: truckIcon, zIndexOffset: 500 })
      .bindPopup(truckLabel)
      .addTo(layerGroup);

    const bounds = L.latLngBounds(routeCoords);
    map.fitBounds(bounds, { padding: [28, 28] });
    map.invalidateSize();
  }, [routeCoords, truckIndex, originLabel, destinationLabel, truckLabel]);

  return (
    <div
      ref={containerRef}
      aria-label="خريطة توضيحية لمسار الشاحنة"
      style={{ minHeight: '280px' }}
      className="w-full h-full z-0"
    />
  );
}