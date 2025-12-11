import React, { useState, useEffect } from 'react';
import { RiderLayout } from '@/components/rider/layout/RiderLayout';
import { Car, Plus, Trash2, FileText, Check, X, ShieldCheck, Edit, Camera } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { AnimatedButton } from '@/components/ui/AnimatedButton';
import { api } from '../../services/api';

interface Vehicle {
    id: string;
    make: string;
    model: string;
    plate: string;
    type: string;
    color?: string;
    documents?: {
        rc?: string;
    };
    vehicleImage?: string;
}

export default function VehicleManagement() {
    const [vehicles, setVehicles] = useState<Vehicle[]>([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editingVehicle, setEditingVehicle] = useState<Vehicle | null>(null);

    // Form State
    const [formData, setFormData] = useState({
        make: '',
        model: '',
        plate: '',
        type: 'Sedan',
        color: ''
    });
    const [rcFile, setRcFile] = useState<File | null>(null);
    const [imageFile, setImageFile] = useState<File | null>(null);

    useEffect(() => {
        fetchVehicles();
    }, []);

    const fetchVehicles = async () => {
        try {
            const profile = await api.get('/users/1/profile');
            setVehicles(profile.vehicles || []);
        } catch (error) {
            console.error('Failed to fetch vehicles', error);
        } finally {
            setLoading(false);
        }
    };

    const handleOpenAdd = () => {
        setEditingVehicle(null);
        setFormData({ make: '', model: '', plate: '', type: 'Sedan', color: '' });
        setRcFile(null);
        setImageFile(null);
        setShowModal(true);
    };

    const handleOpenEdit = (vehicle: Vehicle) => {
        setEditingVehicle(vehicle);
        setFormData({
            make: vehicle.make,
            model: vehicle.model,
            plate: vehicle.plate,
            type: vehicle.type,
            color: vehicle.color || ''
        });
        setRcFile(null); // Reset files on edit open, user re-uploads if they want to change
        setImageFile(null);
        setShowModal(true);
    };

    const handleSubmit = async () => {
        try {
            const data = new FormData();
            data.append('make', formData.make);
            data.append('model', formData.model);
            data.append('plate', formData.plate);
            data.append('type', formData.type);
            data.append('color', formData.color);

            if (rcFile) data.append('rc', rcFile);
            if (imageFile) data.append('image', imageFile);

            let updatedVehicles;
            if (editingVehicle) {
                updatedVehicles = await api.put(`/users/1/vehicles/${editingVehicle.id}`, data);
            } else {
                updatedVehicles = await api.post('/users/1/vehicles', data);
            }

            setVehicles(updatedVehicles);
            setShowModal(false);
        } catch (error) {
            console.error('Failed to save vehicle', error);
            alert('Failed to save vehicle. Please try again.');
        }
    };

    const handleDeleteVehicle = async (id: string) => {
        if (!confirm('Are you sure you want to remove this vehicle?')) return;
        try {
            const updatedVehicles = await api.delete(`/users/1/vehicles/${id}`);
            setVehicles(updatedVehicles);
        } catch (error) {
            console.error('Failed to delete vehicle', error);
        }
    };

    return (
        <RiderLayout>
            <div className="min-h-full p-6 lg:p-10 lg:pt-12 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
                <div className="max-w-4xl mx-auto space-y-8">

                    <div className="flex justify-between items-end">
                        <div>
                            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">My Vehicles</h1>
                            <p className="text-slate-500 dark:text-slate-400">Manage your registered vehicles for rides</p>
                        </div>
                        <AnimatedButton text="Add New Vehicle" icon={Plus} onClick={handleOpenAdd} />
                    </div>

                    {loading ? (
                        <div className="flex justify-center py-10">
                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {vehicles.map((v) => (
                                <div key={v.id} className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-6 hover:shadow-md transition-all group relative overflow-hidden">
                                    {/* Removed soft car icon background as requested */}

                                    <div className="flex justify-between items-start mb-4 relative z-10">
                                        <div className="w-12 h-12 bg-blue-50 dark:bg-blue-900/30 rounded-xl flex items-center justify-center text-[#1A3A86] dark:text-blue-400 overflow-hidden">
                                            {v.vehicleImage ? (
                                                <img src={`http://localhost:4000/uploads/${v.vehicleImage}`} alt="Vehicle" className="w-full h-full object-cover" />
                                            ) : (
                                                <Car size={24} />
                                            )}
                                        </div>
                                        <div className="flex gap-2">
                                            <button
                                                onClick={() => handleOpenEdit(v)}
                                                className="p-2 text-slate-400 dark:text-slate-500 hover:text-blue-500 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
                                                title="Edit Vehicle"
                                            >
                                                <Edit size={18} />
                                            </button>
                                            <button
                                                onClick={() => handleDeleteVehicle(v.id)}
                                                className="p-2 text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                                                title="Remove Vehicle"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </div>

                                    <div className="space-y-3 relative z-10">
                                        <div>
                                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">{v.make} {v.model}</h3>
                                            <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">{v.type} • {v.color}</p>
                                        </div>

                                        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                                            <div className="flex items-center gap-2">
                                                <div className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Plate</div>
                                                <div className="text-sm font-bold text-slate-900 dark:text-white font-mono bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded border border-slate-200 dark:border-slate-700">
                                                    {v.plate.toUpperCase()}
                                                </div>
                                            </div>
                                            {/* Badges for docs */}
                                            <div className="flex gap-2">
                                                {v.documents?.rc && (
                                                    <span className="text-[10px] bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-1.5 py-0.5 rounded flex items-center gap-0.5 font-bold border border-green-100 dark:border-green-900/50" title="RC Uploaded">
                                                        <FileText size={10} /> RC
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}

                            {vehicles.length === 0 && (
                                <div className="col-span-full text-center py-12 bg-white dark:bg-slate-900 rounded-xl border-2 border-dashed border-slate-200 dark:border-slate-800 transition-colors">
                                    <div className="w-16 h-16 bg-slate-50 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300 dark:text-slate-600">
                                        <Car size={32} />
                                    </div>
                                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">No Vehicles Added</h3>
                                    <p className="text-slate-500 dark:text-slate-400 mb-6">Add a vehicle to enable driving functionality</p>
                                    <Button onClick={handleOpenAdd}>Add Your First Vehicle</Button>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>

            {/* Add/Edit Vehicle Modal */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-in fade-in duration-200 p-4">
                    <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-md overflow-hidden scale-100 animate-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto border border-slate-200 dark:border-slate-800">
                        <div className="bg-slate-50 dark:bg-slate-800 px-6 py-4 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center sticky top-0 z-10">
                            <h3 className="font-bold text-lg text-slate-900 dark:text-white">{editingVehicle ? 'Edit Vehicle' : 'Add New Vehicle'}</h3>
                            <button onClick={() => setShowModal(false)}><X size={20} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200" /></button>
                        </div>

                        <div className="p-6 space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Make</label>
                                    <input
                                        className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-medium focus:ring-2 focus:ring-blue-500 outline-none transition-all text-slate-900 dark:text-white"
                                        placeholder="e.g. Toyota"
                                        value={formData.make}
                                        onChange={e => setFormData({ ...formData, make: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Model</label>
                                    <input
                                        className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-medium focus:ring-2 focus:ring-blue-500 outline-none transition-all text-slate-900 dark:text-white"
                                        placeholder="e.g. Camry"
                                        value={formData.model}
                                        onChange={e => setFormData({ ...formData, model: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="space-y-1">
                                <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">License Plate</label>
                                <input
                                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-medium focus:ring-2 focus:ring-blue-500 outline-none transition-all text-slate-900 dark:text-white"
                                    placeholder="e.g. CA 12345"
                                    value={formData.plate}
                                    onChange={e => setFormData({ ...formData, plate: e.target.value })}
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Type</label>
                                    <select
                                        className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-medium focus:ring-2 focus:ring-blue-500 outline-none transition-all text-slate-900 dark:text-white"
                                        value={formData.type}
                                        onChange={e => setFormData({ ...formData, type: e.target.value })}
                                    >
                                        <option>Sedan</option>
                                        <option>SUV</option>
                                        <option>Hatchback</option>
                                        <option>Bike</option>
                                    </select>
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Color</label>
                                    <input
                                        className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-medium focus:ring-2 focus:ring-blue-500 outline-none transition-all text-slate-900 dark:text-white"
                                        placeholder="e.g. Silver"
                                        value={formData.color}
                                        onChange={e => setFormData({ ...formData, color: e.target.value })}
                                    />
                                </div>
                            </div>

                            {/* File Inputs */}
                            <div className="space-y-3 pt-2">
                                <div className="space-y-1">
                                    <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">RC Document</label>
                                    <div className="border border-dashed border-slate-300 dark:border-slate-600 rounded-lg p-3 bg-slate-50 dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-slate-700 transition-colors relative cursor-pointer flex items-center justify-center gap-2">
                                        <input
                                            type="file"
                                            className="absolute inset-0 opacity-0 cursor-pointer"
                                            onChange={e => setRcFile(e.target.files?.[0] || null)}
                                            accept="image/*,.pdf"
                                        />
                                        <FileText size={16} className="text-slate-400 dark:text-slate-500" />
                                        <span className="text-sm font-bold text-slate-600 dark:text-slate-300 truncate max-w-[200px]">
                                            {rcFile ? rcFile.name : (editingVehicle?.documents?.rc ? 'Update RC (Optional)' : 'Upload RC')}
                                        </span>
                                    </div>
                                </div>

                                <div className="space-y-1">
                                    <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Vehicle Image</label>
                                    <div className="border border-dashed border-slate-300 dark:border-slate-600 rounded-lg p-3 bg-slate-50 dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-slate-700 transition-colors relative cursor-pointer flex items-center justify-center gap-2">
                                        <input
                                            type="file"
                                            className="absolute inset-0 opacity-0 cursor-pointer"
                                            onChange={e => setImageFile(e.target.files?.[0] || null)}
                                            accept="image/*"
                                        />
                                        <Camera size={16} className="text-slate-400 dark:text-slate-500" />
                                        <span className="text-sm font-bold text-slate-600 dark:text-slate-300 truncate max-w-[200px]">
                                            {imageFile ? imageFile.name : (editingVehicle?.vehicleImage ? 'Update Image (Optional)' : 'Upload Image')}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="pt-4 flex gap-3">
                                <Button variant="outline" className="flex-1 dark:text-slate-300 dark:border-slate-700 dark:hover:bg-slate-800" onClick={() => setShowModal(false)}>Cancel</Button>
                                <Button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white" onClick={handleSubmit}>
                                    {editingVehicle ? 'Update Vehicle' : 'Register Vehicle'}
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </RiderLayout>
    );
}
