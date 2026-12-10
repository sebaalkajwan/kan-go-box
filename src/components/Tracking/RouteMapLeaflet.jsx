import { useEffect, useMemo } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Polyline,
  Popup,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// تحويل الإحداثيات إلى صيغة Leaflet: [latitude, longitude]
function normalizeCoordinates(value) {
  if (!value) return null;

  let latitude;
  let longitude;

  if (Array.isArray(value)) {
    [latitude, longitude] = value;
  } else {
    latitude = value.latitude ?? value.lat ?? value.pickupLatitude;

    longitude =
      value.longitude ?? value.lng ?? value.lon ?? value.pickupLongitude;
  }

  latitude = Number(latitude);
  longitude = Number(longitude);

  if (
    !Number.isFinite(latitude) ||
    !Number.isFinite(longitude) ||
    latitude < -90 ||
    latitude > 90 ||
    longitude < -180 ||
    longitude > 180
  ) {
    return null;
  }

  return [latitude, longitude];
}

// أيقونة الشاحنة
const truckIcon = L.divIcon({
  className: "kangobox-truck-marker",
  html: `
    <div style="
      width: 42px;
      height: 42px;
      background: #2563eb;
      border: 3px solid white;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 2px 8px rgba(0,0,0,0.3);
      font-size: 22px;
    ">
      🚚
    </div>
  `,
  iconSize: [42, 42],
  iconAnchor: [21, 21],
});

// أيقونة نقطة البداية
const startIcon = L.divIcon({
  className: "kangobox-start-marker",
  html: `
    <div style="
      width: 18px;
      height: 18px;
      background: #16a34a;
      border: 3px solid white;
      border-radius: 50%;
      box-shadow: 0 2px 6px rgba(0,0,0,0.3);
    "></div>
  `,
  iconSize: [18, 18],
  iconAnchor: [9, 9],
});

// أيقونة نقطة الوصول
const destinationIcon = L.divIcon({
  className: "kangobox-destination-marker",
  html: `
    <div style="
      width: 18px;
      height: 18px;
      background: #dc2626;
      border: 3px solid white;
      border-radius: 50%;
      box-shadow: 0 2px 6px rgba(0,0,0,0.3);
    "></div>
  `,
  iconSize: [18, 18],
  iconAnchor: [9, 9],
});

// ضبط عرض الخريطة عند تغير المسار أو موقع الشاحنة
function MapController({ routeCoords, truckLocation }) {
  const map = useMap();

  useEffect(() => {
    const points = [...routeCoords];

    if (truckLocation) {
      points.push(truckLocation);
    }

    if (points.length > 1) {
      map.fitBounds(points, {
        padding: [45, 45],
        maxZoom: 15,
      });
    } else if (points.length === 1) {
      map.setView(points[0], 14);
    }
  }, [map, routeCoords, truckLocation]);

  return null;
}

export default function RouteMapLeaflet({
  routeCoords = [],
  truckLocation = null,
  originLabel = "موقع الانطلاق",
  destinationLabel = "موقع الوصول",
}) {
  const validRoute = useMemo(() => {
    if (!Array.isArray(routeCoords)) return [];

    return routeCoords.map(normalizeCoordinates).filter(Boolean);
  }, [routeCoords]);

  const validTruckLocation = useMemo(
    () => normalizeCoordinates(truckLocation),
    [truckLocation],
  );

  const center = validTruckLocation || validRoute[0] || [33.5138, 36.2765];

  return (
    <div
      style={{
        width: "100%",
        height: "420px",
        minHeight: "320px",
        borderRadius: "16px",
        overflow: "hidden",
        position: "relative",
        zIndex: 0,
      }}
    >
      <MapContainer
        center={center}
        zoom={12}
        scrollWheelZoom={true}
        style={{
          width: "100%",
          height: "100%",
        }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <MapController
          routeCoords={validRoute}
          truckLocation={validTruckLocation}
        />

        {/* خط المسار */}
        {validRoute.length > 1 && (
          <Polyline
            positions={validRoute}
            pathOptions={{
              color: "#2563eb",
              weight: 5,
              opacity: 0.8,
            }}
          />
        )}

        {/* نقطة الانطلاق */}
        {validRoute.length > 0 && (
          <Marker position={validRoute[0]} icon={startIcon}>
            <Popup>{originLabel}</Popup>
          </Marker>
        )}

        {/* نقطة الوصول */}
        {validRoute.length > 1 && (
          <Marker
            position={validRoute[validRoute.length - 1]}
            icon={destinationIcon}
          >
            <Popup>{destinationLabel}</Popup>
          </Marker>
        )}

        {/* موقع الشاحنة الحقيقي */}
        {validTruckLocation && (
          <Marker position={validTruckLocation} icon={truckIcon}>
            <Popup>
              <strong>موقع موظف النقل الحالي</strong>
              <br />
              يتم تحديث الموقع عند وصول إحداثيات جديدة.
            </Popup>
          </Marker>
        )}
      </MapContainer>
    </div>
  );
}
