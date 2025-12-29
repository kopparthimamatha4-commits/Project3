"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getSettings = exports.updateSettings = exports.getSupportTickets = exports.submitSupportTicket = exports.addMoneyToWallet = exports.getWallet = exports.deleteSavedPlace = exports.updateSavedPlace = exports.addSavedPlace = exports.updateProfile = exports.getProfile = exports.cancelRide = exports.rateRide = exports.getRideById = exports.getRides = exports.deleteNotification = exports.markNotificationAsRead = exports.getNotifications = exports.getDashboardData = void 0;
const path_1 = __importDefault(require("path"));
const fs_1 = __importDefault(require("fs"));
// Helper to read/write JSON data
const getDataPath = (filename) => path_1.default.join(__dirname, '../data', filename);
const readData = (filename) => {
    const dataPath = getDataPath(filename);
    if (fs_1.default.existsSync(dataPath)) {
        try {
            return JSON.parse(fs_1.default.readFileSync(dataPath, 'utf-8'));
        }
        catch (e) {
            console.error(`Error parsing ${filename}:`, e);
            return null;
        }
    }
    return null;
};
const writeData = (filename, data) => {
    const dataPath = getDataPath(filename);
    const dir = path_1.default.dirname(dataPath);
    if (!fs_1.default.existsSync(dir)) {
        fs_1.default.mkdirSync(dir, { recursive: true });
    }
    fs_1.default.writeFileSync(dataPath, JSON.stringify(data, null, 2));
};
// ==================== DASHBOARD ====================
const getDashboardData = (req, res) => {
    try {
        const { userId } = req.params;
        const dashboardData = {
            stats: {
                totalRides: 47,
                thisMonth: 12,
                totalSpent: 4250,
                avgRating: 4.8
            },
            recentRides: [
                {
                    id: 'R-1234',
                    from: 'Hitech City',
                    to: 'Jubilee Hills',
                    date: '2025-12-22',
                    time: '5:30 PM',
                    amount: '₹245',
                    status: 'completed',
                    driver: {
                        name: 'Rajesh Kumar',
                        rating: 4.8,
                        vehicle: 'Swift Dzire - TS09AB1234'
                    }
                },
                {
                    id: 'R-1235',
                    from: 'Gachibowli',
                    to: 'Kukatpally',
                    date: '2025-12-21',
                    time: '2:30 PM',
                    amount: '₹320',
                    status: 'completed',
                    driver: {
                        name: 'Suresh Reddy',
                        rating: 4.9,
                        vehicle: 'Honda City - TS10CD5678'
                    }
                },
                {
                    id: 'R-1236',
                    from: 'Madhapur',
                    to: 'Secunderabad',
                    date: '2025-12-23',
                    time: '10:00 AM',
                    amount: '₹280',
                    status: 'scheduled',
                    driver: null
                }
            ],
            activitySummary: {
                period: 'month',
                totalRides: 12,
                totalDistance: '145 km',
                totalSpent: '₹1,850'
            }
        };
        res.json({
            success: true,
            data: dashboardData
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to fetch dashboard data'
        });
    }
};
exports.getDashboardData = getDashboardData;
// ==================== NOTIFICATIONS ====================
const getNotifications = (req, res) => {
    try {
        const { userId } = req.params;
        let data = readData('rider-notifications.json');
        if (!data) {
            data = {
                notifications: [
                    {
                        id: '1',
                        userId,
                        type: 'ride_completed',
                        title: 'Ride Completed',
                        message: 'Your ride to Jubilee Hills has been completed. Total fare: ₹245',
                        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
                        read: false,
                        details: {
                            rideId: 'R-1234',
                            amount: '₹245',
                            driver: 'Rajesh Kumar'
                        }
                    },
                    {
                        id: '2',
                        userId,
                        type: 'payment_success',
                        title: 'Payment Successful',
                        message: 'Your payment of ₹245 has been processed successfully.',
                        timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
                        read: false,
                        details: {
                            amount: '₹245',
                            method: 'Wallet'
                        }
                    }
                ]
            };
            writeData('rider-notifications.json', data);
        }
        const userNotifications = data.notifications.filter((n) => n.userId === userId);
        res.json({
            success: true,
            data: userNotifications
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to fetch notifications'
        });
    }
};
exports.getNotifications = getNotifications;
const markNotificationAsRead = (req, res) => {
    try {
        const { id } = req.params;
        const data = readData('rider-notifications.json');
        if (!data) {
            return res.status(404).json({
                success: false,
                message: 'Notifications not found'
            });
        }
        const notificationIndex = data.notifications.findIndex((n) => n.id === id);
        if (notificationIndex === -1) {
            return res.status(404).json({
                success: false,
                message: 'Notification not found'
            });
        }
        data.notifications[notificationIndex].read = true;
        writeData('rider-notifications.json', data);
        res.json({
            success: true,
            data: data.notifications[notificationIndex]
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to mark notification as read'
        });
    }
};
exports.markNotificationAsRead = markNotificationAsRead;
const deleteNotification = (req, res) => {
    try {
        const { id } = req.params;
        const data = readData('rider-notifications.json');
        if (!data) {
            return res.status(404).json({
                success: false,
                message: 'Notifications not found'
            });
        }
        data.notifications = data.notifications.filter((n) => n.id !== id);
        writeData('rider-notifications.json', data);
        res.json({
            success: true,
            message: 'Notification deleted successfully'
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to delete notification'
        });
    }
};
exports.deleteNotification = deleteNotification;
// ==================== RIDES ====================
const getRides = (req, res) => {
    try {
        const { userId } = req.params;
        const { status } = req.query;
        let data = readData('rider-rides.json');
        if (!data) {
            data = {
                rides: [
                    {
                        id: 'R-1234',
                        userId,
                        from: 'Hitech City',
                        to: 'Jubilee Hills',
                        fromCoords: { lat: 17.4485, lng: 78.3908 },
                        toCoords: { lat: 17.4399, lng: 78.4029 },
                        date: '2025-12-22',
                        time: '5:30 PM',
                        amount: '₹245',
                        distance: '8.5 km',
                        duration: '25 min',
                        status: 'completed',
                        paymentMethod: 'Wallet',
                        driver: {
                            name: 'Rajesh Kumar',
                            phone: '+91 98765 43210',
                            rating: 4.8,
                            totalRides: 1250,
                            photo: null
                        },
                        vehicle: {
                            model: 'Swift Dzire',
                            number: 'TS09AB1234',
                            color: 'White'
                        },
                        fareBreakdown: {
                            baseFare: 50,
                            distanceFare: 145,
                            timeFare: 30,
                            tax: 20,
                            total: 245
                        },
                        rated: true,
                        rating: 5
                    }
                ]
            };
            writeData('rider-rides.json', data);
        }
        let rides = data.rides.filter((r) => r.userId === userId);
        if (status && status !== 'all') {
            rides = rides.filter((r) => r.status === status);
        }
        res.json({
            success: true,
            data: rides
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to fetch rides'
        });
    }
};
exports.getRides = getRides;
const getRideById = (req, res) => {
    try {
        const { id } = req.params;
        const data = readData('rider-rides.json');
        if (!data) {
            return res.status(404).json({
                success: false,
                message: 'Ride not found'
            });
        }
        const ride = data.rides.find((r) => r.id === id);
        if (!ride) {
            return res.status(404).json({
                success: false,
                message: 'Ride not found'
            });
        }
        res.json({
            success: true,
            data: ride
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to fetch ride details'
        });
    }
};
exports.getRideById = getRideById;
const rateRide = (req, res) => {
    try {
        const { id } = req.params;
        const { rating, feedback } = req.body;
        const data = readData('rider-rides.json');
        if (!data) {
            return res.status(404).json({
                success: false,
                message: 'Ride not found'
            });
        }
        const rideIndex = data.rides.findIndex((r) => r.id === id);
        if (rideIndex === -1) {
            return res.status(404).json({
                success: false,
                message: 'Ride not found'
            });
        }
        data.rides[rideIndex].rated = true;
        data.rides[rideIndex].rating = rating;
        data.rides[rideIndex].feedback = feedback;
        writeData('rider-rides.json', data);
        res.json({
            success: true,
            message: 'Rating submitted successfully',
            data: data.rides[rideIndex]
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to submit rating'
        });
    }
};
exports.rateRide = rateRide;
const cancelRide = (req, res) => {
    try {
        const { id } = req.params;
        const { reason } = req.body;
        const data = readData('rider-rides.json');
        if (!data) {
            return res.status(404).json({
                success: false,
                message: 'Ride not found'
            });
        }
        const rideIndex = data.rides.findIndex((r) => r.id === id);
        if (rideIndex === -1) {
            return res.status(404).json({
                success: false,
                message: 'Ride not found'
            });
        }
        data.rides[rideIndex].status = 'cancelled';
        data.rides[rideIndex].cancellationReason = reason;
        writeData('rider-rides.json', data);
        res.json({
            success: true,
            message: 'Ride cancelled successfully',
            data: data.rides[rideIndex]
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to cancel ride'
        });
    }
};
exports.cancelRide = cancelRide;
// ==================== PROFILE ====================
const getProfile = (req, res) => {
    try {
        const { userId } = req.params;
        let data = readData('rider-profiles.json');
        if (!data) {
            data = {
                profiles: [
                    {
                        userId,
                        name: 'John Doe',
                        email: 'john.doe@example.com',
                        phone: '+91 98765 43210',
                        photo: null,
                        memberSince: '2024-01-15',
                        stats: {
                            totalRides: 47,
                            totalSpent: 4250,
                            avgRating: 4.8,
                            savedPlaces: 3
                        },
                        savedPlaces: [
                            {
                                id: '1',
                                label: 'Home',
                                address: '123 Main Street, Hitech City, Hyderabad',
                                coords: { lat: 17.4485, lng: 78.3908 },
                                icon: 'home',
                                color: 'blue'
                            },
                            {
                                id: '2',
                                label: 'Office',
                                address: '456 Tech Park, Gachibowli, Hyderabad',
                                coords: { lat: 17.4399, lng: 78.3489 },
                                icon: 'briefcase',
                                color: 'purple'
                            }
                        ],
                        achievements: [
                            {
                                id: '1',
                                title: 'First Ride',
                                description: 'Completed your first ride',
                                unlocked: true,
                                unlockedDate: '2024-01-15'
                            },
                            {
                                id: '2',
                                title: '10 Rides',
                                description: 'Completed 10 rides',
                                unlocked: true,
                                unlockedDate: '2024-02-10'
                            },
                            {
                                id: '3',
                                title: '50 Rides',
                                description: 'Completed 50 rides',
                                unlocked: false
                            }
                        ]
                    }
                ]
            };
            writeData('rider-profiles.json', data);
        }
        const profile = data.profiles.find((p) => p.userId === userId);
        if (!profile) {
            return res.status(404).json({
                success: false,
                message: 'Profile not found'
            });
        }
        res.json({
            success: true,
            data: profile
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to fetch profile'
        });
    }
};
exports.getProfile = getProfile;
const updateProfile = (req, res) => {
    try {
        const { userId } = req.params;
        const { name, email, phone } = req.body;
        const data = readData('rider-profiles.json');
        if (!data) {
            return res.status(404).json({
                success: false,
                message: 'Profile not found'
            });
        }
        const profileIndex = data.profiles.findIndex((p) => p.userId === userId);
        if (profileIndex === -1) {
            return res.status(404).json({
                success: false,
                message: 'Profile not found'
            });
        }
        data.profiles[profileIndex] = {
            ...data.profiles[profileIndex],
            name,
            email,
            phone
        };
        writeData('rider-profiles.json', data);
        res.json({
            success: true,
            message: 'Profile updated successfully',
            data: data.profiles[profileIndex]
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to update profile'
        });
    }
};
exports.updateProfile = updateProfile;
const addSavedPlace = (req, res) => {
    try {
        const { userId } = req.params;
        const { label, address, coords } = req.body;
        const data = readData('rider-profiles.json');
        if (!data) {
            return res.status(404).json({
                success: false,
                message: 'Profile not found'
            });
        }
        const profileIndex = data.profiles.findIndex((p) => p.userId === userId);
        if (profileIndex === -1) {
            return res.status(404).json({
                success: false,
                message: 'Profile not found'
            });
        }
        const newPlace = {
            id: Date.now().toString(),
            label,
            address,
            coords,
            icon: 'map-pin',
            color: 'red'
        };
        data.profiles[profileIndex].savedPlaces.push(newPlace);
        writeData('rider-profiles.json', data);
        res.json({
            success: true,
            message: 'Place added successfully',
            data: newPlace
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to add place'
        });
    }
};
exports.addSavedPlace = addSavedPlace;
const updateSavedPlace = (req, res) => {
    try {
        const { userId, placeId } = req.params;
        const { label, address, coords } = req.body;
        const data = readData('rider-profiles.json');
        if (!data) {
            return res.status(404).json({
                success: false,
                message: 'Profile not found'
            });
        }
        const profileIndex = data.profiles.findIndex((p) => p.userId === userId);
        if (profileIndex === -1) {
            return res.status(404).json({
                success: false,
                message: 'Profile not found'
            });
        }
        const placeIndex = data.profiles[profileIndex].savedPlaces.findIndex((p) => p.id === placeId);
        if (placeIndex === -1) {
            return res.status(404).json({
                success: false,
                message: 'Place not found'
            });
        }
        data.profiles[profileIndex].savedPlaces[placeIndex] = {
            ...data.profiles[profileIndex].savedPlaces[placeIndex],
            label,
            address,
            coords
        };
        writeData('rider-profiles.json', data);
        res.json({
            success: true,
            message: 'Place updated successfully',
            data: data.profiles[profileIndex].savedPlaces[placeIndex]
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to update place'
        });
    }
};
exports.updateSavedPlace = updateSavedPlace;
const deleteSavedPlace = (req, res) => {
    try {
        const { userId, placeId } = req.params;
        const data = readData('rider-profiles.json');
        if (!data) {
            return res.status(404).json({
                success: false,
                message: 'Profile not found'
            });
        }
        const profileIndex = data.profiles.findIndex((p) => p.userId === userId);
        if (profileIndex === -1) {
            return res.status(404).json({
                success: false,
                message: 'Profile not found'
            });
        }
        data.profiles[profileIndex].savedPlaces = data.profiles[profileIndex].savedPlaces.filter((p) => p.id !== placeId);
        writeData('rider-profiles.json', data);
        res.json({
            success: true,
            message: 'Place deleted successfully'
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to delete place'
        });
    }
};
exports.deleteSavedPlace = deleteSavedPlace;
// ==================== WALLET ====================
const getWallet = (req, res) => {
    try {
        const { userId } = req.params;
        let data = readData('rider-wallets.json');
        if (!data) {
            data = {
                wallets: [
                    {
                        userId,
                        balance: 1255,
                        totalAdded: 5500,
                        totalSpent: 4250,
                        paymentMethods: [
                            {
                                id: '1',
                                type: 'upi',
                                name: 'Google Pay',
                                details: 'user@paytm',
                                primary: true
                            },
                            {
                                id: '2',
                                type: 'card',
                                name: 'HDFC Credit Card',
                                details: '**** **** **** 1234',
                                primary: false
                            }
                        ],
                        transactions: [
                            {
                                id: 'TXN-001',
                                type: 'debit',
                                amount: 245,
                                description: 'Ride to Jubilee Hills',
                                date: '2025-12-22',
                                time: '5:30 PM',
                                status: 'success',
                                method: 'Wallet'
                            },
                            {
                                id: 'TXN-002',
                                type: 'credit',
                                amount: 500,
                                description: 'Wallet Recharge',
                                date: '2025-12-21',
                                time: '2:30 PM',
                                status: 'success',
                                method: 'UPI'
                            }
                        ]
                    }
                ]
            };
            writeData('rider-wallets.json', data);
        }
        const wallet = data.wallets.find((w) => w.userId === userId);
        if (!wallet) {
            return res.status(404).json({
                success: false,
                message: 'Wallet not found'
            });
        }
        res.json({
            success: true,
            data: wallet
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to fetch wallet data'
        });
    }
};
exports.getWallet = getWallet;
const addMoneyToWallet = (req, res) => {
    try {
        const { userId } = req.params;
        const { amount, method } = req.body;
        const data = readData('rider-wallets.json');
        if (!data) {
            return res.status(404).json({
                success: false,
                message: 'Wallet not found'
            });
        }
        const walletIndex = data.wallets.findIndex((w) => w.userId === userId);
        if (walletIndex === -1) {
            return res.status(404).json({
                success: false,
                message: 'Wallet not found'
            });
        }
        data.wallets[walletIndex].balance += amount;
        data.wallets[walletIndex].totalAdded += amount;
        const newTransaction = {
            id: `TXN-${Date.now()}`,
            type: 'credit',
            amount,
            description: 'Wallet Recharge',
            date: new Date().toLocaleDateString('en-GB'),
            time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
            status: 'success',
            method
        };
        data.wallets[walletIndex].transactions.unshift(newTransaction);
        writeData('rider-wallets.json', data);
        res.json({
            success: true,
            message: 'Money added successfully',
            data: {
                balance: data.wallets[walletIndex].balance,
                transaction: newTransaction
            }
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to add money'
        });
    }
};
exports.addMoneyToWallet = addMoneyToWallet;
// ==================== SUPPORT ====================
const submitSupportTicket = (req, res) => {
    try {
        const { userId } = req.params;
        const { category, subject, message } = req.body;
        let data = readData('rider-support-tickets.json');
        if (!data) {
            data = { tickets: [] };
        }
        const newTicket = {
            id: `TKT-${Date.now()}`,
            userId,
            category,
            subject,
            message,
            status: 'open',
            date: new Date().toLocaleDateString('en-GB'),
            createdAt: new Date().toISOString()
        };
        data.tickets.push(newTicket);
        writeData('rider-support-tickets.json', data);
        res.json({
            success: true,
            message: 'Support ticket submitted successfully',
            data: newTicket
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to submit support ticket'
        });
    }
};
exports.submitSupportTicket = submitSupportTicket;
const getSupportTickets = (req, res) => {
    try {
        const { userId } = req.params;
        const data = readData('rider-support-tickets.json');
        if (!data) {
            return res.json({
                success: true,
                data: []
            });
        }
        const userTickets = data.tickets.filter((t) => t.userId === userId);
        res.json({
            success: true,
            data: userTickets
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to fetch support tickets'
        });
    }
};
exports.getSupportTickets = getSupportTickets;
// ==================== SETTINGS ====================
const updateSettings = (req, res) => {
    try {
        const { userId } = req.params;
        const settings = req.body;
        let data = readData('rider-settings.json');
        if (!data) {
            data = { settings: [] };
        }
        const settingsIndex = data.settings.findIndex((s) => s.userId === userId);
        if (settingsIndex === -1) {
            data.settings.push({ userId, ...settings });
        }
        else {
            data.settings[settingsIndex] = { ...data.settings[settingsIndex], ...settings };
        }
        writeData('rider-settings.json', data);
        res.json({
            success: true,
            message: 'Settings updated successfully',
            data: data.settings.find((s) => s.userId === userId)
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to update settings'
        });
    }
};
exports.updateSettings = updateSettings;
const getSettings = (req, res) => {
    try {
        const { userId } = req.params;
        const data = readData('rider-settings.json');
        if (!data) {
            return res.json({
                success: true,
                data: {
                    pushNotifications: true,
                    emailNotifications: true,
                    smsNotifications: false,
                    rideUpdates: true,
                    promotions: true,
                    darkMode: false,
                    language: 'en',
                    twoFactor: false
                }
            });
        }
        const settings = data.settings.find((s) => s.userId === userId);
        res.json({
            success: true,
            data: settings || {
                pushNotifications: true,
                emailNotifications: true,
                smsNotifications: false,
                rideUpdates: true,
                promotions: true,
                darkMode: false,
                language: 'en',
                twoFactor: false
            }
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to fetch settings'
        });
    }
};
exports.getSettings = getSettings;
