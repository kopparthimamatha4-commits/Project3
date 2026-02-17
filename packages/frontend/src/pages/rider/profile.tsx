
import React, { useState, useEffect } from 'react';
import { RiderLayout } from '@/components/rider/layout/RiderLayout';
import {
    User, Mail, Phone, Star, TrendingUp,
    CreditCard, FileText, MapPin, Clock, Crown,
    CheckCircle, XCircle, Edit2, Camera, Eye, Home, Calendar, X, Check,
    Smartphone, Download, Upload, Shield, AlertTriangle, Zap, CarFront, Trash2, Plus
} from 'lucide-react';
import { api } from '@/services/api';
import { useAuth } from '@/context/AuthContext';

// --- Interfaces ---
interface RiderProfileData {
    id: string;
    name: string;
    email: string;
    phone: string;
    alternatePhone?: string;
    profileImage: string;
    rating: number;
    joinedAt: string;
    membershipType: 'standard' | 'gold' | 'premium';
    address?: {
        street: string;
        city: string;
        state: string;
        pincode: string;
    };
    riderProfile: {
        vehicles: any[];
        savedLocations: any[];
        emergencyContact?: {
            name: string;
            relationship: string;
            phone: string;
        };
    };
    wallet?: {
        balance: number;
    };
    stats?: {
        totalRides: number;
        totalSpent: number;
    };
}

