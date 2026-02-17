import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap, Tooltip } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import 'leaflet-routing-machine/dist/leaflet-routing-machine.css';
import 'leaflet-routing-machine';

import { renderToStaticMarkup } from 'react-dom/server';
import { FaMapMarkerAlt, FaCircle } from 'react-icons/fa';
import { BiCurrentLocation } from 'react-icons/bi';
import { IoCarSport } from 'react-icons/io5';

// Custom Icons
const driverIcon = new L.DivIcon({
    html: renderToStaticMarkup(
        <div className="flex items-center justify-center w-full h-full text-slate-900 filter drop-shadow-md">
            <div className="bg-white p-1.5 rounded-full shadow-lg border border-slate-900">
                <IoCarSport size={20} />
            </div>
        </div>
    ),
    className: 'bg-transparent',
    iconSize: [40, 40],
    iconAnchor: [20, 20],
    popupAnchor: [0, -20]
});

const pickupIcon = new L.DivIcon({
    html: renderToStaticMarkup(
        <div className="flex items-center justify-center w-full h-full text-green-600 filter drop-shadow-md">
            <BiCurrentLocation size={24} />
        </div>
    ),
    className: 'bg-transparent',
    iconSize: [24, 24],
    iconAnchor: [12, 12],
    popupAnchor: [0, -12]
});

const dropoffIcon = new L.DivIcon({
    html: renderToStaticMarkup(
        <div className="flex items-center justify-center w-full h-full text-red-600 filter drop-shadow-md -mt-4">
            <FaMapMarkerAlt size={32} />
        </div>
    ),
    className: 'bg-transparent',
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32]
});

interface RouteMapProps {
    pickup: { lat: number; lng: number; name?: string };
    dropoff: { lat: number; lng: number; name?: string };
    stops?: { lat: number; lng: number; name?: string }[];
    driverLocation?: { lat: number; lng: number; heading?: number };
    minimal?: boolean;
}

const stopIcon = new L.DivIcon({
    html: renderToStaticMarkup(
        <div className="flex items-center justify-center w-full h-full text-slate-900 filter drop-shadow-md">
            <div className="w-3 h-3 bg-slate-900 rounded-full border-2 border-white"></div>
        </div>
    ),
    className: 'bg-transparent',
    iconSize: [12, 12],
    iconAnchor: [6, 6],
    popupAnchor: [0, -6]
});

// Minimal Icons
const minimalPickupIcon = new L.DivIcon({
    html: renderToStaticMarkup(
        <div className="w-2 h-2 bg-white border border-slate-900 shadow-sm"></div>
    ),
    className: 'bg-transparent',
    iconSize: [8, 8],
    iconAnchor: [4, 4],
    popupAnchor: [0, -4]
});

const minimalDropoffIcon = new L.DivIcon({
    html: renderToStaticMarkup(
        <div className="w-2 h-2 bg-white border border-slate-900 rounded-full shadow-sm"></div>
    ),
    className: 'bg-transparent',
    iconSize: [8, 8],
    iconAnchor: [4, 4],
    popupAnchor: [0, -4]
});


const MapResizer = () => {
    const map = useMap();
    useEffect(() => {
        const timeout = setTimeout(() => {
            map.invalidateSize();
        }, 100);
        return () => clearTimeout(timeout);
    }, [map]);
    return null;
};

const MapInteractions = () => {
    const map = useMap();
    useEffect(() => {
        map.dragging.enable();
        map.touchZoom.enable();
        map.doubleClickZoom.enable();
        map.scrollWheelZoom.enable();
        map.boxZoom.enable();
        map.keyboard.enable();
        // @ts-ignore
        if (map.tap) (map as any).tap.enable();
    }, [map]);
    return null;
};

