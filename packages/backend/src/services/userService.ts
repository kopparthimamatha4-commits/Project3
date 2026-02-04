import User from '../models/User';
import RiderProfile from '../models/RiderProfile';
import DriverProfile from '../models/DriverProfile';
import Vehicle from '../models/Vehicle';
import Location from '../models/Location';

// TODO: This service needs to be fully rewritten for the new normalized schema
// For now, providing minimal stubs to prevent compilation errors

export const userService = {
    findUserById: async (userId: string) => {
        return await User.findById(userId);
    },

    updateUser: async (userId: string, updates: any) => {
        return await User.findByIdAndUpdate(userId, updates, { new: true });
    },

    addSavedPlace: async (userId: string, place: any) => {
        const location = await Location.create({ ...place, userId });
        await RiderProfile.findOneAndUpdate(
            { userId },
            { $push: { savedLocations: location._id } }
        );
        return location;
    },

    removeSavedPlace: async (userId: string, placeId: string) => {
        await Location.findByIdAndDelete(placeId);
        await RiderProfile.findOneAndUpdate(
            { userId },
            { $pull: { savedLocations: placeId } }
        );
        return { success: true };
    },

    addVehicle: async (userId: string, vehicleData: any) => {
        const vehicle = await Vehicle.create({ ...vehicleData, riderId: userId });
        await RiderProfile.findOneAndUpdate(
            { userId },
            { $push: { vehicles: vehicle._id } }
        );
        return vehicle;
    },

    updateVehicle: async (userId: string, vehicleId: string, updates: any) => {
        return await Vehicle.findByIdAndUpdate(vehicleId, updates, { new: true });
    },

    removeVehicle: async (userId: string, vehicleId: string) => {
        await Vehicle.findByIdAndDelete(vehicleId);
        await RiderProfile.findOneAndUpdate(
            { userId },
            { $pull: { vehicles: vehicleId } }
        );
        return { success: true };
    },

    getUsers: async (filters?: any) => {
        return await User.find(filters || {});
    },

    deleteUser: async (userId: string) => {
        await User.findByIdAndDelete(userId);
        await RiderProfile.findOneAndDelete({ userId });
        await DriverProfile.findOneAndDelete({ userId });
        return { success: true };
    },

    // Method expected by authController (check usage in register)
    findUserByEmail: async (email: string) => {
        return await User.findOne({ email });
    },

    createUser: async (userData: any) => {
        return await User.create(userData);
    }
};
