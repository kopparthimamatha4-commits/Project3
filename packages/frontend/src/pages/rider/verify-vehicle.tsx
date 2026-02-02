import React, { useState, useEffect } from 'react';
import { RiderLayout } from '@/components/rider/layout/RiderLayout';
import {
    Car, Upload, CheckCircle, XCircle, Clock, Plus, X, ChevronRight,
    Camera, FileText, Shield, Calendar, Trash2, AlertTriangle, Loader2
} from 'lucide-react';
import { api } from '../../services/api';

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

const MOCK_VEHICLES: Vehicle[] = [
    {
        id: 'VEH001',
        userId: 'USER001',
        vehicleType: 'Car',
        make: 'Maruti Suzuki',
        model: 'Swift Dzire',
        year: 2022,
        color: 'Pearl White',
        registrationNumber: 'TS 09 AB 1234',
        registrationState: 'Telangana',
        chassisNumber: 'MA3ERLF1S00123456',
        engineNumber: 'K12M7890123',
        fuelType: 'Diesel',
        seatingCapacity: 4,
        insuranceProvider: 'HDFC ERGO',
        insurancePolicyNumber: 'POL123456789',
        insuranceExpiryDate: '2025-05-20',
        pucNumber: 'PUC987654321',
        pucExpiryDate: '2024-12-15',
        driverLicenseNumber: 'TS1234567890123',
        driverLicenseExpiryDate: '2030-01-01',
        verificationStatus: 'verified',
        verifiedDate: '2023-06-15',
        createdAt: '2023-01-10T10:00:00Z',
        updatedAt: '2023-06-15T14:30:00Z'
    },
    {
        id: 'VEH002',
        userId: 'USER001',
        vehicleType: 'Bike',
        make: 'Honda',
        model: 'Activa 6G',
        year: 2023,
        color: 'Matte Black',
        registrationNumber: 'TS 10 XY 5678',
        registrationState: 'Telangana',
        chassisNumber: 'ME4JF504EHN001234',
        engineNumber: 'JF50E8000001',
        fuelType: 'Petrol',
        seatingCapacity: 1,
        insuranceProvider: 'ICICI Lombard',
        insurancePolicyNumber: 'IL123456789',
        insuranceExpiryDate: '2024-08-10',
        pucNumber: 'PUC123456789',
        pucExpiryDate: '2024-02-28',
        driverLicenseNumber: 'TS1234567890123',
        driverLicenseExpiryDate: '2030-01-01',
        verificationStatus: 'pending',
        createdAt: '2024-01-05T09:00:00Z',
        updatedAt: '2024-01-05T09:00:00Z'
    },
    {
        id: 'VEH003',
        userId: 'USER001',
        vehicleType: 'Car',
        make: 'Hyundai',
        model: 'i20',
        year: 2021,
        color: 'Fiery Red',
        registrationNumber: 'TS 08 JK 9012',
        registrationState: 'Telangana',
        chassisNumber: 'MALBB51BLHM001234',
        engineNumber: 'G4LA1234567',
        fuelType: 'Petrol',
        seatingCapacity: 4,
        insuranceProvider: 'Bajaj Allianz',
        insurancePolicyNumber: 'OG-23-99-99-9999999',
        insuranceExpiryDate: '2024-11-30',
        pucNumber: 'PUC555555555',
        pucExpiryDate: '2023-10-01',
        driverLicenseNumber: 'TS1234567890123',
        driverLicenseExpiryDate: '2030-01-01',
        verificationStatus: 'rejected',
        remarks: 'Insurance document blurred. Please upload a clear copy.',
        createdAt: '2023-11-20T11:00:00Z',
        updatedAt: '2023-11-22T16:00:00Z'
    }
];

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
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 800));
            setVehicles(MOCK_VEHICLES);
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
                return <CheckCircle size={14} className="text-emerald-600" />;
            case 'pending':
                return <Clock size={14} className="text-amber-600" />;
            case 'rejected':
                return <XCircle size={14} className="text-red-600" />;
            default:
                return <Clock size={14} className="text-slate-600" />;
        }
    };

    const getStatusClasses = (status: string) => {
        switch (status) {
            case 'verified':
                return 'bg-emerald-50 text-emerald-700 border border-emerald-100';
            case 'pending':
                return 'bg-amber-50 text-amber-700 border border-amber-100';
            case 'rejected':
                return 'bg-red-50 text-red-700 border border-red-100';
            default:
                return 'bg-slate-50 text-slate-700 border border-slate-100';
        }
    };

    if (loading) {
        return (
            <RiderLayout>
                <div className="flex items-center justify-center min-h-[60vh]">
                    <div className="text-center">
                        <Loader2 size={40} className="text-blue-900 animate-spin mx-auto mb-4" />
                        <p className="text-sm text-slate-500 font-medium">Loading vehicles...</p>
                    </div>
                </div>
            </RiderLayout>
        );
    }

    return (
        <RiderLayout>
            <div className="min-h-full p-4 lg:p-8 bg-slate-50">
                <div className="max-w-7xl mx-auto space-y-8">

                    {/* Premium Header */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div>
                            <h1 className="text-2xl font-bold text-slate-900">Vehicle Verification</h1>
                            <p className="text-slate-500">Manage and verify your vehicles</p>
                        </div>
                        <button
                            onClick={() => setShowAddModal(true)}
                            className="bg-blue-900 hover:bg-blue-950 text-white px-5 py-2.5 rounded-xl font-bold shadow-lg shadow-blue-900/20 transition-all flex items-center gap-2 w-max"
                        >
                            <Plus size={18} />
                            Add Vehicle
                        </button>
                    </div>

                    {/* Info Banner */}
                    <div className="bg-blue-50 border border-blue-100 p-4 rounded-xl flex items-start gap-3">
                        <Shield size={20} className="text-blue-600 shrink-0 mt-0.5" />
                        <div>
                            <p className="text-sm font-bold text-blue-900 mb-1">Verification Required</p>
                            <p className="text-xs text-blue-700 leading-relaxed">
                                All vehicles must be verified before you can start accepting rides. Please ensure you upload clear photos of all required documents (RC, Insurance, PUC, License).
                            </p>
                        </div>
                    </div>

                    {/* Vehicles Grid */}
                    {vehicles.length === 0 ? (
                        <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-12 text-center">
                            <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Car size={32} className="text-slate-400" />
                            </div>
                            <h3 className="text-lg font-bold text-slate-900 mb-2">No vehicles added</h3>
                            <p className="text-sm text-slate-500 mb-6 max-w-sm mx-auto">
                                Add your vehicle details to start the verification process and begin driving.
                            </p>
                            <button
                                onClick={() => setShowAddModal(true)}
                                className="text-blue-600 font-bold text-sm hover:underline"
                            >
                                Add your first vehicle
                            </button>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {vehicles.map((vehicle) => (
                                <div
                                    key={vehicle.id}
                                    onClick={() => {
                                        setSelectedVehicle(vehicle);
                                        setShowDetailModal(true);
                                    }}
                                    className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition-all cursor-pointer group relative overflow-hidden"
                                >
                                    <div className="flex justify-between items-start mb-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                                                <Car size={20} />
                                            </div>
                                            <div>
                                                <h3 className="font-bold text-slate-900">{vehicle.make} {vehicle.model}</h3>
                                                <p className="text-xs text-slate-500 font-medium">{vehicle.registrationNumber}</p>
                                            </div>
                                        </div>
                                        <span className={`px-2.5 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 ${getStatusClasses(vehicle.verificationStatus)}`}>
                                            {getStatusIcon(vehicle.verificationStatus)}
                                            {vehicle.verificationStatus.charAt(0).toUpperCase() + vehicle.verificationStatus.slice(1)}
                                        </span>
                                    </div>

                                    <div className="grid grid-cols-2 gap-y-2 text-xs text-slate-500 mb-4">
                                        <div className="bg-slate-50 p-3 rounded-lg">
                                            <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-1">Type</p>
                                            <p className="text-sm font-bold text-slate-900">{vehicle.vehicleType}</p>
                                        </div>
                                        <div className="bg-slate-50 p-3 rounded-lg">
                                            <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-1">Fuel</p>
                                            <p className="text-sm font-bold text-slate-900">{vehicle.fuelType}</p>
                                        </div>
                                        <div className="bg-slate-50 p-3 rounded-lg">
                                            <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-1">Color</p>
                                            <p className="text-sm font-bold text-slate-900">{vehicle.color}</p>
                                        </div>
                                        <div className="bg-slate-50 p-3 rounded-lg">
                                            <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-1">Year</p>
                                            <p className="text-sm font-bold text-slate-900">{vehicle.year}</p>
                                        </div>
                                    </div>

                                    {vehicle.remarks && vehicle.verificationStatus === 'rejected' && (
                                        <div className="bg-red-50 p-2.5 rounded-lg border border-red-100 flex gap-2">
                                            <AlertTriangle size={14} className="text-red-500 shrink-0 mt-0.5" />
                                            <p className="text-xs text-red-700 leading-snug">
                                                <span className="font-bold">Rejected:</span> {vehicle.remarks}
                                            </p>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Add Vehicle Modal */}
                {showAddModal && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-[2px] p-4">
                        <div className="bg-white dark:bg-slate-900 w-full max-w-4xl rounded-2xl shadow-2xl flex flex-col max-h-[90vh]">
                            <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                                <h2 className="text-xl font-bold text-slate-900 dark:text-white">Add New Vehicle</h2>
                                <button
                                    onClick={() => { setShowAddModal(false); resetForm(); }}
                                    className="p-2 hover:bg-slate-100 rounded-full text-slate-400 hover:text-slate-600 transition-colors"
                                >
                                    <X size={20} />
                                </button>
                            </div>

                            <div className="flex-1 overflow-y-auto p-6">
                                <div className="space-y-8">
                                    {/* Section 1: Basic Info */}
                                    <section>
                                        <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-4">
                                            <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs">1</div>
                                            Basic Information
                                        </h3>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-[10px] uppercase font-bold text-slate-500 tracking-wider mb-2">Vehicle Type</label>
                                                <select
                                                    value={formData.vehicleType}
                                                    onChange={(e) => setFormData({ ...formData, vehicleType: e.target.value })}
                                                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-900 focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900 outline-none transition-all appearance-none"
                                                >
                                                    <option value="Car">Car</option>
                                                    <option value="Bike">Bike</option>
                                                    <option value="Auto">Auto</option>
                                                </select>
                                            </div>
                                            <div>
                                                <label className="block text-[10px] uppercase font-bold text-slate-500 tracking-wider mb-2">Make</label>
                                                <input
                                                    type="text" placeholder="e.g. Maruti Suzuki"
                                                    value={formData.make}
                                                    onChange={(e) => setFormData({ ...formData, make: e.target.value })}
                                                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900 outline-none transition-all"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-[10px] uppercase font-bold text-slate-500 tracking-wider mb-2">Model</label>
                                                <input
                                                    type="text" placeholder="e.g. Swift Dzire"
                                                    value={formData.model}
                                                    onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                                                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900 outline-none transition-all"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-[10px] uppercase font-bold text-slate-500 tracking-wider mb-2">Registration Number</label>
                                                <input
                                                    type="text" placeholder="TS 09 AB 1234"
                                                    value={formData.registrationNumber}
                                                    onChange={(e) => setFormData({ ...formData, registrationNumber: e.target.value.toUpperCase() })}
                                                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900 outline-none transition-all uppercase"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-[10px] uppercase font-bold text-slate-500 tracking-wider mb-2">Year</label>
                                                <input
                                                    type="number"
                                                    value={formData.year}
                                                    onChange={(e) => setFormData({ ...formData, year: parseInt(e.target.value) })}
                                                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-900 focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900 outline-none transition-all"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-[10px] uppercase font-bold text-slate-500 tracking-wider mb-2">Color</label>
                                                <input
                                                    type="text" placeholder="e.g. White"
                                                    value={formData.color}
                                                    onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                                                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900 outline-none transition-all"
                                                />
                                            </div>
                                        </div>
                                    </section>

                                    {/* Section 2: Technical Specs */}
                                    <section>
                                        <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-4">
                                            <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs">2</div>
                                            Technical Specs
                                        </h3>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-[10px] uppercase font-bold text-slate-500 tracking-wider mb-2">Fuel Type</label>
                                                <select
                                                    value={formData.fuelType}
                                                    onChange={(e) => setFormData({ ...formData, fuelType: e.target.value })}
                                                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-900 focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900 outline-none transition-all appearance-none"
                                                >
                                                    <option value="Petrol">Petrol</option>
                                                    <option value="Diesel">Diesel</option>
                                                    <option value="CNG">CNG</option>
                                                    <option value="Electric">Electric</option>
                                                </select>
                                            </div>
                                            <div>
                                                <label className="block text-[10px] uppercase font-bold text-slate-500 tracking-wider mb-2">Seating Capacity</label>
                                                <input
                                                    type="number" min="1" max="10"
                                                    value={formData.seatingCapacity}
                                                    onChange={(e) => setFormData({ ...formData, seatingCapacity: parseInt(e.target.value) })}
                                                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-900 focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900 outline-none transition-all"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-[10px] uppercase font-bold text-slate-500 tracking-wider mb-2">Chassis Number</label>
                                                <input
                                                    type="text" placeholder="Chassis No."
                                                    value={formData.chassisNumber}
                                                    onChange={(e) => setFormData({ ...formData, chassisNumber: e.target.value.toUpperCase() })}
                                                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900 outline-none transition-all uppercase"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-[10px] uppercase font-bold text-slate-500 tracking-wider mb-2">Engine Number</label>
                                                <input
                                                    type="text" placeholder="Engine No."
                                                    value={formData.engineNumber}
                                                    onChange={(e) => setFormData({ ...formData, engineNumber: e.target.value.toUpperCase() })}
                                                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900 outline-none transition-all uppercase"
                                                />
                                            </div>
                                        </div>
                                    </section>

                                    {/* Section 3: Insurance & Docs */}
                                    <section>
                                        <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-4">
                                            <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs">3</div>
                                            Insurance & Documents
                                        </h3>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-[10px] uppercase font-bold text-slate-500 tracking-wider mb-2">Insurance Provider</label>
                                                <input
                                                    type="text" placeholder="Provider Name"
                                                    value={formData.insuranceProvider}
                                                    onChange={(e) => setFormData({ ...formData, insuranceProvider: e.target.value })}
                                                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900 outline-none transition-all"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-[10px] uppercase font-bold text-slate-500 tracking-wider mb-2">Policy Number</label>
                                                <input
                                                    type="text" placeholder="Policy No."
                                                    value={formData.insurancePolicyNumber}
                                                    onChange={(e) => setFormData({ ...formData, insurancePolicyNumber: e.target.value })}
                                                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900 outline-none transition-all"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-[10px] uppercase font-bold text-slate-500 tracking-wider mb-2">Insurance Expiry</label>
                                                <input
                                                    type="date"
                                                    value={formData.insuranceExpiryDate}
                                                    onChange={(e) => setFormData({ ...formData, insuranceExpiryDate: e.target.value })}
                                                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-900 focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900 outline-none transition-all"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-[10px] uppercase font-bold text-slate-500 tracking-wider mb-2">PUC Number</label>
                                                <input
                                                    type="text" placeholder="PUC No."
                                                    value={formData.pucNumber}
                                                    onChange={(e) => setFormData({ ...formData, pucNumber: e.target.value })}
                                                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900 outline-none transition-all"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-[10px] uppercase font-bold text-slate-500 tracking-wider mb-2">PUC Expiry</label>
                                                <input
                                                    type="date"
                                                    value={formData.pucExpiryDate}
                                                    onChange={(e) => setFormData({ ...formData, pucExpiryDate: e.target.value })}
                                                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-900 focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900 outline-none transition-all"
                                                />
                                            </div>
                                        </div>
                                    </section>

                                    {/* Section 4: Driver License */}
                                    <section>
                                        <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-4">
                                            <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs">4</div>
                                            Driver License
                                        </h3>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-[10px] uppercase font-bold text-slate-500 tracking-wider mb-2">License Number</label>
                                                <input
                                                    type="text" placeholder="License No."
                                                    value={formData.driverLicenseNumber}
                                                    onChange={(e) => setFormData({ ...formData, driverLicenseNumber: e.target.value.toUpperCase() })}
                                                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900 outline-none transition-all uppercase"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-[10px] uppercase font-bold text-slate-500 tracking-wider mb-2">Expiry Date</label>
                                                <input
                                                    type="date"
                                                    value={formData.driverLicenseExpiryDate}
                                                    onChange={(e) => setFormData({ ...formData, driverLicenseExpiryDate: e.target.value })}
                                                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-900 focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900 outline-none transition-all"
                                                />
                                            </div>
                                        </div>
                                    </section>

                                    {/* Section 5: Uploads */}
                                    <section>
                                        <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-4">
                                            <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs">5</div>
                                            Document Uploads
                                        </h3>
                                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                            {[
                                                { key: 'rcBook', label: 'RC Book' },
                                                { key: 'insurance', label: 'Insurance Policy' },
                                                { key: 'puc', label: 'PUC Certificate' },
                                                { key: 'vehicle', label: 'Vehicle Photo' },
                                                { key: 'license', label: 'Driver License' }
                                            ].map(({ key, label }) => (
                                                <div key={key}>
                                                    <label className="block text-[10px] uppercase font-bold text-slate-500 tracking-wider mb-2">{label}</label>
                                                    <label className="w-full h-32 border-2 border-dashed border-slate-200 hover:border-blue-400 hover:bg-blue-50/50 rounded-xl cursor-pointer flex flex-col items-center justify-center gap-2 transition-all group">
                                                        {uploadedFiles[key] ? (
                                                            <>
                                                                <CheckCircle size={24} className="text-emerald-500" />
                                                                <p className="text-xs text-slate-900 font-bold truncate px-2 max-w-full">{uploadedFiles[key].name}</p>
                                                            </>
                                                        ) : (
                                                            <>
                                                                <Upload size={20} className="text-slate-400" />
                                                                <p className="text-xs text-slate-500">Click to upload</p>
                                                            </>
                                                        )}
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
                                    </section>
                                </div>
                            </div>

                            <div className="p-6 border-t border-slate-100 bg-slate-50 rounded-b-2xl flex justify-end gap-3">
                                <button
                                    onClick={() => { setShowAddModal(false); resetForm(); }}
                                    className="px-6 py-2.5 rounded-lg font-bold text-slate-600 hover:bg-slate-200 transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleSubmit}
                                    disabled={submitting}
                                    className="px-6 py-2.5 rounded-lg font-bold text-white bg-blue-900 hover:bg-blue-950 transition-colors flex items-center gap-2 disabled:opacity-50"
                                >
                                    {submitting && <Loader2 size={16} className="animate-spin" />}
                                    Submit for Verification
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Details Modal */}
                {showDetailModal && selectedVehicle && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-[2px] p-4">
                        <div className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-2xl shadow-2xl relative overflow-hidden">
                            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50">
                                <div>
                                    <h2 className="text-lg font-bold text-slate-900">{selectedVehicle.make} {selectedVehicle.model}</h2>
                                    <p className="text-xs text-slate-500 font-medium tracking-wider">{selectedVehicle.registrationNumber}</p>
                                </div>
                                <button
                                    onClick={() => setShowDetailModal(false)}
                                    className="p-2 hover:bg-white rounded-full text-slate-400 hover:text-slate-600 transition-colors"
                                >
                                    <X size={20} />
                                </button>
                            </div>

                            <div className="p-6 space-y-6">
                                {/* Status Card */}
                                <div className={`p-4 rounded-xl border flex items-center justify-between ${getStatusClasses(selectedVehicle.verificationStatus)}`}>
                                    <div className="flex items-center gap-3">
                                        {getStatusIcon(selectedVehicle.verificationStatus)}
                                        <div>
                                            <p className="text-sm font-bold uppercase">{selectedVehicle.verificationStatus}</p>
                                            {selectedVehicle.verifiedDate && <p className="text-xs opacity-75">Verified on {new Date(selectedVehicle.verifiedDate).toLocaleDateString()}</p>}
                                        </div>
                                    </div>
                                </div>

                                {selectedVehicle.remarks && selectedVehicle.verificationStatus === 'rejected' && (
                                    <div className="bg-red-50 p-4 rounded-xl border border-red-100">
                                        <h4 className="text-xs font-bold text-red-800 uppercase mb-1">Rejection Reason</h4>
                                        <p className="text-sm text-red-700">{selectedVehicle.remarks}</p>
                                    </div>
                                )}

                                <div className="grid grid-cols-2 gap-4 text-sm">
                                    <div className="p-3 bg-slate-50 rounded-lg">
                                        <p className="text-xs text-slate-500 mb-1">Insurance Provider</p>
                                        <p className="font-medium text-slate-900">{selectedVehicle.insuranceProvider}</p>
                                    </div>
                                    <div className="p-3 bg-slate-50 rounded-lg">
                                        <p className="text-xs text-slate-500 mb-1">Policy Number</p>
                                        <p className="font-medium text-slate-900">{selectedVehicle.insurancePolicyNumber}</p>
                                    </div>
                                    <div className="p-3 bg-slate-50 rounded-lg">
                                        <p className="text-xs text-slate-500 mb-1">License Expiry</p>
                                        <p className="font-medium text-slate-900">{new Date(selectedVehicle.driverLicenseExpiryDate).toLocaleDateString()}</p>
                                    </div>
                                    <div className="p-3 bg-slate-50 rounded-lg">
                                        <p className="text-xs text-slate-500 mb-1">PUC Expiry</p>
                                        <p className="font-medium text-slate-900">{new Date(selectedVehicle.pucExpiryDate).toLocaleDateString()}</p>
                                    </div>
                                </div>

                                <button
                                    onClick={() => handleDelete(selectedVehicle.id)}
                                    className="w-full py-3 rounded-xl border border-red-200 text-red-600 font-bold hover:bg-red-50 transition-colors flex items-center justify-center gap-2"
                                >
                                    <Trash2 size={18} />
                                    Delete Vehicle
                                </button>
                            </div>
                        </div>
                    </div>
                )}

            </div>
        </RiderLayout>
    );
}
