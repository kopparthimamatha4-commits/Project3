import React, { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, Circle, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import 'leaflet-routing-machine';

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
    `<svg viewBox="0 0 24 24" fill="none" class="w-full h-full drop-shadow-xl">
      <path d="M12 2C7.58 2 4 5.58 4 10C4 15.5 12 22 12 22C12 22 20 15.5 20 10C20 5.58 16.42 2 12 2Z" fill="#10B981" stroke="white" stroke-width="1.5"/>
      <circle cx="12" cy="10" r="3.5" fill="white"/>
    </svg>`,
    [48, 48],
    [24, 48]
);

const dropoffIcon = createIcon(
    `<svg viewBox="0 0 24 24" fill="none" class="w-full h-full drop-shadow-xl">
      <path d="M12 2C7.58 2 4 5.58 4 10C4 15.5 12 22 12 22C12 22 20 15.5 20 10C20 5.58 16.42 2 12 2Z" fill="#EF4444" stroke="white" stroke-width="1.5"/>
      <rect x="9" y="7" width="6" height="6" fill="white" rx="1"/>
    </svg>`,
    [48, 48],
    [24, 48]
);

const createDriverProfileIcon = () => {
    // Uses a placeholder or default driver image if no dynamic one is passed
    // In a real app, you'd generate this L.DivIcon with the specific driver's image URL
    return new L.DivIcon({
        html: `
            <div class="relative w-12 h-12">
                <div class="absolute inset-0 bg-white rounded-full p-0.5 shadow-lg border-2 border-slate-900">
                    <img src="/rider-app-assets/standard-driver.png" class="w-full h-full rounded-full object-cover" alt="Driver" />
                </div>
                <div class="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-4 bg-slate-900 rotate-45 transform origin-center -z-10"></div>
            </div>
        `,
        className: 'bg-transparent',
        iconSize: [48, 48],
        iconAnchor: [24, 52],
        popupAnchor: [0, -52]
    });
};

const driverIcon = createIcon(
    `<svg viewBox="0 0 24 24" fill="#64748B" stroke="white" stroke-width="1.5" class="w-full h-full filter drop-shadow-md opacity-70">
       <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z"/>
    </svg>`,
    [24, 24],
    [12, 12]
);

// --- Components ---

// Component to handle map resizing when container visibility changes
const MapResizer: React.FC = () => {
    const map = useMap();
    useEffect(() => {
        const resizeObserver = new ResizeObserver(() => {
            map.invalidateSize();
        });

        // Observe the map container
        const container = map.getContainer();
        if (container) {
            resizeObserver.observe(container);
        }

        // Also invalidate immediately on mount/update just in case
        map.invalidateSize();

        return () => {
            resizeObserver.disconnect();
        };
    }, [map]);
    return null;
};

const MapUpdater: React.FC<{ center: [number, number], zoom: number }> = ({ center, zoom }) => {
    const map = useMap();
    useEffect(() => {
        // Robust check for valid coordinates
        const isValid = (n: any) => typeof n === 'number' && Number.isFinite(n);

        if (!center || !Array.isArray(center) || center.length < 2) return;

        const [lat, lng] = center;

        if (!isValid(lat) || !isValid(lng) || !isValid(zoom)) {
            return;
        }

        // Check if map has size to prevent "Invalid LatLng" error during flyTo on hidden map
        const size = map.getSize();
        if (size.x === 0 || size.y === 0) {
            map.invalidateSize();
            // If still 0, skip flyTo
            if (map.getSize().x === 0) return;
        }

        try {
            map.flyTo([lat, lng], zoom, { duration: 1.5, easeLinearity: 0.25 });
        } catch (error) {
            console.error("MapUpdater Error:", error);
        }
    }, [center, zoom, map]);

    return null;
};

