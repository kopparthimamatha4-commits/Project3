"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userService = void 0;
const uuid_1 = require("uuid");
const jsonStore_1 = require("../utils/jsonStore");
const userStore = new jsonStore_1.JsonStore('users.json');
const notificationStore = new jsonStore_1.JsonStore('notifications.json');
const walletStore = new jsonStore_1.JsonStore('wallet.json');
class UserService {
    async readUsers() {
        return await userStore.read();
    }
    async writeUsers(users) {
        await userStore.write(users);
    }
    async createUser(userData) {
        const users = await this.readUsers();
        // Check for duplicate email
        if (users.find(u => u.email === userData.email)) {
            throw new Error('User already exists');
        }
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
            vehicles: [],
            createdAt: new Date(),
            ...userData
        };
        // Initialize wallet for new user
        const wallets = await walletStore.read();
        wallets.push({ userId: newUser.id, balance: 0, cards: [], transactions: [] });
        await walletStore.write(wallets);
        users.push(newUser);
        await this.writeUsers(users);
        return newUser;
    }
    async findUserByEmail(email) {
        const users = await this.readUsers();
        return users.find(u => u.email.toLowerCase() === email.toLowerCase());
    }
    async findUserById(id) {
        const users = await this.readUsers();
        return users.find(u => u.id === id);
    }
    async updateUser(id, updates) {
        const users = await this.readUsers();
        const index = users.findIndex(u => u.id === id);
        if (index === -1)
            return undefined;
        users[index] = { ...users[index], ...updates };
        await this.writeUsers(users);
        return users[index];
    }
    // Notifications
    async getUserNotifications(userId) {
        const notifications = await notificationStore.read();
        return notifications.filter(n => n.userId === userId).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    }
    // Wallet Data (Transactions & Cards potentially if separated)
    async getUserWallet(userId) {
        const wallets = await walletStore.read();
        return wallets.find(w => w.userId === userId) || { userId, balance: 0, transactions: [], cards: [] };
    }
    // Saved Places Methods
    async addSavedPlace(userId, place) {
        const users = await this.readUsers();
        const index = users.findIndex(u => u.id === userId);
        if (index === -1)
            return undefined;
        const newPlace = { id: (0, uuid_1.v4)(), ...place };
        users[index].savedPlaces = [...(users[index].savedPlaces || []), newPlace];
        await this.writeUsers(users);
        return users[index];
    }
    async removeSavedPlace(userId, placeId) {
        const users = await this.readUsers();
        const index = users.findIndex(u => u.id === userId);
        if (index === -1)
            return undefined;
        users[index].savedPlaces = users[index].savedPlaces?.filter(p => p.id !== placeId);
        await this.writeUsers(users);
        return users[index];
    }
    // Wallet Methods (Payment Methods stored in User profile for quick access)
    async addPaymentMethod(userId, method) {
        const users = await this.readUsers();
        const index = users.findIndex(u => u.id === userId);
        if (index === -1)
            return undefined;
        const newMethod = { id: (0, uuid_1.v4)(), ...method };
        users[index].paymentMethods = [...(users[index].paymentMethods || []), newMethod];
        await this.writeUsers(users);
        return users[index];
    }
    async removePaymentMethod(userId, methodId) {
        const users = await this.readUsers();
        const index = users.findIndex(u => u.id === userId);
        if (index === -1)
            return undefined;
        users[index].paymentMethods = users[index].paymentMethods?.filter(m => m.id !== methodId);
        await this.writeUsers(users);
        return users[index];
    }
    async updateBalance(userId, amount) {
        // Update both User profile balance (for quick access) and Wallet Ledger
        const users = await this.readUsers();
        const index = users.findIndex(u => u.id === userId);
        if (index === -1)
            return undefined;
        users[index].walletBalance = (users[index].walletBalance || 0) + amount;
        await this.writeUsers(users);
        // Update Wallet JSON
        const wallets = await walletStore.read();
        const walletIndex = wallets.findIndex(w => w.userId === userId);
        if (walletIndex >= 0) {
            wallets[walletIndex].balance = users[index].walletBalance;
            wallets[walletIndex].transactions.unshift({
                id: (0, uuid_1.v4)(),
                amount: amount,
                description: amount > 0 ? 'Top up' : 'Payment',
                date: new Date().toISOString(),
                type: amount > 0 ? 'credit' : 'debit'
            });
            await walletStore.write(wallets);
        }
        return users[index];
    }
    // Vehicle Methods
    async addVehicle(userId, vehicle) {
        const users = await this.readUsers();
        const index = users.findIndex(u => u.id === userId);
        if (index === -1)
            return undefined;
        const newVehicle = { id: (0, uuid_1.v4)(), ...vehicle };
        users[index].vehicles = [...(users[index].vehicles || []), newVehicle];
        await this.writeUsers(users);
        return users[index];
    }
    async updateVehicle(userId, vehicleId, updates) {
        const users = await this.readUsers();
        const index = users.findIndex(u => u.id === userId);
        if (index === -1)
            return undefined;
        if (!users[index].vehicles)
            return undefined;
        const vIndex = users[index].vehicles.findIndex(v => v.id === vehicleId);
        if (vIndex === -1)
            return undefined;
        users[index].vehicles[vIndex] = { ...users[index].vehicles[vIndex], ...updates };
        await this.writeUsers(users);
        return users[index];
    }
    async removeVehicle(userId, vehicleId) {
        const users = await this.readUsers();
        const index = users.findIndex(u => u.id === userId);
        if (index === -1)
            return undefined;
        users[index].vehicles = users[index].vehicles?.filter(v => v.id !== vehicleId);
        await this.writeUsers(users);
        return users[index];
    }
    // Preferences
    async updatePreferences(userId, preferences) {
        const users = await this.readUsers();
        const index = users.findIndex(u => u.id === userId);
        if (index === -1)
            return undefined;
        users[index].preferences = { ...users[index].preferences, ...preferences };
        await this.writeUsers(users);
        return users[index];
    }
}
exports.userService = new UserService();
