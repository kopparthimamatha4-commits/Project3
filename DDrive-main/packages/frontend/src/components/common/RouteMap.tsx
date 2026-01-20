import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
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

const RoutingMachine = ({ pickup, dropoff, stops = [] }: RouteMapProps) => {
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
                styles: [{ color: '#0f172a', opacity: 0.8, weight: 5 }],
                extendToWaypoints: false,
                missingRouteTolerance: 0
            },
            router: L.Routing.osrmv1({
                serviceUrl: 'https://router.project-osrm.org/route/v1'
            }),
            show: false,
            addWaypoints: false,
            fitSelectedRoutes: true,
            // @ts-ignore
            createMarker: function () { return null; }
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


const RouteMap: React.FC<RouteMapProps> = ({ pickup, dropoff, stops = [], driverLocation }) => {
    return (
        <MapContainer
            center={[pickup.lat, pickup.lng]}
            zoom={13}
            style={{ width: '100%', height: '100%', background: '#f1f5f9' }}
            zoomControl={false}
            dragging={true}
            touchZoom={true}
            doubleClickZoom={false}
            scrollWheelZoom={false}
        >
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
            />

            <Marker position={[pickup.lat, pickup.lng]} icon={pickupIcon}>
                <Popup className="font-sans font-bold text-xs">{pickup.name || "Pickup"}</Popup>
            </Marker>

            {stops.map((stop, i) => (
                <Marker key={i} position={[stop.lat, stop.lng]} icon={stopIcon}>
                    <Popup className="font-sans font-bold text-xs">{stop.name || `Stop ${i + 1}`}</Popup>
                </Marker>
            ))}

            <Marker position={[dropoff.lat, dropoff.lng]} icon={dropoffIcon}>
                <Popup className="font-sans font-bold text-xs">{dropoff.name || "Dropoff"}</Popup>
            </Marker>

            {driverLocation && (
                <Marker position={[driverLocation.lat, driverLocation.lng]} icon={driverIcon} zIndexOffset={100}>
                    <Popup className="font-sans font-bold text-xs">Driver</Popup>
                </Marker>
            )}

            <RoutingMachine pickup={pickup} dropoff={dropoff} stops={stops} />
        </MapContainer>
    );
};

export default RouteMap;
