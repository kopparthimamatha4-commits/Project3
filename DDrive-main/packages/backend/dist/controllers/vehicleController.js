"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.uploadVehicleDocument = exports.deleteVehicle = exports.updateVehicle = exports.addVehicle = exports.getVehicleById = exports.getUserVehicles = void 0;
const jsonStore_1 = require("../utils/jsonStore");
const vehicleStore = new jsonStore_1.JsonStore('vehicles.json');
const getUserVehicles = async (req, res) => {
    try {
        const userId = req.params.userId || '1';
        const vehicles = await vehicleStore.read();
        const userVehicles = vehicles.filter((v) => v.userId === userId);
        res.json(userVehicles);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch vehicles' });
    }
};
exports.getUserVehicles = getUserVehicles;
const getVehicleById = async (req, res) => {
    try {
        const vehicleId = req.params.vehicleId;
        const vehicles = await vehicleStore.read();
        const vehicle = vehicles.find((v) => v.id === vehicleId);
        if (!vehicle) {
            return res.status(404).json({ error: 'Vehicle not found' });
        }
        res.json(vehicle);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch vehicle' });
    }
};
exports.getVehicleById = getVehicleById;
const addVehicle = async (req, res) => {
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
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to add vehicle' });
    }
};
exports.addVehicle = addVehicle;
const updateVehicle = async (req, res) => {
    try {
        const vehicleId = req.params.vehicleId;
        const vehicles = await vehicleStore.read();
        const vehicleIndex = vehicles.findIndex((v) => v.id === vehicleId);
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
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to update vehicle' });
    }
};
exports.updateVehicle = updateVehicle;
const deleteVehicle = async (req, res) => {
    try {
        const vehicleId = req.params.vehicleId;
        const vehicles = await vehicleStore.read();
        const filteredVehicles = vehicles.filter((v) => v.id !== vehicleId);
        if (vehicles.length === filteredVehicles.length) {
            return res.status(404).json({ error: 'Vehicle not found' });
        }
        await vehicleStore.write(filteredVehicles);
        res.json({ message: 'Vehicle deleted successfully' });
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to delete vehicle' });
    }
};
exports.deleteVehicle = deleteVehicle;
const uploadVehicleDocument = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No file uploaded' });
        }
        const filePath = `/uploads/${req.file.filename}`;
        res.json({ path: filePath, filename: req.file.filename });
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to upload document' });
    }
};
exports.uploadVehicleDocument = uploadVehicleDocument;
