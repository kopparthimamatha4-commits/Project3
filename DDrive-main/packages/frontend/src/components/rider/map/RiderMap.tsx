import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default Leaflet marker icon not showing up
// This code must run on client side only
const fixLeafletIcons = () => {
    delete (L.Icon.Default.prototype as any)._getIconUrl;
    L.Icon.Default.mergeOptions({
        iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
        iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
        shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
    });
};

// Start fixing icons immediately if window exists
if (typeof window !== 'undefined') {
    fixLeafletIcons();
}

const iconPerson = new L.Icon({
    iconUrl: 'https://cdn-icons-png.flaticon.com/512/684/684908.png',
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32]
});

const iconCar = new L.Icon({
    iconUrl: 'https://cdn-icons-png.flaticon.com/512/3097/3097136.png', // Generic Car
    iconSize: [32, 32],
    iconAnchor: [16, 16],
    rotationAngle: 90
} as any); // Type cast for rotationAngle plugin if used, or just ignore

// Component to handle map view updates
const RecenterAutomatically = ({ lat, lng }: { lat: number; lng: number }) => {
    const map = useMap();
    useEffect(() => {
        if (map) {
            map.setView([lat, lng]);
        }
    }, [lat, lng, map]);
    return null;
};

interface RiderMapProps {
    pickup?: { lat: number; lng: number } | null;
    dropoff?: { lat: number; lng: number } | null;
    drivers?: Array<{ id: string; lat: number; lng: number; type: string }>;
    currentLocation?: { lat: number; lng: number };
}

const RiderMap: React.FC<RiderMapProps> = ({ pickup, dropoff, drivers, currentLocation }) => {
    // Default center (Hyderabad)
    const defaultCenter = { lat: 17.4435, lng: 78.3772 };
    const center = pickup || currentLocation || defaultCenter;

    return (
        <div className="w-full h-full bg-slate-100 dark:bg-slate-900 relative">
            <MapContainer
                center={[center.lat, center.lng]}
                zoom={14}
                scrollWheelZoom={true}
                className="w-full h-full z-0"
                zoomControl={false}
            >
                <TileLayer
                    url={`https://api.maptiler.com/maps/streets-v2/{z}/{x}/{y}.png?key=${process.env.NEXT_PUBLIC_MAPTILER_API_KEY || 'get_your_own_key'}`}
                    attribution='&copy; <a href="https://www.maptiler.com/copyright/" target="_blank">&copy; MapTiler</a>'
                />

                {/* Pickup Marker */}
                {pickup && (
                    <Marker position={[pickup.lat, pickup.lng]} icon={iconPerson}>
                        <Popup>Pickup Location</Popup>
                    </Marker>
                )}

                {/* Dropoff Marker */}
                {dropoff && (
                    <Marker position={[dropoff.lat, dropoff.lng]}>
                        <Popup>Destination</Popup>
                    </Marker>
                )}

                {/* Drivers */}
                {drivers && drivers.map(driver => (
                    <Marker
                        key={driver.id}
                        position={[driver.lat, driver.lng]}
                        icon={iconCar}
                    >
                        <Popup>Driver {driver.id}</Popup>
                    </Marker>
                ))}

                {/* Route Line (Simple straight line for now) */}
                {pickup && dropoff && (
                    <Polyline
                        positions={[
                            [pickup.lat, pickup.lng],
                            [dropoff.lat, dropoff.lng]
                        ]}
                        color="#2D4A53"
                        weight={4}
                        dashArray="10, 10"
                    />
                )}

                <RecenterAutomatically lat={center.lat} lng={center.lng} />
            </MapContainer>
        </div>
    );
};

export default RiderMap;
