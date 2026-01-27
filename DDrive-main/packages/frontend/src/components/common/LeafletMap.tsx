import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap, ZoomControl, Polyline, Tooltip } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useLocation } from '@/context/LocationContext';
import { renderToStaticMarkup } from 'react-dom/server';
import { FaRegDotCircle, FaRegSquare, FaCarSide } from 'react-icons/fa';

// --- Custom 3D Icons ---

const createOutlinedIcon = (IconComponent: any, size: number = 20) => {
    const iconHtml = renderToStaticMarkup(
        <div className="flex items-center justify-center relative drop-shadow-sm bg-white rounded-full p-0.5 border border-slate-200 shadow-sm">
            <IconComponent size={size} className="text-black" />
        </div>
    );

    return L.divIcon({
        html: iconHtml,
        className: 'custom-minimal-icon',
        iconSize: [size + 8, size + 8],
        iconAnchor: [(size + 8) / 2, (size + 8) / 2], // Center anchor
        popupAnchor: [0, -(size + 4)]
    });
};

const PickupIcon = createOutlinedIcon(FaRegDotCircle, 14);
const DropoffIcon = createOutlinedIcon(FaRegSquare, 14);
const DriverIcon = createOutlinedIcon(FaCarSide, 16);



// --- Types ---
interface LeafletMapProps {
    pickup?: { lat: number; lng: number; address?: string } | null;
    dropoff?: { lat: number; lng: number; address?: string } | null;
    drivers?: Array<{ id: string; lat: number; lng: number; type?: string }>;
    assignedDriver?: { lat: number; lng: number } | null;
}

// Fix for default Leaflet markers in Next.js
const iconUrl = 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png';
const iconRetinaUrl = 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png';
const shadowUrl = 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png';

