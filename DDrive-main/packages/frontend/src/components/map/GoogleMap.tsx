import React, { useState, useCallback, useEffect, useRef } from 'react';
import { GoogleMap, useJsApiLoader, Marker, DirectionsRenderer, InfoWindow } from '@react-google-maps/api';
import { Loader2 } from 'lucide-react';

// Map Styles (Minimal/Dark Mode Friendly)
const mapStyles = [
    {
        "elementType": "geometry",
        "stylers": [{ "color": "#242f3e" }]
    },
    {
        "elementType": "labels.text.stroke",
        "stylers": [{ "color": "#242f3e" }]
    },
    {
        "elementType": "labels.text.fill",
        "stylers": [{ "color": "#746855" }]
    },
    {
        "featureType": "administrative.locality",
        "elementType": "labels.text.fill",
        "stylers": [{ "color": "#d59563" }]
    },
    {
        "featureType": "poi",
        "elementType": "labels.text.fill",
        "stylers": [{ "color": "#d59563" }]
    },
    {
        "featureType": "poi.park",
        "elementType": "geometry",
        "stylers": [{ "color": "#263c3f" }]
    },
    {
        "featureType": "poi.park",
        "elementType": "labels.text.fill",
        "stylers": [{ "color": "#6b9a76" }]
    },
    {
        "featureType": "road",
        "elementType": "geometry",
        "stylers": [{ "color": "#38414e" }]
    },
    {
        "featureType": "road",
        "elementType": "geometry.stroke",
        "stylers": [{ "color": "#212a37" }]
    },
    {
        "featureType": "road",
        "elementType": "labels.text.fill",
        "stylers": [{ "color": "#9ca5b3" }]
    },
    {
        "featureType": "road.highway",
        "elementType": "geometry",
        "stylers": [{ "color": "#746855" }]
    },
    {
        "featureType": "road.highway",
        "elementType": "geometry.stroke",
        "stylers": [{ "color": "#1f2835" }]
    },
    {
        "featureType": "road.highway",
        "elementType": "labels.text.fill",
        "stylers": [{ "color": "#f3d19c" }]
    },
    {
        "featureType": "transit",
        "elementType": "geometry",
        "stylers": [{ "color": "#2f3948" }]
    },
    {
        "featureType": "transit.station",
        "elementType": "labels.text.fill",
        "stylers": [{ "color": "#d59563" }]
    },
    {
        "featureType": "water",
        "elementType": "geometry",
        "stylers": [{ "color": "#17263c" }]
    },
    {
        "featureType": "water",
        "elementType": "labels.text.fill",
        "stylers": [{ "color": "#515c6d" }]
    },
    {
        "featureType": "water",
        "elementType": "labels.text.stroke",
        "stylers": [{ "color": "#17263c" }]
    }
];

interface LatLng {
    lat: number;
    lng: number;
}

interface MapProps {
    center?: LatLng;
    zoom?: number;
    pickup?: LatLng | null;
    dropoff?: LatLng | null;
    driverLocation?: LatLng | null;
    routePolyline?: string; // Encoded polyline if available
    isDriverMatched?: boolean;
    tripStatus?: string;
}

const containerStyle = {
    width: '100%',
    height: '100%'
};

// Default center (Hyderabad)
const defaultCenter = {
    lat: 17.3850,
    lng: 78.4867
};

