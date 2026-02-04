import React, { useEffect, useRef, useMemo } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, Circle, useMap, Tooltip } from 'react-leaflet';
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

// Helper to create blinking icon dynamically based on theme
const createBlinkingLocationIcon = (theme: 'driver' | 'rider') => {
    // Driver: Emerald (Green), Rider: Sky (Blue)
    const colorClasses = theme === 'driver'
        ? { dot: 'bg-emerald-500', ping: 'bg-emerald-600', fill: '#047857' }
        : { dot: 'bg-sky-500', ping: 'bg-sky-600', fill: '#0369a1' };

    return new L.DivIcon({
        html: `
            <div class="relative flex flex-col items-center justify-center w-8 h-8">
                 <span class="absolute inline-flex h-full w-full rounded-full ${colorClasses.ping} opacity-20 animate-ping"></span>
                 <div class="relative z-10 drop-shadow-md transition-transform hover:scale-110">
                    <svg viewBox="0 0 24 24" fill="${colorClasses.fill}" stroke="white" stroke-width="1.5" class="w-6 h-6">
                        <path d="M12 2C7.58 2 4 5.58 4 10C4 15.5 12 22 12 22C12 22 20 15.5 20 10C20 5.58 16.42 2 12 2Z" />
                        <circle cx="12" cy="10" r="3" fill="white"/>
                    </svg>
                 </div>
            </div>
        `,
        className: 'bg-transparent',
        iconSize: [32, 32],
        iconAnchor: [16, 32],
        popupAnchor: [0, -32]
    });
};

// Minimal Pickup Icon (Small Green Dot)
const minimalPickupIcon = createIcon(
    `<div class="w-3 h-3 bg-emerald-500 rounded-full border-2 border-white shadow-md"></div>`,
    [12, 12],
    [6, 6]
);

// Minimal Dropoff Icon (Small Red Square)
const minimalDropoffIcon = createIcon(
    `<div class="w-3 h-3 bg-red-500 rounded-sm border-2 border-white shadow-md"></div>`,
    [12, 12],
    [6, 6]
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

// Component to fit map to route bounds
const BoundsFitter: React.FC<{
    pickup?: { lat: number; lng: number } | null;
    dropoff?: { lat: number; lng: number } | null;
    routeStatus: string;
}> = ({ pickup, dropoff, routeStatus }) => {
    const map = useMap();
    useEffect(() => {
        if (!map || routeStatus !== 'history' || !pickup || !dropoff) return;

        const points: L.LatLngExpression[] = [
            [pickup.lat, pickup.lng],
            [dropoff.lat, dropoff.lng]
        ];

        try {
            const bounds = L.latLngBounds(points);
            map.fitBounds(bounds, {
                padding: [30, 30],
                maxZoom: 15,
                animate: true,
                duration: 1.25
            });
        } catch (e) {
            console.error("BoundsFitter Error:", e);
        }
    }, [map, pickup, dropoff, routeStatus]);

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
                styles: [
                    { color: '#ffffff', opacity: 0.4, weight: 6 }, // Outline/Glow
                    { color, opacity: 1, weight: 3.5, className: 'animate-in fade-in duration-700' } // Main Thin Line
                ],
                extendToWaypoints: true,
                missingRouteTolerance: 10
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
    }, [map]);

    // 2. Update Waypoints (Run when start/end changes)
    useEffect(() => {
        if (!routingControlRef.current || !start || !end) return;

        // Ensure map is still mounted and has a container
        if (!map || !map.getContainer()) return;

        const isValid = (n: any) => typeof n === 'number' && Number.isFinite(n);
        if (!isValid(start.lat) || !isValid(start.lng) || !isValid(end.lat) || !isValid(end.lng)) return;

        try {
            // @ts-ignore - Avoid accessing waypoints if control is being destroyed
            if (routingControlRef.current._map) {
                routingControlRef.current.setWaypoints([
                    L.latLng(start.lat, start.lng),
                    L.latLng(end.lat, end.lng)
                ]);
            }
        } catch (e) {
            console.error("Error updating waypoints:", e);
        }

    }, [start, end, map]);

    return null;
};

