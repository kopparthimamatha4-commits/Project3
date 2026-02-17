import { Request, Response } from 'express';
import axios from 'axios';

// Enhanced Precision Locations Database
const KNOWN_LOCATIONS: Record<string, { lat: number; lng: number; address: string; type: string }> = {
    // IT Corridor Hubs
    'ikea hyderabad': { lat: 17.43746, lng: 78.37340, address: 'IKEA Hyderabad, Raidurg, Hyderabad, Telangana', type: 'mall' }, // Main Entrance/Pick-up
    'inorbit mall': { lat: 17.43320, lng: 78.38960, address: 'Inorbit Mall, Madhapur, Hyderabad, Telangana', type: 'mall' }, // Main Gate
    'mindspace': { lat: 17.44230, lng: 78.38000, address: 'Mindspace IT Park, Madhapur, Hyderabad, Telangana', type: 'office' },
    'cyber towers': { lat: 17.45040, lng: 78.38070, address: 'Cyber Towers, Hitech City, Hyderabad, Telangana', type: 'landmark' },
    'raidurg metro station': { lat: 17.43670, lng: 78.38130, address: 'Raidurg Metro Station, Raidurg, Hyderabad, Telangana', type: 'transit' },

    // Residential Areas (Generic Centers)
    'madhapur': { lat: 17.4483, lng: 78.3915, address: 'Madhapur, Hyderabad, Telangana', type: 'area' },
    'jubilee hills': { lat: 17.4311, lng: 78.4069, address: 'Jubilee Hills, Hyderabad, Telangana', type: 'area' },
    'gachibowli': { lat: 17.4401, lng: 78.3489, address: 'Gachibowli, Hyderabad, Telangana', type: 'area' },
    'hitech city': { lat: 17.4474, lng: 78.3762, address: 'Hitech City, Hyderabad, Telangana', type: 'area' },
    'film nagar': { lat: 17.4123, lng: 78.4382, address: 'Film Nagar, Hyderabad, Telangana', type: 'area' },
    'kondapur': { lat: 17.4622, lng: 78.3568, address: 'Kondapur, Hyderabad, Telangana', type: 'area' },

    // Landmarks
    'charminar': { lat: 17.3616, lng: 78.4747, address: 'Charminar, Hyderabad, Telangana', type: 'landmark' },
    'secunderabad': { lat: 17.4399, lng: 78.5025, address: 'Secunderabad Junction, Telangana', type: 'transit' },
};

export class LocationController {

    // GET /api/locations/search?q=query
    async searchLocations(req: Request, res: Response) {
        try {
            const query = (req.query.q as string || '').toLowerCase().trim();

            if (!query) {
                return res.status(400).json({ error: 'Query is required' });
            }

            // 1. Check Specific Known Locations (High Precision)
            const exactMatch = KNOWN_LOCATIONS[query];
            if (exactMatch) {
                return res.json([exactMatch]);
            }

            // 2. Fuzzy Search in Known Locations
            // We check if the Key is in the Query (e.g., "inorbit mall" in "inorbit mall, madhapur")
            // OR if the Query is in the Key (e.g., "ikea" in "ikea hyderabad")
            const knownMatches = Object.entries(KNOWN_LOCATIONS)
                .filter(([key]) => key.includes(query) || query.includes(key))
                .sort((a, b) => {
                    // Prefer exact matches or longer key matches (more specific)
                    if (a[0] === query) return -1;
                    if (b[0] === query) return 1;
                    return b[0].length - a[0].length;
                })
                .map(([name, data]) => ({
                    name: data.address.split(',')[0], // Use the friendly name from address or key
                    ...data
                }));

            if (knownMatches.length > 0) {
                // Determine if we should still fallback to geocoder for diverse results
                // For now, return known matches first
                return res.json(knownMatches);
            }

            // 3. Fallback to Nominatim (Real Geocoder)
            // Note: In production, use Google Places API or Mapbox
            const nominatimUrl = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query + ', Hyderabad, Telangana')}&limit=5&addressdetails=1`;

            // Add a proper User-Agent as required by Nominatim usage policy
            const headers = { 'User-Agent': 'DeepVibeDriverApp/1.0' };

            const geoRes = await axios.get(nominatimUrl, { headers });

            // Axios returns data directly, and throws on bad status
            const geoData: any[] = geoRes.data;

            const results = geoData.map((item: any) => ({
                name: item.display_name.split(',')[0], // Simple name
                lat: parseFloat(item.lat),
                lng: parseFloat(item.lon),
                address: item.display_name,
                type: item.type
            }));

            res.json(results);

        } catch (error) {
            console.error('Location search error:', error);
            res.status(500).json({ error: 'Failed to search locations' });
        }
    }

    // POST /api/locations/resolve
    // Resolve precise coordinates for a given place name (or refine existing ones)
    async resolveLocation(req: Request, res: Response) {
        try {
            const { name, lat, lng } = req.body;

            if (!name) return res.status(400).json({ error: 'Name is required' });

            const query = name.toLowerCase().trim();
            const known = KNOWN_LOCATIONS[query];

            if (known) {
                return res.json(known);
            }

            // If coordinates provided, just return them as confirmed (or adjust slightly if needed logic existed)
            if (lat && lng) {
                return res.json({ name, lat, lng, address: name, type: 'custom' });
            }

            // Fallback Search
            // Reuse search logic or just fail gracefully
            return res.status(404).json({ error: 'Location not found in precision database' });

        } catch (error) {
            console.error('Location resolve error:', error);
            res.status(500).json({ error: 'Failed to resolve location' });
        }
    }
}