const RoutingMachine = ({ pickup, dropoff, stops = [], minimal = false }: RouteMapProps) => {
    const map = useMap();
    const routingControlRef = React.useRef<any>(null);

    // 1. Initialize Control (Run once)
    useEffect(() => {
        if (!map) return;

        // Suppress OSRM demo warning
        const originalWarn = console.warn;
        console.warn = function (...args) {
            if (args[0] && typeof args[0] === 'string' && args[0].includes('OSRM\'s demo server')) return;
            originalWarn.apply(console, args);
        };

        const waypoints = [
            L.latLng(pickup.lat, pickup.lng),
            ...stops.map(s => L.latLng(s.lat, s.lng)),
            L.latLng(dropoff.lat, dropoff.lng)
        ];

        // @ts-ignore
        const control = L.Routing.control({
            waypoints,
            lineOptions: {
                styles: [{ color: '#0f172a', opacity: 0.8, weight: minimal ? 3 : 5 }],
                extendToWaypoints: false,
                missingRouteTolerance: 0
            },
            router: L.Routing.osrmv1({
                serviceUrl: 'https://router.project-osrm.org/route/v1'
            }),
            show: false,
            addWaypoints: false,
            fitSelectedRoutes: false, // Handle manually with padding
            // @ts-ignore
            createMarker: function () { return null; }
        });

        // Add padding to fitBounds to ensure labels are visible
        // @ts-ignore
        control.on('routesfound', function (e) {
            const routes = e.routes;
            if (routes && routes.length > 0) {
                const bounds = L.latLngBounds([pickup.lat, pickup.lng], [dropoff.lat, dropoff.lng]);
                // Extend bounds to include route points if available (simplified to endpoints for stability)
                try {
                    const routeBounds = L.latLngBounds(routes[0].coordinates);
                    map.fitBounds(routeBounds, { padding: [40, 40] });
                } catch {
                    map.fitBounds(bounds, { padding: [40, 40] });
                }
            }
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

        routingControlRef.current = control;

        setTimeout(() => {
            console.warn = originalWarn;
        }, 1000);

        // @ts-ignore
        if (control.getContainer()) {
            // @ts-ignore
            control.getContainer().style.display = 'none';
        }

        return () => {
            // Cleanup on unmount
            try {
                if (map && routingControlRef.current) {
                    map.removeControl(routingControlRef.current);
                }
            } catch (e) {
                console.warn("Routing control cleanup warning", e);
            }
            routingControlRef.current = null;
        };
    }, [map]);

    // 2. Update Waypoints (Run when coords change)
    useEffect(() => {
        if (!routingControlRef.current || !pickup || !dropoff) return;

        try {
            const waypoints = [
                L.latLng(pickup.lat, pickup.lng),
                ...stops.map(s => L.latLng(s.lat, s.lng)),
                L.latLng(dropoff.lat, dropoff.lng)
            ];
            routingControlRef.current.setWaypoints(waypoints);
        } catch (e) {
            console.error("Error updating waypoints:", e);
        }
    }, [pickup, dropoff, stops]);

    return null;
}


const RouteMap: React.FC<RouteMapProps> = ({ pickup, dropoff, stops = [], driverLocation, minimal = false }) => {
    return (
        <MapContainer
            center={[pickup.lat, pickup.lng]}
            zoom={13}
            style={{ width: '100%', height: '100%', background: '#f1f5f9' }}
            zoomControl={false}
            attributionControl={false}
            dragging={true}
            touchZoom={true}
            doubleClickZoom={true}
            scrollWheelZoom={true}
        >
            <MapResizer />
            <MapInteractions />
            <TileLayer
                attribution=''
                url={minimal
                    ? "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
                    : "https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
                }
            />

            <Marker position={[pickup.lat, pickup.lng]} icon={minimal ? minimalPickupIcon : pickupIcon}>
                {minimal ? (
                    <Tooltip permanent direction="right" offset={[8, 0]} className="!bg-transparent !border-0 !shadow-none !text-slate-900 text-[10px] font-medium !p-0 font-sans backdrop-blur-none whitespace-nowrap">
                        {pickup.name || "Pickup"}
                    </Tooltip>
                ) : (
                    <Popup className="font-sans font-bold text-xs">{pickup.name || "Pickup"}</Popup>
                )}
            </Marker>

            {stops.map((stop, i) => (
                <Marker key={i} position={[stop.lat, stop.lng]} icon={stopIcon}>
                    <Popup className="font-sans font-bold text-xs">{stop.name || `Stop ${i + 1}`}</Popup>
                </Marker>
            ))}

            <Marker position={[dropoff.lat, dropoff.lng]} icon={minimal ? minimalDropoffIcon : dropoffIcon}>
                {minimal ? (
                    <Tooltip permanent direction="left" offset={[-8, 0]} className="!bg-transparent !border-0 !shadow-none !text-slate-900 text-[10px] font-medium !p-0 font-sans backdrop-blur-none whitespace-nowrap">
                        {dropoff.name || "Dropoff"}
                    </Tooltip>
                ) : (
                    <Popup className="font-sans font-bold text-xs">{dropoff.name || "Dropoff"}</Popup>
                )}
            </Marker>

            {driverLocation && !minimal && (
                <AnimatedDriverMarker location={driverLocation} />
            )}

            <RoutingMachine pickup={pickup} dropoff={dropoff} stops={stops} minimal={minimal} />
        </MapContainer>
    );
};

// Smooth animated driver marker component
const AnimatedDriverMarker = ({ location }: { location: { lat: number; lng: number; heading?: number } }) => {
    const map = useMap();
    const markerRef = React.useRef<L.Marker | null>(null);
    const [position, setPosition] = useState<[number, number]>([location.lat, location.lng]);

    useEffect(() => {
        if (!markerRef.current) {
            // Create marker on first render
            markerRef.current = L.marker([location.lat, location.lng], {
                icon: driverIcon,
                zIndexOffset: 1000
            }).addTo(map);

            markerRef.current.bindPopup('<div class="font-sans font-bold text-xs">Driver</div>');
        }

        // Smooth animation to new position
        const newPosition: [number, number] = [location.lat, location.lng];

        // Use Leaflet's built-in smooth panning
        if (markerRef.current) {
            // Animate marker position
            markerRef.current.setLatLng(newPosition);

            // Update state for React
            setPosition(newPosition);
        }

        return () => {
            // Cleanup on unmount
            if (markerRef.current) {
                map.removeLayer(markerRef.current);
                markerRef.current = null;
            }
        };
    }, [location.lat, location.lng, map]);

    // Apply CSS transition for smooth movement
    useEffect(() => {
        if (markerRef.current) {
            const element = markerRef.current.getElement();
            if (element) {
                element.style.transition = 'transform 0.5s ease-out';
            }
        }
    }, []);

    return null;
};

export default RouteMap;
