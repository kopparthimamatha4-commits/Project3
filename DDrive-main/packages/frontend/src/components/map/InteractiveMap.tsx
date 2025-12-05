import React, { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, Circle, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// --- Custom D-Drive Icons (SVG) ---

const createIcon = (svg: string, size: [number, number], anchor: [number, number]) => {
    return new L.DivIcon({
        html: `<div class="drop-shadow-lg transition-transform hover:scale-110">${svg}</div>`,
        className: 'bg-transparent',
        iconSize: size,
        iconAnchor: anchor,
        popupAnchor: [0, -anchor[1]]
    });
};

const pickupIcon = createIcon(
    `<svg viewBox="0 0 24 24" fill="#20B59A" stroke="white" stroke-width="2" class="w-full h-full">
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
      <circle cx="12" cy="9" r="2.5" fill="white"/>
    </svg>`,
    [40, 40],
    [20, 40]
);

const dropoffIcon = createIcon(
    `<svg viewBox="0 0 24 24" fill="#1A3A86" stroke="white" stroke-width="2" class="w-full h-full">
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
      <rect x="9.5" y="6.5" width="5" height="5" fill="white"/>
    </svg>`,
    [40, 40],
    [20, 40]
);

const driverIcon = createIcon(
    `<svg viewBox="0 0 24 24" fill="#1A3A86" stroke="white" stroke-width="1.5" class="w-full h-full filter drop-shadow-md">
       <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z"/>
    </svg>`,
    [32, 32],
    [16, 16]
);

// --- Components ---

const MapUpdater: React.FC<{ center: [number, number], zoom: number }> = ({ center, zoom }) => {
    const map = useMap();
    useEffect(() => {
        map.flyTo(center, zoom, { duration: 1.5, easeLinearity: 0.25 });
    }, [center, zoom, map]);
    return null;
};

interface InteractiveMapProps {
    center: [number, number];
    zoom: number;
    pickup?: { lat: number; lng: number; name?: string } | null;
    dropoff?: { lat: number; lng: number; name?: string } | null;
    driverLocation?: { lat: number; lng: number } | null;
    showSurge?: boolean;
    showTraffic?: boolean;
    routeStatus?: 'idle' | 'searching' | 'assigned' | 'arriving' | 'in_progress' | 'completed';
    nearbyDrivers?: { lat: number; lng: number }[];
    routePolyline?: [number, number][];
}

const InteractiveMap: React.FC<InteractiveMapProps> = ({
    center,
    zoom,
    pickup,
    dropoff,
    driverLocation,
    showSurge = false,
    showTraffic = false,
    routeStatus = 'idle',
    nearbyDrivers = [],
    routePolyline = []
}) => {
    // Simulated Surge Zones
    const surgeZones = [
        { lat: 17.4435, lng: 78.3772, radius: 1500, color: '#EF4444', intensity: 0.3 }, // Hitech City (Red)
        { lat: 17.4062, lng: 78.4691, radius: 1200, color: '#F59E0B', intensity: 0.3 }, // Birla Mandir (Orange)
    ];

    // Determine Route Color based on status
    const getRouteColor = () => {
        if (routeStatus === 'arriving') return '#20B59A'; // Teal for arriving
        if (routeStatus === 'in_progress') return '#1A3A86'; // Deep Blue for trip
        return '#94A3B8'; // Slate for idle/preview
    };

    return (
        <MapContainer
            center={center}
            zoom={zoom}
            style={{ height: '100%', width: '100%', background: '#F8FAFC' }}
            zoomControl={false}
            className="z-0"
        >
            {/* Minimalist Light Theme */}
            <TileLayer
                attribution='&copy; OpenStreetMap &copy; CARTO'
                url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
            />

            <MapUpdater center={center} zoom={zoom} />

            {/* Surge Zones */}
            {showSurge && surgeZones.map((zone, idx) => (
                <Circle
                    key={idx}
                    center={[zone.lat, zone.lng]}
                    radius={zone.radius}
                    pathOptions={{
                        fillColor: zone.color,
                        fillOpacity: zone.intensity,
                        color: 'transparent',
                    }}
                />
            ))}

            {/* Nearby Drivers (Ghost) */}
            {nearbyDrivers.map((driver, idx) => (
                <Marker
                    key={`nearby-${idx}`}
                    position={[driver.lat, driver.lng]}
                    icon={driverIcon}
                    opacity={0.6}
                />
            ))}

            {/* Route Polyline */}
            {(pickup && dropoff && routeStatus !== 'idle') && (
                <Polyline
                    positions={routePolyline.length > 0 ? routePolyline : [[pickup.lat, pickup.lng], [dropoff.lat, dropoff.lng]]}
                    pathOptions={{
                        color: getRouteColor(),
                        weight: 5,
                        opacity: 0.8,
                        lineCap: 'round',
                        lineJoin: 'round'
                    }}
                />
            )}

            {/* Driver Route (Assigned/Arriving) - Dashed line from driver to pickup */}
            {driverLocation && pickup && (routeStatus === 'assigned' || routeStatus === 'arriving') && (
                <Polyline
                    positions={[
                        [driverLocation.lat, driverLocation.lng],
                        [pickup.lat, pickup.lng]
                    ]}
                    pathOptions={{
                        color: '#20B59A', // Teal for driver approach
                        weight: 4,
                        opacity: 0.8,
                        dashArray: '10, 10'
                    }}
                />
            )}

            {/* Markers */}
            {pickup && (
                <Marker position={[pickup.lat, pickup.lng]} icon={pickupIcon}>
                    <Popup className="font-sans font-bold text-slate-700">Pickup: {pickup.name || 'Here'}</Popup>
                </Marker>
            )}

            {dropoff && (
                <Marker position={[dropoff.lat, dropoff.lng]} icon={dropoffIcon}>
                    <Popup className="font-sans font-bold text-slate-700">Dropoff: {dropoff.name || 'Destination'}</Popup>
                </Marker>
            )}

            {/* Active Driver Marker */}
            {driverLocation && (
                <Marker position={[driverLocation.lat, driverLocation.lng]} icon={driverIcon} zIndexOffset={1000}>
                    <Popup className="font-sans font-bold text-slate-700">Your Driver</Popup>
                </Marker>
            )}

        </MapContainer>
    );
};

export default InteractiveMap;
