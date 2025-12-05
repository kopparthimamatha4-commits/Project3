"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userService = void 0;
const uuid_1 = require("uuid");
class UserService {
    constructor() {
        this.users = [];
        // Add a dummy user for testing
        this.users.push({
            id: '1',
            name: 'Demo Rider',
            email: 'rider@example.com',
            phone: '+91 98765 43210',
            passwordHash: '$2a$10$demohash', // Mock hash
            role: 'rider',
            rating: 4.8,
            walletBalance: 450,
            savedPlaces: [
                { id: '1', name: 'Home', address: 'Flat 402, Sunshine Apts, Madhapur', type: 'home' },
                { id: '2', name: 'Work', address: 'Building 12, Raheja Mindspace, Hitech City', type: 'work' }
            ],
            paymentMethods: [
                { id: '1', type: 'upi', name: 'Google Pay', detail: 'Linked ••••@oksbi' }
            ],
            createdAt: new Date()
        });
    }
    async createUser(userData) {
        const newUser = {
            id: (0, uuid_1.v4)(),
            name: userData.name || '',
            email: userData.email || '',
            phone: userData.phone || '',
            passwordHash: userData.passwordHash || '',
            role: userData.role || 'rider',
            rating: 5.0,
            walletBalance: 0,
            savedPlaces: [],
            paymentMethods: [],
            createdAt: new Date(),
            ...userData
        };
        this.users.push(newUser);
        return newUser;
    }
    async findUserByEmail(email) {
        return this.users.find(u => u.email === email);
    }
    async findUserById(id) {
        return this.users.find(u => u.id === id);
    }
    async updateUser(id, updates) {
        const index = this.users.findIndex(u => u.id === id);
        if (index === -1)
            return undefined;
        this.users[index] = { ...this.users[index], ...updates };
        return this.users[index];
    }
    // Saved Places Methods
    async addSavedPlace(userId, place) {
        const user = await this.findUserById(userId);
        if (!user)
            return undefined;
        const newPlace = { id: (0, uuid_1.v4)(), ...place };
        user.savedPlaces = [...(user.savedPlaces || []), newPlace];
        return user;
    }
    async removeSavedPlace(userId, placeId) {
        const user = await this.findUserById(userId);
        if (!user)
            return undefined;
        user.savedPlaces = user.savedPlaces?.filter(p => p.id !== placeId);
        return user;
    }
    // Wallet Methods
    async addPaymentMethod(userId, method) {
        const user = await this.findUserById(userId);
        if (!user)
            return undefined;
        const newMethod = { id: (0, uuid_1.v4)(), ...method };
        user.paymentMethods = [...(user.paymentMethods || []), newMethod];
        return user;
    }
    async removePaymentMethod(userId, methodId) {
        const user = await this.findUserById(userId);
        if (!user)
            return undefined;
        user.paymentMethods = user.paymentMethods?.filter(m => m.id !== methodId);
        return user;
    }
    async updateBalance(userId, amount) {
        const user = await this.findUserById(userId);
        if (!user)
            return undefined;
        user.walletBalance = (user.walletBalance || 0) + amount;
        return user;
    }
}
exports.userService = new UserService();
