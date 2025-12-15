import React, { useState, useEffect } from 'react';
import { RiderLayout } from '@/components/rider/layout/RiderLayout';
import { Car, Upload, CheckCircle, XCircle, Clock, Plus, X, ChevronRight, Camera, FileText, Shield, Calendar, Trash2 } from 'lucide-react';
import { api } from '../../services/api';
import { Button } from '@/components/ui/Button';

interface Vehicle {
    id: string;
    userId: string;
    vehicleType: string;
    make: string;
    model: string;
    year: number;
    color: string;
    registrationNumber: string;
    registrationState: string;
    chassisNumber: string;
    engineNumber: string;
    fuelType: string;
    seatingCapacity: number;
    insuranceProvider: string;
    insurancePolicyNumber: string;
    insuranceExpiryDate: string;
    pucNumber: string;
    pucExpiryDate: string;
    rcBookPhoto?: string;
    insurancePhoto?: string;
    pucPhoto?: string;
    vehiclePhoto?: string;
    driverLicenseNumber: string;
    driverLicenseExpiryDate: string;
    driverLicensePhoto?: string;
    verificationStatus: 'verified' | 'pending' | 'rejected';
    verifiedDate?: string;
    remarks?: string;
    createdAt: string;
    updatedAt: string;
}

export default function VehicleVerification() {
    const [vehicles, setVehicles] = useState<Vehicle[]>([]);
    const [loading, setLoading] = useState(true);
    const [showAddModal, setShowAddModal] = useState(false);
    const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
    const [showDetailModal, setShowDetailModal] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    const [formData, setFormData] = useState({
        vehicleType: 'Car',
        make: '',
        model: '',
        year: new Date().getFullYear(),
        color: '',
        registrationNumber: '',
        registrationState: 'Telangana',
        chassisNumber: '',
        engineNumber: '',
        fuelType: 'Petrol',
        seatingCapacity: 4,
        insuranceProvider: '',
        insurancePolicyNumber: '',
        insuranceExpiryDate: '',
        pucNumber: '',
        pucExpiryDate: '',
        driverLicenseNumber: '',
        driverLicenseExpiryDate: ''
    });

    const [uploadedFiles, setUploadedFiles] = useState<{ [key: string]: File }>({});

    useEffect(() => {
        fetchVehicles();
    }, []);

    const fetchVehicles = async () => {
        try {
            setLoading(true);
            const data = await api.get('/vehicles/user/1');
            setVehicles(data);
        } catch (error) {
            console.error('Failed to fetch vehicles:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleFileSelect = (key: string, event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            setUploadedFiles(prev => ({ ...prev, [key]: file }));
        }
    };

    const handleSubmit = async () => {
        if (!formData.make || !formData.model || !formData.registrationNumber) {
            alert('Please fill in all required fields');
            return;
        }

        try {
            setSubmitting(true);
            const uploadedPaths: { [key: string]: string } = {};

            for (const [key, file] of Object.entries(uploadedFiles)) {
                const formDataUpload = new FormData();
                formDataUpload.append('document', file);
                const result = await api.post('/vehicles/upload', formDataUpload);
                uploadedPaths[key] = result.path;
            }

            const vehicleData = {
                ...formData,
                rcBookPhoto: uploadedPaths.rcBook,
                insurancePhoto: uploadedPaths.insurance,
                pucPhoto: uploadedPaths.puc,
                vehiclePhoto: uploadedPaths.vehicle,
                driverLicensePhoto: uploadedPaths.license
            };

            await api.post('/vehicles', vehicleData);
            alert('Vehicle added successfully! Awaiting verification.');
            setShowAddModal(false);
            resetForm();
            fetchVehicles();
        } catch (error) {
            console.error('Failed to add vehicle:', error);
            alert('Failed to add vehicle. Please try again.');
        } finally {
            setSubmitting(false);
        }
    };

    const handleDelete = async (vehicleId: string) => {
        if (!confirm('Are you sure you want to delete this vehicle?')) return;

        try {
            await api.delete(`/vehicles/${vehicleId}`);
            alert('Vehicle deleted successfully');
            fetchVehicles();
            setShowDetailModal(false);
        } catch (error) {
            console.error('Failed to delete vehicle:', error);
            alert('Failed to delete vehicle');
        }
    };

    const resetForm = () => {
        setFormData({
            vehicleType: 'Car',
            make: '',
            model: '',
            year: new Date().getFullYear(),
            color: '',
            registrationNumber: '',
            registrationState: 'Telangana',
            chassisNumber: '',
            engineNumber: '',
            fuelType: 'Petrol',
            seatingCapacity: 4,
            insuranceProvider: '',
            insurancePolicyNumber: '',
            insuranceExpiryDate: '',
            pucNumber: '',
            pucExpiryDate: '',
            driverLicenseNumber: '',
            driverLicenseExpiryDate: ''
        });
        setUploadedFiles({});
    };

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'verified':
                return <CheckCircle size={16} className="text-green-600 dark:text-green-400" />;
            case 'pending':
                return <Clock size={16} className="text-yellow-600 dark:text-yellow-400" />;
            case 'rejected':
                return <XCircle size={16} className="text-red-600 dark:text-red-400" />;
            default:
                return <Clock size={16} className="text-gray-600 dark:text-gray-400" />;
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'verified':
                return 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 border-green-200 dark:border-green-900/40';
            case 'pending':
                return 'bg-yellow-50 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-400 border-yellow-200 dark:border-yellow-900/40';
            case 'rejected':
                return 'bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 border-red-200 dark:border-red-900/40';
            default:
                return 'bg-gray-50 dark:bg-gray-900/20 text-gray-700 dark:text-gray-400 border-gray-200 dark:border-gray-900/40';
        }
    };

    if (loading) {
        return (
            <RiderLayout>
                <div className="flex items-center justify-center min-h-screen bg-white dark:bg-slate-950">
                    <div className="text-center">
                        <div className="w-12 h-12 border-4 border-slate-200 dark:border-slate-800 border-t-[#1A3A86] rounded-full animate-spin mx-auto mb-4"></div>
                        <p className="text-sm text-slate-500 dark:text-slate-400">Loading vehicles...</p>
                    </div>
                </div>
            </RiderLayout>
        );
    }

    return (
        <RiderLayout>
            <div className="min-h-screen bg-white dark:bg-slate-950">
                {/* Header */}
                <div className="bg-[#1A3A86] dark:bg-slate-900 text-white px-6 py-8 border-b-4 border-[#152e6b] dark:border-slate-800">
                    <div className="max-w-5xl mx-auto">
                        <div className="flex items-center justify-between">
                            <div>
                                <h1 className="text-3xl font-bold mb-1">Vehicle Verification</h1>
                                <p className="text-blue-100 dark:text-slate-400 text-sm">Manage and verify your vehicles</p>
                            </div>
                            <button
                                onClick={() => setShowAddModal(true)}
                                className="px-4 py-2 bg-white text-[#1A3A86] font-medium rounded-none hover:bg-blue-50 transition-colors flex items-center gap-2 text-sm border-2 border-white"
                            >
                                <Plus size={16} />
                                Add Vehicle
                            </button>
                        </div>
                    </div>
                </div>

                <div className="max-w-5xl mx-auto px-6 py-6">
                    {/* Info Banner */}
                    <div className="bg-blue-50 dark:bg-blue-900/20 border-2 border-blue-200 dark:border-blue-900/40 p-4 rounded-none mb-6">
                        <div className="flex items-start gap-3">
                            <Shield size={20} className="text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                            <div>
                                <p className="text-sm font-medium text-blue-900 dark:text-blue-300 mb-1">
                                    Vehicle Verification Required
                                </p>
                                <p className="text-xs text-blue-700 dark:text-blue-400">
                                    All vehicles must be verified before you can start accepting rides. Upload clear photos of all required documents.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Vehicles List */}
                    {vehicles.length === 0 ? (
                        <div className="bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 rounded-none p-12 text-center">
                            <Car size={48} className="mx-auto mb-4 text-slate-300 dark:text-slate-700" />
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">No vehicles added</h3>
                            <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
                                Add your first vehicle to start verification process
                            </p>
                            <button
                                onClick={() => setShowAddModal(true)}
                                className="px-6 py-2 bg-[#1A3A86] hover:bg-[#152e6b] text-white font-medium rounded-none transition-colors"
                            >
                                Add Vehicle
                            </button>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {vehicles.map((vehicle) => (
                                <div
                                    key={vehicle.id}
                                    onClick={() => {
                                        setSelectedVehicle(vehicle);
                                        setShowDetailModal(true);
                                    }}
                                    className="bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 hover:border-[#1A3A86] dark:hover:border-blue-600 rounded-none p-4 cursor-pointer transition-all group"
                                >
                                    <div className="flex items-start justify-between gap-4">
                                        <div className="flex items-start gap-4 flex-1">
                                            <div className="w-12 h-12 bg-slate-100 dark:bg-slate-800 flex items-center justify-center rounded-none shrink-0">
                                                <Car size={24} className="text-[#1A3A86] dark:text-blue-400" />
                                            </div>

                                            <div className="flex-1">
                                                <div className="flex items-center gap-2 mb-2">
                                                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                                                        {vehicle.make} {vehicle.model}
                                                    </h3>
                                                    <span className={`px-2 py-0.5 border-2 rounded-none text-xs font-medium flex items-center gap-1 ${getStatusColor(vehicle.verificationStatus)}`}>
                                                        {getStatusIcon(vehicle.verificationStatus)}
                                                        {vehicle.verificationStatus.toUpperCase()}
                                                    </span>
                                                </div>

                                                <div className="space-y-1">
                                                    <p className="text-sm text-slate-600 dark:text-slate-400">
                                                        <span className="font-medium">{vehicle.registrationNumber}</span> • {vehicle.year} • {vehicle.color}
                                                    </p>
                                                    <p className="text-xs text-slate-500 dark:text-slate-400">
                                                        {vehicle.vehicleType} • {vehicle.fuelType} • {vehicle.seatingCapacity} Seats
                                                    </p>
                                                </div>

                                                {vehicle.remarks && vehicle.verificationStatus === 'rejected' && (
                                                    <div className="mt-3 bg-red-50 dark:bg-red-900/20 border-l-4 border-red-500 dark:border-red-600 p-2 rounded-none">
                                                        <p className="text-xs text-red-800 dark:text-red-300">
                                                            <span className="font-medium">Reason:</span> {vehicle.remarks}
                                                        </p>
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        <ChevronRight size={20} className="text-slate-300 dark:text-slate-600 group-hover:text-[#1A3A86] dark:group-hover:text-blue-400 transition-colors shrink-0" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Add Vehicle Modal */}
                {showAddModal && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto">
                        <div className="bg-white dark:bg-slate-900 w-full max-w-4xl rounded-none border-2 border-slate-300 dark:border-slate-700 shadow-2xl my-8">
                            <div className="p-6 border-b-2 border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-800/50">
                                <h2 className="text-xl font-bold text-slate-900 dark:text-white">Add New Vehicle</h2>
                                <button
                                    onClick={() => {
                                        setShowAddModal(false);
                                        resetForm();
                                    }}
                                    className="w-8 h-8 flex items-center justify-center hover:bg-slate-200 dark:hover:bg-slate-700 rounded-none transition-colors"
                                >
                                    <X size={20} className="text-slate-500 dark:text-slate-400" />
                                </button>
                            </div>

                            <div className="p-6 max-h-[70vh] overflow-y-auto space-y-6">
                                {/* Basic Information */}
                                <div>
                                    <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3">Basic Information</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                                                Vehicle Type <span className="text-red-500">*</span>
                                            </label>
                                            <select
                                                value={formData.vehicleType}
                                                onChange={(e) => setFormData({ ...formData, vehicleType: e.target.value })}
                                                className="w-full px-3 py-2 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-none text-sm outline-none focus:border-[#1A3A86] dark:focus:border-blue-600 transition-colors"
                                            >
                                                <option value="Car">Car</option>
                                                <option value="Bike">Bike</option>
                                                <option value="Auto">Auto</option>
                                            </select>
                                        </div>

                                        <div>
                                            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                                                Make <span className="text-red-500">*</span>
                                            </label>
                                            <input
                                                type="text"
                                                value={formData.make}
                                                onChange={(e) => setFormData({ ...formData, make: e.target.value })}
                                                placeholder="e.g., Maruti Suzuki"
                                                className="w-full px-3 py-2 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-none text-sm outline-none focus:border-[#1A3A86] dark:focus:border-blue-600 transition-colors"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                                                Model <span className="text-red-500">*</span>
                                            </label>
                                            <input
                                                type="text"
                                                value={formData.model}
                                                onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                                                placeholder="e.g., Swift Dzire"
                                                className="w-full px-3 py-2 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-none text-sm outline-none focus:border-[#1A3A86] dark:focus:border-blue-600 transition-colors"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                                                Year
                                            </label>
                                            <input
                                                type="number"
                                                value={formData.year}
                                                onChange={(e) => setFormData({ ...formData, year: parseInt(e.target.value) })}
                                                min="2000"
                                                max={new Date().getFullYear() + 1}
                                                className="w-full px-3 py-2 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-none text-sm outline-none focus:border-[#1A3A86] dark:focus:border-blue-600 transition-colors"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                                                Color
                                            </label>
                                            <input
                                                type="text"
                                                value={formData.color}
                                                onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                                                placeholder="e.g., Pearl White"
                                                className="w-full px-3 py-2 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-none text-sm outline-none focus:border-[#1A3A86] dark:focus:border-blue-600 transition-colors"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                                                Registration Number <span className="text-red-500">*</span>
                                            </label>
                                            <input
                                                type="text"
                                                value={formData.registrationNumber}
                                                onChange={(e) => setFormData({ ...formData, registrationNumber: e.target.value.toUpperCase() })}
                                                placeholder="TS 09 AB 1234"
                                                className="w-full px-3 py-2 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-none text-sm outline-none focus:border-[#1A3A86] dark:focus:border-blue-600 transition-colors uppercase"
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* Technical Details */}
                                <div>
                                    <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3">Technical Details</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                                                Fuel Type
                                            </label>
                                            <select
                                                value={formData.fuelType}
                                                onChange={(e) => setFormData({ ...formData, fuelType: e.target.value })}
                                                className="w-full px-3 py-2 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-none text-sm outline-none focus:border-[#1A3A86] dark:focus:border-blue-600 transition-colors"
                                            >
                                                <option value="Petrol">Petrol</option>
                                                <option value="Diesel">Diesel</option>
                                                <option value="CNG">CNG</option>
                                                <option value="Electric">Electric</option>
                                            </select>
                                        </div>

                                        <div>
                                            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                                                Seating Capacity
                                            </label>
                                            <input
                                                type="number"
                                                value={formData.seatingCapacity}
                                                onChange={(e) => setFormData({ ...formData, seatingCapacity: parseInt(e.target.value) })}
                                                min="1"
                                                max="20"
                                                className="w-full px-3 py-2 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-none text-sm outline-none focus:border-[#1A3A86] dark:focus:border-blue-600 transition-colors"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                                                Chassis Number
                                            </label>
                                            <input
                                                type="text"
                                                value={formData.chassisNumber}
                                                onChange={(e) => setFormData({ ...formData, chassisNumber: e.target.value.toUpperCase() })}
                                                placeholder="MA3ERLF1S00123456"
                                                className="w-full px-3 py-2 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-none text-sm outline-none focus:border-[#1A3A86] dark:focus:border-blue-600 transition-colors uppercase"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                                                Engine Number
                                            </label>
                                            <input
                                                type="text"
                                                value={formData.engineNumber}
                                                onChange={(e) => setFormData({ ...formData, engineNumber: e.target.value.toUpperCase() })}
                                                placeholder="K12M7890123"
                                                className="w-full px-3 py-2 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-none text-sm outline-none focus:border-[#1A3A86] dark:focus:border-blue-600 transition-colors uppercase"
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* Insurance Details */}
                                <div>
                                    <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3">Insurance Details</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                                                Insurance Provider
                                            </label>
                                            <input
                                                type="text"
                                                value={formData.insuranceProvider}
                                                onChange={(e) => setFormData({ ...formData, insuranceProvider: e.target.value })}
                                                placeholder="e.g., HDFC ERGO"
                                                className="w-full px-3 py-2 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-none text-sm outline-none focus:border-[#1A3A86] dark:focus:border-blue-600 transition-colors"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                                                Policy Number
                                            </label>
                                            <input
                                                type="text"
                                                value={formData.insurancePolicyNumber}
                                                onChange={(e) => setFormData({ ...formData, insurancePolicyNumber: e.target.value })}
                                                placeholder="POL123456789"
                                                className="w-full px-3 py-2 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-none text-sm outline-none focus:border-[#1A3A86] dark:focus:border-blue-600 transition-colors"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                                                Insurance Expiry Date
                                            </label>
                                            <input
                                                type="date"
                                                value={formData.insuranceExpiryDate}
                                                onChange={(e) => setFormData({ ...formData, insuranceExpiryDate: e.target.value })}
                                                className="w-full px-3 py-2 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-none text-sm outline-none focus:border-[#1A3A86] dark:focus:border-blue-600 transition-colors"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                                                PUC Expiry Date
                                            </label>
                                            <input
                                                type="date"
                                                value={formData.pucExpiryDate}
                                                onChange={(e) => setFormData({ ...formData, pucExpiryDate: e.target.value })}
                                                className="w-full px-3 py-2 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-none text-sm outline-none focus:border-[#1A3A86] dark:focus:border-blue-600 transition-colors"
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* Driver License */}
                                <div>
                                    <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3">Driver License</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                                                License Number
                                            </label>
                                            <input
                                                type="text"
                                                value={formData.driverLicenseNumber}
                                                onChange={(e) => setFormData({ ...formData, driverLicenseNumber: e.target.value.toUpperCase() })}
                                                placeholder="TS1234567890123"
                                                className="w-full px-3 py-2 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-none text-sm outline-none focus:border-[#1A3A86] dark:focus:border-blue-600 transition-colors uppercase"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                                                License Expiry Date
                                            </label>
                                            <input
                                                type="date"
                                                value={formData.driverLicenseExpiryDate}
                                                onChange={(e) => setFormData({ ...formData, driverLicenseExpiryDate: e.target.value })}
                                                className="w-full px-3 py-2 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-none text-sm outline-none focus:border-[#1A3A86] dark:focus:border-blue-600 transition-colors"
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* Document Uploads */}
                                <div>
                                    <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3">Upload Documents</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {[
                                            { key: 'rcBook', label: 'RC Book', icon: FileText },
                                            { key: 'insurance', label: 'Insurance Certificate', icon: Shield },
                                            { key: 'puc', label: 'PUC Certificate', icon: FileText },
                                            { key: 'vehicle', label: 'Vehicle Photo', icon: Camera },
                                            { key: 'license', label: 'Driver License', icon: FileText }
                                        ].map(({ key, label, icon: Icon }) => (
                                            <div key={key}>
                                                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">
                                                    {label}
                                                </label>
                                                <label className="w-full border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-[#1A3A86] dark:hover:border-blue-600 rounded-none p-4 cursor-pointer transition-all flex flex-col items-center gap-2 bg-slate-50 dark:bg-slate-800/50">
                                                    <Icon size={24} className="text-slate-400" />
                                                    <span className="text-xs text-slate-600 dark:text-slate-400 text-center">
                                                        {uploadedFiles[key] ? uploadedFiles[key].name : 'Click to upload'}
                                                    </span>
                                                    <input
                                                        type="file"
                                                        accept="image/*,.pdf"
                                                        onChange={(e) => handleFileSelect(key, e)}
                                                        className="hidden"
                                                    />
                                                </label>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="p-6 border-t-2 border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 flex justify-end gap-3">
                                <button
                                    onClick={() => {
                                        setShowAddModal(false);
                                        resetForm();
                                    }}
                                    className="px-6 py-2 bg-white dark:bg-slate-800 border-2 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-medium rounded-none hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleSubmit}
                                    disabled={submitting}
                                    className="px-6 py-2 bg-[#1A3A86] hover:bg-[#152e6b] dark:bg-blue-600 dark:hover:bg-blue-700 text-white font-medium rounded-none disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                >
                                    {submitting ? 'Submitting...' : 'Submit for Verification'}
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Vehicle Detail Modal */}
                {showDetailModal && selectedVehicle && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto">
                        <div className="bg-white dark:bg-slate-900 w-full max-w-3xl rounded-none border-2 border-slate-300 dark:border-slate-700 shadow-2xl my-8">
                            <div className="p-6 border-b-2 border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-800/50">
                                <div>
                                    <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-1">
                                        {selectedVehicle.make} {selectedVehicle.model}
                                    </h2>
                                    <p className="text-sm text-slate-500 dark:text-slate-400">{selectedVehicle.id}</p>
                                </div>
                                <button
                                    onClick={() => setShowDetailModal(false)}
                                    className="w-8 h-8 flex items-center justify-center hover:bg-slate-200 dark:hover:bg-slate-700 rounded-none transition-colors"
                                >
                                    <X size={20} className="text-slate-500 dark:text-slate-400" />
                                </button>
                            </div>

                            <div className="p-6 max-h-[70vh] overflow-y-auto space-y-6">
                                {/* Status */}
                                <div className={`inline-flex items-center gap-2 px-4 py-2 border-2 rounded-none text-sm font-medium ${getStatusColor(selectedVehicle.verificationStatus)}`}>
                                    {getStatusIcon(selectedVehicle.verificationStatus)}
                                    {selectedVehicle.verificationStatus.toUpperCase()}
                                </div>

                                {/* Remarks */}
                                {selectedVehicle.remarks && (
                                    <div className={`p-4 border-l-4 rounded-none ${selectedVehicle.verificationStatus === 'rejected'
                                            ? 'bg-red-50 dark:bg-red-900/20 border-red-500 dark:border-red-600'
                                            : 'bg-blue-50 dark:bg-blue-900/20 border-blue-500 dark:border-blue-600'
                                        }`}>
                                        <p className="text-sm font-medium text-slate-900 dark:text-white mb-1">Admin Remarks</p>
                                        <p className="text-sm text-slate-700 dark:text-slate-300">{selectedVehicle.remarks}</p>
                                    </div>
                                )}

                                {/* Vehicle Details */}
                                <div>
                                    <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3">Vehicle Information</h3>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Registration Number</p>
                                            <p className="text-sm font-medium text-slate-900 dark:text-white">{selectedVehicle.registrationNumber}</p>
                                        </div>
                                        <div>
                                            <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Year</p>
                                            <p className="text-sm font-medium text-slate-900 dark:text-white">{selectedVehicle.year}</p>
                                        </div>
                                        <div>
                                            <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Color</p>
                                            <p className="text-sm font-medium text-slate-900 dark:text-white">{selectedVehicle.color}</p>
                                        </div>
                                        <div>
                                            <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Fuel Type</p>
                                            <p className="text-sm font-medium text-slate-900 dark:text-white">{selectedVehicle.fuelType}</p>
                                        </div>
                                        <div>
                                            <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Seating Capacity</p>
                                            <p className="text-sm font-medium text-slate-900 dark:text-white">{selectedVehicle.seatingCapacity} Seats</p>
                                        </div>
                                        <div>
                                            <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Vehicle Type</p>
                                            <p className="text-sm font-medium text-slate-900 dark:text-white">{selectedVehicle.vehicleType}</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Insurance */}
                                <div>
                                    <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3">Insurance Details</h3>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Provider</p>
                                            <p className="text-sm font-medium text-slate-900 dark:text-white">{selectedVehicle.insuranceProvider}</p>
                                        </div>
                                        <div>
                                            <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Policy Number</p>
                                            <p className="text-sm font-medium text-slate-900 dark:text-white">{selectedVehicle.insurancePolicyNumber}</p>
                                        </div>
                                        <div>
                                            <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Expiry Date</p>
                                            <p className="text-sm font-medium text-slate-900 dark:text-white">
                                                {new Date(selectedVehicle.insuranceExpiryDate).toLocaleDateString()}
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">PUC Expiry</p>
                                            <p className="text-sm font-medium text-slate-900 dark:text-white">
                                                {new Date(selectedVehicle.pucExpiryDate).toLocaleDateString()}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* License */}
                                <div>
                                    <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3">Driver License</h3>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">License Number</p>
                                            <p className="text-sm font-medium text-slate-900 dark:text-white">{selectedVehicle.driverLicenseNumber}</p>
                                        </div>
                                        <div>
                                            <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Expiry Date</p>
                                            <p className="text-sm font-medium text-slate-900 dark:text-white">
                                                {new Date(selectedVehicle.driverLicenseExpiryDate).toLocaleDateString()}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="p-6 border-t-2 border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 flex justify-between">
                                <button
                                    onClick={() => handleDelete(selectedVehicle.id)}
                                    className="px-6 py-2 bg-red-600 hover:bg-red-700 text-white font-medium rounded-none transition-colors flex items-center gap-2"
                                >
                                    <Trash2 size={16} />
                                    Delete Vehicle
                                </button>
                                <button
                                    onClick={() => setShowDetailModal(false)}
                                    className="px-6 py-2 bg-white dark:bg-slate-800 border-2 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-medium rounded-none hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                                >
                                    Close
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </RiderLayout>
    );
}
