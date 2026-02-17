import React, { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, useMap, Tooltip } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import 'leaflet-routing-machine';

// --- Assets & Icons ---

// --- Assets & Icons ---

// --- Assets & Icons ---

// Micro Premium Black Dot (Strictly 8px) - Center Anchored
const createTinyDotIcon = (type: 'pickup' | 'dropoff') => {
    return new L.DivIcon({
        html: `
            <div class="relative flex items-center justify-center w-full h-full drop-shadow-sm hover:scale-125 transition-transform">
                <div class="w-2 h-2 bg-black rounded-full border-[1px] border-white shadow-sm"></div>
            </div>
        `,
        className: 'bg-transparent',
        iconSize: [8, 8],
        iconAnchor: [4, 4], // Exact Center
        popupAnchor: [0, -6]
    });
};

const pickupIcon = createTinyDotIcon('pickup');
const dropoffIcon = createTinyDotIcon('dropoff');

// --- Components ---

// CartoDB Light No Labels - Guaranteed Empty/Clean Map
const PRECISE_MAP_STYLE = "https://{s}.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}{r}.png";
const MAP_ATTRIBUTION = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>';

// 2. Bounds Fitter that is "Sticky" to the route
const ExactBounds: React.FC<{
    pickup: { lat: number; lng: number };
    dropoff: { lat: number; lng: number };
    padding?: number;
}> = ({ pickup, dropoff, padding = 100 }) => {
    const map = useMap();

    useEffect(() => {
        if (!map || !pickup || !dropoff) return;

        const bounds = L.latLngBounds([
            [pickup.lat, pickup.lng],
            [dropoff.lat, dropoff.lng]
        ]);

        map.fitBounds(bounds, {
            padding: [padding, padding],
            maxZoom: 16, // Zoom street view
            animate: true,
            duration: 1.5
        });

    }, [map, pickup, dropoff, padding]);

    return null;
};

// 3. Routing Machine (Exact Route)
const RouteLine: React.FC<{
    pickup: { lat: number; lng: number };
    dropoff: { lat: number; lng: number };
}> = ({ pickup, dropoff }) => {
    const map = useMap();
    const routingControlRef = useRef<any>(null);

    useEffect(() => {
        if (!map) return;

        // @ts-ignore
        const control = L.Routing.control({
            waypoints: [
                L.latLng(pickup.lat, pickup.lng),
                L.latLng(dropoff.lat, dropoff.lng)
            ],
            // @ts-ignore
            router: L.Routing.osrmv1({
                serviceUrl: 'https://router.project-osrm.org/route/v1',
                profile: 'driving',
                routingOptions: {
                    alternatives: false,
                    steps: false,
                    overview: 'full',
                    geometries: 'geojson'
                }
            }),
            lineOptions: {
                // PREMIUM BLACK THIN LINE
                styles: [
                    { color: '#000000', opacity: 1, weight: 3 }
                ],
                extendToWaypoints: true,
                missingRouteTolerance: 0,
                addWaypoints: false
            },
            show: false,
            addWaypoints: false,
            routeWhileDragging: false,
            fitSelectedRoutes: false,
            collapsible: false,
            // @ts-ignore
            createMarker: () => null
        });

        control.addTo(map);
        routingControlRef.current = control;

        const container = control.getContainer();
        if (container) container.style.display = 'none';

        return () => {
            // @ts-ignore
            if (map && routingControlRef.current) {
                try {
                    map.removeControl(routingControlRef.current);
                } catch (e) { }
            }
        };
    }, [map, pickup.lat, pickup.lng, dropoff.lat, dropoff.lng]);

    return null;
};

interface ExactRouteMapProps {
    pickup: { lat: number; lng: number; name?: string };
    dropoff: { lat: number; lng: number; name?: string };
    className?: string;
}

const ExactRouteMap: React.FC<ExactRouteMapProps> = ({
    pickup,
    dropoff,
    className
}) => {

    // Default center (midpoint)
    const center: [number, number] = [
        (pickup.lat + dropoff.lat) / 2,
        (pickup.lng + dropoff.lng) / 2
    ];

    return (
        <div className={`w-full h-full bg-slate-50 relative ${className}`}>
            <MapContainer
                center={center}
                zoom={16}
                scrollWheelZoom={true}
                className="w-full h-full z-0"
                zoomControl={false}
                attributionControl={false}
            >
                <TileLayer
                    url={PRECISE_MAP_STYLE}
                    attribution={MAP_ATTRIBUTION}
                />

                {/* 2. Route Line */}
                <RouteLine pickup={pickup} dropoff={dropoff} />

                {/* 3. Exact Markers (Premium Black Icons) */}
                <Marker
                    position={[pickup.lat, pickup.lng]}
                    icon={pickupIcon}
                    zIndexOffset={1000}
                >
                    <Tooltip direction="top" offset={[0, -12]} opacity={1} permanent className="!bg-white !border-0 !shadow-sm !text-xs !font-bold !px-2 !py-1 !rounded-md !text-slate-900 !font-sans">
                        {pickup.name || 'Pickup'}
                    </Tooltip>
                </Marker>

                <Marker
                    position={[dropoff.lat, dropoff.lng]}
                    icon={dropoffIcon}
                    zIndexOffset={1000}
                >
                    <Tooltip direction="top" offset={[0, -32]} opacity={1} permanent className="!bg-white !border-0 !shadow-sm !text-xs !font-bold !px-2 !py-1 !rounded-md !text-slate-900 !font-sans">
                        {dropoff.name || 'Dropoff'}
                    </Tooltip>
                </Marker>

                {/* 4. Auto-Fit Bounds */}
                <ExactBounds pickup={pickup} dropoff={dropoff} />

            </MapContainer>
        </div>
    );
};

export default ExactRouteMap;
