<<<<<<< HEAD
=======

>>>>>>> f1116b92dac6115d2232fc6b438baf148c262d4b
import React, { useState, useEffect } from 'react';
import { RiderLayout } from '@/components/rider/layout/RiderLayout';
import {
    User, Mail, Phone, Star, TrendingUp,
    CreditCard, MapPin, Clock, Crown,
    Edit2, Camera, Home, Calendar, X,
    Smartphone, Shield, Zap, Heart, Car, Plus, Trash2, CheckCircle, AlertTriangle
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
    _id: string;
    make: string;
    model: string;
    plate: string;
    color: string;
    type: '2w' | '4w';
    vehicleImage?: string;
    rcFrontImage?: string;
    rcBackImage?: string;
    // Defaults for backend compatibility
    transmission?: string;
    fuelType?: string;
    category?: string;
}

// --- Main Component ---
export default function RiderProfile() {
    const router = useRouter();
    const { user } = useAuth();

    // --- State ---
    const [profile, setProfile] = useState<RiderProfile>({
        name: '',
        email: '',
        phone: '',
        profileImage: '',
        address: { home: '' },
        emergencyContact: { name: '', relationship: '', phone: '' },
        membershipType: 'standard',
        rating: 5.0,
        totalRides: 0,
        joinedDate: new Date().toISOString(),
        paymentMethods: [],
        savedPlacesCount: 0
    });

    const [vehicles, setVehicles] = useState<Vehicle[]>([]);

    // UI State
    const [imagePreview, setImagePreview] = useState<string>('');
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [isUpgradeModalOpen, setIsUpgradeModalOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    // Vehicle Modal State
    const [isVehicleModalOpen, setIsVehicleModalOpen] = useState(false);
    const [vehicleForm, setVehicleForm] = useState<Partial<Vehicle>>({});
    const [vehicleFiles, setVehicleFiles] = useState<{
        image?: File;
        rcFront?: File;
        rcBack?: File;
    }>({});
    const [editingVehicleId, setEditingVehicleId] = useState<string | null>(null);

    // Previews for modal
    const [vehiclePreviews, setVehiclePreviews] = useState<{
        image?: string;
        rcFront?: string;
        rcBack?: string;
    }>({});

    const membershipColor = profile.membershipType === 'premium' ? 'purple'
        : profile.membershipType === 'gold' ? 'yellow'
            : 'slate';

    // --- Effects ---
    useEffect(() => {
        if (user?.id) fetchProfile();
    }, [user]);

    const fetchProfile = async () => {
        if (!user?.id) return;
        try {
            // Profile Data - Backend returns { success, user, profile }
            const res = await api.get('/rider/profile');

            if (res) {
                // Handle both possible response structures
                const profileData = res.profile || res.riderProfile || res;
                const userData = res.user || user;

                setProfile(prev => ({
                    ...prev,
                    name: profileData.name || userData?.name || prev.name,
                    email: userData?.email || profileData.email || prev.email,
                    phone: userData?.phone || profileData.phone || prev.phone,
                    profileImage: profileData.profileImage || '',
                    emergencyContact: profileData.emergencyContact || { name: '', phone: '', relationship: '' },
                    rating: profileData.rating || 5.0,
                    joinedDate: profileData.joinedAt || profileData.createdAt || prev.joinedDate,
                    totalRides: profileData.totalRides || 0,
                    savedPlacesCount: profileData.savedLocations?.length || 0
                }));
                setImagePreview(profileData.profileImage || '');
            }

            // Vehicles Data
            const vRes = await api.get('/rider/vehicles');
            if (Array.isArray(vRes)) {
                setVehicles(vRes);
            }
        } catch (error) {
            console.error('Failed to fetch profile:', error);
        }
    };

    // --- Handlers ---

    const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file && user?.id) {
            // Preview
            const reader = new FileReader();
            reader.onloadend = () => setImagePreview(reader.result as string);
            reader.readAsDataURL(file);

            // Upload
            const formData = new FormData();
            formData.append('profileImage', file);
            try {
                await api.put('/rider/profile', formData);
                fetchProfile();
            } catch (err) {
                console.error("Failed to upload profile image", err);
            }
        }
    };

    const handleProfileUpdate = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user?.id) return;

        setIsLoading(true);
        try {
            await api.put('/rider/profile', {
                name: profile.name,
                riderProfile: {
                    emergencyContact: profile.emergencyContact
                }
            });
            setIsEditModalOpen(false);
            fetchProfile();
        } catch (err) {
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };

    // Vehicle CRUD
    const handleAddVehicle = () => {
        setVehicleForm({
            type: '4w',
            color: '',
            plate: '',
            make: '',
            model: ''
        });
        setVehicleFiles({});
        setVehiclePreviews({});
        setEditingVehicleId(null);
        setIsVehicleModalOpen(true);
    };

    const handleEditVehicle = (vehicle: Vehicle) => {
        setVehicleForm(vehicle);
        setVehicleFiles({});
        setVehiclePreviews({
            image: vehicle.vehicleImage,
            rcFront: vehicle.rcFrontImage,
            rcBack: vehicle.rcBackImage
        });
        setEditingVehicleId(vehicle._id);
        setIsVehicleModalOpen(true);
    };

    const handleDeleteVehicle = async (id: string, e: React.MouseEvent) => {
        e.stopPropagation(); // Prevent card click
        if (!user?.id) return;
        if (confirm('Are you sure you want to delete this vehicle?')) {
            try {
                await api.delete(`/rider/vehicles/${id}`);
                setVehicles(prev => prev.filter(v => v._id !== id));
            } catch (err) {
                console.error(err);
            }
        }
    };

    const handleFileChange = (field: 'image' | 'rcFront' | 'rcBack', file: File) => {
        setVehicleFiles(prev => ({ ...prev, [field]: file }));
        const reader = new FileReader();
        reader.onloadend = () => {
            setVehiclePreviews(prev => ({ ...prev, [field]: reader.result as string }));
        };
        reader.readAsDataURL(file);
    };

    const saveVehicle = async () => {
        if (!user?.id) return;
        if (!vehicleForm.model || !vehicleForm.plate) {
            alert("Model and Plate number are required");
            return;
        }

        setIsLoading(true);
        const formData = new FormData();

        // Backend required fields map
        formData.append('make', vehicleForm.make || 'Generic');
        formData.append('model', vehicleForm.model || 'Unknown');
        formData.append('plate', vehicleForm.plate || '');
        formData.append('color', vehicleForm.color || 'White');
        formData.append('type', vehicleForm.type || '4w');

        // Defaults
        formData.append('transmission', 'automatic');
        formData.append('fuelType', 'petrol');
        formData.append('category', vehicleForm.type === '2w' ? 'bike' : 'sedan');

        if (vehicleFiles.image) formData.append('image', vehicleFiles.image);
        if (vehicleFiles.rcFront) formData.append('rcFront', vehicleFiles.rcFront);
        if (vehicleFiles.rcBack) formData.append('rcBack', vehicleFiles.rcBack);

        try {
            if (editingVehicleId) {
                const res = await api.put(`/rider/vehicles/${editingVehicleId}`, formData);
                if (Array.isArray(res)) setVehicles(res);
            } else {
                const res = await api.post('/rider/vehicles', formData);
                if (Array.isArray(res)) setVehicles(res);
            }
            setIsVehicleModalOpen(false);
            fetchProfile(); // Re-fetch to guarantee sync
        } catch (err) {
            console.error("Vehicle Save Error", err);
            alert("Failed to save vehicle. Check all fields.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <RiderLayout showHeader={true}>
            <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pb-20 overflow-y-auto">
                {/* 1. Header (Sticky) */}
                <div className="px-6 py-2.5 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 sticky top-0 z-30">
                    <div className="flex items-center justify-between w-full">
                        <div>
<<<<<<< HEAD
                            <h1 className="text-xl font-bold text-slate-900 dark:text-white">My Profile</h1>
                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-medium">
                                Manage your personal info & preferences
=======
                            <h1 className="text-xl font-black text-slate-900 dark:text-white leading-tight">Profile</h1>
                            <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0">
                                Manage your account & preferences
>>>>>>> f1116b92dac6115d2232fc6b438baf148c262d4b
                            </p>
                        </div>
                        <button
                            onClick={() => setIsEditModalOpen(true)}
<<<<<<< HEAD
                            className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg text-xs font-semibold text-slate-700 dark:text-slate-300 transition-colors"
                        >
                            <Edit2 size={14} />
                            <span>Edit</span>
=======
                            className="flex items-center gap-2 px-3 py-1 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl text-[10px] font-bold text-slate-700 dark:text-slate-300 transition-colors uppercase tracking-wider"
                        >
                            <Edit2 size={12} />
                            <span>Edit Profile</span>
>>>>>>> f1116b92dac6115d2232fc6b438baf148c262d4b
                        </button>
                    </div>
                </div>

                <div className="max-w-7xl mx-auto p-5 space-y-5">

                    {/* 2. Top Profile Summary Card */}
                    <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 p-6 relative overflow-hidden">
                        {/* Background Pattern */}
                        <div className={`absolute top-0 right-0 w-64 h-64 bg-${membershipColor}-500/10 rounded-full blur-3xl -mr-16 -mt-16`}></div>
                        <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-500/5 rounded-full blur-3xl -ml-16 -mb-16 pointer-events-none"></div>

<<<<<<< HEAD
                        <div className="relative z-10 flex flex-col md:flex-row gap-6 items-center md:items-start text-center md:text-left">

                            {/* Avatar */}
                            <div className="relative group shrink-0">
                                <div className="w-24 h-24 rounded-full border-4 border-slate-50 dark:border-slate-800 shadow-sm overflow-hidden bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                                    {imagePreview || profile.profileImage ? (
                                        <img src={imagePreview || profile.profileImage} alt={profile.name} className="w-full h-full object-cover" />
                                    ) : (
                                        <User size={32} className="text-slate-400" />
                                    )}
=======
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
>>>>>>> f1116b92dac6115d2232fc6b438baf148c262d4b
                                </div>
                                <label className="absolute bottom-0 right-0 p-1.5 bg-slate-900 text-white rounded-full cursor-pointer hover:bg-slate-700 transition-colors shadow-sm active:scale-95">
                                    <Camera size={14} />
                                    <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
                                </label>
                            </div>

<<<<<<< HEAD
                            {/* Info */}
                            <div className="flex-1 w-full">
                                <div className="flex flex-col md:flex-row items-center md:items-start md:justify-between w-full">
                                    <div>
                                        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">{profile.name || 'Rider Name'}</h2>
                                        <div className="flex flex-wrap gap-2 justify-center md:justify-start mt-2">
                                            <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 text-xs font-bold uppercase">
                                                <Star size={12} fill="currentColor" /> {profile.rating} Rating
                                            </div>
                                            <div className={`flex items-center gap-1.5 px-2 py-0.5 rounded bg-${membershipColor}-100 dark:bg-${membershipColor}-900/30 text-${membershipColor}-700 dark:text-${membershipColor}-400 text-xs font-bold uppercase`}>
                                                <Crown size={12} /> {profile.membershipType} Member
=======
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
>>>>>>> f1116b92dac6115d2232fc6b438baf148c262d4b
                                            </div>
                                        </div>
                                    </div>

                                    <button
                                        onClick={() => setIsUpgradeModalOpen(true)}
                                        className="mt-4 md:mt-0 px-4 py-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-lg text-xs font-bold shadow-md hover:transform hover:scale-105 transition-all"
                                    >
                                        Upgrade Plan
                                    </button>
                                </div>

                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-4 border-t border-slate-100 dark:border-slate-800">
                                    <StatsItem label="Total Rides" value={profile.totalRides} icon={TrendingUp} />
                                    <StatsItem label="Saved Places" value={profile.savedPlacesCount} icon={Heart} />
                                    <StatsItem label="Verified" value="ID Verified" icon={Shield} color="emerald" />
                                    <StatsItem label="Joined" value={new Date(profile.joinedDate).toLocaleDateString(undefined, { month: 'short', year: 'numeric' })} icon={Calendar} />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* 3. Detail Sections Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

                        {/* Left Column: Contact Details */}
                        <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 p-6 relative overflow-hidden h-full">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none"></div>

                            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-4 border-b border-slate-100 dark:border-slate-800 pb-2 relative z-10">
                                Contact Details
                            </h3>
                            <div className="space-y-4 relative z-10">
                                <InfoRow icon={Mail} label="Email" value={profile.email} />
                                <InfoRow icon={Phone} label="Phone" value={profile.phone} />
                                <InfoRow icon={Home} label="Home Address" value={profile.address.home || 'Not set'} />
                            </div>
                        </div>

                        {/* Right Column: Payment & Emergency */}
                        <div className="space-y-5 h-full flex flex-col">

                            {/* Payment Methods */}
                            <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 p-6 relative overflow-hidden flex-1">
                                <div className="absolute bottom-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-3xl -mr-10 -mb-10 pointer-events-none"></div>

                                <div className="flex items-center justify-between mb-4 border-b border-slate-100 dark:border-slate-800 pb-2 relative z-10">
                                    <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                                        Payment Methods
                                    </h3>
                                    <button className="text-emerald-600 dark:text-emerald-400 text-xs font-bold hover:underline">Manage</button>
                                </div>

                                <div className="flex items-center gap-4 bg-slate-50 dark:bg-slate-800/50 p-3 rounded-lg border border-slate-100 dark:border-slate-800 relative z-10">
                                    <div className="w-10 h-10 bg-white dark:bg-slate-800 rounded flex items-center justify-center border border-slate-200 dark:border-slate-700 text-slate-400">
                                        <CreditCard size={20} />
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-sm font-bold text-slate-900 dark:text-white">Cash</p>
                                        <p className="text-xs text-slate-500 font-mono">Default Method</p>
                                    </div>
                                    <span className="px-2 py-0.5 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 text-[10px] font-bold uppercase rounded">Primary</span>
                                </div>
                            </div>

                            {/* Emergency Contact */}
                            <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 p-6 relative overflow-hidden flex-1">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/5 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none"></div>

                                <div className="flex items-center justify-between mb-4 border-b border-slate-100 dark:border-slate-800 pb-2 relative z-10">
                                    <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                                        Emergency Contact
                                    </h3>
                                    <button onClick={() => setIsEditModalOpen(true)} className="text-blue-600 dark:text-blue-400 text-xs font-bold hover:underline">Update</button>
                                </div>
                                <div className="flex items-center gap-3 relative z-10">
                                    <div className="p-2 bg-red-50 dark:bg-red-900/10 rounded-full text-red-500">
                                        <Shield size={16} />
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-slate-900 dark:text-white">{profile.emergencyContact.name || 'Not Added'}</p>
                                        <p className="text-xs text-slate-500">
                                            {profile.emergencyContact.relationship ? `${profile.emergencyContact.relationship} • ` : ''}
                                            {profile.emergencyContact.phone || ''}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>

                    {/* 4. My Vehicles (Full Width Bottom) - Mirrors Verified Docs from Driver App */}
                    <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 p-6 relative overflow-hidden">
                        <div className="absolute bottom-0 left-0 w-48 h-48 bg-purple-500/5 rounded-full blur-3xl -ml-16 -mb-16 pointer-events-none"></div>

                        <div className="flex items-center justify-between mb-4 border-b border-slate-100 dark:border-slate-800 pb-2 relative z-10">
                            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
                                <Car size={16} /> My Vehicles
                            </h3>
                            <button
                                onClick={handleAddVehicle}
                                className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-lg text-xs font-bold hover:shadow-md transition-all"
                            >
                                <Plus size={14} /> Add Vehicle
                            </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 relative z-10">
                            {vehicles.length === 0 ? (
                                <div className="col-span-full text-center py-8 border-2 border-dashed border-slate-100 dark:border-slate-800 rounded-xl">
                                    <Car size={32} className="mx-auto text-slate-300 mb-2" />
                                    <p className="text-sm text-slate-400 font-normal">No vehicles added yet</p>
                                </div>
                            ) : (
                                vehicles.map(vehicle => (
                                    <div key={vehicle._id} className="group p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-800 hover:border-blue-200 dark:hover:border-blue-800 transition-all flex items-start gap-4">
                                        <div className="w-16 h-16 bg-white dark:bg-slate-800 rounded-lg overflow-hidden shrink-0 border border-slate-200 dark:border-slate-700 flex items-center justify-center">
                                            {vehicle.vehicleImage ? (
                                                <img src={vehicle.vehicleImage} alt={vehicle.model} className="w-full h-full object-cover" />
                                            ) : (
                                                <Car size={24} className="text-slate-300" />
                                            )}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex justify-between items-start">
                                                <div>
                                                    <h4 className="font-normal text-slate-900 dark:text-white text-sm truncate">{vehicle.model}</h4>
                                                    <p className="text-xs text-slate-500 font-mono uppercase bg-white dark:bg-slate-900 px-1.5 py-0.5 rounded inline-block mt-1 border border-slate-200 dark:border-slate-700">{vehicle.plate}</p>
                                                </div>
                                                <div className="flex items-center gap-1 opacity-100 lg:opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <button onClick={() => handleEditVehicle(vehicle)} className="p-1.5 hover:bg-white dark:hover:bg-slate-800 rounded-md text-slate-400 hover:text-blue-600 transition-colors">
                                                        <Edit2 size={14} />
                                                    </button>
                                                    <button onClick={(e) => handleDeleteVehicle(vehicle._id, e)} className="p-1.5 hover:bg-white dark:hover:bg-slate-800 rounded-md text-slate-400 hover:text-red-500 transition-colors">
                                                        <Trash2 size={14} />
                                                    </button>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-3 mt-3">
                                                <div className="flex items-center gap-1 text-[10px] text-slate-500 font-normal uppercase">
                                                    <div className={`w-2 h-2 rounded-full ${vehicle.rcFrontImage ? 'bg-emerald-500' : 'bg-amber-500'}`}></div>
                                                    RC
                                                </div>
                                                <div className="flex items-center gap-1 text-[10px] text-slate-500 font-normal uppercase">
                                                    <div className={`w-2 h-2 rounded-full ${vehicle.color ? 'bg-emerald-500' : 'bg-slate-300'}`}></div>
                                                    {vehicle.color}
                                                </div>
                                                <div className="flex items-center gap-1 text-[10px] text-slate-500 font-normal uppercase">
                                                    <div className={`w-2 h-2 rounded-full bg-blue-500`}></div>
                                                    {vehicle.type}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>

                </div>

                {/* --- MODALS --- */}

                {/* Edit Profile Modal */}
                {isEditModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-in fade-in p-4">
                        <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl w-full max-w-lg relative overflow-hidden flex flex-col max-h-[90vh]">

                            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none"></div>

                            <div className="px-6 py-5 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm relative z-10">
                                <h3 className="font-bold text-lg text-slate-900 dark:text-white">Edit Profile</h3>
                                <button onClick={() => setIsEditModalOpen(false)} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"><X size={20} className="text-slate-500" /></button>
                            </div>

                            <form onSubmit={handleProfileUpdate} className="flex flex-col flex-1 overflow-hidden relative z-10">
                                <div className="p-6 overflow-y-auto space-y-4">
                                    <div className="space-y-1">
                                        <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Full Name</label>
                                        <input
                                            type="text"
                                            value={profile.name}
                                            onChange={(e) => setProfile(prev => ({ ...prev, name: e.target.value }))}
                                            className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-normal text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all"
                                        />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-sm font-normal text-slate-700 dark:text-slate-300">Home Address</label>
                                        <input
                                            type="text"
                                            value={profile.address.home}
                                            onChange={(e) => setProfile(prev => ({ ...prev, address: { ...prev.address, home: e.target.value } }))}
                                            className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-normal text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all"
                                        />
                                    </div>

                                    <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                                        <h4 className="text-xs font-normal text-slate-400 uppercase tracking-wider mb-4">Emergency Contact</h4>
                                        <div className="space-y-4">
                                            <div className="space-y-1">
                                                <label className="text-sm font-normal text-slate-700 dark:text-slate-300">Contact Name</label>
                                                <input
                                                    type="text"
                                                    value={profile.emergencyContact.name}
                                                    onChange={(e) => setProfile(prev => ({
                                                        ...prev,
                                                        emergencyContact: { ...prev.emergencyContact, name: e.target.value }
                                                    }))}
                                                    className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-normal text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all"
                                                />
                                            </div>
                                            <div className="grid grid-cols-2 gap-4">
                                                <div className="space-y-1">
                                                    <label className="text-sm font-normal text-slate-700 dark:text-slate-300">Relationship</label>
                                                    <input
                                                        type="text"
                                                        value={profile.emergencyContact.relationship}
                                                        onChange={(e) => setProfile(prev => ({
                                                            ...prev,
                                                            emergencyContact: { ...prev.emergencyContact, relationship: e.target.value }
                                                        }))}
                                                        className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-normal text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all"
                                                    />
                                                </div>
                                                <div className="space-y-1">
                                                    <label className="text-sm font-normal text-slate-700 dark:text-slate-300">Phone</label>
                                                    <input
                                                        type="tel"
                                                        value={profile.emergencyContact.phone}
                                                        onChange={(e) => setProfile(prev => ({
                                                            ...prev,
                                                            emergencyContact: { ...prev.emergencyContact, phone: e.target.value }
                                                        }))}
                                                        className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-normal text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all"
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="p-6 border-t border-slate-100 dark:border-slate-800 flex gap-3 bg-slate-50/50">
                                    <button type="button" onClick={() => setIsEditModalOpen(false)} className="flex-1 py-3 bg-white border border-slate-200 text-slate-700 rounded-xl font-normal text-sm uppercase tracking-wider">Cancel</button>
                                    <button type="submit" disabled={isLoading} className="flex-1 py-3 bg-emerald-600 text-white rounded-xl font-normal text-sm uppercase tracking-wider shadow-lg shadow-emerald-500/20 hover:bg-emerald-700 transition-colors">
                                        {isLoading ? 'Saving...' : 'Save Changes'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}

                {/* Add/Edit Vehicle Modal */}
                {isVehicleModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-in fade-in p-4">
                        <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl w-full max-w-md relative overflow-hidden flex flex-col max-h-[90vh]">
                            <div className="px-6 py-5 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50/50 dark:bg-slate-900/50">
                                <h3 className="font-medium text-lg text-slate-900 dark:text-white">{editingVehicleId ? 'Edit Vehicle' : 'Add Vehicle'}</h3>
                                <button onClick={() => setIsVehicleModalOpen(false)}><X size={20} className="text-slate-400" /></button>
                            </div>

                            <div className="p-6 space-y-4 overflow-y-auto">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-1">
                                        <label className="text-xs font-normal text-slate-500 uppercase">Type</label>
                                        <select
                                            value={vehicleForm.type || '4w'}
                                            onChange={e => setVehicleForm({ ...vehicleForm, type: e.target.value as any })}
                                            className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border-0 rounded-xl font-normal text-slate-900 dark:text-white text-sm"
                                        >
                                            <option value="4w">Car</option>
                                            <option value="2w">Bike</option>
                                        </select>
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-normal text-slate-500 uppercase">Color</label>
                                        <input
                                            type="text"
                                            value={vehicleForm.color || ''}
                                            onChange={e => setVehicleForm({ ...vehicleForm, color: e.target.value })}
                                            className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border-0 rounded-xl font-normal text-slate-900 dark:text-white text-sm"
                                            placeholder="e.g. Red"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-1">
                                    <label className="text-xs font-normal text-slate-500 uppercase">Vehicle Name / Model</label>
                                    <input
                                        type="text"
                                        value={vehicleForm.model || ''}
                                        onChange={e => setVehicleForm({ ...vehicleForm, model: e.target.value })}
                                        className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border-0 rounded-xl font-normal text-slate-900 dark:text-white text-sm"
                                        placeholder="e.g. Honda City"
                                    />
                                </div>

                                <div className="space-y-1">
                                    <label className="text-xs font-normal text-slate-500 uppercase">Number Plate</label>
                                    <input
                                        type="text"
                                        value={vehicleForm.plate || ''}
                                        onChange={e => setVehicleForm({ ...vehicleForm, plate: e.target.value.toUpperCase() })}
                                        className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border-0 rounded-xl font-mono font-normal text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-blue-500/20"
                                        placeholder="XX 00 XX 0000"
                                    />
                                </div>

                                {/* Divider */}
                                <div className="border-t border-slate-100 dark:border-slate-800 my-2"></div>

                                {/* Uploads */}
                                <div className="space-y-3">
                                    <p className="text-xs font-normal text-slate-500 uppercase mb-2">Documents & Images</p>

                                    {/* Vehicle Image */}
                                    <div className="flex items-center gap-3">
                                        <div className="w-14 h-14 bg-slate-100 dark:bg-slate-800 rounded-lg overflow-hidden shrink-0 border border-slate-200 dark:border-slate-700 relative">
                                            {vehiclePreviews.image ? (
                                                <img src={vehiclePreviews.image} className="w-full h-full object-cover" />
                                            ) : (
                                                <Car size={20} className="text-slate-300 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                                            )}
                                        </div>
                                        <div className="flex-1">
                                            <p className="text-xs font-normal mb-1">Vehicle Image</p>
                                            <input
                                                type="file"
                                                accept="image/*"
                                                onChange={(e) => e.target.files?.[0] && handleFileChange('image', e.target.files[0])}
                                                className="text-[10px] text-slate-500 file:mr-2 file:py-1 file:px-2 file:rounded-full file:border-0 file:text-[10px] file:font-normal file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 cursor-pointer"
                                            />
                                        </div>
                                    </div>

                                    {/* RC Front */}
                                    <div className="flex items-center gap-3">
                                        <div className="w-14 h-14 bg-slate-100 dark:bg-slate-800 rounded-lg overflow-hidden shrink-0 border border-slate-200 dark:border-slate-700 relative">
                                            {vehiclePreviews.rcFront ? (
                                                <img src={vehiclePreviews.rcFront} className="w-full h-full object-cover" />
                                            ) : (
                                                <div className="text-[9px] text-slate-400 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">RC<br />Front</div>
                                            )}
                                        </div>
                                        <div className="flex-1">
                                            <p className="text-xs font-normal mb-1">RC Front</p>
                                            <input
                                                type="file"
                                                accept="image/*"
                                                onChange={(e) => e.target.files?.[0] && handleFileChange('rcFront', e.target.files[0])}
                                                className="text-[10px] text-slate-500 file:mr-2 file:py-1 file:px-2 file:rounded-full file:border-0 file:text-[10px] file:font-normal file:bg-emerald-50 file:text-emerald-700 hover:file:bg-emerald-100 cursor-pointer"
                                            />
                                        </div>
                                    </div>

                                    {/* RC Back */}
                                    <div className="flex items-center gap-3">
                                        <div className="w-14 h-14 bg-slate-100 dark:bg-slate-800 rounded-lg overflow-hidden shrink-0 border border-slate-200 dark:border-slate-700 relative">
                                            {vehiclePreviews.rcBack ? (
                                                <img src={vehiclePreviews.rcBack} className="w-full h-full object-cover" />
                                            ) : (
                                                <div className="text-[9px] text-slate-400 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">RC<br />Back</div>
                                            )}
                                        </div>
                                        <div className="flex-1">
                                            <p className="text-xs font-normal mb-1">RC Back</p>
                                            <input
                                                type="file"
                                                accept="image/*"
                                                onChange={(e) => e.target.files?.[0] && handleFileChange('rcBack', e.target.files[0])}
                                                className="text-[10px] text-slate-500 file:mr-2 file:py-1 file:px-2 file:rounded-full file:border-0 file:text-[10px] file:font-normal file:bg-emerald-50 file:text-emerald-700 hover:file:bg-emerald-100 cursor-pointer"
                                            />
                                        </div>
                                    </div>

                                </div>
                            </div>

                            <div className="p-6 pt-0 border-t border-slate-100 dark:border-slate-800 mt-auto">
                                <button
                                    onClick={saveVehicle}
                                    disabled={isLoading}
                                    className="w-full py-3.5 bg-slate-900 text-white rounded-xl font-light shadow-lg hover:bg-black transition-all uppercase tracking-wider disabled:opacity-50"
                                >
                                    {isLoading ? 'Processing...' : (editingVehicleId ? 'Update Vehicle' : 'Add Vehicle')}
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Upgrade Modal */}
                {isUpgradeModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-in fade-in p-4">
                        <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl w-full max-w-lg relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none"></div>

                            <div className="p-8 text-center relative z-10">
                                <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900/30 rounded-2xl flex items-center justify-center mx-auto mb-6">
                                    <Crown size={32} className="text-purple-600 dark:text-purple-400" />
                                </div>
                                <h3 className="text-2xl font-medium text-slate-900 dark:text-white mb-2">Upgrade Membership</h3>
                                <p className="text-slate-500 dark:text-slate-400 text-sm mb-8 leading-relaxed max-w-xs mx-auto font-normal">
                                    Get exclusive benefits, priority rides, and zero cancellation fees with our premium plans.
                                </p>
                                <button onClick={() => setIsUpgradeModalOpen(false)} className="w-full py-3.5 bg-slate-900 text-white rounded-xl font-light hover:shadow-lg transition-all uppercase tracking-wider">Close</button>
                            </div>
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
        <div className={`text-${color}-500 dark:text-slate-400`}>
            <Icon size={16} />
        </div>
        <div>
            <p className="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500">{label}</p>
            <p className={`text-base font-bold text-${color === 'emerald' ? 'emerald-600' : 'slate-900'} dark:text-white`}>{value}</p>
        </div>
    </div>
);

const InfoRow = ({ label, value, icon: Icon }: any) => (
    <div className="flex items-start gap-3">
        <Icon size={16} className="text-slate-400 mt-0.5 shrink-0" />
        <div className="min-w-0 flex-1">
            <p className="text-xs text-slate-500 mb-0.5 font-medium">{label}</p>
            <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">{value}</p>
        </div>
    </div>
);
