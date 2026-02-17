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
        popupAnchor: [0, -anchor[1] - 5]
    });
};

// Helper to create blinking icon dynamically based on theme
const createBlinkingLocationIcon = (theme: 'driver' | 'rider', isDashboard: boolean = false) => {
    const colors = theme === 'driver'
        ? { fill: '#16a34a', pulse: 'bg-green-500' }
        : { fill: '#3b82f6', pulse: 'bg-blue-500' };

    // Extremely minimal for dashboard
    const size = isDashboard ? [24, 24] : [64, 64];
    const iconSize = isDashboard ? 'w-4 h-4' : 'w-10 h-10';
    const coreSize = isDashboard ? 'h-2.5 w-2.5' : 'h-8 w-8';

    return new L.DivIcon({
        html: `
            <div class="relative flex items-center justify-center ${isDashboard ? 'w-6 h-6' : 'w-16 h-16'}">
                 <!-- Tiny Pulse/Blinker Ring -->
                 <span class="absolute inline-flex ${isDashboard ? 'h-4 w-4' : 'h-12 w-12'} rounded-full ${colors.pulse} opacity-40 animate-pulse"></span>
                 
                 <!-- Small Static Core Glow -->
                 <span class="absolute inline-flex ${coreSize} rounded-full ${colors.pulse} opacity-20"></span>
                 
                 <div class="relative z-10 drop-shadow-sm">
                    <svg viewBox="0 0 24 24" fill="${colors.fill}" stroke="white" stroke-width="3" class="${iconSize}">
                        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                        <circle cx="12" cy="9" r="1.5" fill="white" />
                    </svg>
                 </div>
            </div>
        `,
        className: 'bg-transparent',
        iconSize: size as [number, number],
        iconAnchor: isDashboard ? [12, 12] : [32, 54],
        popupAnchor: [0, -12]
    });
};

// --- Dashboard Specific Icons (Reference Match) ---

// Dashboard User Location (Dot with small Pulse) - Slightly Larger for visibility
const getDashboardUserLocationIcon = (theme: 'driver' | 'rider') => {
    const colors = theme === 'driver'
        ? { core: 'bg-emerald-600', pulse: 'bg-transparent' } // Remove background for driver
        : { core: 'bg-blue-600', pulse: 'bg-blue-500/20' };

    return createIcon(
        `<div class="relative flex items-center justify-center">
            ${theme === 'rider' ? `<div class="absolute w-8 h-8 ${colors.pulse} rounded-full animate-ping opacity-75"></div>` : ''}
            <!-- Outer Ring -->
            <div class="absolute w-5 h-5 bg-white rounded-full shadow-md z-10"></div>
            <!-- Inner Dot -->
            <div class="absolute w-3.5 h-3.5 ${colors.core} rounded-full z-20"></div>
        </div>`,
        [32, 32],
        [16, 16]
    );
};

// Black Circle with Briefcase (Destination/Pickup for Dashboard)
const dashboardBriefcaseIcon = createIcon(
    `<div class="relative flex items-center justify-center group">
        <div class="w-8 h-8 bg-slate-900 rounded-full border-2 border-white shadow-xl flex items-center justify-center transform transition-transform group-hover:scale-110">
            <svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" class="w-4 h-4">
                <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
                <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
            </svg>
        </div>
        <div class="absolute -bottom-1 w-1.5 h-1.5 bg-slate-900 rounded-full border border-white"></div>
    </div>`,
    [36, 42],
    [18, 36]
);

// Red Scooter Icon (Based on Reference Image)
const redScooterIcon = createIcon(
    `<div class="relative transform rotate-12 drop-shadow-lg transition-transform hover:scale-110">
        <svg viewBox="0 0 24 24" fill="#ef4444" stroke="white" stroke-width="1.5" class="w-10 h-10">
            <!-- Scooters/Moto Outline -->
            <path d="M21 16c0 1.1-.9 2-2 2a2 2 0 0 1-2-2 2 2 0 0 1 2-2 2 2 0 0 1 2 2zM7 16c0 1.1-.9 2-2 2a2 2 0 0 1-2-2 2 2 0 0 1 2-2 2 2 0 0 1 2 2zM15 5h-4a2 2 0 0 0-2 2v1h6V7a2 2 0 0 0-2-2zM5 13h14l-2 3H7l-2-3zm16-4h-2l-1-2h-4V5a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v3H4a2 2 0 0 0-2 2v2h19v-3z" />
        </svg>
    </div>`,
    [40, 40],
    [20, 20]
);

