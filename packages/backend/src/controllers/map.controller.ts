import { Request, Response } from 'express';

// Mock Data for Suggestions
const HYDERABAD_LOCATIONS = [
    { name: "KPHB Colony", address: "Kukatpally, Hyderabad", coords: { lat: 17.4933, lng: 78.4017 } },
    { name: "Hitech City", address: "Madhapur, Hyderabad", coords: { lat: 17.4435, lng: 78.3772 } },
    { name: "Gachibowli", address: "Gachibowli, Hyderabad", coords: { lat: 17.4401, lng: 78.3489 } },
    { name: "Madhapur", address: "Madhapur, Hyderabad", coords: { lat: 17.4486, lng: 78.3908 } },
    { name: "Jubilee Hills", address: "Jubilee Hills, Hyderabad", coords: { lat: 17.4326, lng: 78.4071 } },
    { name: "Banjara Hills", address: "Banjara Hills, Hyderabad", coords: { lat: 17.4138, lng: 78.4398 } },
    { name: "Kondapur", address: "Kondapur, Hyderabad", coords: { lat: 17.4622, lng: 78.3674 } },
    { name: "Miyapur", address: "Miyapur, Hyderabad", coords: { lat: 17.4968, lng: 78.3614 } },
    { name: "Secunderabad", address: "Secunderabad, Hyderabad", coords: { lat: 17.4399, lng: 78.4983 } },
    { name: "Charminar", address: "Old City, Hyderabad", coords: { lat: 17.3616, lng: 78.4747 } },
    { name: "RGIA Airport", address: "Shamshabad, Hyderabad", coords: { lat: 17.2403, lng: 78.4294 } }
];

export const searchPlaces = (req: Request, res: Response) => {
    try {
        const { q } = req.query;
        if (!q || typeof q !== 'string') {
            return res.json({ success: true, data: [] });
        }

        const queryLower = q.toLowerCase();
        const results = HYDERABAD_LOCATIONS.filter(loc =>
            loc.name.toLowerCase().includes(queryLower) ||
            loc.address.toLowerCase().includes(queryLower)
        );

        res.json({
            success: true,
            data: results.slice(0, 5) // Limit to 5
        });

    } catch (error) {
        res.status(500).json({ success: false, message: "Search failed" });
    }
};

export const getReverseGeocode = async (req: Request, res: Response) => {
    try {
        const { lat, lng } = req.query;

        if (!lat || !lng) {
            return res.status(400).json({ success: false, message: "Latitude and Longitude are required" });
        }

        const latVal = parseFloat(lat as string);
        const lngVal = parseFloat(lng as string);

        // Try using OpenStreetMap Nominatim (Free, no key required for low usage)
        // User-Agent is required by valid usage policy
        try {
            const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latVal}&lon=${lngVal}`, {
                headers: {
                    'User-Agent': 'DeepVibeApp/1.0'
                }
            });

            if (response.ok) {
                const data = await response.json();
                if (data && data.display_name) {
                    const address = data.address;
                    // Prioritize more granular area names for "Area name" requirement
                    const areaName = address.neighbourhood ||
                        address.suburb ||
                        address.residential ||
                        address.retail ||
                        address.commercial ||
                        address.road ||
                        address.city ||
                        address.town ||
                        address.village ||
                        address.county ||
                        "Unknown Location";

                    return res.json({
                        success: true,
                        data: {
                            name: areaName,
                            address: data.display_name,
                            full: data
                        }
                    });
                }
            }
        } catch (fetchError) {
            console.warn("Geocoding fetch failed, falling back to mock logic", fetchError);
        }

        // Fallback Mock Logic (if external API fails or is blocked)
        let mockAddress = "Unknown Location";
        let mockName = "Pinned Location";

        // Simple rough check for Hyderabad context (since previous data was hyd)
        if (latVal > 17.0 && latVal < 18.0 && lngVal > 78.0 && lngVal < 79.0) {
            mockAddress = `Near Hitech City, Hyderabad (${latVal.toFixed(4)}, ${lngVal.toFixed(4)})`;
            mockName = "Current Area";
        } else {
            mockAddress = `Location at ${latVal.toFixed(4)}, ${lngVal.toFixed(4)}`;
            mockName = "Detected Area";
        }

        res.json({
            success: true,
            data: {
                name: mockName,
                address: mockAddress
            }
        });

    } catch (error) {
        console.error("Geocoding error", error);
        res.status(500).json({ success: false, message: "Reverse geocoding failed" });
    }
};
