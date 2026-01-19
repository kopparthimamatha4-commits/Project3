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

export const getReverseGeocode = (req: Request, res: Response) => {
    // Mock reverse geocode - simplified
    res.json({
        success: true,
        data: {
            name: "Current Location",
            address: "Near Hitech City, Hyderabad"
        }
    });
};