// Routing Machine Component
const RoutingMachine: React.FC<{
    start: { lat: number; lng: number };
    end: { lat: number; lng: number };
    color: string;
}> = ({ start, end, color }) => {
    const map = useMap();
    const routingControlRef = useRef<any>(null);

    // 1. Initialize Control (Run once)
    useEffect(() => {
        if (!map) return;

        // @ts-ignore
        const control = L.Routing.control({
            // Initialize with empty waypoints or current ones to start
            waypoints: [
                L.latLng(start.lat, start.lng),
                L.latLng(end.lat, end.lng)
            ],
            // @ts-ignore
            router: L.Routing.osrmv1({
                serviceUrl: 'https://router.project-osrm.org/route/v1',
                profile: 'driving',
                routingOptions: {
                    alternatives: false,
                    steps: false
                }
            }),
            lineOptions: {
                styles: [{ color, opacity: 0.8, weight: 6, className: 'animate-in fade-in duration-1000' }],
                extendToWaypoints: true,
                missingRouteTolerance: 0
            },
            show: false,
            addWaypoints: false,
            routeWhileDragging: false,
            fitSelectedRoutes: false,
            showAlternatives: false,
            // @ts-ignore
            createMarker: () => null
        });

        // Monkey-patch _clearLines to prevent excessive error when map is destroyed
        // @ts-ignore
        const originalClearLines = control._clearLines;
        // @ts-ignore
        control._clearLines = function () {
            // @ts-ignore
            if (!this._map) return;
            // @ts-ignore
            originalClearLines.call(this);
        };

        control.addTo(map);

        const container = control.getContainer();
        if (container) {
            container.style.display = 'none';
        }

        routingControlRef.current = control;

        // Cleanup
        return () => {
            if (map && routingControlRef.current) {
                try {
                    map.removeControl(routingControlRef.current);
                } catch (e) {
                    console.warn('L.Routing.control cleanup error:', e);
                }
                routingControlRef.current = null;
            }
        };
        // We generally only want to create this once. 
        // If color changes, we might need to recreate, but currently color is static.
    }, [map]); // Removed start, end, color from dependency to prevent re-creation

    // 2. Update Waypoints (Run when start/end changes)
    useEffect(() => {
        if (!routingControlRef.current || !start || !end) return;

        const isValid = (n: any) => typeof n === 'number' && Number.isFinite(n);
        if (!isValid(start.lat) || !isValid(start.lng) || !isValid(end.lat) || !isValid(end.lng)) return;

        try {
            routingControlRef.current.setWaypoints([
                L.latLng(start.lat, start.lng),
                L.latLng(end.lat, end.lng)
            ]);
        } catch (e) {
            console.error("Error updating waypoints:", e);
        }

    }, [start, end]);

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
    routeStatus?: 'idle' | 'searching' | 'driver_found' | 'assigned' | 'arriving' | 'arrived' | 'in_progress' | 'completed' | 'history';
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
        return '#1A3A86'; // Always Deep Dark Blue for active routes
    };

    // Determine Route Endpoints
    let routeStart = null;
    let routeEnd = null;

    if (routeStatus === 'driver_found' || routeStatus === 'assigned' || routeStatus === 'arriving') {
        // Driver to Pickup (Screen 3)
        // Ensure we show route immediately when driver is found
        if (driverLocation && pickup) {
            routeStart = driverLocation;
            routeEnd = pickup;
        }
    } else if (routeStatus === 'in_progress') {
        // Pickup (or Driver curr loc) to Dropoff (Screen 5)
        // For smoother visual, we route from DriverLoc to Dropoff, as Driver is moving
        if (driverLocation && dropoff) {
            routeStart = driverLocation;
            routeEnd = dropoff;
        } else if (pickup && dropoff) {
            routeStart = pickup;
            routeEnd = dropoff;
        }
    } else if (routeStatus === 'history' && pickup && dropoff) {
        // Static route from Pickup to Dropoff for history/preview
        routeStart = pickup;
        routeEnd = dropoff;
    } else if (routeStatus !== 'idle' && routeStatus !== 'searching' && routeStatus !== 'completed' && pickup && dropoff) {
        // This catch-all usually isn't needed if states are strict, but good for preview.
        // Screen 4 (Arrived) - keep exhibiting Driver->Pickup or just Pickup pin?
        // Usually when arrived, no route line is needed, just the pins.
        // But if we want to show route to dropoff *ready* to go:
        // routeStart = pickup; routeEnd = dropoff;
    }

    return (
        <MapContainer
            center={center}
            zoom={zoom}
            style={{ height: '100%', width: '100%', background: '#111827' }}
            zoomControl={false}
            className="z-0"
        >
            <MapResizer />

            {/* Google Maps Tiles */}
            <TileLayer
                attribution='&copy; Google Maps'
                url="https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}"
            />

            {/* Only auto-update map center when idle or searching */}
            {(routeStatus === 'idle' || routeStatus === 'searching') && (
                <MapUpdater center={center} zoom={zoom} />
            )}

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

            {/* Dynamic Routing (Driver -> Pickup OR Pickup -> Dropoff) */}
            {routeStart && routeEnd && (
                <RoutingMachine
                    start={routeStart}
                    end={routeEnd}
                    color={getRouteColor()}
                />
            )}

            {/* Markers */}
            {pickup && (
                <Marker position={[pickup.lat, pickup.lng]} icon={pickupIcon}>
                    <Popup className="font-sans font-bold text-slate-700">Pickup: {pickup.name || 'Here'}</Popup>
                </Marker>
            )}

            {/* Show Dropoff marker only if we have one (bookings) */}
            {dropoff && (
                <Marker position={[dropoff.lat, dropoff.lng]} icon={dropoffIcon}>
                    <Popup className="font-sans font-bold text-slate-700">Dropoff: {dropoff.name || 'Destination'}</Popup>
                </Marker>
            )}

            {/* Active Driver Marker (with rotation/profile) */}
            {driverLocation && (
                <Marker position={[driverLocation.lat, driverLocation.lng]} icon={createDriverProfileIcon()} zIndexOffset={1000}>
                    <Popup className="font-sans font-bold text-slate-700">Your Driver</Popup>
                </Marker>
            )}

        </MapContainer>
    );
};

export default InteractiveMap;