const DefaultIcon = L.icon({
    iconUrl,
    iconRetinaUrl,
    shadowUrl,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

// Hyderabad Coordinates - KPHB / HMT Sathavahana Nagar (Sky In Co Living PG area)
const DEFAULT_CENTER: [number, number] = [17.4925, 78.4060];

// Component to handle geolocation updates from context
const MapController = ({ pickup, dropoff, assignedDriver }: { pickup: any, dropoff: any, assignedDriver: any }) => {
    const map = useMap();
    const { locationEnabled, retryLocationUpdate, locationTrigger } = useLocation();
    const [routePath, setRoutePath] = useState<[number, number][]>([]);
    const [driverPath, setDriverPath] = useState<[number, number][]>([]);

    // Auto-fit bounds
    useEffect(() => {
        if (pickup && dropoff) {
            const bounds = L.latLngBounds([
                [pickup.lat, pickup.lng],
                [dropoff.lat, dropoff.lng]
            ]);
            map.fitBounds(bounds, { padding: [50, 50] });
        } else if (pickup && locationEnabled && !dropoff) {
            map.setView([pickup.lat, pickup.lng], 16);
        } else if (locationEnabled && !pickup) {
            // Forcing Default View to requested location
            if (locationTrigger === 0) {
                map.setView(DEFAULT_CENTER, 18);
            } else {
                map.locate({ setView: true, maxZoom: 16 });
            }
        }
    }, [locationEnabled, locationTrigger, map, pickup, dropoff]);

    // Fetch Route (Pickup -> Dropoff)
    useEffect(() => {
        if (pickup && dropoff) {
            // Using OSRM Demo API
            const url = `https://router.project-osrm.org/route/v1/driving/${pickup.lng},${pickup.lat};${dropoff.lng},${dropoff.lat}?overview=full&geometries=geojson`;

            fetch(url)
                .then(res => res.json())
                .then(data => {
                    if (data.routes && data.routes[0]) {
                        const coords = data.routes[0].geometry.coordinates.map((c: any) => [c[1], c[0]] as [number, number]);
                        setRoutePath(coords);
                    }
                })
                .catch(err => {
                    console.error("Routing error", err);
                    setRoutePath([
                        [pickup.lat, pickup.lng],
                        [dropoff.lat, dropoff.lng]
                    ]);
                });
        } else {
            setRoutePath([]);
        }
    }, [pickup, dropoff]);

    // Fetch Driver Route (Driver -> Pickup)
    useEffect(() => {
        if (assignedDriver && pickup) {
            const url = `https://router.project-osrm.org/route/v1/driving/${assignedDriver.lng},${assignedDriver.lat};${pickup.lng},${pickup.lat}?overview=full&geometries=geojson`;
            fetch(url)
                .then(res => res.json())
                .then(data => {
                    if (data.routes && data.routes[0]) {
                        const coords = data.routes[0].geometry.coordinates.map((c: any) => [c[1], c[0]] as [number, number]);
                        setDriverPath(coords);
                    }
                })
                .catch(err => {
                    console.error("Driver routing error", err);
                    setDriverPath([
                        [assignedDriver.lat, assignedDriver.lng],
                        [pickup.lat, pickup.lng]
                    ]);
                });
        } else {
            setDriverPath([]);
        }
    }, [assignedDriver, pickup]);

    return (
        <>
            {routePath.length > 0 && (
                <Polyline positions={routePath} color="#2563eb" weight={5} opacity={0.7} />
            )}
            {driverPath.length > 0 && (
                <Polyline positions={driverPath} color="#eab308" weight={4} dashArray="10, 10" opacity={0.8} />
            )}
        </>
    );
};

// --- Pulsing Current Location Icon ---
const renderPulsingDot = () => {
    const iconHtml = renderToStaticMarkup(
        <div className="current-location-dot"></div>
    );
    return L.divIcon({
        html: iconHtml,
        className: 'custom-pulsing-icon',
        iconSize: [20, 20],
        iconAnchor: [10, 10]
    });
};

const CurrentLocationIcon = renderPulsingDot();

const LeafletMap = ({ pickup, dropoff, drivers = [], assignedDriver }: LeafletMapProps) => {
    return (
        <>
            <style jsx global>{`
                .leaflet-control-zoom {
                    transform: scale(0.65); 
                    transform-origin: bottom right;
                    margin-bottom: 4px !important;
                    margin-right: 4px !important;
                    border: none !important;
                    box-shadow: 0 2px 4px rgba(0,0,0,0.1) !important;
                }
                .leaflet-control-zoom a {
                    background-color: white !important;
                    color: #1e293b !important;
                    border-radius: 6px !important;
                }
                .custom-map-tooltip {
                    background: transparent;
                    border: none;
                    box-shadow: none;
                    font-size: 10px;
                    font-weight: 700;
                    color: #0f172a; /* Slate 900 */
                    text-shadow: 0 1px 2px white, 0 -1px 2px white, 1px 0 2px white, -1px 0 2px white;
                    margin-top: 4px;
                    padding: 0;
                }
                
                /* Google Maps Style Pulsing Dot */
                .current-location-dot {
                    width: 14px;
                    height: 14px;
                    background-color: #4285F4;
                    border: 2px solid white;
                    border-radius: 50%;
                    box-shadow: 0 0 0 1px rgba(0,0,0,0.05); /* Subtle outline */
                    position: relative;
                }
                .current-location-dot::after {
                    content: '';
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                    width: 40px;
                    height: 40px;
                    background-color: rgba(66, 133, 244, 0.4);
                    border-radius: 50%;
                    animation: pulse-ring 2s infinite;
                    z-index: -1;
                }
                @keyframes pulse-ring {
                    0% { transform: translate(-50%, -50%) scale(0.5); opacity: 0.8; }
                    100% { transform: translate(-50%, -50%) scale(2); opacity: 0; }
                }
            `}</style>
            <MapContainer
                center={DEFAULT_CENTER}
                zoom={16}
                style={{ height: '100%', width: '100%', background: '#f8f9fa' }} // Google Maps BG Color
                zoomControl={false}
                className="z-0"
            >
                {/* Google Maps Style Tile Layer (Carto Light is closest free alternative) */}
                <TileLayer
                    url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
                    attribution='&copy; <a href="https://carto.com/attributions">CARTO</a>'
                />

                <ZoomControl position="bottomright" />
                <MapController pickup={pickup} dropoff={dropoff} assignedDriver={assignedDriver} />

                {/* Pickup Marker */}
                {pickup && (
                    <Marker position={[pickup.lat, pickup.lng]} icon={PickupIcon}>
                        <Tooltip direction="bottom" offset={[0, 0]} opacity={1} permanent className="custom-map-tooltip">
                            {pickup.address ? pickup.address.split(',')[0] : 'Pickup'}
                        </Tooltip>
                    </Marker>
                )}

                {/* Dropoff Marker */}
                {dropoff && (
                    <Marker position={[dropoff.lat, dropoff.lng]} icon={DropoffIcon}>
                        <Tooltip direction="bottom" offset={[0, 0]} opacity={1} permanent className="custom-map-tooltip">
                            {dropoff.address ? dropoff.address.split(',')[0] : 'Dropoff'}
                        </Tooltip>
                    </Marker>
                )}

                {/* Assigned Driver Marker (Overrides regular drivers) */}
                {assignedDriver && (
                    <Marker position={[assignedDriver.lat, assignedDriver.lng]} icon={DriverIcon} zIndexOffset={1000}>
                    </Marker>
                )}

                {/* Nearby Drivers (Only show if no assigned driver) */}
                {!assignedDriver && drivers.map(driver => (
                    <Marker key={driver.id} position={[driver.lat, driver.lng]} icon={DriverIcon}>
                    </Marker>
                ))}

                {/* Current Location Marker (Always show at Center if not picked, simulating 'User Location') */}
                {!pickup && !dropoff && (
                    <Marker position={DEFAULT_CENTER} icon={CurrentLocationIcon}>
                    </Marker>
                )}
            </MapContainer>
        </>
    );
};
export default LeafletMap;
