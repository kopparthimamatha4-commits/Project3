import { Request, Response } from 'express';
import { JsonStore } from '../utils/jsonStore';

const vehicleStore = new JsonStore<any[]>('vehicles.json');

export const getUserVehicles = async (req: Request, res: Response) => {
    try {
        const userId = req.params.userId || '1';
        const vehicles = await vehicleStore.read();
        const userVehicles = vehicles.filter((v: any) => v.userId === userId);
        res.json(userVehicles);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch vehicles' });
    }
};

export const getVehicleById = async (req: Request, res: Response) => {
    try {
        const vehicleId = req.params.vehicleId;
        const vehicles = await vehicleStore.read();
        const vehicle = vehicles.find((v: any) => v.id === vehicleId);

        if (!vehicle) {
            return res.status(404).json({ error: 'Vehicle not found' });
        }

        res.json(vehicle);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch vehicle' });
    }
};

export const addVehicle = async (req: Request, res: Response) => {
    try {
        const userId = req.body.userId || '1';
        const vehicles = await vehicleStore.read();

        const newVehicle = {
            id: `VEH-${Date.now().toString().slice(-6)}`,
            userId,
            ...req.body,
            verificationStatus: 'pending',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        vehicles.push(newVehicle);
        await vehicleStore.write(vehicles);

        res.status(201).json(newVehicle);
    } catch (error) {
        res.status(500).json({ error: 'Failed to add vehicle' });
    }
};

export const updateVehicle = async (req: Request, res: Response) => {
    try {
        const vehicleId = req.params.vehicleId;
        const vehicles = await vehicleStore.read();
        const vehicleIndex = vehicles.findIndex((v: any) => v.id === vehicleId);

        if (vehicleIndex === -1) {
            return res.status(404).json({ error: 'Vehicle not found' });
        }

        vehicles[vehicleIndex] = {
            ...vehicles[vehicleIndex],
            ...req.body,
            updatedAt: new Date().toISOString()
        };

        await vehicleStore.write(vehicles);
        res.json(vehicles[vehicleIndex]);
    } catch (error) {
        res.status(500).json({ error: 'Failed to update vehicle' });
    }
};

export const deleteVehicle = async (req: Request, res: Response) => {
    try {
        const vehicleId = req.params.vehicleId;
        const vehicles = await vehicleStore.read();
        const filteredVehicles = vehicles.filter((v: any) => v.id !== vehicleId);

        if (vehicles.length === filteredVehicles.length) {
            return res.status(404).json({ error: 'Vehicle not found' });
        }

        await vehicleStore.write(filteredVehicles);
        res.json({ message: 'Vehicle deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to delete vehicle' });
    }
};

export const uploadVehicleDocument = async (req: Request, res: Response) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No file uploaded' });
        }

        const filePath = `/uploads/${req.file.filename}`;
        res.json({ path: filePath, filename: req.file.filename });
    } catch (error) {
        res.status(500).json({ error: 'Failed to upload document' });
    }
};
