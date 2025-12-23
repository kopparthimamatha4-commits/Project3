import { User, SavedPlace, PaymentMethod, Vehicle } from '../models/User';
import { v4 as uuidv4 } from 'uuid';
import { JsonStore } from '../utils/jsonStore';

const userStore = new JsonStore<User[]>('users.json');
const notificationStore = new JsonStore<any[]>('notifications.json');
const walletStore = new JsonStore<any[]>('wallet.json');

class UserService {

    private async readUsers(): Promise<User[]> {
        return await userStore.read();
    }

    private async writeUsers(users: User[]): Promise<void> {
        await userStore.write(users);
    }

    async createUser(userData: Partial<User>): Promise<User> {
        const users = await this.readUsers();

        // Check for duplicate email
        if (users.find(u => u.email === userData.email)) {
            throw new Error('User already exists');
        }

        const newUser: User = {
            id: uuidv4(),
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

    async findUserByEmail(email: string): Promise<User | undefined> {
        const users = await this.readUsers();
        return users.find(u => u.email.toLowerCase() === email.toLowerCase());
    }

    async findUserById(id: string): Promise<User | undefined> {
        const users = await this.readUsers();
        return users.find(u => u.id === id);
    }

    async updateUser(id: string, updates: Partial<User>): Promise<User | undefined> {
        const users = await this.readUsers();
        const index = users.findIndex(u => u.id === id);

        if (index === -1) return undefined;

        users[index] = { ...users[index], ...updates };
        await this.writeUsers(users);
        return users[index];
    }

    // Notifications
    async getUserNotifications(userId: string): Promise<any[]> {
        const notifications = await notificationStore.read();
        return notifications.filter(n => n.userId === userId).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    }

    // Wallet Data (Transactions & Cards potentially if separated)
    async getUserWallet(userId: string): Promise<any> {
        const wallets = await walletStore.read();
        return wallets.find(w => w.userId === userId) || { userId, balance: 0, transactions: [], cards: [] };
    }

    // Saved Places Methods
    async addSavedPlace(userId: string, place: Omit<SavedPlace, 'id'>): Promise<User | undefined> {
        const users = await this.readUsers();
        const index = users.findIndex(u => u.id === userId);
        if (index === -1) return undefined;

        const newPlace: SavedPlace = { id: uuidv4(), ...place };
        users[index].savedPlaces = [...(users[index].savedPlaces || []), newPlace];

        await this.writeUsers(users);
        return users[index];
    }

    async removeSavedPlace(userId: string, placeId: string): Promise<User | undefined> {
        const users = await this.readUsers();
        const index = users.findIndex(u => u.id === userId);
        if (index === -1) return undefined;

        users[index].savedPlaces = users[index].savedPlaces?.filter(p => p.id !== placeId);

        await this.writeUsers(users);
        return users[index];
    }

    // Wallet Methods (Payment Methods stored in User profile for quick access)
    async addPaymentMethod(userId: string, method: Omit<PaymentMethod, 'id'>): Promise<User | undefined> {
        const users = await this.readUsers();
        const index = users.findIndex(u => u.id === userId);
        if (index === -1) return undefined;

        const newMethod: PaymentMethod = { id: uuidv4(), ...method };
        users[index].paymentMethods = [...(users[index].paymentMethods || []), newMethod];

        await this.writeUsers(users);
        return users[index];
    }

    async removePaymentMethod(userId: string, methodId: string): Promise<User | undefined> {
        const users = await this.readUsers();
        const index = users.findIndex(u => u.id === userId);
        if (index === -1) return undefined;

        users[index].paymentMethods = users[index].paymentMethods?.filter(m => m.id !== methodId);

        await this.writeUsers(users);
        return users[index];
    }

    async updateBalance(userId: string, amount: number): Promise<User | undefined> {
        // Update both User profile balance (for quick access) and Wallet Ledger
        const users = await this.readUsers();
        const index = users.findIndex(u => u.id === userId);
        if (index === -1) return undefined;

        users[index].walletBalance = (users[index].walletBalance || 0) + amount;
        await this.writeUsers(users);

        // Update Wallet JSON
        const wallets = await walletStore.read();
        const walletIndex = wallets.findIndex(w => w.userId === userId);
        if (walletIndex >= 0) {
            wallets[walletIndex].balance = users[index].walletBalance;
            wallets[walletIndex].transactions.unshift({
                id: uuidv4(),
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
    async addVehicle(userId: string, vehicle: Omit<Vehicle, 'id'>): Promise<User | undefined> {
        const users = await this.readUsers();
        const index = users.findIndex(u => u.id === userId);
        if (index === -1) return undefined;

        const newVehicle: Vehicle = { id: uuidv4(), ...vehicle };
        users[index].vehicles = [...(users[index].vehicles || []), newVehicle];

        await this.writeUsers(users);
        return users[index];
    }

    async updateVehicle(userId: string, vehicleId: string, updates: Partial<Vehicle>): Promise<User | undefined> {
        const users = await this.readUsers();
        const index = users.findIndex(u => u.id === userId);
        if (index === -1) return undefined;

        if (!users[index].vehicles) return undefined;

        const vIndex = users[index].vehicles!.findIndex(v => v.id === vehicleId);
        if (vIndex === -1) return undefined;

        users[index].vehicles![vIndex] = { ...users[index].vehicles![vIndex], ...updates };

        await this.writeUsers(users);
        return users[index];
    }

    async removeVehicle(userId: string, vehicleId: string): Promise<User | undefined> {
        const users = await this.readUsers();
        const index = users.findIndex(u => u.id === userId);
        if (index === -1) return undefined;

        users[index].vehicles = users[index].vehicles?.filter(v => v.id !== vehicleId);

        await this.writeUsers(users);
        return users[index];
    }

    // Preferences
    async updatePreferences(userId: string, preferences: any): Promise<User | undefined> {
        const users = await this.readUsers();
        const index = users.findIndex(u => u.id === userId);
        if (index === -1) return undefined;

        users[index].preferences = { ...users[index].preferences, ...preferences };

        await this.writeUsers(users);
        return users[index];
    }
}

export const userService = new UserService();