export default function GoogleMapComponent({
    center = defaultCenter,
    zoom = 13,
    pickup,
    dropoff,
    driverLocation,
    isDriverMatched,
    tripStatus,
    isLoaded,
    loadError
}: MapProps & { isLoaded: boolean, loadError?: Error }) {

    // Internal state for map instance
    const [map, setMap] = useState<google.maps.Map | null>(null);
    const [directionsResponse, setDirectionsResponse] = useState<google.maps.DirectionsResult | null>(null);

    const onLoad = useCallback(function callback(map: google.maps.Map) {
        setMap(map);
    }, []);

    const onUnmount = useCallback(function callback(map: google.maps.Map) {
        setMap(null);
    }, []);

    // Calculate Route when pickup and dropoff are available
    useEffect(() => {
        if (isLoaded && pickup && dropoff && window.google) {
            const directionsService = new window.google.maps.DirectionsService();

            directionsService.route({
                origin: pickup,
                destination: dropoff,
                travelMode: window.google.maps.TravelMode.DRIVING,
                avoidTolls: false
            }, (result, status) => {
                if (status === window.google.maps.DirectionsStatus.OK) {
                    setDirectionsResponse(result);
                } else {
                    console.error(`error fetching directions ${result}`);
                }
            });
        } else {
            setDirectionsResponse(null);
        }
    }, [isLoaded, pickup, dropoff]);

    // Update map view to fit bounds of route or points
    useEffect(() => {
        if (map && isLoaded && window.google) {
            const bounds = new window.google.maps.LatLngBounds();
            let hasPoints = false;

            if (pickup) {
                bounds.extend(pickup);
                hasPoints = true;
            }
            if (dropoff) {
                bounds.extend(dropoff);
                hasPoints = true;
            }
            if (driverLocation) {
                bounds.extend(driverLocation);
                hasPoints = true;
            }

            if (hasPoints) {
                map.fitBounds(bounds);
                // Adjust zoom slightly if it's too close or just one point
                const listener = google.maps.event.addListenerOnce(map, "idle", () => {
                    if (map.getZoom()! > 16) map.setZoom(16);
                });
            } else {
                map.setCenter(center);
                map.setZoom(zoom);
            }
        }
    }, [map, center, zoom, pickup, dropoff, driverLocation, isLoaded]);

    if (loadError) {
        return (
            <div className="flex items-center justify-center h-full w-full bg-slate-900 text-white p-4 text-center">
                <div>
                    <p className="text-red-400 font-bold mb-2">Map Unavailable</p>
                    <p className="text-sm text-slate-400">Error loading Google Maps API. Please check your network or API key configuration.</p>
                </div>
            </div>
        );
    }

    if (!isLoaded) {
        return (
            <div className="flex items-center justify-center h-full w-full bg-slate-900">
                <div className="flex flex-col items-center">
                    <Loader2 className="w-8 h-8 text-blue-500 animate-spin mb-2" />
                    <p className="text-slate-400 text-sm">Initializing Map...</p>
                </div>
            </div>
        );
    }

    return (
        <GoogleMap
            mapContainerStyle={containerStyle}
            center={center}
            zoom={zoom}
            onLoad={onLoad}
            onUnmount={onUnmount}
            options={{
                styles: mapStyles,
                disableDefaultUI: false,
                zoomControl: true,
                mapTypeControl: false,
                streetViewControl: false,
                fullscreenControl: false,
                clickableIcons: false,
            }}
        >
            {/* Directions Renderer */}
            {directionsResponse && (
                <DirectionsRenderer
                    options={{
                        directions: directionsResponse,
                        suppressMarkers: true, // We will use custom markers
                        polylineOptions: {
                            strokeColor: "#3b82f6", // Blue
                            strokeOpacity: 0.8,
                            strokeWeight: 5,
                        }
                    }}
                />
            )}

            {/* Pickup Marker */}
            {pickup && (
                <Marker
                    position={pickup}
                    icon={{
                        path: "M12 2C7.58 2 4 5.58 4 10C4 15.5 12 22 12 22C12 22 20 15.5 20 10C20 5.58 16.42 2 12 2Z",
                        fillColor: "#10B981", // Green
                        fillOpacity: 1,
                        strokeWeight: 2,
                        strokeColor: "#ffffff",
                        scale: 1.5,
                        anchor: new window.google.maps.Point(12, 22),
                    }}
                    label={{
                        text: "P",
                        color: "white",
                        fontSize: "12px",
                        fontWeight: "bold"
                    }}
                />
            )}

            {/* Dropoff Marker */}
            {dropoff && (
                <Marker
                    position={dropoff}
                    icon={{
                        path: "M12 2C7.58 2 4 5.58 4 10C4 15.5 12 22 12 22C12 22 20 15.5 20 10C20 5.58 16.42 2 12 2Z",
                        fillColor: "#EF4444", // Red
                        fillOpacity: 1,
                        strokeWeight: 2,
                        strokeColor: "#ffffff",
                        scale: 1.5,
                        anchor: new window.google.maps.Point(12, 22),
                    }}
                    label={{
                        text: "D",
                        color: "white",
                        fontSize: "12px",
                        fontWeight: "bold"
                    }}
                />
            )}

            {/* Driver Marker */}
            {driverLocation && (
                <Marker
                    position={driverLocation}
                    icon={{
                        // Simple Car Icon Path
                        path: "M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z",
                        fillColor: "#F59E0B", // Amber
                        fillOpacity: 1,
                        strokeWeight: 1,
                        strokeColor: "#000000",
                        scale: 1.2,
                        anchor: new window.google.maps.Point(12, 12),
                    }}
                />
            )}
        </GoogleMap>
    );
}