// Blue Scooter Icon (For Rider Live Tracking)
const scooterIcon = createIcon(
    `<div class="relative transform rotate-12 drop-shadow-lg transition-transform hover:scale-110">
        <svg viewBox="0 0 24 24" fill="#3b82f6" stroke="white" stroke-width="1.5" class="w-10 h-10">
            <path d="M21 16c0 1.1-.9 2-2 2a2 2 0 0 1-2-2 2 2 0 0 1 2-2 2 2 0 0 1 2 2zM7 16c0 1.1-.9 2-2 2a2 2 0 0 1-2-2 2 2 0 0 1 2-2 2 2 0 0 1 2 2zM15 5h-4a2 2 0 0 0-2 2v1h6V7a2 2 0 0 0-2-2zM5 13h14l-2 3H7l-2-3zm16-4h-2l-1-2h-4V5a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v3H4a2 2 0 0 0-2 2v2h19v-3z" />
        </svg>
    </div>`,
    [40, 40],
    [20, 20]
);

// Minimal Pickup Icon (Sleek Green Dot)
const minimalPickupIcon = createIcon(
    `<div class="w-4 h-4 bg-emerald-500 rounded-full border-2 border-white shadow-[0_2px_4px_rgba(0,0,0,0.2)] ring-1 ring-emerald-500/20"></div>`,
    [16, 16],
    [8, 8]
);

// Minimal Dropoff Icon (Sleek Red Square)
const minimalDropoffIcon = createIcon(
    `<div class="w-4 h-4 bg-red-500 rounded-[3px] border-2 border-white shadow-[0_2px_4px_rgba(0,0,0,0.2)] ring-1 ring-red-500/20"></div>`,
    [16, 16],
    [8, 8]
);

// Minimal Blinking Dot (Nearby Driver)
const blinkingDotIcon = createIcon(
    `<div class="relative flex items-center justify-center w-4 h-4">
        <span class="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-40 animate-ping duration-[2000ms]"></span>
        <span class="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
    </div>`,
    [16, 16],
    [8, 8]
);

// Live Trip Dot (For Rider View)
const liveTripDotIcon = (color: string, pulse: boolean = false) => createIcon(
    `<div class="relative flex items-center justify-center w-4 h-4 transition-all duration-1000 ease-linear">
        ${pulse ? `<span class="absolute inline-flex h-full w-full rounded-full ${color} opacity-40 animate-ping"></span>` : ''}
        <div class="w-2.5 h-2.5 ${color} rounded-full border-2 border-white shadow-sm ring-1 ring-black/5"></div>
    </div>`,
    [16, 16],
    [8, 8]
);

const historyDropoffIcon = (name: string) => createIcon(
    `<div class="flex items-center gap-1.5 whitespace-nowrap group">
        <div class="w-3 h-3 bg-slate-900 rounded-sm border-2 border-white shadow-md ring-1 ring-slate-900/20"></div>
        <span class="text-[10px] font-medium text-slate-700 tracking-tight" style="text-shadow: 0px 0px 2px white, 0px 0px 4px white;">${name}</span>
    </div>`,
    [200, 16],
    [6, 8]
);

const historyPickupIcon = (name: string) => createIcon(
    `<div class="flex items-center gap-1.5 whitespace-nowrap group">
        <div class="w-3 h-3 bg-slate-900 rounded-full border-2 border-white shadow-md ring-1 ring-slate-900/20"></div>
        <span class="text-[10px] font-medium text-slate-700 tracking-tight" style="text-shadow: 0px 0px 2px white, 0px 0px 4px white;">${name}</span>
    </div>`,
    [200, 16],
    [6, 8]
);


