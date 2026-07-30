"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import "leaflet/dist/leaflet.css";

const MapContainer = dynamic(() => import("react-leaflet").then((m) => m.MapContainer), { ssr: false });
const TileLayer = dynamic(() => import("react-leaflet").then((m) => m.TileLayer), { ssr: false });
const Marker = dynamic(() => import("react-leaflet").then((m) => m.Marker), { ssr: false });
const Popup = dynamic(() => import("react-leaflet").then((m) => m.Popup), { ssr: false });

// TODO: konfirmasi ulang nama kecamatan ke aparat desa/rekan KKN sebelum publish
const locations = [
  {
    name: "Posyandu Desa Mulyorejo",
    address: "Dusun Mulyorejo, Desa Limbung, Kec. Sungai Raya, Kab. Kubu Raya, Kalimantan Barat",
    lat: -0.1433131728504387,
    lng: 109.3933033931378,
  },
  {
    name: "Posyandu Desa Sidomulyo",
    address: "Dusun Sidomulyo, Desa Limbung, Kec. Sungai Raya, Kab. Kubu Raya, Kalimantan Barat",
    lat: -0.16562669983274103,
    lng: 109.38904177496458,
  },
];

// Hook untuk membuat custom pink marker icon (harus di-load client-side)
function usePinkIcon() {
  const [icon, setIcon] = useState(null);

  useEffect(() => {
    let mounted = true;
    import("leaflet").then((L) => {
      if (!mounted) return;
      setIcon(
        L.divIcon({
          className: "",
          html: `<div style="
            width:16px;height:16px;border-radius:9999px;
            background:#ec4899;border:2px solid #fff;
            box-shadow:0 1px 4px rgba(0,0,0,0.35);
          "></div>`,
          iconSize: [16, 16],
          iconAnchor: [8, 8],
          popupAnchor: [0, -8],
        })
      );
    });
    return () => {
      mounted = false;
    };
  }, []);

  return icon;
}

const MapCard = ({ location }) => {
  const pinkIcon = usePinkIcon();
  const [satellite, setSatellite] = useState(false);

  return (
    <div className="rounded-xl overflow-hidden border border-accent/40 shadow-sm bg-white">
      <div className="px-4 py-3 bg-primary-dark text-white flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold">{location.name}</p>
          <p className="text-xs text-white/70">{location.address}</p>
        </div>
        <button
          type="button"
          onClick={() => setSatellite((s) => !s)}
          className="shrink-0 text-xs bg-white/20 hover:bg-white/30 transition-colors px-2 py-1 rounded"
        >
          {satellite ? "Peta" : "Satelit"}
        </button>
      </div>
      <div className="w-full h-[300px]">
        <MapContainer
          center={[location.lat, location.lng]}
          zoom={15}
          scrollWheelZoom={false}
          style={{ width: "100%", height: "100%" }}
        >
          {satellite ? (
            <TileLayer
              attribution='Tiles &copy; Esri &mdash; Source: Esri, Maxar, Earthstar Geographics'
              url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
            />
          ) : (
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
          )}
          {pinkIcon && (
            <Marker position={[location.lat, location.lng]} icon={pinkIcon}>
              <Popup>
                <strong className="text-primary-dark">{location.name}</strong>
                <br />
                <span className="text-accent-dark text-sm">{location.address}</span>
              </Popup>
            </Marker>
          )}
        </MapContainer>
      </div>
    </div>
  );
};

const MapsHome = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      {locations.map((loc) => (
        <MapCard key={loc.name} location={loc} />
      ))}
    </div>
  );
};

export default MapsHome;