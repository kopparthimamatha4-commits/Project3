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
    // Colors: Navy Blue for Rider, Forest Green for Driver
    // Using direct hex for bg ensuring valid class names or style injection
    const colors = theme === 'driver'
        ? { fill: '#228B22', pulse: 'bg-green-700' }  // Forest Green-ish
        : { fill: '#000080', pulse: 'bg-blue-900' };  // Navy Blue-ish

    return new L.DivIcon({
        html: `
            <div class="relative flex items-center justify-center w-16 h-16">
                 <!-- Pulsing Ring: High Opacity Start, Large Size -->
                 <span class="absolute inline-flex h-12 w-12 rounded-full ${colors.pulse} opacity-50 animate-ping"></span>
                 
                 <!-- Soft Static Core Glow -->
                 <span class="absolute inline-flex h-8 w-8 rounded-full ${colors.pulse} opacity-20"></span>
                 
                 <!-- Pin Icon -->
                 <div class="relative z-10 drop-shadow-xl transition-transform hover:scale-110 -mt-6">
                    <svg viewBox="0 0 24 24" fill="${colors.fill}" stroke="white" stroke-width="1.5" class="w-10 h-10">
                        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                        <circle cx="12" cy="9" r="2.5" fill="white" />
                    </svg>
                 </div>
            </div>
        `,
        className: 'bg-transparent',
        iconSize: [64, 64],
        iconAnchor: [32, 54], // Center horizontal (32), Pin tip bottom (54 approx)
        popupAnchor: [0, -54]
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
    stops?: { lat: number; lng: number }[];
    driverLocation?: { lat: number; lng: number } | null;
    routeStatus: string;
}> = ({ pickup, dropoff, stops = [], driverLocation, routeStatus }) => {
    const map = useMap();
    useEffect(() => {
        if (!map) return;

        let points: L.LatLngExpression[] = [];

        // Preview / Confirmation: Fit all route points (Pickup + Stops + Dropoff)
        if (['preview', 'fare_confirm', 'history'].includes(routeStatus)) {
            if (pickup) points.push([pickup.lat, pickup.lng]);
            if (dropoff) points.push([dropoff.lat, dropoff.lng]);
            stops.forEach(s => points.push([s.lat, s.lng]));
        }
        // Driver Accepted/EnRoute: Fit Driver + Pickup
        else if (['driver_accepted', 'driver_en_route', 'driver_found', 'assigned', 'arriving'].includes(routeStatus)) {
            if (driverLocation) points.push([driverLocation.lat, driverLocation.lng]);
            if (pickup) points.push([pickup.lat, pickup.lng]);
        }
        // Ride In Progress: Fit Driver + Dropoff (and remaining stops if logic allowed, currently fitting Dropoff)
        else if (['ride_in_progress', 'in_progress'].includes(routeStatus)) {
            if (driverLocation) points.push([driverLocation.lat, driverLocation.lng]);
            if (dropoff) points.push([dropoff.lat, dropoff.lng]);
            stops.forEach(s => points.push([s.lat, s.lng])); // Include stops in view
        }
        // Idle / Input / Finding: Focus tightly on Pickup (Street View)
        else if (['idle', 'location_input', 'finding', 'request_sent', 'driver_arrived', 'arrived', 'payment_pending'].includes(routeStatus)) {
            if (pickup) {
                map.flyTo([pickup.lat, pickup.lng], 18, { animate: true, duration: 1.5 });
                return;
            }
            if (driverLocation && ['driver_arrived', 'arrived'].includes(routeStatus)) { // Fallback if pickup missing but driver arrived
                map.flyTo([driverLocation.lat, driverLocation.lng], 18, { animate: true, duration: 1.5 });
                return;
            }
        }

        if (points.length < 2) return;

        try {
            const bounds = L.latLngBounds(points);
            map.fitBounds(bounds, {
                padding: [50, 50], // Slightly more padding
                maxZoom: 16,
                animate: true,
                duration: 1.5
            });
        } catch (e) {
            console.error("BoundsFitter Error:", e);
        }
    }, [map, pickup, dropoff, driverLocation, stops, routeStatus]);

    return null;
};

// Routing Machine Component
const RoutingMachine: React.FC<{
    waypoints: { lat: number; lng: number }[];
    color: string;
}> = ({ waypoints, color }) => {
    const map = useMap();
    const routingControlRef = useRef<any>(null);

    const stringifiedWaypoints = JSON.stringify(waypoints);

    // 1. Initialize Control (Run once)
    useEffect(() => {
        if (!map) return;

        const leafletWaypoints = waypoints.map(p => L.latLng(p.lat, p.lng));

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
                    { color: '#ffffff', opacity: 0.4, weight: 5 }, // Outline/Glow
                    { color, opacity: 1, weight: 3, className: 'animate-in fade-in duration-700' } // Main Thin Line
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
                const leafletWaypoints = waypoints.map(p => L.latLng(p.lat, p.lng));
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
    showSurge?: boolean;
    showTraffic?: boolean;
    routeStatus?: MapRouteStatus;
    nearbyDrivers?: { lat: number; lng: number }[];
    routePolyline?: [number, number][];
    theme?: 'driver' | 'rider';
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
    theme = 'driver'
}) => {
    const blinkingIcon = useMemo(() => createBlinkingLocationIcon(theme), [theme]);

    // --- State Logic ---
    const isRouteVisible = ['preview', 'fare_confirm', 'driver_accepted', 'driver_en_route', 'ride_in_progress', 'pricing', 'history', 'driver_found', 'assigned', 'arriving', 'in_progress'].includes(routeStatus);
    const isDriverVisible = ['driver_accepted', 'driver_en_route', 'driver_arrived', 'ride_in_progress', 'driver_found', 'assigned', 'arriving', 'arrived', 'in_progress'].includes(routeStatus);
    const isNearbyDriversVisible = ['finding', 'request_sent', 'searching'].includes(routeStatus);
    const isArrivedState = ['driver_arrived', 'arrived', 'arrived_dest', 'payment_pending'].includes(routeStatus);

    // Route Endpoints & Waypoints
    let routeWaypoints: { lat: number; lng: number }[] | null = null;

    if (['preview', 'fare_confirm', 'history'].includes(routeStatus) && pickup && dropoff) {
        // Full Preview: Pickup -> Stops -> Dropoff
        routeWaypoints = [pickup, ...stops, dropoff];
    } else if (['driver_accepted', 'driver_en_route', 'driver_found', 'assigned', 'arriving'].includes(routeStatus) && driverLocation && pickup) {
        // Driver -> Pickup (Ignore stops/dropoff for now)
        routeWaypoints = [driverLocation, pickup];
    } else if (['ride_in_progress', 'in_progress'].includes(routeStatus)) {
        // Driver (or Pickup) -> Stops -> Dropoff
        const startPoint = driverLocation || pickup;
        if (startPoint && dropoff) {
            routeWaypoints = [startPoint, ...stops, dropoff];
        }
    }

    // Determine Route Color
    const getRouteColor = () => {
        if (theme === 'rider') return '#2563eb'; // Blue
        return '#3b82f6';
    };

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
            <BoundsFitter pickup={pickup} dropoff={dropoff} stops={stops} routeStatus={routeStatus} driverLocation={driverLocation} />
            {/* Google Maps Standard Tiles for Premium Contrast & Details */}
            <TileLayer
                url="https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}&hl=en&apistyle=s.t%3Al%7Cp.l%3Aen"
                attribution="&copy; Google Maps"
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
            {isNearbyDriversVisible && nearbyDrivers.map((driver, idx) => (
                <Marker
                    key={`nearby-${idx}`}
                    position={[driver.lat, driver.lng]}
                    icon={driverIconGrey}
                    opacity={routeStatus === 'request_sent' ? 0.5 : 0.8}
                />
            ))}

            {/* Active Driver (State 6, 7, 8, 9) */}
            {(isDriverVisible || theme === 'driver') && driverLocation && (
                <Marker
                    position={[driverLocation.lat, driverLocation.lng]}
                    icon={theme === 'driver' ? blinkingIcon : driverIconGreen}
                    zIndexOffset={1000}
                >
                    {/* Tooltip removed for cleaner look, or re-add minimal if needed */}
                </Marker>
            )}

            {/* Routing */}
            {routeWaypoints && routeWaypoints.length >= 2 && (
                <RoutingMachine
                    waypoints={routeWaypoints}
                    color={getRouteColor()}
                />
            )}

            {/* Pickup Marker */}
            {pickup && (routeStatus !== 'ride_in_progress' && routeStatus !== 'in_progress') && (
                <Marker position={[pickup.lat, pickup.lng]} icon={isArrivedState ? minimalPickupIcon : createBlinkingLocationIcon('rider')}>
                </Marker>
            )}

            {/* Stop Markers */}
            {stops.map((stop, i) => (
                <Marker key={`stop-${i}`} position={[stop.lat, stop.lng]} icon={minimalStopIcon}>
                    <Tooltip permanent direction="top" offset={[0, -5]} className="!bg-transparent !border-0 !shadow-none !text-slate-500 text-[9px] font-medium !p-0 font-sans backdrop-blur-none">
                        Stop {i + 1}
                    </Tooltip>
                </Marker>
            ))}

            {/* Dropoff Marker */}
            {dropoff && (
                <Marker position={[dropoff.lat, dropoff.lng]} icon={minimalDropoffIcon}>
                    <Tooltip permanent direction="bottom" offset={[0, 10]} className="!bg-transparent !border-0 !shadow-none !text-slate-900 text-[10px] font-medium !p-0 font-sans backdrop-blur-none">
                        Drop
                    </Tooltip>
                </Marker>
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