export default function RiderProfile() {
    const { user, refreshUser } = useAuth();
    const [profile, setProfile] = useState<RiderProfileData | null>(null);
    const [loading, setLoading] = useState(true);
    const [imagePreview, setImagePreview] = useState<string>('');

    // Modal States
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [isUpgradeModalOpen, setIsUpgradeModalOpen] = useState(false);

    useEffect(() => {
        fetchProfile();
    }, [user]);

    const fetchProfile = async () => {
        try {
            setLoading(true);
            const res = await api.get('/rider/profile');
            if (res.success) {
                const data = res.data;
                setProfile({
                    ...data,
                    name: data.name || user?.name || "Rider",
                    email: data.email || user?.email || "",
                    phone: data.phone || user?.phone || "",
                    membershipType: data.membershipType || 'standard',
                    stats: {
                        totalRides: data.stats?.totalRides || 0,
                        totalSpent: data.stats?.totalSpent || 0
                    }
                });
                if (data.profileImage) {
                    setImagePreview(data.profileImage);
                }
            }
        } catch (err) {
            console.error('Failed to fetch profile:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = async () => {
                setImagePreview(reader.result as string);

                const formData = new FormData();
                formData.append('profileImage', file);
                try {
                    const res = await api.put('/rider/profile', formData);
                    if (res.success) {
                        await refreshUser();
                    }
                } catch (err) {
                    console.error('Failed to upload image:', err);
                }
            };
            reader.readAsDataURL(file);
        }
    };

    if (loading) {
        return (
            <div className="h-full flex items-center justify-center bg-slate-50 dark:bg-slate-950">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                    <p className="text-sm font-medium text-slate-500">Loading Profile...</p>
                </div>
            </div>
        );
    }

    if (!profile) {
        return (
            <div className="h-full flex items-center justify-center bg-slate-50 dark:bg-slate-950 p-6">
                <div className="text-center max-w-sm">
                    <AlertTriangle size={48} className="mx-auto text-amber-500 mb-4" />
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Profile Unavailable</h3>
                    <button onClick={fetchProfile} className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-semibold">Retry</button>
                </div>
            </div>
        );
    }

    const membershipColor = profile.membershipType === 'premium' ? 'purple'
        : profile.membershipType === 'gold' ? 'yellow'
            : 'slate';

    return (
        <div className="h-full overflow-y-auto bg-slate-50 dark:bg-slate-950 pb-10">
            {/* 1. Header (Sticky) */}
            <div className="px-5 py-2.5 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 sticky top-0 z-20">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-xl font-bold text-slate-900 dark:text-white leading-tight">Profile</h1>
                        <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0">
                            Manage your personal info & preferences
                        </p>
                    </div>
                    <button
                        onClick={() => setIsEditModalOpen(true)}
                        className="flex items-center gap-2 px-2.5 py-1 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg text-[10px] font-bold text-slate-700 dark:text-slate-300 transition-colors uppercase tracking-wider"
                    >
                        <Edit2 size={12} />
                        <span>Edit</span>
                    </button>
                </div>
            </div>

            <div className="max-w-7xl mx-auto p-5 space-y-5">
                {/* 2. Profile Summary Card */}
                <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 p-6 relative overflow-hidden">
                    {/* Background Pattern */}
                    <div className={`absolute top-0 right-0 w-64 h-64 bg-${membershipColor}-500/10 rounded-full blur-3xl -mr-16 -mt-16`}></div>
                    <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-500/5 rounded-full blur-3xl -ml-16 -mb-16 pointer-events-none"></div>

                    <div className="relative z-10 flex flex-col md:flex-row gap-6 items-center md:items-start text-center md:text-left">
                        {/* Avatar */}
                        <div className="relative group shrink-0">
                            <div className="w-28 h-28 rounded-full border-4 border-slate-100 dark:border-slate-800 shadow-lg overflow-hidden bg-slate-50 dark:bg-slate-800 flex items-center justify-center">
                                {imagePreview ? (
                                    <img src={imagePreview} alt={profile.name} className="w-full h-full object-cover" />
                                ) : (
                                    <User size={44} strokeWidth={2.2} className="text-slate-700 dark:text-slate-200" />
                                )}
                            </div>
                            <label className="absolute bottom-0 right-0 p-1.5 bg-slate-900 text-white rounded-full cursor-pointer hover:bg-slate-700 transition-colors shadow-sm">
                                <Camera size={14} />
                                <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
                            </label>
                        </div>

                        {/* Info */}
                        <div className="flex-1">
                            <div className="flex flex-col md:flex-row items-center md:items-start md:justify-between">
                                <div>
                                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white">{profile.name}</h2>
                                    <div className="flex flex-wrap gap-2 justify-center md:justify-start mt-2">
                                        <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 text-xs font-bold uppercase">
                                            <Star size={12} fill="currentColor" /> {profile.rating} Rating
                                        </div>
                                        <div className={`flex items-center gap-1.5 px-2 py-0.5 rounded bg-${membershipColor}-100 dark:bg-${membershipColor}-900/30 text-${membershipColor}-700 dark:text-${membershipColor}-400 text-xs font-bold uppercase`}>
                                            <Crown size={12} /> {profile.membershipType} Member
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

                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-4 border-t border-slate-100 dark:border-slate-800">
                                <StatsItem label="Total Rides" value={profile.stats?.totalRides} icon={CarFront} />
                                <StatsItem label="Total Spent" value={`₹${profile.stats?.totalSpent}`} icon={TrendingUp} />
                                <StatsItem label="Saved Places" value={profile.riderProfile.savedLocations.length} icon={MapPin} />
                                <StatsItem label="Joined" value={new Date(profile.joinedAt).toLocaleDateString()} icon={Calendar} />
                            </div>
                        </div>
                    </div>
                </div>

                {/* 3. Detail Sections Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

                    {/* Contact Information */}
                    <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 p-6 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none"></div>
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-4 border-b border-slate-100 dark:border-slate-800 pb-2 relative z-10">
                            Contact Details
                        </h3>
                        <div className="space-y-4 relative z-10">
                            <InfoRow icon={Mail} label="Email" value={profile.email} />
                            <InfoRow icon={Phone} label="Phone" value={profile.phone} />
                            <InfoRow icon={Smartphone} label="Alt Phone" value={profile.alternatePhone || 'N/A'} />
                            <InfoRow icon={Home} label="Address" value={profile.address ? `${profile.address.street}, ${profile.address.city}, ${profile.address.state}` : 'N/A, Hyderabad, Telangana'} />
                        </div>
                    </div>

                    {/* Right column: Payment & Emergency */}
                    <div className="space-y-5">
                        {/* Payment Method / Bank Info slot */}
                        <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 p-6 relative overflow-hidden">
                            <div className="absolute bottom-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-3xl -mr-10 -mb-10 pointer-events-none"></div>
                            <div className="flex items-center justify-between mb-4 border-b border-slate-100 dark:border-slate-800 pb-2 relative z-10">
                                <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                                    Bank Information
                                </h3>
                                <button className="text-blue-600 dark:text-blue-400 text-xs font-bold hover:underline">View All</button>
                            </div>
                            <div className="flex items-center gap-4 bg-slate-50 dark:bg-slate-800/50 p-3 rounded-lg border border-slate-100 dark:border-slate-800 relative z-10">
                                <div className="w-10 h-10 bg-white dark:bg-slate-800 rounded flex items-center justify-center border border-slate-200 dark:border-slate-700 text-slate-400">
                                    <CreditCard size={20} />
                                </div>
                                <div className="flex-1">
                                    <p className="text-sm font-bold text-slate-900 dark:text-white">**** **** **** 4242</p>
                                    <p className="text-xs text-slate-500 font-mono">VISA • DEBIT</p>
                                </div>
                                <span className="px-2 py-0.5 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 text-[10px] font-bold uppercase rounded">Primary</span>
                            </div>
                        </div>

                        {/* Emergency Contact */}
                        <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 p-6 relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/5 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none"></div>
                            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-4 border-b border-slate-100 dark:border-slate-800 pb-2 relative z-10">
                                Emergency Contact
                            </h3>
                            {profile.riderProfile.emergencyContact ? (
                                <div className="flex items-center gap-3 relative z-10">
                                    <div className="p-2 bg-red-50 dark:bg-red-900/10 rounded-full text-red-500">
                                        <Shield size={16} />
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-slate-900 dark:text-white">{profile.riderProfile.emergencyContact.name}</p>
                                        <p className="text-xs text-slate-500">{profile.riderProfile.emergencyContact.relationship} • {profile.riderProfile.emergencyContact.phone}</p>
                                    </div>
                                </div>
                            ) : (
                                <div className="py-2 text-center relative z-10">
                                    <p className="text-xs text-slate-500">No emergency contact added</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* 4. Extra Section: Saved Vehicles (Rider specific context) */}
                <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 p-6 relative overflow-hidden">
                    <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-500/5 rounded-full blur-3xl -ml-16 -mb-16 pointer-events-none"></div>
                    <div className="flex items-center justify-between mb-4 border-b border-slate-100 dark:border-slate-800 pb-2 relative z-10">
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                            My Saved Vehicles
                        </h3>
                        <button className="text-blue-600 dark:text-blue-400 text-xs font-bold hover:underline flex items-center gap-1">
                            <Plus size={12} /> Add New
                        </button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 relative z-10">
                        {profile.riderProfile.vehicles.length > 0 ? (
                            profile.riderProfile.vehicles.map((v, i) => (
                                <div key={i} className="flex items-center gap-4 p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
                                    <div className="absolute top-0 right-0 w-16 h-16 bg-blue-500/5 rounded-full -mr-8 -mt-8 transition-transform group-hover:scale-150"></div>
                                    <div className="w-24 h-24 bg-slate-100 dark:bg-slate-800 rounded-lg overflow-hidden flex items-center justify-center border border-slate-200 dark:border-slate-700 shrink-0 relative z-10">
                                        {v.documents?.find((d: any) => d && d.url && (d.type === 'OTHER' || d.url.match(/\.(jpg|jpeg|png|webp)$/i))) ? (
                                            <img
                                                src={v.documents.find((d: any) => d && d.url && (d.type === 'OTHER' || d.url.match(/\.(jpg|jpeg|png|webp)$/i))).url}
                                                alt={v.vehicleModel}
                                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                            />
                                        ) : (
                                            <div className="text-blue-500/50">
                                                <CarFront size={40} strokeWidth={1.5} />
                                            </div>
                                        )}
                                    </div>
                                    <div className="flex-1 min-w-0 relative z-10">
                                        <div className="flex items-center gap-2 mb-1">
                                            <p className="text-base font-bold text-slate-900 dark:text-white truncate">{v.make}</p>
                                            {v.isDefault && <span className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[9px] font-black uppercase px-1.5 py-0.5 rounded">Default</span>}
                                        </div>
                                        <p className="text-sm font-medium text-slate-600 dark:text-slate-400 truncate">{v.vehicleModel}</p>
                                        <div className="mt-2 flex items-center gap-2">
                                            <p className="px-2 py-0.5 bg-slate-100 dark:bg-slate-800 rounded text-[9px] text-slate-500 uppercase font-mono tracking-tighter border border-slate-200/50 dark:border-slate-700/50">{v.plateNumber}</p>
                                            <p className="text-[10px] text-slate-400 capitalize">{v.color || 'Silver'}</p>
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="col-span-full py-4 text-center text-slate-500 text-xs">
                                No vehicles saved. Add one for faster booking.
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Edit Profile Modal (simplified matching driver style) */}
            {isEditModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-in fade-in p-4">
                    <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl w-full max-w-lg relative overflow-hidden flex flex-col max-h-[90vh]">
                        <div className="px-6 py-5 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm">
                            <h3 className="font-bold text-lg text-slate-900 dark:text-white">Edit Profile</h3>
                            <button onClick={() => setIsEditModalOpen(false)} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors">
                                <X size={20} className="text-slate-500" />
                            </button>
                        </div>
                        <div className="p-6 overflow-y-auto space-y-6">
                            <div className="space-y-4">
                                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Personal Information</h4>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-1">
                                        <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Full Name</label>
                                        <input type="text" defaultValue={profile.name} className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm" />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Phone</label>
                                        <input type="text" defaultValue={profile.phone} className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm" />
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Email Address</label>
                                    <input type="email" defaultValue={profile.email} className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm" />
                                </div>
                            </div>
                        </div>
                        <div className="p-6 border-t border-slate-100 dark:border-slate-800 flex gap-3">
                            <button onClick={() => setIsEditModalOpen(false)} className="flex-1 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 rounded-xl text-sm font-bold uppercase tracking-wider">Cancel</button>
                            <button onClick={() => setIsEditModalOpen(false)} className="flex-1 py-3 bg-blue-600 text-white rounded-xl text-sm font-bold uppercase tracking-wider">Save Changes</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

// Sub-Components
const StatsItem = ({ label, value, icon: Icon }: any) => (
    <div className="flex items-center gap-3">
        <div className="p-2 bg-slate-50 dark:bg-slate-800 rounded text-slate-400">
            <Icon size={16} />
        </div>
        <div>
            <p className="text-[10px] uppercase font-bold text-slate-400">{label}</p>
            <p className="text-sm font-bold text-slate-900 dark:text-white">{value || 0}</p>
        </div>
    </div>
);

const InfoRow = ({ label, value, icon: Icon }: any) => (
    <div className="flex items-start gap-3">
        <Icon size={16} className="text-slate-400 mt-0.5 shrink-0" />
        <div className="min-w-0 flex-1">
            <p className="text-xs text-slate-500 mb-0.5">{label}</p>
            <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">{value}</p>
        </div>
    </div>
);

RiderProfile.getLayout = function getLayout(page: React.ReactElement) {
    return <RiderLayout>{page}</RiderLayout>;
};
