import { User, SavedPlace, PaymentMethod } from '../models/User';
import { v4 as uuidv4 } from 'uuid';

class UserService {
    private users: User[] = [];

    constructor() {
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

    async createUser(userData: Partial<User>): Promise<User> {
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
            createdAt: new Date(),
            ...userData
        };
        this.users.push(newUser);
        return newUser;
    }

    async findUserByEmail(email: string): Promise<User | undefined> {
        return this.users.find(u => u.email === email);
    }

    async findUserById(id: string): Promise<User | undefined> {
        return this.users.find(u => u.id === id);
    }

    async updateUser(id: string, updates: Partial<User>): Promise<User | undefined> {
        const index = this.users.findIndex(u => u.id === id);
        if (index === -1) return undefined;

        this.users[index] = { ...this.users[index], ...updates };
        return this.users[index];
    }

    // Saved Places Methods
    async addSavedPlace(userId: string, place: Omit<SavedPlace, 'id'>): Promise<User | undefined> {
        const user = await this.findUserById(userId);
        if (!user) return undefined;

        const newPlace: SavedPlace = { id: uuidv4(), ...place };
        user.savedPlaces = [...(user.savedPlaces || []), newPlace];
        return user;
    }

    async removeSavedPlace(userId: string, placeId: string): Promise<User | undefined> {
        const user = await this.findUserById(userId);
        if (!user) return undefined;

        user.savedPlaces = user.savedPlaces?.filter(p => p.id !== placeId);
        return user;
    }

    // Wallet Methods
    async addPaymentMethod(userId: string, method: Omit<PaymentMethod, 'id'>): Promise<User | undefined> {
        const user = await this.findUserById(userId);
        if (!user) return undefined;

        const newMethod: PaymentMethod = { id: uuidv4(), ...method };
        user.paymentMethods = [...(user.paymentMethods || []), newMethod];
        return user;
    }

    async removePaymentMethod(userId: string, methodId: string): Promise<User | undefined> {
        const user = await this.findUserById(userId);
        if (!user) return undefined;

        user.paymentMethods = user.paymentMethods?.filter(m => m.id !== methodId);
        return user;
    }

    async updateBalance(userId: string, amount: number): Promise<User | undefined> {
        const user = await this.findUserById(userId);
        if (!user) return undefined;

        user.walletBalance = (user.walletBalance || 0) + amount;
        return user;
    }
}

export const userService = new UserService();
