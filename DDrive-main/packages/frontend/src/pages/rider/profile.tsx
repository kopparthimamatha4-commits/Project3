import React, { useState, useEffect } from 'react';
import { RiderLayout } from '@/components/rider/layout/RiderLayout';
import { User, Mail, Phone, Star, MapPin, Camera, Award, Shield, Clock, Calendar, Lock, X, Upload, Route, Crown, Zap, Check } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { api } from '../../services/api';

export default function RiderProfile() {
    const [isEditing, setIsEditing] = useState(false);
    const [loading, setLoading] = useState(true);

    const [profile, setProfile] = useState({
        name: '',
        email: '',
        phone: '',
        location: 'Hyderabad, Telangana',
        photo: ''
    });

    const [user, setUser] = useState<any>(null);

    // Photo Upload State
    const [showPhotoModal, setShowPhotoModal] = useState(false);
    const [photoFile, setPhotoFile] = useState<File | null>(null);

    // Password Update State
    const [showPasswordModal, setShowPasswordModal] = useState(false);
    const [passwords, setPasswords] = useState({
        current: '',
        new: '',
        confirm: ''
    });

    // Upgrade Modal State
    const [showUpgradeModal, setShowUpgradeModal] = useState(false);
    const [selectedPlan, setSelectedPlan] = useState<'weekly' | 'monthly' | 'yearly'>('monthly');

    useEffect(() => {
        try {
            const storedUser = localStorage.getItem('user');
            if (storedUser) {
                setUser(JSON.parse(storedUser));
            } else {
                // Demo Mode: Default to User 1
                const demoUser = { id: '1', name: 'Demo User', email: 'demo@ddrive.com' };
                setUser(demoUser);
                localStorage.setItem('user', JSON.stringify(demoUser));
            }
        } catch (error) {
            console.error('Access to storage is not allowed', error);
            // Fallback for SSR/Error
            setUser({ id: '1', name: 'Demo User' });
        }
        setLoading(false);
    }, []);

    useEffect(() => {
        if (user) {
            loadProfile();
        }
    }, [user]);

    const loadProfile = async () => {
        if (!user) return;
        try {
            const data = await api.get(`/users/${user.id}/profile`);
            setProfile({
                name: data.name,
                email: data.email,
                phone: data.phone,
                location: 'Hyderabad, Telangana', // Mock for now if not in DB
                photo: data.profileImage || ''
            });
        } catch (error) {
            console.error('Failed to load profile', error);
        } finally {
            setLoading(false);
        }
    };

    const handlePhotoUpload = async () => {
        if (!photoFile || !user) return;

        try {
            const formData = new FormData();
            formData.append('profileImage', photoFile);

            const updatedProfile = await api.put(`/users/${user.id}/profile`, formData);

            setProfile(prev => ({ ...prev, photo: updatedProfile.profileImage }));
            setShowPhotoModal(false);
            setPhotoFile(null);
        } catch (error) {
            console.error('Failed to upload photo', error);
            alert('Failed to upload photo. Please try again.');
        }
    };

    // Helper to resolve image URL
    const getProfileImageUrl = (imagePath: string) => {
        if (!imagePath) return null;
        if (imagePath.startsWith('http')) return imagePath;
        return `http://localhost:4000/uploads/${imagePath}`;
    };

    const handleSave = async () => {
        if (!user) return;
        try {
            await api.put(`/users/${user.id}/profile`, {
                name: profile.name,
                email: profile.email,
                phone: profile.phone
            });
            setIsEditing(false);
        } catch (error) {
            console.error('Failed to update profile', error);
        }
    };

    const handleUpdatePassword = async () => {
        if (passwords.new !== passwords.confirm) {
            alert('Passwords do not match');
            return;
        }
        // Simulate API call
        try {
            // await api.put('/users/password', { ... });
            setLoading(true);
            setTimeout(() => {
                setLoading(false);
                alert('Password updated successfully');
                setPasswords({ current: '', new: '', confirm: '' });
                setShowPasswordModal(false);
            }, 1500);
        } catch (error) {
            console.error('Failed to update password', error);
        }
    };

    const handleUpgrade = () => {
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            setShowUpgradeModal(false);
            alert(`Successfully upgraded to ${selectedPlan} Gold plan!`);
        }, 1500);
    };

    return (
        <RiderLayout>
            <div className="min-h-full p-6 lg:p-10 lg:pt-12 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
                <div className="max-w-4xl mx-auto space-y-8">

                    {/* Header */}
                    <div className="flex justify-between items-end">
                        <div className="flex items-center gap-4">
                            <div>
                                <h1 className="text-2xl font-bold text-slate-900 dark:text-white">My Profile</h1>
                                <p className="text-slate-500 dark:text-slate-400">Manage your personal information and view stats</p>
                            </div>
                        </div>
                        {!isEditing && (
                            <Button variant="outline" onClick={() => setIsEditing(true)} className="text-slate-900 border-slate-200 dark:border-slate-700 hover:bg-slate-900 hover:text-white dark:hover:bg-slate-700 dark:hover:text-white transition-colors">Edit Profile</Button>
                        )}
                    </div>

                    {loading ? (
                        <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#1A3A86]"></div></div>
                    ) : (
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch h-full">

                            {/* Left Column: Profile Card */}
                            <div className="flex flex-col h-full">
                                <div className="bg-white dark:bg-slate-900 shadow-lg border border-slate-200 dark:border-slate-800 relative group transition-all duration-300 hover:shadow-xl h-full flex flex-col rounded-none">
                                    {/* Cover Gradient - Minimal */}
                                    <div className="h-24 bg-slate-100 dark:bg-slate-800 relative overflow-hidden group-hover:bg-slate-200 dark:group-hover:bg-slate-700 transition-colors duration-500">
                                        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#1A3A86_1px,transparent_1px)] [background-size:16px_16px]"></div>
                                    </div>

                                    <div className="px-6 pb-6 flex-1 flex flex-col">
                                        <div className="relative -mt-12 mb-6 flex justify-between items-end">
                                            <div className="relative">
                                                <div className="w-24 h-24 bg-white dark:bg-slate-900 p-1.5 shadow-xl transition-transform duration-300 hover:scale-105 rounded-none">
                                                    <div className="w-full h-full bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-slate-400 dark:text-slate-500 overflow-hidden relative rounded-none">
                                                        {profile.photo ? (
                                                            <img src={getProfileImageUrl(profile.photo)!} alt={profile.name} className="w-full h-full object-cover" />
                                                        ) : (
                                                            <User size={48} className="opacity-50" />
                                                        )}
                                                    </div>
                                                </div>
                                                <button
                                                    className="absolute bottom-1 right-1 p-1.5 bg-[#1A3A86] dark:bg-blue-600 text-white shadow-lg hover:bg-[#152e6b] dark:hover:bg-blue-700 transition-all hover:scale-110 duration-300 rounded-none"
                                                    onClick={() => setShowPhotoModal(true)}
                                                >
                                                    <Camera size={14} />
                                                </button>
                                            </div>
                                            <div className="mb-2 hidden sm:block">
                                                <div className="flex items-center gap-1.5 bg-[#1A3A86]/5 dark:bg-blue-900/20 text-[#1A3A86] dark:text-blue-400 px-3 py-1.5 text-xs font-bold border border-[#1A3A86]/10 dark:border-blue-900/30 rounded-none tracking-wide">
                                                    <Shield size={12} /> VERIFIED
                                                </div>
                                            </div>
                                        </div>

                                        <div className="space-y-6 flex-1">
                                            <div>
                                                {isEditing ? (
                                                    <input
                                                        type="text"
                                                        value={profile.name}
                                                        onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                                                        className="text-xl font-bold text-slate-900 dark:text-white border-b-2 border-[#1A3A86] outline-none w-full bg-transparent pb-1 rounded-none"
                                                    />
                                                ) : (
                                                    <h2 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">{profile.name}</h2>
                                                )}
                                                <p className="text-sm text-slate-500 dark:text-slate-400 font-medium mt-0.5">Member since 2023</p>
                                            </div>

                                            <div className="space-y-4">
                                                <div className="group/field">
                                                    <label className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-1 block">Phone</label>
                                                    {isEditing ? (
                                                        <input
                                                            type="text"
                                                            value={profile.phone}
                                                            onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                                                            className="block w-full text-sm text-slate-900 dark:text-white font-medium border-b border-slate-300 dark:border-slate-700 bg-transparent focus:border-[#1A3A86] outline-none py-1.5 transition-colors rounded-none"
                                                        />
                                                    ) : (
                                                        <div className="flex items-center gap-3 text-slate-700 dark:text-slate-300 text-sm font-medium p-2.5 bg-slate-50 dark:bg-slate-800/50 border border-transparent group-hover/field:border-slate-200 dark:group-hover/field:border-slate-700 transition-all rounded-none hover:shadow-sm">
                                                            <div className="w-8 h-8 bg-white dark:bg-slate-800 flex items-center justify-center text-[#1A3A86] dark:text-blue-400 shadow-sm rounded-none"><Phone size={14} /></div>
                                                            {profile.phone}
                                                        </div>
                                                    )}
                                                </div>

                                                <div className="group/field">
                                                    <label className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-1 block">Email</label>
                                                    {isEditing ? (
                                                        <input
                                                            type="text"
                                                            value={profile.email}
                                                            onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                                                            className="block w-full text-sm text-slate-900 dark:text-white font-medium border-b border-slate-300 dark:border-slate-700 bg-transparent focus:border-[#1A3A86] outline-none py-1.5 transition-colors rounded-none"
                                                        />
                                                    ) : (
                                                        <div className="flex items-center gap-3 text-slate-700 dark:text-slate-300 text-sm font-medium p-2.5 bg-slate-50 dark:bg-slate-800/50 border border-transparent group-hover/field:border-slate-200 dark:group-hover/field:border-slate-700 transition-all rounded-none hover:shadow-sm">
                                                            <div className="w-8 h-8 bg-white dark:bg-slate-800 flex items-center justify-center text-[#1A3A86] dark:text-blue-400 shadow-sm rounded-none"><Mail size={14} /></div>
                                                            {profile.email}
                                                        </div>
                                                    )}
                                                </div>

                                                <div className="group/field">
                                                    <label className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-1 block">Location</label>
                                                    {isEditing ? (
                                                        <input
                                                            type="text"
                                                            value={profile.location}
                                                            onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                                                            className="block w-full text-sm text-slate-900 dark:text-white font-medium border-b border-slate-300 dark:border-slate-700 bg-transparent focus:border-[#1A3A86] outline-none py-1.5 transition-colors rounded-none"
                                                        />
                                                    ) : (
                                                        <div className="flex items-center gap-3 text-slate-700 dark:text-slate-300 text-sm font-medium p-2.5 bg-slate-50 dark:bg-slate-800/50 border border-transparent group-hover/field:border-slate-200 dark:group-hover/field:border-slate-700 transition-all rounded-none hover:shadow-sm">
                                                            <div className="w-8 h-8 bg-white dark:bg-slate-800 flex items-center justify-center text-[#1A3A86] dark:text-blue-400 shadow-sm rounded-none"><MapPin size={14} /></div>
                                                            {profile.location}
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        </div>

                                        {isEditing && (
                                            <div className="flex gap-3 pt-6 mt-2 border-t border-slate-100 dark:border-slate-800">
                                                <Button onClick={handleSave} className="flex-1 bg-[#1A3A86] hover:bg-[#152e6b] text-white rounded-none h-10 text-sm">Save</Button>
                                                <Button variant="outline" onClick={() => setIsEditing(false)} className="flex-1 dark:text-slate-300 dark:border-slate-700 dark:hover:bg-slate-800 rounded-none h-10 text-sm">Cancel</Button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Right Column: Stats & Security Card */}
                            <div className="flex flex-col h-full">
                                <div className="bg-white dark:bg-slate-900 shadow-lg border border-slate-200 dark:border-slate-800 relative overflow-hidden transition-all duration-300 h-full flex flex-col justify-between rounded-none group hover:shadow-xl">
                                    {/* Abstract Background */}
                                    <div className="absolute top-0 right-0 w-48 h-48 bg-[#1A3A86] rounded-full blur-[80px] opacity-5 dark:opacity-20 group-hover:opacity-10 dark:group-hover:opacity-30 transition-opacity duration-500"></div>
                                    <div className="absolute bottom-0 left-0 w-48 h-48 bg-purple-900 rounded-full blur-[80px] opacity-5 dark:opacity-20 group-hover:opacity-10 dark:group-hover:opacity-30 transition-opacity duration-500"></div>

                                    <div className="relative z-10 space-y-8 flex-1 flex flex-col p-6">

                                        {/* Stats Section */}
                                        <div>
                                            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4 mb-4">
                                                <h3 className="font-bold text-lg text-slate-900 dark:text-white tracking-tight">Performance</h3>
                                                <div className="px-2 py-0.5 bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300 text-[10px] font-bold uppercase tracking-wider rounded-none">30 Days</div>
                                            </div>

                                            <div className="grid grid-cols-3 gap-4">
                                                <div className="bg-slate-50 dark:bg-white/5 p-3 border border-slate-100 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors duration-300 rounded-none text-center">
                                                    <div className="flex justify-center mb-1"><Route size={16} className="text-orange-400" /></div>
                                                    <div className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase mb-0.5">Distance</div>
                                                    <p className="text-xl font-bold text-slate-900 dark:text-white">850 km</p>
                                                </div>
                                                <div className="bg-slate-50 dark:bg-white/5 p-3 border border-slate-100 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors duration-300 rounded-none text-center">
                                                    <div className="flex justify-center mb-1"><Clock size={16} className="text-blue-400" /></div>
                                                    <div className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase mb-0.5">Hours</div>
                                                    <p className="text-xl font-bold text-slate-900 dark:text-white">42.5</p>
                                                </div>
                                                <div className="bg-slate-50 dark:bg-white/5 p-3 border border-slate-100 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors duration-300 rounded-none text-center">
                                                    <div className="flex justify-center mb-1"><Calendar size={16} className="text-green-400" /></div>
                                                    <div className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase mb-0.5">Trips</div>
                                                    <p className="text-xl font-bold text-slate-900 dark:text-white">124</p>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Status Section */}
                                        <div className="space-y-4">
                                            <h3 className="font-bold text-sm text-slate-400 dark:text-slate-500 uppercase tracking-widest border-b border-slate-100 dark:border-slate-800 pb-2">Status</h3>
                                            <div className="grid grid-cols-2 gap-4">
                                                <div className="flex flex-col p-3 bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 rounded-none">
                                                    <span className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase mb-1">Membership</span>
                                                    <div className="flex items-center gap-2 text-yellow-500 dark:text-yellow-400">
                                                        <Award size={16} />
                                                        <span className="font-bold text-sm text-slate-900 dark:text-white">Gold</span>
                                                    </div>
                                                </div>
                                                <div className="flex flex-col p-3 bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 rounded-none">
                                                    <span className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase mb-1">Verification</span>
                                                    <div className="flex items-center gap-2 text-green-500 dark:text-green-400">
                                                        <Shield size={16} />
                                                        <span className="font-bold text-sm text-slate-900 dark:text-white">Verified</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Top Up / Gold Membership Section */}
                                        <div className="flex-1">
                                            <div
                                                onClick={() => setShowUpgradeModal(true)}
                                                className="group/banner cursor-pointer relative overflow-hidden bg-gradient-to-r from-[#1A3A86] to-blue-600 p-4 rounded-none transition-all duration-300 hover:shadow-lg"
                                            >
                                                <div className="absolute top-0 right-0 p-2 opacity-10 group-hover/banner:opacity-20 transition-opacity">
                                                    <Crown size={64} className="text-white" />
                                                </div>
                                                <div className="relative z-10 flex items-center justify-between">
                                                    <div>
                                                        <h4 className="text-white font-bold text-lg flex items-center gap-2">
                                                            <Crown size={18} className="fill-yellow-400 text-yellow-400" />
                                                            Upgrade to Gold
                                                        </h4>
                                                        <p className="text-blue-100 text-xs mt-1 max-w-[80%]">Unlock premium benefits, priority support, and exclusive offers.</p>
                                                    </div>
                                                    <div className="bg-white/20 p-2 rounded-full text-white backdrop-blur-sm group-hover/banner:bg-white/30 transition-colors">
                                                        <Zap size={18} />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Security Section (Footer) */}
                                        <div className="pt-4 border-t border-slate-100 dark:border-slate-800 mt-auto">
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 bg-slate-100 dark:bg-white/5 flex items-center justify-center rounded-none text-slate-600 dark:text-slate-400">
                                                        <Lock size={18} />
                                                    </div>
                                                    <div>
                                                        <p className="font-bold text-sm text-slate-900 dark:text-white">Security</p>
                                                        <p className="text-xs text-slate-500 dark:text-slate-500">Password & Auth</p>
                                                    </div>
                                                </div>
                                                <Button
                                                    variant="outline"
                                                    onClick={() => setShowPasswordModal(true)}
                                                    className="border-slate-200 dark:border-slate-700 text-slate-900 hover:bg-slate-900 hover:text-white dark:hover:bg-slate-700 dark:hover:text-white rounded-none h-10 px-4 text-xs font-bold uppercase tracking-wide transition-colors"
                                                >
                                                    Update
                                                </Button>
                                            </div>
                                        </div>

                                    </div>
                                </div>
                            </div>

                        </div>
                    )}
                </div>
            </div>

            {/* Upgrade Modal */}
            {showUpgradeModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-in fade-in duration-200 p-4">
                    <div className="bg-white dark:bg-slate-900 rounded-none shadow-2xl w-full max-w-lg overflow-hidden scale-100 animate-in zoom-in-95 duration-200 border border-slate-200 dark:border-slate-800 flex flex-col max-h-[90vh]">
                        {/* Header */}
                        <div className="bg-gradient-to-r from-[#1A3A86] to-blue-600 p-6 text-white relative overflow-hidden shrink-0">
                            <div className="absolute top-0 right-0 opacity-10"><Crown size={120} /></div>
                            <div className="relative z-10">
                                <h2 className="text-2xl font-bold flex items-center gap-2"><Crown className="fill-yellow-400 text-yellow-400" /> Become a Gold Member</h2>
                                <p className="text-blue-100 mt-1 text-sm">Elevate your experience with exclusive privileges.</p>
                            </div>
                            <button onClick={() => setShowUpgradeModal(false)} className="absolute top-4 right-4 text-white/70 hover:text-white transition-colors">
                                <X size={24} />
                            </button>
                        </div>

                        {/* Content */}
                        <div className="p-6 overflow-y-auto">
                            <div className="mb-6">
                                <h3 className="font-bold text-slate-900 dark:text-white mb-4 text-sm uppercase tracking-widest">Select Plan</h3>
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                    {[
                                        { id: 'weekly', name: 'Weekly', price: '$9.99', sub: '/week' },
                                        { id: 'monthly', name: 'Monthly', price: '$29.99', sub: '/month', popular: true },
                                        { id: 'yearly', name: 'Yearly', price: '$299.99', sub: '/year' }
                                    ].map((plan) => (
                                        <div
                                            key={plan.id}
                                            onClick={() => setSelectedPlan(plan.id as any)}
                                            className={`
                                                relative p-4 border transition-all cursor-pointer flex flex-col items-center text-center gap-2
                                                ${selectedPlan === plan.id
                                                    ? 'border-[#1A3A86] bg-blue-50 dark:bg-blue-900/20 dark:border-blue-500 ring-1 ring-[#1A3A86] dark:ring-blue-500'
                                                    : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
                                                }
                                            `}
                                        >
                                            {plan.popular && (
                                                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#1A3A86] text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                                                    Popular
                                                </div>
                                            )}
                                            <p className="font-bold text-slate-600 dark:text-slate-400 text-sm">{plan.name}</p>
                                            <div>
                                                <p className="text-2xl font-bold text-slate-900 dark:text-white">{plan.price}</p>
                                                <p className="text-[10px] text-slate-500">{plan.sub}</p>
                                            </div>
                                            {selectedPlan === plan.id && (
                                                <div className="text-[#1A3A86] dark:text-blue-400 mt-1"><Check size={16} /></div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <h3 className="font-bold text-slate-900 dark:text-white mb-3 text-sm uppercase tracking-widest">Plan Benefits</h3>
                                <ul className="space-y-3">
                                    {[
                                        'Priority Support 24/7',
                                        'No Cancellation Fees',
                                        'Exclusive Discounts on Rides',
                                        'Premium Vehicle Access'
                                    ].map((benefit, i) => (
                                        <li key={i} className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
                                            <div className="bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 p-1 rounded-full"><Check size={12} /></div>
                                            {benefit}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        {/* Footer */}
                        <div className="p-6 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 shrink-0">
                            <Button onClick={handleUpgrade} className="w-full bg-[#1A3A86] hover:bg-[#152e6b] text-white h-12 text-sm font-bold uppercase tracking-widest rounded-none shadow-lg hover:shadow-xl transition-all">
                                Subscribe Now
                            </Button>
                        </div>
                    </div>
                </div>
            )}

            {/* Password Update Modal */}
            {showPasswordModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-in fade-in duration-200 p-4">
                    <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden scale-100 animate-in zoom-in-95 duration-200 border border-slate-200 dark:border-slate-800">
                        <div className="bg-slate-50 dark:bg-slate-800 px-6 py-4 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center">
                            <h3 className="font-bold text-lg text-slate-900 dark:text-white">Update Password</h3>
                            <button onClick={() => setShowPasswordModal(false)}><X size={20} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200" /></button>
                        </div>

                        <div className="p-6 space-y-4">
                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Current Password</label>
                                    <input
                                        type="password"
                                        value={passwords.current}
                                        onChange={(e) => setPasswords({ ...passwords, current: e.target.value })}
                                        className="w-full px-4 py-2.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none focus:border-[#1A3A86] dark:focus:border-blue-500 text-slate-900 dark:text-white transition-colors"
                                        placeholder="Enter current password"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-slate-700 dark:text-slate-300">New Password</label>
                                    <input
                                        type="password"
                                        value={passwords.new}
                                        onChange={(e) => setPasswords({ ...passwords, new: e.target.value })}
                                        className="w-full px-4 py-2.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none focus:border-[#1A3A86] dark:focus:border-blue-500 text-slate-900 dark:text-white transition-colors"
                                        placeholder="Enter new password"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Confirm Password</label>
                                    <input
                                        type="password"
                                        value={passwords.confirm}
                                        onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })}
                                        className="w-full px-4 py-2.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none focus:border-[#1A3A86] dark:focus:border-blue-500 text-slate-900 dark:text-white transition-colors"
                                        placeholder="Confirm new password"
                                    />
                                </div>
                            </div>

                            <div className="pt-2 flex gap-3">
                                <Button variant="outline" className="flex-1 dark:text-slate-300 dark:border-slate-600 dark:hover:bg-slate-700" onClick={() => setShowPasswordModal(false)}>Cancel</Button>
                                <Button
                                    className="flex-1 bg-[#1A3A86] hover:bg-[#152e6b] text-white"
                                    onClick={handleUpdatePassword}
                                    disabled={!passwords.current || !passwords.new || passwords.new !== passwords.confirm}
                                >
                                    Update
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Profile Photo Upload Modal */}
            {showPhotoModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-in fade-in duration-200 p-4">
                    <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden scale-100 animate-in zoom-in-95 duration-200 border border-slate-200 dark:border-slate-800">
                        <div className="bg-slate-50 dark:bg-slate-800 px-6 py-4 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center">
                            <h3 className="font-bold text-lg text-slate-900 dark:text-white">Update Profile Picture</h3>
                            <button onClick={() => setShowPhotoModal(false)}><X size={20} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200" /></button>
                        </div>

                        <div className="p-6 space-y-4">
                            <div className="space-y-3">
                                <div className="border border-dashed border-slate-300 dark:border-slate-600 rounded-xl p-8 bg-slate-50 dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-slate-700 transition-colors relative cursor-pointer flex flex-col items-center justify-center gap-3 text-center">
                                    <input
                                        type="file"
                                        className="absolute inset-0 opacity-0 cursor-pointer"
                                        onChange={e => setPhotoFile(e.target.files?.[0] || null)}
                                        accept="image/*"
                                    />
                                    <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full flex items-center justify-center mb-1">
                                        <Camera size={24} />
                                    </div>
                                    <div className="space-y-1">
                                        <p className="font-bold text-slate-700 dark:text-slate-300">
                                            {photoFile ? photoFile.name : 'Click to upload'}
                                        </p>
                                        <p className="text-xs text-slate-400 dark:text-slate-500">SVG, PNG, JPG or GIF (max. 5MB)</p>
                                    </div>
                                </div>
                            </div>

                            <div className="pt-2 flex gap-3">
                                <Button variant="outline" className="flex-1 dark:text-slate-300 dark:border-slate-600 dark:hover:bg-slate-700" onClick={() => setShowPhotoModal(false)}>Cancel</Button>
                                <Button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white" onClick={handlePhotoUpload} disabled={!photoFile}>
                                    Upload Photo
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </RiderLayout>
    );
}
