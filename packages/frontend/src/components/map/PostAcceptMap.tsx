import React, { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import 'leaflet-routing-machine';

// --- Icons (Matching PremiumRoutePreview style) ---

const createPickupIconWithLabel = (name?: string) => {
    return new L.DivIcon({
        html: `
            <div class="relative flex items-center gap-2">
                <div class="relative flex items-center justify-center w-3 h-3">
                    <div class="absolute w-3 h-3 rounded-full" style="background-color: #4285F4;"></div>
                    <div class="absolute w-1.5 h-1.5 bg-white rounded-full"></div>
                </div>
                ${name ? `<span class="text-[10px] font-semibold text-slate-800 whitespace-nowrap leading-none">${name}</span>` : ''}
            </div>
        `,
        className: 'bg-transparent',
        iconSize: [200, 16],
        iconAnchor: [6, 6],
        popupAnchor: [0, -8]
    });
};

const createDropoffIconWithLabel = (name?: string) => {
    return new L.DivIcon({
        html: `
            <div class="relative flex items-center gap-2">
                <div class="relative flex items-center justify-center" style="width: 14px; height: 18px;">
                    <svg viewBox="0 0 24 32" fill="none" xmlns="http://www.w3.org/2000/svg" style="width: 14px; height: 18px;">
                        <path d="M12 0C7.03 0 3 4.03 3 9C3 15.75 12 24 12 24C12 24 21 15.75 21 9C21 4.03 16.97 0 12 0Z" fill="#EA4335"/>
                        <circle cx="12" cy="9" r="3" fill="white"/>
                    </svg>
                </div>
                ${name ? `<span class="text-[10px] font-semibold text-slate-800 whitespace-nowrap leading-none">${name}</span>` : ''}
            </div>
        `,
        className: 'bg-transparent',
        iconSize: [200, 20],
        iconAnchor: [7, 18],
        popupAnchor: [0, -18]
    });
};

const createDriverIcon = () => {
    return new L.DivIcon({
        html: `
            <div class="relative flex items-center justify-center">
                <div class="absolute w-8 h-8 bg-blue-500/20 rounded-full animate-ping"></div>
                <!-- Outer Shadow/Ring -->
                <div class="absolute w-5 h-5 bg-white rounded-full shadow-md z-10 flex items-center justify-center">
                     <!-- Core Dot -->
                     <div class="w-3.5 h-3.5 bg-blue-600 rounded-full border-2 border-white"></div>
                </div>
            </div>
        `,
        className: 'bg-transparent',
        iconSize: [32, 32],
        iconAnchor: [16, 16]
    });
};

// --- Map Constants ---

const PREMIUM_MAP_STYLE = "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png";
const MAP_ATTRIBUTION = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>';

// --- Internal Components ---

const AutoFitParams: React.FC<{
    points: { lat: number; lng: number }[];
}> = ({ points }) => {
    const map = useMap();

    useEffect(() => {
        if (!map || points.length < 2) return;

        const bounds = L.latLngBounds(points.map(p => [p.lat, p.lng]));
        map.fitBounds(bounds, {
            padding: [60, 60],
            maxZoom: 16,
            animate: true,
            duration: 1.2
        });

    }, [map, JSON.stringify(points)]);

    return null;
};

const RoutingSegment: React.FC<{
    start: { lat: number; lng: number };
    end: { lat: number; lng: number };
    color: string;
    weight?: number;
    opacity?: number;
    dashArray?: string;
}> = ({ start, end, color, weight = 3, opacity = 1, dashArray }) => {
    const map = useMap();
    const routingControlRef = useRef<any>(null);

    useEffect(() => {
        if (!map) return;

        // @ts-ignore
        const control = L.Routing.control({
            waypoints: [L.latLng(start.lat, start.lng), L.latLng(end.lat, end.lng)],
            // @ts-ignore
            router: L.Routing.osrmv1({
                serviceUrl: 'https://router.project-osrm.org/route/v1',
                profile: 'driving'
            }),
            lineOptions: {
                styles: [{ color, opacity, weight, dashArray }],
                extendToWaypoints: true,
                addWaypoints: false,
                missingRouteTolerance: 0
            },
            show: false,
            addWaypoints: false,
            createMarker: () => null
        } as any);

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
        routingControlRef.current = control;

        const container = control.getContainer();
        if (container) container.style.display = 'none';

        return () => {
            if (map && routingControlRef.current) {
                try {
                    map.removeControl(routingControlRef.current);
                } catch (e) { }
                routingControlRef.current = null;
            }
        };
    }, [map, start.lat, start.lng, end.lat, end.lng, color, weight, opacity, dashArray]);

    return null;
};

const MapResizer: React.FC = () => {
    const map = useMap();
    useEffect(() => {
        const resizeObserver = new ResizeObserver(() => map.invalidateSize());
        const container = map.getContainer();
        if (container) resizeObserver.observe(container);
        map.invalidateSize();
        return () => resizeObserver.disconnect();
    }, [map]);
    return null;
};

// --- Main Components ---

export interface PostAcceptMapProps {
    pickup: { lat: number; lng: number; name?: string };
    dropoff: { lat: number; lng: number; name?: string };
    driverLocation: { lat: number; lng: number };
    className?: string;
}

export const PostAcceptMap: React.FC<PostAcceptMapProps> = ({
    pickup,
    dropoff,
    driverLocation,
    className
}) => {
    const center: [number, number] = [pickup.lat, pickup.lng];

    return (
        <div className={`w-full h-full bg-sky-50 relative ${className || ''}`}>
            <MapContainer
                center={center}
                zoom={14}
                scrollWheelZoom={true}
                className="w-full h-full z-0"
                zoomControl={false}
                attributionControl={false}
                style={{ background: '#e0f2fe' }}
            >
                <MapResizer />
                <TileLayer url={PREMIUM_MAP_STYLE} attribution={MAP_ATTRIBUTION} />

                {/* Main Route: Pickup to Dropoff (High Contrast Blue) */}
                <RoutingSegment
                    start={pickup}
                    end={dropoff}
                    color="#1e40af"
                    weight={3}
                />

                {/* Driver to Pickup Route (Thin, Different Color - Slate Blue) */}
                <RoutingSegment
                    start={driverLocation}
                    end={pickup}
                    color="#3b82f6"
                    weight={2}
                    opacity={0.8}
                />

                {/* Pickup Marker */}
                <Marker position={[pickup.lat, pickup.lng]} icon={createPickupIconWithLabel(pickup.name)} zIndexOffset={1000} />

                {/* Dropoff Marker */}
                <Marker position={[dropoff.lat, dropoff.lng]} icon={createDropoffIconWithLabel(dropoff.name)} zIndexOffset={1000} />

                {/* Driver Marker */}
                <Marker position={[driverLocation.lat, driverLocation.lng]} icon={createDriverIcon()} zIndexOffset={1100} />

                {/* Auto-fit to show all three points */}
                <AutoFitParams points={[driverLocation, pickup, dropoff]} />
            </MapContainer>
        </div>
    );
};
