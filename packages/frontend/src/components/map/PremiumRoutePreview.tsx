import React, { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import 'leaflet-routing-machine';

// --- Premium Minimal Icons ---

// Pickup Marker - Blue Circle (Google Maps style)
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
        iconAnchor: [6, 6], // Anchor at circle center
        popupAnchor: [0, -8]
    });
};

// Dropoff Marker - Red Location Pin (Google Maps style)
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
        iconAnchor: [7, 18], // Anchor at pin bottom point
        popupAnchor: [0, -18]
    });
};

// --- Map Components ---

// Premium Street View Map Style with Labels
const PREMIUM_MAP_STYLE = "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png";
const MAP_ATTRIBUTION = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>';

// Auto-fit bounds to show the route
const AutoFitBounds: React.FC<{
    pickup: { lat: number; lng: number };
    dropoff: { lat: number; lng: number };
}> = ({ pickup, dropoff }) => {
    const map = useMap();

    useEffect(() => {
        if (!map || !pickup || !dropoff) return;

        const bounds = L.latLngBounds([
            [pickup.lat, pickup.lng],
            [dropoff.lat, dropoff.lng]
        ]);

        // Fit bounds with padding for better view
        map.fitBounds(bounds, {
            padding: [60, 60],
            maxZoom: 16, // Street-level zoom
            animate: true,
            duration: 1.2
        });

    }, [map, pickup.lat, pickup.lng, dropoff.lat, dropoff.lng]);

    return null;
};

// Premium Thin Route Line (High Contrast, No Shadow)
const PremiumRouteLine: React.FC<{
    pickup: { lat: number; lng: number };
    dropoff: { lat: number; lng: number };
}> = ({ pickup, dropoff }) => {
    const map = useMap();
    const routingControlRef = useRef<any>(null);

    useEffect(() => {
        if (!map) return;

        // Validate coordinates
        const isValid = (n: any) => typeof n === 'number' && Number.isFinite(n);
        if (!isValid(pickup.lat) || !isValid(pickup.lng) || !isValid(dropoff.lat) || !isValid(dropoff.lng)) {
            console.error('[PremiumRouteLine] Invalid coordinates:', { pickup, dropoff });
            return;
        }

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
                    steps: true,
                    overview: 'full',
                    geometries: 'geojson'
                }
            }),
            lineOptions: {
                // THIN HIGH CONTRAST BLUE LINE - NO SHADOW
                styles: [
                    {
                        color: '#1e40af', // Deep blue for high contrast
                        opacity: 1,
                        weight: 3, // Thin line
                        className: 'route-line-premium' // Custom class for additional styling
                    }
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
            showAlternatives: false,
            // @ts-ignore
            createMarker: () => null // No default markers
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
        routingControlRef.current = control;

        // Hide the routing instructions panel
        const container = control.getContainer();
        if (container) container.style.display = 'none';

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
    }, [map, pickup.lat, pickup.lng, dropoff.lat, dropoff.lng]);

    return null;
};

// Map Resizer for responsive behavior
const MapResizer: React.FC = () => {
    const map = useMap();
    useEffect(() => {
        const resizeObserver = new ResizeObserver(() => {
            map.invalidateSize();
        });

        const container = map.getContainer();
        if (container) {
            resizeObserver.observe(container);
        }

        map.invalidateSize();

        return () => {
            resizeObserver.disconnect();
        };
    }, [map]);
    return null;
};

interface PremiumRoutePreviewProps {
    pickup: { lat: number; lng: number; name?: string };
    dropoff: { lat: number; lng: number; name?: string };
    className?: string;
}

const PremiumRoutePreview: React.FC<PremiumRoutePreviewProps> = ({
    pickup,
    dropoff,
    className
}) => {
    // Calculate center point
    const center: [number, number] = [
        (pickup.lat + dropoff.lat) / 2,
        (pickup.lng + dropoff.lng) / 2
    ];

    return (
        <div className={`w-full h-full bg-sky-50 relative ${className || ''}`}>
            <MapContainer
                center={center}
                zoom={14}
                scrollWheelZoom={true}
                className="w-full h-full z-0"
                zoomControl={false}
                attributionControl={false}
                style={{ background: '#e0f2fe' }} // Soft sky blue background
            >
                <MapResizer />

                {/* Premium Street View Tiles with Labels */}
                <TileLayer
                    url={PREMIUM_MAP_STYLE}
                    attribution={MAP_ATTRIBUTION}
                />

                {/* Premium Route Line */}
                <PremiumRouteLine pickup={pickup} dropoff={dropoff} />

                {/* Pickup Marker - Exact Position with Label */}
                <Marker
                    position={[pickup.lat, pickup.lng]}
                    icon={createPickupIconWithLabel(pickup.name)}
                    zIndexOffset={1000}
                />

                {/* Dropoff Marker - Exact Position with Label */}
                <Marker
                    position={[dropoff.lat, dropoff.lng]}
                    icon={createDropoffIconWithLabel(dropoff.name)}
                    zIndexOffset={1000}
                />

                {/* Auto-fit to route */}
                <AutoFitBounds pickup={pickup} dropoff={dropoff} />

            </MapContainer>

            {/* Custom CSS for route line (no shadow) */}
            <style jsx global>{`
                .route-line-premium {
                    filter: none !important;
                    box-shadow: none !important;
                }
            `}</style>
        </div>
    );
};

export default PremiumRoutePreview;