// Minimal Vehicle Icon (Small Car)
const createVehicleIcon = (color: 'green' | 'grey') => {
    const isGreen = color === 'green';
    return new L.DivIcon({
        html: `
            <div class="relative w-8 h-8 flex items-center justify-center transition-all duration-700 ease-in-out">
                <div class="relative z-10 drop-shadow-md transform -rotate-45">
                    <svg viewBox="0 0 24 24" fill="${isGreen ? '#10b981' : '#94a3b8'}" stroke="white" stroke-width="1.5" class="w-6 h-6">
                         <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z"/>
                    </svg>
                </div>
            </div>
        `,
        className: 'bg-transparent',
        iconSize: [32, 32],
        iconAnchor: [16, 16], // Center anchor
        popupAnchor: [0, -16]
    });
};

const driverIconGreen = createVehicleIcon('green');
const driverIconGrey = createVehicleIcon('grey');

// Named Location Icon (Small Dot + Text) - Premium Look
const namedLocationIcon = (name: string, type: 'pickup' | 'dropoff') => {
    const colorClass = type === 'pickup' ? 'bg-emerald-500 ring-emerald-500/30' : 'bg-red-500 ring-red-500/30';
    return new L.DivIcon({
        html: `
            <div class="flex items-center gap-2 transform -translate-x-[6px] -translate-y-1/2 group hover:z-[9999]">
                <div class="w-3 h-3 ${colorClass} rounded-full border-[1.5px] border-white shadow-lg ring-2"></div>
                <div class="bg-white/95 backdrop-blur-sm px-2 py-1 rounded-md shadow-md border border-slate-200/50">
                    <span class="text-[10px] font-semibold text-slate-900 whitespace-nowrap leading-none block">${name}</span>
                </div>
            </div>
        `,
        className: 'bg-transparent',
        iconSize: [200, 20], // Wide enough for text
        iconAnchor: [6, 10], // Anchor at the dot center
        popupAnchor: [0, -10]
    });
};

// --- Components ---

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
    const lastPosRef = useRef<[number, number] | null>(null);

    useEffect(() => {
        const isValid = (n: any) => typeof n === 'number' && !isNaN(n) && Number.isFinite(n);

        // Robust check for center and zoom
        if (!center || !Array.isArray(center) || center.length < 2) {
            return;
        }

        const [lat, lng] = center;

        // Final sanity check before calling leaflet
        if (!isValid(lat) || !isValid(lng) || !isValid(zoom)) {
            console.warn("[MapUpdater] Invalid coordinates received:", { lat, lng, zoom });
            return;
        }

        // Threshold for panTo (smooth) vs flyTo (snap)
        // 0.0002 degrees is ~22 meters
        const lastPos = lastPosRef.current;
        const isSmallMove = lastPos &&
            Math.abs(lastPos[0] - lat) < 0.0002 &&
            Math.abs(lastPos[1] - lng) < 0.0002;

        try {
            if (isSmallMove) {
                map.panTo([lat, lng], { animate: true, duration: 0.8 }); // Slower, smoother pan
            } else {
                map.flyTo([lat, lng], zoom, { duration: 1.5, easeLinearity: 0.25 }); // Smooth dramatic jump
            }
            lastPosRef.current = [lat, lng];
        } catch (e) {
            console.error("MapUpdater Error:", e);
        }
    }, [center, zoom, map]);

    return null;
};

