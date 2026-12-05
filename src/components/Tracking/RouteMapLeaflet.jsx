import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

export default function RouteMapLeaflet({
  routeCoords = [
    [36.1955, 37.1315], // الفرقان - حلب
    [36.2085, 37.1475], // الجميلية - حلب
  ],
  truckIndex = 0,
  originLabel = 'حلب - الفرقان',
  destinationLabel = 'حلب - الجميلية',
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
      zoom: 13,
      zoomControl: true,
      scrollWheelZoom: false,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 19,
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
      html: `<div style="display:flex;align-items:center;gap:6px;transform:translate(-6px,-6px);white-space:nowrap;">
        <span style="width:14px;height:14px;border-radius:9999px;background:#0017B2;border:3px solid #FFFFFF;box-shadow:0 2px 6px rgba(0,23,178,0.4);display:inline-block;flex-shrink:0;"></span>
        <span style="background:#0017B2;color:#FFFFFF;font-size:11px;font-weight:700;padding:2px 8px;border-radius:9999px;box-shadow:0 2px 6px rgba(0,0,0,0.15);">بداية: ${originLabel}</span>
      </div>`,
      iconSize: [14, 14],
      iconAnchor: [7, 7],
    });
    L.marker(originCoord, { icon: originIcon })
      .bindPopup(`نقطة بداية الطلب: ${originLabel}`)
      .addTo(layerGroup);

    const destCoord = routeCoords[routeCoords.length - 1];
    const isSamePoint =
      originCoord[0] === destCoord[0] && originCoord[1] === destCoord[1];

    if (routeCoords.length > 1 && !isSamePoint) {
      const destIcon = L.divIcon({
        className: 'kgb-leaflet-pin',
        html: `<div style="display:flex;align-items:center;gap:6px;transform:translate(-6px,-6px);white-space:nowrap;">
          <span style="width:14px;height:14px;border-radius:9999px;background:#16A34A;border:3px solid #FFFFFF;box-shadow:0 2px 6px rgba(22,163,74,0.4);display:inline-block;flex-shrink:0;"></span>
          <span style="background:#15803D;color:#FFFFFF;font-size:11px;font-weight:700;padding:2px 8px;border-radius:9999px;box-shadow:0 2px 6px rgba(0,0,0,0.15);">نهاية: ${destinationLabel}</span>
        </div>`,
        iconSize: [14, 14],
        iconAnchor: [7, 7],
      });
      L.marker(destCoord, { icon: destIcon })
        .bindPopup(`نقطة نهاية الطلب: ${destinationLabel}`)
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
      .bindPopup(`${truckLabel} (${originLabel} ← ${destinationLabel})`)
      .addTo(layerGroup);

    if (routeCoords.length > 1 && !isSamePoint) {
      const bounds = L.latLngBounds(routeCoords);
      map.fitBounds(bounds, { padding: [44, 44], maxZoom: 15 });
    } else {
      map.setView(originCoord, 14);
    }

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