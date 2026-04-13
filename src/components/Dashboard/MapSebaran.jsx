import React from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Fix for default marker icons in react-leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

export default function MapSebaran({ cities }) {
  const cityCoordinates = {
    Jakarta: [-6.2088, 106.8456],
    Surabaya: [-7.2575, 112.7521],
    Bandung: [-6.9175, 107.6191],
    Semarang: [-6.9667, 110.4167],
    Medan: [3.5952, 98.6722],
    Makassar: [-5.1477, 119.4327],
  };

  // Default center to Indonesia
  const center = [-2.5489, 118.0149];

  // Check if we're in browser environment (for Leaflet)
  const [isMounted, setIsMounted] = React.useState(false);

  React.useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return (
      <div className="card">
        <h3 className="font-semibold text-gray-800 mb-4">
          🗺️ Peta Sebaran Kasus
        </h3>
        <div className="h-80 bg-gray-100 rounded-lg flex items-center justify-center">
          <p className="text-gray-400">Loading map...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <h3 className="font-semibold text-gray-800 mb-4">
        🗺️ Peta Sebaran Kasus
      </h3>
      <div className="h-80 rounded-lg overflow-hidden">
        <MapContainer
          key="map-container"
          center={center}
          zoom={5}
          style={{ height: "100%", width: "100%" }}
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          />
          {cities.map((city) => {
            const coords = cityCoordinates[city.name];
            if (coords) {
              return (
                <Marker key={city.id} position={coords}>
                  <Popup>
                    <div className="text-center">
                      <p className="font-semibold">{city.name}</p>
                      <p className="text-sm">Kasus: {city.cases}</p>
                      <p className="text-sm">Skor: {city.score}</p>
                      <p
                        className={`text-xs font-medium ${
                          city.status === "danger"
                            ? "text-red-500"
                            : city.status === "warning"
                              ? "text-yellow-500"
                              : "text-green-500"
                        }`}
                      >
                        Level: {city.level}
                      </p>
                    </div>
                  </Popup>
                </Marker>
              );
            }
            return null;
          })}
        </MapContainer>
      </div>
      <div className="flex justify-center gap-4 mt-3 text-xs">
        <span className="flex items-center gap-1">
          🔴 <span>Darurat (Skor &lt;60)</span>
        </span>
        <span className="flex items-center gap-1">
          🟡 <span>Perhatian (60-79)</span>
        </span>
        <span className="flex items-center gap-1">
          🟢 <span>Aman (≥80)</span>
        </span>
      </div>
    </div>
  );
}
