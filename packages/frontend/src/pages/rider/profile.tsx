
import React, { useState, useEffect } from 'react';
import { RiderLayout } from '@/components/rider/layout/RiderLayout';
import {
    User, Mail, Phone, Star, TrendingUp,
    CreditCard, MapPin, Clock, Crown,
    Edit2, Camera, Home, Calendar, X,
    Smartphone, Shield, Zap, Heart, Car, Plus, Trash2, Check
} from 'lucide-react';
import { useRouter } from 'next/router';
import { useAuth } from '@/context/AuthContext';
import { api } from '@/services/api';

// --- Interfaces ---
interface RiderProfile {
    name: string;
    email: string;
    phone: string;
    profileImage: string;
    address: {
        home: string;
    };
    emergencyContact: {
        name: string;
        relationship: string;
        phone: string;
    };
    membershipType: 'standard' | 'gold' | 'premium';
    rating: number;
    totalRides: number;
    joinedDate: string;
    paymentMethods: {
        id: string;
        type: string;
        last4: string;
        isPrimary: boolean;
    }[];
    savedPlacesCount: number;
}

interface Vehicle {
    id: string;
    name: string;      // e.g., "My Honda City"
    type: string;      // e.g., "Sedan"
    numberPlate: string;
    color: string;
}

// --- Main Component ---
export default function RiderProfile() {
    const router = useRouter();
    const { user } = useAuth();

    // --- State ---
    const [profile, setProfile] = useState<RiderProfile>({
        name: 'Guest User',
        email: 'guest@example.com',
        phone: '+91 00000 00000',
        profileImage: '',
        address: {
            home: 'Add your address',
        },
        emergencyContact: {
            name: 'Add Contact',
            relationship: 'Friend',
            phone: '+91 00000 00000',
        },
        membershipType: 'standard',
        rating: 5.0,
        totalRides: 0,
        joinedDate: new Date().toISOString(),
        paymentMethods: [
            { id: '1', type: 'Cash', last4: '', isPrimary: true },
        ],
        savedPlacesCount: 0
    });

    useEffect(() => {
        if (user?.id) {
            api.get(`/rider/profile/${user.id}`).then(res => {
                if (res.success && res.data) {
                    const data = res.data;
                    setProfile(prev => ({
                        ...prev,
                        name: data.name || prev.name,
                        email: data.email || prev.email,
                        phone: data.phone || prev.phone,
                        rating: data.stats?.avgRating || 5.0,
                        joinedDate: data.memberSince || prev.joinedDate,
                        totalRides: data.stats?.totalRides || 0,
                        savedPlacesCount: data.stats?.savedPlaces || 0
                    }));
                }
            }).catch(console.error);
        }
    }, [user]);

    const [vehicles, setVehicles] = useState<Vehicle[]>([
        { id: '1', name: 'My Scooter', type: 'Bike', numberPlate: 'TS09 AB 1234', color: 'Black' }
    ]);

    const [imagePreview, setImagePreview] = useState<string>('');
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [isUpgradeModalOpen, setIsUpgradeModalOpen] = useState(false);

    // Vehicle Modal State
    const [isVehicleModalOpen, setIsVehicleModalOpen] = useState(false);
    const [vehicleForm, setVehicleForm] = useState<Partial<Vehicle>>({});
    const [editingVehicleId, setEditingVehicleId] = useState<string | null>(null);

    const membershipColor = profile.membershipType === 'premium' ? 'purple'
        : profile.membershipType === 'gold' ? 'yellow'
            : 'slate';

    // --- Handlers ---

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    // Vehicle CRUD
    const handleAddVehicle = () => {
        setVehicleForm({});
        setEditingVehicleId(null);
        setIsVehicleModalOpen(true);
    };

    const handleEditVehicle = (vehicle: Vehicle) => {
        setVehicleForm(vehicle);
        setEditingVehicleId(vehicle.id);
        setIsVehicleModalOpen(true);
    };

    const handleDeleteVehicle = (id: string) => {
        if (confirm('Are you sure you want to delete this vehicle?')) {
            setVehicles(prev => prev.filter(v => v.id !== id));
        }
    };

    const saveVehicle = () => {
        if (!vehicleForm.name || !vehicleForm.numberPlate) return; // Simple validation

        if (editingVehicleId) {
            // Update
            setVehicles(prev => prev.map(v => v.id === editingVehicleId ? { ...v, ...vehicleForm } as Vehicle : v));
        } else {
            // Create
            const newVehicle: Vehicle = {
                id: Date.now().toString(),
                name: vehicleForm.name || 'New Vehicle',
                type: vehicleForm.type || 'Car',
                numberPlate: vehicleForm.numberPlate || '',
                color: vehicleForm.color || 'White'
            };
            setVehicles(prev => [...prev, newVehicle]);
        }
        setIsVehicleModalOpen(false);
    };


    return (
        <RiderLayout showHeader={true}>
            <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pb-20">
                {/* 1. Header (Sticky) */}
                <div className="px-6 py-2.5 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 sticky top-0 z-30">
                    <div className="flex items-center justify-between w-full">
                        <div>
                            <h1 className="text-xl font-black text-slate-900 dark:text-white leading-tight">Profile</h1>
                            <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0">
                                Manage your account & preferences
                            </p>
                        </div>
                        <button
                            onClick={() => setIsEditModalOpen(true)}
                            className="flex items-center gap-2 px-3 py-1 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl text-[10px] font-bold text-slate-700 dark:text-slate-300 transition-colors uppercase tracking-wider"
                        >
                            <Edit2 size={12} />
                            <span>Edit Profile</span>
                        </button>
                    </div>
                </div>

                {/* Main Content - ONE UNIFIED CARD WRAPPER AS REQUESTED */}
                <div className="w-full px-4 md:px-6 py-6 space-y-6">

                    {/* The Unified Card */}
                    <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden relative w-full">
                        {/* Decorative Backgrounds within the unified card */}
                        <div className={`absolute top-0 right-0 w-96 h-96 bg-${membershipColor}-500/10 rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none`}></div>
                        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl -ml-32 -mb-32 pointer-events-none"></div>

                        {/* SECTION A: TOP PROFILE SUMMARY */}
                        <div className="p-8 border-b border-slate-100 dark:border-slate-800 relative z-10">
                            <div className="flex flex-col md:flex-row gap-8 items-center md:items-start text-center md:text-left">
                                {/* Avatar */}
                                <div className="relative group shrink-0">
                                    <div className="w-28 h-28 rounded-full border-4 border-slate-50 dark:border-slate-800 shadow-lg overflow-hidden bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                                        {imagePreview || profile.profileImage ? (
                                            <img src={imagePreview || profile.profileImage} alt={profile.name} className="w-full h-full object-cover" />
                                        ) : (
                                            <User size={44} strokeWidth={2.2} className="text-slate-700 dark:text-slate-200" />
                                        )}
                                    </div>
                                    <label className="absolute bottom-1 right-1 p-2 bg-slate-900 text-white rounded-full cursor-pointer hover:bg-slate-700 transition-all shadow-md active:scale-95">
                                        <Camera size={14} />
                                        <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
                                    </label>
                                </div>

                                {/* Info */}
                                <div className="flex-1 w-full">
                                    <div className="flex flex-col md:flex-row items-center md:items-start md:justify-between w-full mb-6">
                                        <div>
                                            <h2 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight mb-2 capitalize">{profile.name}</h2>
                                            <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                                                <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-bold uppercase tracking-wide">
                                                    <Star size={12} fill="currentColor" className="text-amber-500" /> {profile.rating} Rating
                                                </div>
                                                <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full bg-${membershipColor}-100 dark:bg-${membershipColor}-900/30 text-${membershipColor}-700 dark:text-${membershipColor}-400 text-xs font-bold uppercase tracking-wide`}>
                                                    <Crown size={12} /> {profile.membershipType} Member
                                                </div>
                                            </div>
                                        </div>

                                        <button
                                            onClick={() => setIsUpgradeModalOpen(true)}
                                            className="mt-6 md:mt-0 px-6 py-2.5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl text-xs font-bold shadow-xl shadow-slate-900/10 hover:transform hover:scale-105 transition-all uppercase tracking-wider"
                                        >
                                            Upgrade Plan
                                        </button>
                                    </div>

                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                                        <StatsItem label="Total Rides" value={profile.totalRides} icon={TrendingUp} />
                                        <StatsItem label="Saved Places" value={profile.savedPlacesCount} icon={Heart} />
                                        <StatsItem label="Joined" value={new Date(profile.joinedDate).toLocaleDateString(undefined, { month: 'short', year: 'numeric' })} icon={Calendar} />
                                        <StatsItem label="Verified" value="Identity" icon={Shield} color="emerald" />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* CONTENT GRID WITHIN THE UNIFIED CARD */}
                        <div className="grid grid-cols-1 lg:grid-cols-2">

                            {/* SECTION B: DETAILS LEFT */}
                            <div className="p-8 border-b lg:border-b-0 lg:border-r border-slate-100 dark:border-slate-800 relative z-10">
                                <h3 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-6 flex items-center gap-2">
                                    <User size={14} /> Personal Details
                                </h3>
                                <div className="space-y-6">
                                    <InfoRow icon={Mail} label="Email" value={profile.email} />
                                    <InfoRow icon={Phone} label="Phone" value={profile.phone} />
                                    <InfoRow icon={Home} label="Home Address" value={profile.address.home} />
                                </div>

                                <h3 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mt-10 mb-6 flex items-center gap-2">
                                    <Shield size={14} /> Emergency Contact
                                </h3>
                                <div className="flex items-center gap-4 bg-slate-50 dark:bg-slate-800/50 p-4 rounded-2xl border border-slate-100 dark:border-slate-800">
                                    <div className="p-3 bg-red-100 dark:bg-red-900/20 rounded-xl text-red-500">
                                        <Shield size={20} />
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-slate-900 dark:text-white">{profile.emergencyContact.name}</p>
                                        <p className="text-xs text-slate-500 font-medium mt-0.5">{profile.emergencyContact.relationship} • {profile.emergencyContact.phone}</p>
                                    </div>
                                </div>
                            </div>

                            {/* SECTION C: MANAGED ITEMS RIGHT (Vehicles, Payment) */}
                            <div className="p-8 relative z-10 bg-slate-50/50 dark:bg-slate-800/20">

                                {/* Vehicles Section */}
                                <div className="mb-10">
                                    <div className="flex items-center justify-between mb-4">
                                        <h3 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider flex items-center gap-2">
                                            <Car size={14} /> My Vehicles
                                        </h3>
                                        <button
                                            onClick={handleAddVehicle}
                                            className="text-[10px] font-bold bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 px-2 py-1 rounded text-slate-700 dark:text-slate-200 transition-colors flex items-center gap-1"
                                        >
                                            <Plus size={12} /> ADD NEW
                                        </button>
                                    </div>

                                    <div className="space-y-3">
                                        {vehicles.length === 0 ? (
                                            <div className="text-center py-6 border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-xl">
                                                <p className="text-xs text-slate-400">No vehicles added yet</p>
                                            </div>
                                        ) : (
                                            vehicles.map(vehicle => (
                                                <div key={vehicle.id} className="group flex items-center justify-between p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow transition-all">
                                                    <div className="flex items-center gap-4">
                                                        <div className="w-10 h-10 bg-blue-50 dark:bg-blue-900/20 rounded-lg flex items-center justify-center text-blue-500">
                                                            <Car size={20} />
                                                        </div>
                                                        <div>
                                                            <h4 className="text-sm font-bold text-slate-900 dark:text-white">{vehicle.name}</h4>
                                                            <p className="text-[10px] text-slate-500 font-mono uppercase">{vehicle.numberPlate} • {vehicle.color} {vehicle.type}</p>
                                                        </div>
                                                    </div>
                                                    <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                        <button
                                                            onClick={() => handleEditVehicle(vehicle)}
                                                            className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded text-slate-400 hover:text-blue-500"
                                                        >
                                                            <Edit2 size={14} />
                                                        </button>
                                                        <button
                                                            onClick={() => handleDeleteVehicle(vehicle.id)}
                                                            className="p-1.5 hover:bg-red-50 dark:hover:bg-red-900/20 rounded text-slate-400 hover:text-red-500"
                                                        >
                                                            <Trash2 size={14} />
                                                        </button>
                                                    </div>
                                                </div>
                                            ))
                                        )}
                                    </div>
                                </div>

                                {/* Payment Methods */}
                                <div>
                                    <div className="flex items-center justify-between mb-4">
                                        <h3 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider flex items-center gap-2">
                                            <CreditCard size={14} /> Payment Methods
                                        </h3>
                                        <button className="text-[10px] font-bold text-emerald-600 hover:underline">MANAGE</button>
                                    </div>
                                    <div className="flex items-center gap-4 bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm">
                                        <div className="w-10 h-10 bg-slate-50 dark:bg-slate-800 rounded-lg flex items-center justify-center text-slate-500 border border-slate-200 dark:border-slate-700">
                                            <CreditCard size={20} />
                                        </div>
                                        <div className="flex-1">
                                            <p className="text-sm font-bold text-slate-900 dark:text-white">{profile.paymentMethods[0].type} •••• {profile.paymentMethods[0].last4}</p>
                                            <p className="text-[10px] text-slate-500">Expires 12/26</p>
                                        </div>
                                        {profile.paymentMethods[0].isPrimary && (
                                            <span className="px-2 py-0.5 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 text-[10px] font-bold uppercase rounded-md">Primary</span>
                                        )}
                                    </div>
                                </div>

                            </div>
                        </div>

                    </div>
                </div>

                {/* --- MODALS --- */}

                {/* Edit Profile Modal (Same as before) */}
                {isEditModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-in fade-in p-4">
                        <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl w-full max-w-lg relative overflow-hidden flex flex-col max-h-[90vh]">
                            <div className="px-6 py-5 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center relative z-10 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm">
                                <h3 className="font-bold text-lg text-slate-900 dark:text-white">Edit Profile</h3>
                                <button onClick={() => setIsEditModalOpen(false)} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors">
                                    <X size={20} className="text-slate-500" />
                                </button>
                            </div>
                            <div className="p-6 overflow-y-auto space-y-4">
                                {/* Simplified Inputs for Demo */}
                                <div className="space-y-1">
                                    <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Full Name</label>
                                    <input type="text" defaultValue={profile.name} className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500/20 outline-none" />
                                </div>
                                {/* Add other fields as needed */}
                            </div>
                            <div className="p-6 border-t border-slate-100 dark:border-slate-800 flex gap-3">
                                <button onClick={() => setIsEditModalOpen(false)} className="flex-1 py-3 bg-slate-100 dark:bg-slate-800 rounded-xl font-bold text-sm">Cancel</button>
                                <button onClick={() => setIsEditModalOpen(false)} className="flex-1 py-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl font-bold text-sm">Save Changes</button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Add/Edit Vehicle Modal */}
                {isVehicleModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-in fade-in p-4">
                        <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl w-full max-w-md relative overflow-hidden">
                            <div className="px-6 py-5 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50/50 dark:bg-slate-900/50">
                                <h3 className="font-bold text-lg text-slate-900 dark:text-white">{editingVehicleId ? 'Edit Vehicle' : 'Add Vehicle'}</h3>
                                <button onClick={() => setIsVehicleModalOpen(false)}><X size={20} className="text-slate-400" /></button>
                            </div>
                            <div className="p-6 space-y-4">
                                <div className="space-y-1">
                                    <label className="text-xs font-bold text-slate-500 uppercase">Vehicle Name (e.g. My Car)</label>
                                    <input
                                        type="text"
                                        value={vehicleForm.name || ''}
                                        onChange={e => setVehicleForm({ ...vehicleForm, name: e.target.value })}
                                        className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-0 rounded-xl font-semibold text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500/20"
                                        placeholder="Enter name"
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-1">
                                        <label className="text-xs font-bold text-slate-500 uppercase">Type</label>
                                        <select
                                            value={vehicleForm.type || 'Car'}
                                            onChange={e => setVehicleForm({ ...vehicleForm, type: e.target.value })}
                                            className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-0 rounded-xl font-semibold text-slate-900 dark:text-white"
                                        >
                                            <option value="Car">Car</option>
                                            <option value="Bike">Bike</option>
                                            <option value="Scooter">Scooter</option>
                                        </select>
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-bold text-slate-500 uppercase">Color</label>
                                        <input
                                            type="text"
                                            value={vehicleForm.color || ''}
                                            onChange={e => setVehicleForm({ ...vehicleForm, color: e.target.value })}
                                            className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-0 rounded-xl font-semibold text-slate-900 dark:text-white"
                                            placeholder="e.g. Red"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-bold text-slate-500 uppercase">Number Plate</label>
                                    <input
                                        type="text"
                                        value={vehicleForm.numberPlate || ''}
                                        onChange={e => setVehicleForm({ ...vehicleForm, numberPlate: e.target.value.toUpperCase() })}
                                        className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-0 rounded-xl font-mono font-bold text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500/20"
                                        placeholder="XX 00 XX 0000"
                                    />
                                </div>
                            </div>
                            <div className="p-6 pt-0">
                                <button
                                    onClick={saveVehicle}
                                    className="w-full py-3.5 bg-blue-600 text-white rounded-xl font-bold shadow-lg shadow-blue-500/30 hover:bg-blue-700 transition-all uppercase tracking-wider"
                                >
                                    {editingVehicleId ? 'Update Vehicle' : 'Add Vehicle'}
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Upgrade Modal (Same as before) -- Keeping it simplified for brevity but assume it exists */}
                {isUpgradeModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-in fade-in p-4">
                        <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl w-full max-w-lg relative overflow-hidden p-8 text-center">
                            <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-6"><Crown size={32} className="text-purple-600" /></div>
                            <h3 className="text-2xl font-black mb-2">Upgrade Membership</h3>
                            <p className="text-gray-500 mb-8">Premium features coming soon.</p>
                            <button onClick={() => setIsUpgradeModalOpen(false)} className="w-full py-3 bg-slate-900 text-white rounded-xl font-bold">Close</button>
                        </div>
                    </div>
                )}

            </div>
        </RiderLayout>
    );
}

// Sub-Components
const StatsItem = ({ label, value, icon: Icon, color = 'slate' }: any) => (
    <div className="flex items-center gap-3">
        <div className={`p-2.5 bg-${color}-50 dark:bg-slate-800 rounded-xl text-${color}-500 dark:text-slate-400 shadow-sm`}>
            <Icon size={18} />
        </div>
        <div>
            <p className="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500 tracking-wide">{label}</p>
            <p className={`text-base font-bold text-${color === 'emerald' ? 'emerald-600' : 'slate-900'} dark:text-white`}>{value}</p>
        </div>
    </div>
);

const InfoRow = ({ label, value, icon: Icon }: any) => (
    <div className="flex items-start gap-4 group">
        <div className="mt-0.5 p-2 bg-slate-50 dark:bg-slate-800 rounded-lg text-slate-400 shrink-0 group-hover:text-blue-500 transition-colors">
            <Icon size={18} />
        </div>
        <div className="min-w-0 flex-1 border-b border-slate-50 dark:border-slate-800/50 pb-4 last:border-0 last:pb-0">
            <p className="text-xs text-slate-400 font-bold mb-1 uppercase tracking-wide">{label}</p>
            <p className="text-sm font-bold text-slate-900 dark:text-white truncate leading-relaxed">{value}</p>
        </div>
    </div>
);
