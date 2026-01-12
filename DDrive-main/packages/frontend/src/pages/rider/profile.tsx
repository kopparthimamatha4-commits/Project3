import React, { useState, useEffect } from 'react';
import { RiderLayout } from '@/components/rider/layout/RiderLayout';
import { User, Mail, Phone, Star, MapPin, Camera, Award, Shield, Clock, Calendar, Lock, X, Upload } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { api } from '../../services/api';

export default function RiderProfile() {
    const [isEditing, setIsEditing] = useState(false);
    const [loading, setLoading] = useState(true);
    const [hoveredAchievement, setHoveredAchievement] = useState<any>(null);
    const [previewAchievement, setPreviewAchievement] = useState<any>(null);

    const [profile, setProfile] = useState({
        name: '',
        email: '',
        phone: '',
        location: 'Hyderabad, Telangana', // This field might not be in DB yet, kept as UI state or mapped
        photo: ''
    });

    // Photo Upload State
    const [showPhotoModal, setShowPhotoModal] = useState(false);
    const [photoFile, setPhotoFile] = useState<File | null>(null);

    useEffect(() => {
        loadProfile();
    }, []);

    const loadProfile = async () => {
        try {
            const data = await api.get('/users/1/profile');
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
        if (!photoFile) return;

        try {
            const formData = new FormData();
            formData.append('profileImage', photoFile);

            const updatedProfile = await api.put('/users/1/profile', formData);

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
        try {
            await api.put('/users/1/profile', {
                name: profile.name,
                email: profile.email,
                phone: profile.phone
            });
            setIsEditing(false);
        } catch (error) {
            console.error('Failed to update profile', error);
        }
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
                            <Button variant="outline" onClick={() => setIsEditing(true)} className="dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800">Edit Profile</Button>
                        )}
                    </div>

                    {loading ? (
                        <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600"></div></div>
                    ) : (
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                            {/* Left Column: Profile Card */}
                            <div className="space-y-8">
                                <div className="bg-white dark:bg-slate-900 rounded-lg shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden relative group transition-colors">
                                    {/* Cover Gradient */}
                                    <div className="h-40 bg-gradient-to-r from-[#1A3A86] to-[#20B59A] relative overflow-hidden">
                                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/10 to-transparent opacity-30"></div>
                                        <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
                                    </div>

                                    <div className="px-8 pb-8">
                                        <div className="relative -mt-16 mb-6 flex justify-between items-end">
                                            <div className="relative">
                                                <div className="w-32 h-32 bg-white dark:bg-slate-900 rounded-full p-1.5 shadow-xl transition-colors">
                                                    <div className="w-full h-full bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center text-slate-400 dark:text-slate-500 overflow-hidden relative">
                                                        {profile.photo ? (
                                                            <img src={getProfileImageUrl(profile.photo)!} alt={profile.name} className="w-full h-full object-cover" />
                                                        ) : (
                                                            <User size={64} className="opacity-50" />
                                                        )}
                                                    </div>
                                                </div>
                                                <button
                                                    className="absolute bottom-1 right-1 p-2 bg-[#1A3A86] dark:bg-blue-600 text-white rounded-full shadow-lg hover:bg-[#152e6b] dark:hover:bg-blue-700 transition-all hover:scale-110"
                                                    onClick={() => setShowPhotoModal(true)}
                                                >
                                                    <Camera size={16} />
                                                </button>
                                            </div>
                                            <div className="mb-2 hidden sm:block">
                                                <div className="flex items-center gap-2 bg-blue-50 dark:bg-blue-900/30 text-[#1A3A86] dark:text-blue-400 px-3 py-1.5 rounded-full text-sm font-bold border border-blue-100 dark:border-blue-900/50">
                                                    <Shield size={14} /> Verified Rider
                                                </div>
                                            </div>
                                        </div>

                                        <div className="space-y-6">
                                            <div>
                                                {isEditing ? (
                                                    <input
                                                        type="text"
                                                        value={profile.name}
                                                        onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                                                        className="text-3xl font-bold text-slate-900 dark:text-white border-b-2 border-blue-500 outline-none w-full bg-transparent pb-1"
                                                    />
                                                ) : (
                                                    <h2 className="text-3xl font-bold text-slate-900 dark:text-white">{profile.name}</h2>
                                                )}
                                                <p className="text-slate-500 dark:text-slate-400 font-medium">Member since 2023</p>
                                            </div>

                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                <div className="space-y-1">
                                                    <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Phone</label>
                                                    {isEditing ? (
                                                        <input
                                                            type="text"
                                                            value={profile.phone}
                                                            onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                                                            className="block w-full text-slate-900 dark:text-white font-medium border-b border-slate-300 dark:border-slate-700 bg-transparent focus:border-blue-500 outline-none py-1"
                                                        />
                                                    ) : (
                                                        <div className="flex items-center gap-3 text-slate-700 dark:text-slate-300 font-medium">
                                                            <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 dark:text-slate-400"><Phone size={16} /></div>
                                                            {profile.phone}
                                                        </div>
                                                    )}
                                                </div>
                                                <div className="space-y-1">
                                                    <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Email</label>
                                                    {isEditing ? (
                                                        <input
                                                            type="text"
                                                            value={profile.email}
                                                            onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                                                            className="block w-full text-slate-900 dark:text-white font-medium border-b border-slate-300 dark:border-slate-700 bg-transparent focus:border-blue-500 outline-none py-1"
                                                        />
                                                    ) : (
                                                        <div className="flex items-center gap-3 text-slate-700 dark:text-slate-300 font-medium">
                                                            <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 dark:text-slate-400"><Mail size={16} /></div>
                                                            {profile.email}
                                                        </div>
                                                    )}
                                                </div>
                                                <div className="space-y-1 md:col-span-2">
                                                    <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Location</label>
                                                    {isEditing ? (
                                                        <input
                                                            type="text"
                                                            value={profile.location}
                                                            onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                                                            className="block w-full text-slate-900 dark:text-white font-medium border-b border-slate-300 dark:border-slate-700 bg-transparent focus:border-blue-500 outline-none py-1"
                                                        />
                                                    ) : (
                                                        <div className="flex items-center gap-3 text-slate-700 dark:text-slate-300 font-medium">
                                                            <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 dark:text-slate-400"><MapPin size={16} /></div>
                                                            {profile.location}
                                                        </div>
                                                    )}
                                                </div>
                                            </div>

                                            {isEditing && (
                                                <div className="flex gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                                                    <Button onClick={handleSave} className="bg-blue-600 hover:bg-blue-700 text-white">Save Changes</Button>
                                                    <Button variant="outline" onClick={() => setIsEditing(false)} className="dark:text-slate-300 dark:border-slate-700 dark:hover:bg-slate-800">Cancel</Button>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                {/* Security Section */}
                                <div className="bg-white dark:bg-slate-900 rounded-lg shadow-sm border border-slate-200 dark:border-slate-800 p-6 transition-colors">
                                    <h3 className="font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                                        <Lock size={20} className="text-slate-400 dark:text-slate-500" /> Security
                                    </h3>
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="font-medium text-slate-900 dark:text-white">Password</p>
                                            <p className="text-sm text-slate-500 dark:text-slate-400">Last changed 3 months ago</p>
                                        </div>
                                        <Button variant="outline" onClick={() => alert('Password update flow would open here')} className="dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800">Update Password</Button>
                                    </div>
                                </div>
                            </div>

                            {/* Right Column: Stats */}
                            <div className="space-y-6">
                                {/* Stats & Account Status Combined */}
                                <div className="bg-slate-900 dark:bg-black text-white rounded-lg p-6 shadow-xl relative overflow-hidden transition-colors border border-slate-800">
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500 rounded-full blur-3xl opacity-20"></div>
                                    <div className="absolute bottom-0 left-0 w-32 h-32 bg-purple-500 rounded-full blur-3xl opacity-20"></div>

                                    <div className="relative z-10 grid grid-cols-2 gap-6">
                                        {/* Left Column: Stats */}
                                        <div className="space-y-6 border-r border-white/10 pr-2">
                                            <h3 className="font-bold text-lg text-slate-200">Rider Stats</h3>

                                            <div className="space-y-5">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center shrink-0">
                                                        <Star size={18} className="text-yellow-400 fill-yellow-400" />
                                                    </div>
                                                    <div>
                                                        <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Rating</p>
                                                        <p className="font-bold text-xl">4.8</p>
                                                    </div>
                                                </div>

                                                <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center shrink-0">
                                                        <Clock size={18} className="text-blue-400" />
                                                    </div>
                                                    <div>
                                                        <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Total Hours</p>
                                                        <p className="font-bold text-xl">42.5 hrs</p>
                                                    </div>
                                                </div>

                                                <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center shrink-0">
                                                        <Calendar size={18} className="text-green-400" />
                                                    </div>
                                                    <div>
                                                        <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Total Trips</p>
                                                        <p className="font-bold text-xl">124</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Right Column: Account Status */}
                                        <div className="space-y-6 pl-2">
                                            <h3 className="font-bold text-lg text-slate-200">Status</h3>

                                            <div className="space-y-5">
                                                <div className="space-y-2">
                                                    <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Membership</p>
                                                    <div className="flex items-center gap-2 text-yellow-400">
                                                        <div className="w-8 h-8 rounded-lg bg-yellow-500/20 flex items-center justify-center">
                                                            <Award size={16} />
                                                        </div>
                                                        <span className="font-bold text-base">Gold Tier</span>
                                                    </div>
                                                </div>

                                                <div className="space-y-2">
                                                    <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Verification</p>
                                                    <div className="flex items-center gap-2 text-green-400">
                                                        <div className="w-8 h-8 rounded-lg bg-green-500/20 flex items-center justify-center">
                                                            <Shield size={16} />
                                                        </div>
                                                        <span className="font-bold text-base">Verified</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Achievements */}
                                <div className="bg-white dark:bg-slate-900 rounded-lg shadow-sm border border-slate-200 dark:border-slate-800 p-5 relative overflow-hidden min-h-[360px] transition-colors">
                                    <h3 className="font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2 relative z-10">
                                        <Award className="text-yellow-500" /> Achievements
                                    </h3>

                                    <div className="space-y-4 relative z-10">
                                        {[
                                            { label: 'First Ride', image: '/First-ride-illustration.png', color: 'bg-blue-50 dark:bg-blue-900/20', desc: 'Completed your first ride with D-Drive' },
                                            { label: '50 Trips', image: '/Trips-illustrtion.png', color: 'bg-yellow-50 dark:bg-yellow-900/20', desc: 'Reached the milestone of 50 successful trips' },
                                            { label: 'Top Rider', image: '/top-rider-illustration.png', color: 'bg-purple-50 dark:bg-purple-900/20', desc: 'Rated 5 stars in your last 10 rides' },
                                            { label: 'Eco Friendly', image: '/eco-friendly-illustration.png', color: 'bg-green-50 dark:bg-green-900/20', desc: 'Chose EV rides more than 10 times' },
                                        ].map((badge, idx) => (
                                            <div
                                                key={idx}
                                                className="flex items-center gap-5 p-3 rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-all duration-300 cursor-pointer group/item"
                                                onMouseEnter={() => {
                                                    setHoveredAchievement(badge);
                                                    setPreviewAchievement(badge);
                                                }}
                                                onMouseLeave={() => setHoveredAchievement(null)}
                                            >
                                                <div className={`w-20 h-20 ${badge.color} rounded-2xl flex items-center justify-center p-2 group-hover/item:scale-105 transition-transform duration-300 shrink-0 overflow-hidden border border-slate-100 dark:border-slate-700 shadow-sm`}>
                                                    <img
                                                        src={badge.image}
                                                        alt={badge.label}
                                                        className="w-full h-full object-contain drop-shadow-sm"
                                                    />
                                                </div>
                                                <div>
                                                    <span className="text-lg font-bold text-slate-900 dark:text-white block group-hover/item:text-[#1A3A86] dark:group-hover/item:text-blue-400 transition-colors duration-300">{badge.label}</span>
                                                    <span className="text-sm text-slate-500 dark:text-slate-400 font-medium">Earned on Dec 2023</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Hover Preview Overlay */}
                                    <div
                                        className={`absolute inset-0 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md z-20 flex flex-col items-center justify-center p-8 text-center transition-all duration-300 ease-out ${hoveredAchievement ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
                                            }`}
                                    >
                                        {previewAchievement && (
                                            <div className={`transform transition-all duration-300 ${hoveredAchievement ? 'scale-100 translate-y-0' : 'scale-95 translate-y-4'}`}>
                                                <div className={`w-48 h-48 mx-auto ${previewAchievement.color} rounded-full flex items-center justify-center p-8 mb-8 shadow-xl ring-4 ring-white dark:ring-slate-700`}>
                                                    <img
                                                        src={previewAchievement.image}
                                                        alt={previewAchievement.label}
                                                        className="w-full h-full object-contain drop-shadow-lg"
                                                    />
                                                </div>
                                                <h4 className="text-3xl font-bold text-slate-900 dark:text-white mb-3">{previewAchievement.label}</h4>
                                                <p className="text-slate-600 dark:text-slate-300 font-medium text-lg leading-relaxed max-w-xs mx-auto">{previewAchievement.desc}</p>
                                                <div className="mt-8 inline-flex items-center gap-2 px-4 py-2 bg-slate-100 dark:bg-slate-800 rounded-full">
                                                    <Award size={16} className="text-yellow-600 dark:text-yellow-500" />
                                                    <span className="text-xs font-bold text-slate-600 dark:text-slate-300 uppercase tracking-wider">Unlocked Dec 20, 2023</span>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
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