interface InteractiveMapProps {
    center: [number, number];
    zoom: number;
    pickup?: { lat: number; lng: number; name?: string } | null;
    dropoff?: { lat: number; lng: number; name?: string } | null;
    driverLocation?: { lat: number; lng: number; name?: string } | null;
    showSurge?: boolean;
    showTraffic?: boolean;
    routeStatus?: 'idle' | 'searching' | 'driver_found' | 'assigned' | 'arriving' | 'arrived' | 'in_progress' | 'completed' | 'history';
    nearbyDrivers?: { lat: number; lng: number }[];
    routePolyline?: [number, number][];
    theme?: 'driver' | 'rider';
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
    routePolyline = [],
    theme = 'driver'
}) => {
    // Memoize the blinking icon based on theme
    const blinkingIcon = useMemo(() => createBlinkingLocationIcon(theme), [theme]);

    // Simulated Surge Zones
    const surgeZones = [
        { lat: 17.4435, lng: 78.3772, radius: 1500, color: '#EF4444', intensity: 0.3 }, // Hitech City (Red)
        { lat: 17.4062, lng: 78.4691, radius: 1200, color: '#F59E0B', intensity: 0.3 }, // Birla Mandir (Orange)
    ];

    // Determine Route Color based on status - Minimal Dark
    const getRouteColor = () => '#1e293b'; // Slate 800

    // Determine Route Endpoints
    let routeStart = null;
    let routeEnd = null;

    if (routeStatus === 'driver_found' || routeStatus === 'assigned' || routeStatus === 'arriving') {
        // Driver to Pickup
        if (driverLocation && pickup) {
            routeStart = driverLocation;
            routeEnd = pickup;
        }
    } else if (routeStatus === 'in_progress') {
        // Pickup (or Driver curr loc) to Dropoff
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
    }

    return (
        <MapContainer
            center={center}
            zoom={zoom}
            style={{ height: '100%', width: '100%', background: '#f8fafc' }}
            zoomControl={false}
            attributionControl={false}
            className="z-0"
        >
            <MapResizer />
            <BoundsFitter pickup={pickup} dropoff={dropoff} routeStatus={routeStatus} />
            <TileLayer url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png" />

            {(routeStatus === 'idle' || routeStatus === 'searching') && (
                <MapUpdater center={center} zoom={zoom} />
            )}

            {showSurge && surgeZones.map((zone, idx) => (
                <Circle
                    key={idx}
                    center={[zone.lat, zone.lng]}
                    radius={zone.radius}
                    pathOptions={{
                        fillColor: zone.color,
                        fillOpacity: 0.15,
                        color: 'transparent',
                    }}
                />
            ))}

            {nearbyDrivers.map((driver, idx) => (
                <Marker
                    key={`nearby-${idx}`}
                    position={[driver.lat, driver.lng]}
                    icon={blinkingIcon}
                    opacity={0.4}
                />
            ))}

            {routeStart && routeEnd && (
                <RoutingMachine
                    start={routeStart}
                    end={routeEnd}
                    color={getRouteColor()}
                />
            )}

            {pickup && (
                <Marker position={[pickup.lat, pickup.lng]} icon={minimalPickupIcon}>
                    <Tooltip permanent direction="top" offset={[0, -10]} className="!bg-transparent !border-0 !shadow-none !text-slate-900 text-[10px] font-medium !p-0 font-sans backdrop-blur-none">
                        {pickup.name || 'Pickup'}
                    </Tooltip>
                </Marker>
            )}

            {dropoff && (
                <Marker position={[dropoff.lat, dropoff.lng]} icon={minimalDropoffIcon}>
                    <Tooltip permanent direction="bottom" offset={[0, 10]} className="!bg-transparent !border-0 !shadow-none !text-slate-900 text-[10px] font-medium !p-0 font-sans backdrop-blur-none">
                        {dropoff.name || 'Dropoff'}
                    </Tooltip>
                </Marker>
            )}

            {driverLocation && (
                <Marker position={[driverLocation.lat, driverLocation.lng]} icon={blinkingIcon} zIndexOffset={1000}>
                    <Tooltip permanent direction="bottom" offset={[0, 5]} className="!bg-transparent !border-0 !shadow-none !text-slate-900 text-[10px] font-medium !p-0 font-sans backdrop-blur-none">
                        {driverLocation.name || 'My Location'}
                    </Tooltip>
                </Marker>
            )}

        </MapContainer>
    );
};

export default InteractiveMap;
