"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getReverseGeocode = exports.getPoiSuggestions = exports.getNearbyDrivers = exports.getDashboardData = void 0;
const jsonStore_1 = require("../utils/jsonStore");
const usersStore = new jsonStore_1.JsonStore('users.json');
const tripsStore = new jsonStore_1.JsonStore('trips.json');
const placesStore = new jsonStore_1.JsonStore('saved_places.json');
const promotionsStore = new jsonStore_1.JsonStore('promotions.json');
const vehiclesStore = new jsonStore_1.JsonStore('vehicles.json');
// Get aggregated dashboard data
const getDashboardData = async (req, res) => {
    try {
        const userId = req.headers['user-id'] || "1"; // Default to "1" for demo if not provided
        const allUsers = await usersStore.read();
        const user = allUsers.find((u) => u.id === userId) || allUsers[0]; // Fallback to first user
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        const allTrips = await tripsStore.read();
        const recentRides = allTrips
            .filter((t) => t.userId === user.id)
            .sort((a, b) => new Date(b.bookingTime).getTime() - new Date(a.bookingTime).getTime())
            .slice(0, 3); // Get last 3 rides
        const allPlaces = await placesStore.read();
        const savedPlaces = allPlaces.filter((p) => p.userId === user.id);
        const promotions = await promotionsStore.read();
        // Construct Dashboard Response
        const dashboardData = {
            user: {
                id: user.id,
                name: user.name,
                rating: user.rating,
                profileImage: user.profileImage
            },
            greeting: `Good ${new Date().getHours() < 12 ? 'Morning' : new Date().getHours() < 18 ? 'Afternoon' : 'Evening'}, ${user.name.split(' ')[0]}`,
            savedPlaces,
            recentRides,
            promotions
        };
        res.json(dashboardData);
    }
    catch (error) {
        console.error("Error fetching dashboard data:", error);
        res.status(500).json({ message: 'Error fetching dashboard data' });
    }
};
exports.getDashboardData = getDashboardData;
// Get nearby drivers (Mock Simulation)
const getNearbyDrivers = async (req, res) => {
    try {
        const { lat, lng } = req.query;
        const centerLat = parseFloat(lat) || 17.4485; // Default Hitech City
        const centerLng = parseFloat(lng) || 78.3908;
        // Generate 3-5 random drivers around the location
        const count = Math.floor(Math.random() * 3) + 3;
        const drivers = [];
        const vehicleTypes = ['Standard', 'Premium', 'XL', 'Bike', 'Auto'];
        for (let i = 0; i < count; i++) {
            // Random offset within ~2km
            const latOffset = (Math.random() - 0.5) * 0.02;
            const lngOffset = (Math.random() - 0.5) * 0.02;
            drivers.push({
                id: `drv-${i}`,
                lat: centerLat + latOffset,
                lng: centerLng + lngOffset,
                heading: Math.floor(Math.random() * 360),
                type: vehicleTypes[Math.floor(Math.random() * vehicleTypes.length)],
                eta: Math.floor(Math.random() * 5) + 2 // 2-7 mins
            });
        }
        res.json({ drivers });
    }
    catch (error) {
        res.status(500).json({ message: 'Error fetching nearby drivers' });
    }
};
exports.getNearbyDrivers = getNearbyDrivers;
// Search for places (Mock POI Database)
const getPoiSuggestions = async (req, res) => {
    try {
        const { query, lat, lng } = req.query;
        // Mock POI Data for Hyderabad
        const pois = [
            { id: 'poi-1', name: 'Rajiv Gandhi International Airport', address: 'Shamshabad, Hyderabad', lat: 17.2403, lng: 78.4294 },
            { id: 'poi-2', name: 'Charminar', address: 'Charminar Rd, Char Kaman, Ghansi Bazaar, Hyderabad', lat: 17.3616, lng: 78.4747 },
            { id: 'poi-3', name: 'Golconda Fort', address: 'Khair Complex, Ibrahim Bagh, Hyderabad', lat: 17.3833, lng: 78.4011 },
            { id: 'poi-4', name: 'Hitech City', address: 'Madhapor, Hyderabad, Telangana', lat: 17.4435, lng: 78.3772 },
            { id: 'poi-5', name: 'IKEA Hyderabad', address: 'Raidurg, Hyderabad, Telangana', lat: 17.4399, lng: 78.3727 },
            { id: 'poi-6', name: 'Inorbit Mall', address: 'Apiic Software Layout, Madhapur, Hyderabad', lat: 17.4348, lng: 78.3846 },
            { id: 'poi-7', name: 'Jubilee Hills', address: 'Jubilee Hills, Hyderabad', lat: 17.4311, lng: 78.4088 },
            { id: 'poi-8', name: 'Banjara Hills', address: 'Banjara Hills, Hyderabad', lat: 17.4123, lng: 78.4499 },
            { id: 'poi-9', name: 'Secunderabad Railway Station', address: 'Secunderabad', lat: 17.4344, lng: 78.5012 },
            { id: 'poi-10', name: 'KPHB Colony', address: 'Kukatpally, Hyderabad', lat: 17.4933, lng: 78.3914 },
            { id: 'poi-11', name: 'Gachibowli Stadium', address: 'Old Mumbai Hwy, Gachibowli, Hyderabad', lat: 17.4474, lng: 78.3512 },
            { id: 'poi-12', name: 'Durgam Cheruvu Secret Lake Park', address: 'Madhapur, Hyderabad', lat: 17.4267, lng: 78.3850 },
        ];
        let results = [];
        if (query) {
            const q = query.toLowerCase();
            results = pois.filter(p => p.name.toLowerCase().includes(q) ||
                p.address.toLowerCase().includes(q));
        }
        else {
            // If no query but location provided, return nearby popular places (Mock Logic)
            results = pois.slice(0, 5);
        }
        res.json({ suggestions: results });
    }
    catch (error) {
        res.status(500).json({ message: 'Error fetching suggestions' });
    }
};
exports.getPoiSuggestions = getPoiSuggestions;
// Get Reverse Geocode (Mock)
const getReverseGeocode = async (req, res) => {
    try {
        const { lat, lng } = req.query;
        // Simple mock response based on lat/lng ranges or just generic
        // In a real app, this would use Google Maps / Mapbox API
        res.json({
            address: `${parseFloat(lat).toFixed(3)}, ${parseFloat(lng).toFixed(3)}`,
            name: "Pinned Location"
        });
    }
    catch (error) {
        res.status(500).json({ message: 'Error reversing geocode' });
    }
};
exports.getReverseGeocode = getReverseGeocode;