// Component to fit map to route bounds
const BoundsFitter: React.FC<{
    pickup?: { lat: number; lng: number } | null;
    dropoff?: { lat: number; lng: number } | null;
    stops?: { lat: number; lng: number }[];
    driverLocation?: { lat: number; lng: number } | null;
    routeStatus: string;
}> = ({ pickup, dropoff, stops = [], driverLocation, routeStatus }) => {
    const map = useMap();
    useEffect(() => {
        if (!map) return;

        let points: L.LatLngExpression[] = [];

        // Fit multiple points (Routes)
        if (['preview', 'fare_confirm', 'history'].includes(routeStatus)) {
            if (pickup) points.push([pickup.lat, pickup.lng]);
            if (dropoff) points.push([dropoff.lat, dropoff.lng]);
            stops.forEach(s => points.push([s.lat, s.lng]));
        }
        else if (['driver_accepted', 'driver_en_route', 'driver_found', 'assigned', 'arriving', 'request'].includes(routeStatus)) {
            // Note: 'incoming_request' removed from here to prevent auto-zoom on request.
            // Driver stays centered on their location (via MapUpdater) until they accept.
            if (driverLocation) points.push([driverLocation.lat, driverLocation.lng]);
            if (pickup) points.push([pickup.lat, pickup.lng]);
            if (dropoff) points.push([dropoff.lat, dropoff.lng]);
        }
        else if (['ride_in_progress', 'in_progress'].includes(routeStatus)) {
            if (driverLocation) points.push([driverLocation.lat, driverLocation.lng]);
            if (dropoff) points.push([dropoff.lat, dropoff.lng]);
            stops.forEach(s => points.push([s.lat, s.lng]));
        }

        // Single point focal tracking is handled by MapUpdater for most states.
        // We only override for specific critical transitions where MapUpdater doesn't have the "target" center.
        if (points.length < 2) {
            // If we are arriving at destination, focus on dropoff
            if (['arrived_dest', 'payment_pending', 'completed'].includes(routeStatus) && dropoff) {
                const isValid = (n: any) => typeof n === 'number' && Number.isFinite(n);
                if (isValid(dropoff.lat) && isValid(dropoff.lng)) {
                    map.flyTo([dropoff.lat, dropoff.lng], 18, { animate: true, duration: 1.5 });
                }
            }
            return;
        }

        try {
            const bounds = L.latLngBounds(points);
            map.fitBounds(bounds, {
                padding: [40, 40],
                maxZoom: 18, // Increased for closer street view
                animate: true,
                duration: 1.5
            });
        } catch (e) {
            console.error("BoundsFitter Error:", e);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [map, routeStatus,
        pickup?.lat, pickup?.lng,
        dropoff?.lat, dropoff?.lng,
        driverLocation?.lat, driverLocation?.lng,
        stops.length // Simplified stops dep
    ]);

    return null;
};

// Routing Machine Component
const RoutingMachine: React.FC<{
    waypoints: { lat: number; lng: number }[];
    color: string;
    weight?: number;
    opacity?: number;
}> = ({ waypoints, color, weight = 3, opacity = 1 }) => {
    const map = useMap();
    const routingControlRef = useRef<any>(null);

    const stringifiedWaypoints = JSON.stringify(waypoints);

    // 1. Initialize Control (Run once)
    useEffect(() => {
        if (!map) return;

        const isValid = (n: any) => typeof n === 'number' && Number.isFinite(n);
        const validWaypoints = waypoints.filter(p => p && isValid(p.lat) && isValid(p.lng));

        if (validWaypoints.length < 2) return;

        const leafletWaypoints = validWaypoints.map(p => L.latLng(p.lat, p.lng));

        // @ts-ignore
        const control = L.Routing.control({
            waypoints: leafletWaypoints,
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
                    { color: color, opacity: opacity, weight: weight, className: 'animate-in fade-in duration-700' }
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

        // Patch to avoid clearLines error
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
                    // Ignore cleanup errors
                }
                routingControlRef.current = null;
            }
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [map]); // Init once, update waypoints in next effect

    // 2. Update Waypoints (Run when waypoints change)
    useEffect(() => {
        if (!routingControlRef.current || !waypoints || waypoints.length < 2) return;
        if (!map || !map.getContainer()) return;

        try {
            // @ts-ignore
            if (routingControlRef.current._map) {
                const isValid = (n: any) => typeof n === 'number' && Number.isFinite(n);
                const validWaypoints = waypoints.filter(p => p && isValid(p.lat) && isValid(p.lng));

                if (validWaypoints.length < 2) return;

                const leafletWaypoints = validWaypoints.map(p => L.latLng(p.lat, p.lng));
                routingControlRef.current.setWaypoints(leafletWaypoints);
            }
        } catch (e) {
            console.error("Error updating waypoints:", e);
        }

    }, [stringifiedWaypoints, map]);

    return null;
};

// 12 States + Legacy Support
export type MapRouteStatus =
    | 'idle' | 'location_input'  // State 1
    | 'preview'                  // State 2
    | 'fare_confirm'             // State 3
    | 'finding'                  // State 4
    | 'request_sent'             // State 5
    | 'driver_accepted'          // State 6
    | 'driver_en_route'          // State 7
    | 'driver_arrived'           // State 8
    | 'ride_in_progress'         // State 9
    | 'arrived_dest'             // State 10
    | 'payment_pending'          // State 11
    | 'completed'                // State 12
    | 'incoming_request'         // NEW: Driver Incoming Request (No Route)
    // Legacy
    | 'searching' | 'driver_found' | 'assigned' | 'arriving' | 'arrived' | 'in_progress' | 'history';

// Minimal Stop Icon (Small Grey Dot)
const minimalStopIcon = createIcon(
    `<div class="w-2.5 h-2.5 bg-slate-400 rounded-full border-2 border-white shadow-sm"></div>`,
    [10, 10],
    [5, 5]
);

interface InteractiveMapProps {
    center: [number, number];
    zoom: number;
    pickup?: { lat: number; lng: number; name?: string } | null;
    dropoff?: { lat: number; lng: number; name?: string } | null;
    stops?: { lat: number; lng: number; name?: string }[];
    driverLocation?: { lat: number; lng: number; name?: string } | null;
    riderLocation?: { lat: number; lng: number; name?: string } | null;
    showSurge?: boolean;
    showTraffic?: boolean;
    routeStatus?: MapRouteStatus;
    nearbyDrivers?: { lat: number; lng: number }[];
    routePolyline?: [number, number][];
    theme?: 'driver' | 'rider';
    accuracy?: number | null;
}

const InteractiveMap: React.FC<InteractiveMapProps> = ({
    center,
    zoom,
    pickup,
    dropoff,
    stops = [],
    driverLocation,
    showSurge = false,
    showTraffic = false,
    routeStatus = 'idle',
    nearbyDrivers = [],
    routePolyline = [],
    theme = 'driver',
    accuracy,
    riderLocation
}) => {
    const isDriverVisible = ['driver_accepted', 'driver_en_route', 'driver_arrived', 'ride_in_progress', 'driver_found', 'assigned', 'arriving', 'arrived', 'in_progress', 'arrived_dest', 'payment_pending', 'incoming_request'].includes(routeStatus);
    const nearbyDriversVisible = ['finding', 'request_sent', 'searching'].includes(routeStatus);
    const isArrivedState = ['driver_arrived', 'arrived', 'arrived_dest', 'payment_pending'].includes(routeStatus);
    const isDashboard = routeStatus !== 'history';

    const blinkingIcon = useMemo(() => createBlinkingLocationIcon(theme, isDashboard), [theme, isDashboard]);
    const dashboardUserLocation = useMemo(() => getDashboardUserLocationIcon(theme), [theme]);
    const dashboardBriefcase = useMemo(() => dashboardBriefcaseIcon, []);
    const scooterIcon = useMemo(() => redScooterIcon, []);
    const nearbyDot = useMemo(() => blinkingDotIcon, []);
    const blueDot = useMemo(() => liveTripDotIcon('bg-blue-500', true), []);
    const greenDot = useMemo(() => liveTripDotIcon('bg-emerald-500'), []);
    const redDot = useMemo(() => liveTripDotIcon('bg-red-500'), []);

    // Route Endpoints & Waypoints
    let routeWaypoints: { lat: number; lng: number }[] | null = null;
    let secondaryRouteWaypoints: { lat: number; lng: number }[] | null = null;

    if (['preview', 'fare_confirm', 'finding', 'history'].includes(routeStatus) && pickup && dropoff) {
        // Full Preview: Pickup -> Stops -> Dropoff (Finding stays same route)
        routeWaypoints = [pickup, ...stops, dropoff];
    } else if (['driver_accepted', 'driver_en_route', 'driver_found', 'assigned', 'arriving', 'request'].includes(routeStatus) && driverLocation && pickup) {
        // Driver -> Pickup (Extra Thin for Driver View)
        routeWaypoints = [driverLocation, pickup];

        // Pickup -> Dropoff (Secondary Route - Standard Thin)
        if (dropoff) {
            secondaryRouteWaypoints = [pickup, dropoff];
        }
    } else if (['ride_in_progress', 'in_progress'].includes(routeStatus)) {
        // Driver (or Pickup) -> Stops -> Dropoff
        const startPoint = driverLocation || pickup;
        if (startPoint && dropoff) {
            routeWaypoints = [startPoint, ...stops, dropoff];
        }
    }

    // Determine Route Color
    const getRouteColor = () => {
        if (routeStatus === 'history') return '#334155'; // Slate-700 for history paths
        if (theme === 'rider') return '#60A5FA'; // Soft Premium Blue
        return '#3b82f6';
    };

    // Brand Map Style: Soft Sky Blue / Deep Navy Theme + ENGLISH + VISIBLE ROADS
    // hl=en: Force English
    // gl=US: Global EN context
    // Style: Soft Blue Water (#dbeafe), Slate/White Landscape, Clean Roads, Deep Navy text.
    // Brand Map Style: CartoDB Light No Labels (Cleaner, Minimalist)
    const BRAND_MAP_STYLE = "https://{s}.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}{r}.png";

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
            {!['preview', 'fare_confirm', 'finding', 'history'].includes(routeStatus) && (
                <MapUpdater center={center} zoom={zoom} />
            )}
            <BoundsFitter pickup={pickup} dropoff={dropoff} stops={stops} routeStatus={routeStatus} driverLocation={driverLocation} />

            <TileLayer
                url={BRAND_MAP_STYLE}
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
            />

            {/* Simulated Surge */}
            {showSurge && (
                <Circle
                    center={[17.4435, 78.3772]}
                    radius={1500}
                    pathOptions={{ fillColor: '#EF4444', fillOpacity: 0.1, color: 'transparent' }}
                />
            )}

            {/* Nearby Drivers (State 4 & 5) */}
            {nearbyDriversVisible && nearbyDrivers.map((driver, idx) => (
                <Marker
                    key={`nearby-${idx}`}
                    position={[driver.lat, driver.lng]}
                    icon={routeStatus === 'finding' ? nearbyDot : (isDashboard ? scooterIcon : driverIconGrey)}
                    opacity={routeStatus === 'request_sent' ? 0.4 : 0.7}
                />
            ))}

            {/* Active Driver (Moving Marker) */}
            {(isDriverVisible || theme === 'driver') && driverLocation && (
                <Marker
                    position={[driverLocation.lat, driverLocation.lng]}
                    icon={theme === 'rider' && isDriverVisible ? blueDot : (theme === 'rider' ? scooterIcon : (isDashboard ? dashboardUserLocation : (theme === 'driver' ? blinkingIcon : driverIconGreen)))}
                    zIndexOffset={1000}
                />
            )}

            {/* Active Route (Dashboard Blue) - Driver to Pickup (Primary High Contrast Thin) */}
            {/* HIDE FOR INCOMING REQUEST */}
            {/* VALIDATION: distinct 2 points */}
            {routeWaypoints && routeWaypoints.length >= 2 && !['incoming_request'].includes(routeStatus) && (['preview', 'fare_confirm', 'finding'].includes(routeStatus) || isDriverVisible) && (
                <RoutingMachine
                    waypoints={routeWaypoints}
                    color="#1e40af" // Deep Blue High Contrast
                    weight={4}      // Slightly bolder for premium feel
                    opacity={1}
                />
            )}

            {/* Secondary Route (Pickup -> Dropoff) - Distinct but Connected */}
            {secondaryRouteWaypoints && secondaryRouteWaypoints.length >= 2 && (
                <RoutingMachine
                    waypoints={secondaryRouteWaypoints}
                    color="#3b82f6" // Standard Blue
                    weight={3}
                    opacity={0.8}
                />
            )}

            {/* Extra Thin Leader Line (Driver -> Target) - Direct Vector */}
            {driverLocation && (pickup || dropoff) && (
                <Polyline
                    positions={[
                        [driverLocation.lat, driverLocation.lng],
                        (pickup && ['driver_accepted', 'driver_en_route', 'driver_arrived', 'arriving'].includes(routeStatus))
                            ? [pickup.lat, pickup.lng]
                            : (dropoff ? [dropoff.lat, dropoff.lng] : [driverLocation.lat, driverLocation.lng])
                    ]}
                    pathOptions={{
                        color: '#64748b', // Slate 500
                        weight: 2,
                        opacity: 0.8,
                        dashArray: '1, 4' // Dotted style
                    }}
                />
            )}

            {/* Pickup Marker (Named Location for Active States) */}
            {pickup && (routeStatus !== 'ride_in_progress' && routeStatus !== 'in_progress') && (
                <Marker
                    position={[pickup.lat, pickup.lng]}
                    icon={
                        ['preview', 'fare_confirm', 'finding', 'driver_accepted', 'driver_en_route', 'driver_arrived', 'arriving', 'incoming_request'].includes(routeStatus)
                            ? namedLocationIcon(pickup.name || 'Pickup', 'pickup')
                            : (theme === 'rider' && ['driver_accepted', 'driver_en_route', 'driver_arrived', 'arriving'].includes(routeStatus))
                                ? namedLocationIcon(pickup.name || 'Pickup', 'pickup') // Use Named Icon even here
                                : isDashboard
                                    ? (routeStatus === 'finding' ? blinkingIcon : dashboardUserLocation)
                                    : (routeStatus === 'history' ? historyPickupIcon(pickup.name || 'Pickup') : createBlinkingLocationIcon('rider'))
                    }
                    zIndexOffset={900}
                >
                </Marker>
            )}

            {/* Stop Markers */}
            {stops.map((stop, i) => (
                <Marker key={`stop-${i}`} position={[stop.lat, stop.lng]} icon={minimalStopIcon}>
                    <Tooltip direction="top" offset={[0, -5]} className="!bg-transparent !border-0 !shadow-none !text-slate-500 text-[9px] font-medium !p-0 font-sans backdrop-blur-none">
                        {stop.name || `Stop ${i + 1}`}
                    </Tooltip>
                </Marker>
            ))}

            {/* Dropoff Marker (Named Location for Active States) */}
            {dropoff && (
                <Marker
                    position={[dropoff.lat, dropoff.lng]}
                    icon={
                        ['preview', 'fare_confirm', 'finding', 'driver_accepted', 'driver_en_route', 'driver_arrived', 'arriving', 'incoming_request'].includes(routeStatus)
                            ? namedLocationIcon(dropoff.name || 'Dropoff', 'dropoff')
                            : (isDashboard ? dashboardBriefcase : (routeStatus === 'history' ? historyDropoffIcon(dropoff.name || 'Dropoff') : minimalDropoffIcon))
                    }
                    zIndexOffset={900}
                >
                </Marker>
            )}

            {/* Rider's Current Location (Blue Dot) */}
            {riderLocation && (
                <Marker
                    position={[riderLocation.lat, riderLocation.lng]}
                    icon={dashboardUserLocation || getDashboardUserLocationIcon(theme)}
                    zIndexOffset={900}
                />
            )}

            {/* Payment/Completed: Minimal Visuals */}
            {(routeStatus === 'payment_pending' || routeStatus === 'completed') && (
                <div className="leaflet-control-container">
                    {/* Clean view, markers only */}
                </div>
            )}

        </MapContainer>
    );
};

export default InteractiveMap;
