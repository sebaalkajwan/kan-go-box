import { useEffect, useRef, useState } from "react";
import { MapPin, Navigation } from "lucide-react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const DEFAULT_CENTER = [36.2021, 37.1343];

export default function LocationPicker({
  pickupLatitude,
  pickupLongitude,
  dropoffLatitude,
  dropoffLongitude,
  onLocationChange,
  disabled = false,
}) {
  const mapContainerRef = useRef(null);
  const mapRef = useRef(null);
  const markersRef = useRef({});
  const routeRef = useRef(null);
  const activeFieldRef = useRef("pickup");
  const onLocationChangeRef = useRef(onLocationChange);

  const [activeField, setActiveField] = useState("pickup");

  useEffect(() => {
    onLocationChangeRef.current = onLocationChange;
  }, [onLocationChange]);

  const locations = {
    pickup:
      Number.isFinite(Number(pickupLatitude)) &&
      Number.isFinite(Number(pickupLongitude)) &&
      pickupLatitude !== null &&
      pickupLongitude !== null
        ? [Number(pickupLatitude), Number(pickupLongitude)]
        : null,

    dropoff:
      Number.isFinite(Number(dropoffLatitude)) &&
      Number.isFinite(Number(dropoffLongitude)) &&
      dropoffLatitude !== null &&
      dropoffLongitude !== null
        ? [Number(dropoffLatitude), Number(dropoffLongitude)]
        : null,
  };

  const selectField = (field) => {
    activeFieldRef.current = field;
    setActiveField(field);
  };

  useEffect(() => {
    const container = mapContainerRef.current;
    if (!container || mapRef.current) return;

    const map = L.map(container, {
      center: DEFAULT_CENTER,
      zoom: 11,
      zoomControl: true,
      scrollWheelZoom: false,
    });

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors",
      maxZoom: 19,
    }).addTo(map);

    map.on("click", (event) => {
      const field = activeFieldRef.current;

      onLocationChangeRef.current?.(field, {
        latitude: Number(event.latlng.lat.toFixed(6)),
        longitude: Number(event.latlng.lng.toFixed(6)),
      });
    });

    mapRef.current = map;

    const timer = setTimeout(() => map.invalidateSize(), 150);

    const observer = new ResizeObserver(() => map.invalidateSize());
    observer.observe(container);

    return () => {
      clearTimeout(timer);
      observer.disconnect();
      map.remove();
      mapRef.current = null;
      markersRef.current = {};
      routeRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    Object.values(markersRef.current).forEach((marker) => {
      map.removeLayer(marker);
    });
    markersRef.current = {};

    if (routeRef.current) {
      map.removeLayer(routeRef.current);
      routeRef.current = null;
    }

    const markerSettings = {
      pickup: {
        color: "#0017B2",
        label: "موقع الاستلام",
      },
      dropoff: {
        color: "#16A34A",
        label: "موقع التسليم",
      },
    };

    Object.entries(locations).forEach(([field, coords]) => {
      if (!coords) return;

      const settings = markerSettings[field];

      const icon = L.divIcon({
        className: "location-picker-marker",
        html: `
          <div style="
            width: 24px;
            height: 24px;
            background: ${settings.color};
            border: 4px solid white;
            border-radius: 50%;
            box-shadow: 0 2px 8px rgba(0,0,0,.3);
          "></div>
        `,
        iconSize: [24, 24],
        iconAnchor: [12, 12],
      });

      const marker = L.marker(coords, {
        icon,
        draggable: !disabled,
      })
        .bindPopup(settings.label)
        .addTo(map);

      marker.on("dragend", (event) => {
        const position = event.target.getLatLng();

        onLocationChangeRef.current?.(field, {
          latitude: Number(position.lat.toFixed(6)),
          longitude: Number(position.lng.toFixed(6)),
        });
      });

      markersRef.current[field] = marker;
    });

    if (locations.pickup && locations.dropoff) {
      routeRef.current = L.polyline([locations.pickup, locations.dropoff], {
        color: "#F59E0B",
        weight: 4,
        dashArray: "8 8",
      }).addTo(map);
    }

    const validLocations = Object.values(locations).filter(Boolean);

    if (validLocations.length === 2) {
      map.fitBounds(L.latLngBounds(validLocations), {
        padding: [45, 45],
        maxZoom: 15,
      });
    } else if (validLocations.length === 1) {
      map.setView(validLocations[0], 14);
    }
  }, [
    pickupLatitude,
    pickupLongitude,
    dropoffLatitude,
    dropoffLongitude,
    disabled,
  ]);

  return (
    <section className="mt-7 rounded-2xl border border-[#E5EAF2] bg-white p-4 sm:p-5">
      <div className="mb-4">
        <h2 className="flex items-center gap-2 text-base font-bold text-[#0F2042]">
          <MapPin size={19} />
          تحديد مواقع النقل على الخريطة
        </h2>
        <p className="mt-2 text-xs leading-6 text-gray-500">
          اختاري موقع الاستلام وموقع التسليم بالنقر على الخريطة. يمكنك تحريك
          العلامة لتعديل الموقع بدقة.
        </p>
      </div>

      <div className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <button
          type="button"
          disabled={disabled}
          onClick={() => selectField("pickup")}
          className={`rounded-xl border p-3 text-right transition ${
            activeField === "pickup"
              ? "border-[#0017B2] bg-blue-50"
              : "border-gray-200 bg-white"
          }`}
        >
          <span className="flex items-center gap-2 text-sm font-bold text-[#0017B2]">
            <MapPin size={17} />
            موقع الاستلام
          </span>
          <span className="mt-1 block text-xs text-gray-500">
            {locations.pickup ? "تم تحديد الموقع" : "انقري على الخريطة لتحديده"}
          </span>
        </button>

        <button
          type="button"
          disabled={disabled}
          onClick={() => selectField("dropoff")}
          className={`rounded-xl border p-3 text-right transition ${
            activeField === "dropoff"
              ? "border-[#16A34A] bg-green-50"
              : "border-gray-200 bg-white"
          }`}
        >
          <span className="flex items-center gap-2 text-sm font-bold text-green-700">
            <Navigation size={17} />
            موقع التسليم
          </span>
          <span className="mt-1 block text-xs text-gray-500">
            {locations.dropoff
              ? "تم تحديد الموقع"
              : "انقري على الخريطة لتحديده"}
          </span>
        </button>
      </div>

      <div
        ref={mapContainerRef}
        className="z-0 w-full overflow-hidden rounded-xl border border-gray-200"
        style={{ height: "360px" }}
      />

      <div className="mt-4 grid grid-cols-1 gap-2 text-xs sm:grid-cols-2">
        <p className="rounded-lg bg-gray-50 p-3 text-gray-600" dir="ltr">
          Pickup:{" "}
          {locations.pickup ? locations.pickup.join(", ") : "Not selected"}
        </p>

        <p className="rounded-lg bg-gray-50 p-3 text-gray-600" dir="ltr">
          Dropoff:{" "}
          {locations.dropoff ? locations.dropoff.join(", ") : "Not selected"}
        </p>
      </div>

      <p className="mt-3 text-xs text-gray-500">
        {activeField === "pickup"
          ? "انقري على الخريطة لتحديد موقع الاستلام."
          : "انقري على الخريطة لتحديد موقع التسليم."}
      </p>
    </section>
  );
}
