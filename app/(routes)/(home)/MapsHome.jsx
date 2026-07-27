"use client";

import dynamic from "next/dynamic";
import "leaflet/dist/leaflet.css";

const MapContainer = dynamic(() => import("react-leaflet").then((m) => m.MapContainer), { ssr: false });
const TileLayer = dynamic(() => import("react-leaflet").then((m) => m.TileLayer), { ssr: false });
const Marker = dynamic(() => import("react-leaflet").then((m) => m.Marker), { ssr: false });
const Popup = dynamic(() => import("react-leaflet").then((m) => m.Popup), { ssr: false });

// TODO: koordinat Posyandu Mulyorejo masih perkiraan.
// Cek titik pastinya di Google Maps lalu ganti lat/lng di bawah.
const locations = [
  {
    name: "Posyandu Desa Mulyorejo",
    address: "Mulyorejo, Kabupaten Mesuji, Lampung",
    lat: -3.912, // perkiraan, mohon disesuaikan
    lng: 105.421, // perkiraan, mohon disesuaikan
  },
  {
    name: "Posyandu Desa Sidomulyo",
    address: "Sidomulyo, Kec. Mesuji, Kabupaten Mesuji, Lampung",
    lat: -3.9015250000000004,
    lng: 105.4334327,
  },
];

const MapCard = ({ location }) => (
  <div className="rounded-xl overflow-hidden border border-black/5 shadow-sm">
    <div className="px-4 py-3 bg-primary-dark text-white">
      <p className="text-sm font-semibold">{location.name}</p>
      <p className="text-xs text-white/70">{location.address}</p>
    </div>
    <div className="w-full h-[300px]">
      <MapContainer
        center={[location.lat, location.lng]}
        zoom={15}
        scrollWheelZoom={false}
        style={{ width: "100%", height: "100%" }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={[location.lat, location.lng]}>
          <Popup>
            <strong>{location.name}</strong>
            <br />
            {location.address}
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  </div>
);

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