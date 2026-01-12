import React, { useState } from 'react';
import { RiderLayout } from '@/components/rider/layout/RiderLayout';
import {
    User, Mail, Phone, MapPin, Calendar, Edit, Camera, Home, Briefcase,
    Dumbbell, Heart, Star, Award, TrendingUp, X, Check, Plus, Trash2
} from 'lucide-react';

interface SavedPlace {
    id: string;
    label: string;
    address: string;
    icon: any;
    color: string;
}

export default function RiderProfile() {
    const [showEditProfileModal, setShowEditProfileModal] = useState(false);
    const [showEditPhotoModal, setShowEditPhotoModal] = useState(false);
    const [showAddPlaceModal, setShowAddPlaceModal] = useState(false);
    const [editingPlace, setEditingPlace] = useState<SavedPlace | null>(null);

    // Profile state
    const [profile, setProfile] = useState({
        name: 'Arjun Sharma',
        email: 'arjun.sharma@email.com',
        phone: '+91 98765 43210',
        memberSince: 'January 2024',
        photo: null
    });

    // Saved places state
    const [savedPlaces, setSavedPlaces] = useState<SavedPlace[]>([
        { id: '1', label: 'Home', address: 'Kondapur, Hyderabad, Telangana 500084', icon: Home, color: 'blue' },
        { id: '2', label: 'Office', address: 'Hitech City, Hyderabad, Telangana 500081', icon: Briefcase, color: 'purple' },
        { id: '3', label: 'Gym', address: 'Gachibowli, Hyderabad, Telangana 500032', icon: Dumbbell, color: 'emerald' }
    ]);

    // Form states
    const [editName, setEditName] = useState(profile.name);
    const [editEmail, setEditEmail] = useState(profile.email);
    const [editPhone, setEditPhone] = useState(profile.phone);
    const [newPlaceLabel, setNewPlaceLabel] = useState('');
    const [newPlaceAddress, setNewPlaceAddress] = useState('');
    const [profileSaved, setProfileSaved] = useState(false);
    const [placeSaved, setPlaceSaved] = useState(false);

    const achievements = [
        { id: '1', title: 'First Ride', description: 'Completed your first ride', icon: Star, unlocked: true },
        { id: '2', title: '10 Rides', description: 'Completed 10 rides', icon: Award, unlocked: true },
        { id: '3', title: '50 Rides', description: 'Completed 50 rides', icon: TrendingUp, unlocked: true },
        { id: '4', title: '100 Rides', description: 'Completed 100 rides', icon: Award, unlocked: false }
    ];

    const stats = {
        totalRides: 47,
        totalSpent: '₹4,250',
        avgRating: 4.8,
        savedPlaces: savedPlaces.length
    };

    const handleSaveProfile = () => {
        setProfile({
            ...profile,
            name: editName,
            email: editEmail,
            phone: editPhone
        });
        setProfileSaved(true);
        setTimeout(() => {
            setProfileSaved(false);
            setShowEditProfileModal(false);
        }, 2000);
    };

    const handleSavePlace = () => {
        if (!newPlaceLabel || !newPlaceAddress) {
            alert('Please fill all fields');
            return;
        }

        if (editingPlace) {
            // Update existing place
            setSavedPlaces(savedPlaces.map(place =>
                place.id === editingPlace.id
                    ? { ...place, label: newPlaceLabel, address: newPlaceAddress }
                    : place
            ));
        } else {
            // Add new place
            const newPlace: SavedPlace = {
                id: Date.now().toString(),
                label: newPlaceLabel,
                address: newPlaceAddress,
                icon: Heart,
                color: 'red'
            };
            setSavedPlaces([...savedPlaces, newPlace]);
        }

        setPlaceSaved(true);
        setTimeout(() => {
            setPlaceSaved(false);
            setShowAddPlaceModal(false);
            setEditingPlace(null);
            setNewPlaceLabel('');
            setNewPlaceAddress('');
        }, 2000);
    };

    const handleEditPlace = (place: SavedPlace) => {
        setEditingPlace(place);
        setNewPlaceLabel(place.label);
        setNewPlaceAddress(place.address);
        setShowAddPlaceModal(true);
    };

    const handleDeletePlace = (id: string) => {
        if (confirm('Are you sure you want to delete this place?')) {
            setSavedPlaces(savedPlaces.filter(place => place.id !== id));
        }
    };

    const getPlaceColor = (color: string) => {
        const colors: any = {
            blue: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400',
            purple: 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400',
            emerald: 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400',
            red: 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400'
        };
        return colors[color] || colors.blue;
    };

    return (
        <>
            <div className="h-full overflow-y-auto bg-slate-50 dark:bg-slate-950">
                {/* Header */}
                <div className="p-5 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
                    <h1 className="text-xl font-bold text-slate-900 dark:text-white">Profile</h1>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                        Manage your personal information and preferences
                    </p>
                </div>

                <div className="max-w-7xl mx-auto p-5">
                    {/* Single Encompassing Card */}
                    <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800">

                        {/* Profile Info Section */}
                        <div className="p-6 border-b border-slate-100 dark:border-slate-800">
                            <div className="flex items-center justify-between mb-4">
                                <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Personal Information</h2>
                                <button
                                    onClick={() => setShowEditProfileModal(true)}
                                    className="px-3 py-1.5 rounded-lg bg-blue-900 dark:bg-blue-800 hover:bg-blue-950 dark:hover:bg-blue-900 text-white text-xs font-medium transition-colors flex items-center gap-1"
                                >
                                    <Edit size={14} />
                                    Edit
                                </button>
                            </div>

                            <div className="flex items-start gap-6">
                                {/* Profile Photo */}
                                <div className="relative">
                                    <div className="w-24 h-24 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                                        <User size={40} className="text-blue-600 dark:text-blue-400" />
                                    </div>
                                    <button
                                        onClick={() => setShowEditPhotoModal(true)}
                                        className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-blue-900 dark:bg-blue-800 hover:bg-blue-950 dark:hover:bg-blue-900 text-white flex items-center justify-center transition-colors"
                                    >
                                        <Camera size={14} />
                                    </button>
                                </div>

                                {/* Profile Details */}
                                <div className="flex-1 space-y-3">
                                    <div>
                                        <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">Name</p>
                                        <p className="text-sm font-semibold text-slate-900 dark:text-white">{profile.name}</p>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                        <div>
                                            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">Email</p>
                                            <p className="text-sm text-slate-900 dark:text-white flex items-center gap-2">
                                                <Mail size={14} className="text-slate-400" />
                                                {profile.email}
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">Phone</p>
                                            <p className="text-sm text-slate-900 dark:text-white flex items-center gap-2">
                                                <Phone size={14} className="text-slate-400" />
                                                {profile.phone}
                                            </p>
                                        </div>
                                    </div>
                                    <div>
                                        <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">Member Since</p>
                                        <p className="text-sm text-slate-900 dark:text-white flex items-center gap-2">
                                            <Calendar size={14} className="text-slate-400" />
                                            {profile.memberSince}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Stats Section */}
                        <div className="p-6 border-b border-slate-100 dark:border-slate-800">
                            <h2 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">Your Stats</h2>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                <div className="p-4 rounded-lg bg-blue-50/50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-800">
                                    <p className="text-xs font-semibold text-blue-600 dark:text-blue-400 mb-1">Total Rides</p>
                                    <p className="text-2xl font-bold text-slate-900 dark:text-white">{stats.totalRides}</p>
                                </div>
                                <div className="p-4 rounded-lg bg-emerald-50/50 dark:bg-emerald-900/10 border border-emerald-100 dark:border-emerald-800">
                                    <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 mb-1">Total Spent</p>
                                    <p className="text-2xl font-bold text-slate-900 dark:text-white">{stats.totalSpent}</p>
                                </div>
                                <div className="p-4 rounded-lg bg-amber-50/50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-800">
                                    <p className="text-xs font-semibold text-amber-600 dark:text-amber-400 mb-1">Avg Rating</p>
                                    <p className="text-2xl font-bold text-slate-900 dark:text-white">{stats.avgRating}</p>
                                </div>
                                <div className="p-4 rounded-lg bg-purple-50/50 dark:bg-purple-900/10 border border-purple-100 dark:border-purple-800">
                                    <p className="text-xs font-semibold text-purple-600 dark:text-purple-400 mb-1">Saved Places</p>
                                    <p className="text-2xl font-bold text-slate-900 dark:text-white">{stats.savedPlaces}</p>
                                </div>
                            </div>
                        </div>

                        {/* Saved Places Section */}
                        <div className="p-6 border-b border-slate-100 dark:border-slate-800">
                            <div className="flex items-center justify-between mb-4">
                                <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Saved Places</h2>
                                <button
                                    onClick={() => {
                                        setEditingPlace(null);
                                        setNewPlaceLabel('');
                                        setNewPlaceAddress('');
                                        setShowAddPlaceModal(true);
                                    }}
                                    className="px-3 py-1.5 rounded-lg bg-blue-900 dark:bg-blue-800 hover:bg-blue-950 dark:hover:bg-blue-900 text-white text-xs font-medium transition-colors flex items-center gap-1"
                                >
                                    <Plus size={14} />
                                    Add Place
                                </button>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                {savedPlaces.map((place) => {
                                    const Icon = place.icon;
                                    return (
                                        <div
                                            key={place.id}
                                            className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-blue-50/30 dark:hover:bg-blue-900/5 transition-colors group"
                                        >
                                            <div className="flex items-start gap-3">
                                                <div className={`w-10 h-10 rounded-full ${getPlaceColor(place.color)} flex items-center justify-center flex-shrink-0`}>
                                                    <Icon size={18} />
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <p className="text-sm font-semibold text-slate-900 dark:text-white mb-1">
                                                        {place.label}
                                                    </p>
                                                    <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                                                        {place.address}
                                                    </p>
                                                </div>
                                                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <button
                                                        onClick={() => handleEditPlace(place)}
                                                        className="p-1.5 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/30 text-blue-600 dark:text-blue-400 transition-colors"
                                                        title="Edit"
                                                    >
                                                        <Edit size={14} />
                                                    </button>
                                                    <button
                                                        onClick={() => handleDeletePlace(place.id)}
                                                        className="p-1.5 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 text-red-600 dark:text-red-400 transition-colors"
                                                        title="Delete"
                                                    >
                                                        <Trash2 size={14} />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Achievements Section */}
                        <div className="p-6">
                            <h2 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">Achievements</h2>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                {achievements.map((achievement) => {
                                    const Icon = achievement.icon;
                                    return (
                                        <div
                                            key={achievement.id}
                                            className={`p-4 rounded-lg border transition-colors ${achievement.unlocked
                                                ? 'border-yellow-200 dark:border-yellow-800 bg-yellow-50 dark:bg-yellow-900/10'
                                                : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 opacity-50'
                                                }`}
                                        >
                                            <div className={`w-10 h-10 rounded-full mb-3 flex items-center justify-center ${achievement.unlocked
                                                ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400'
                                                : 'bg-slate-200 dark:bg-slate-700 text-slate-400'
                                                }`}>
                                                <Icon size={18} />
                                            </div>
                                            <p className="text-sm font-semibold text-slate-900 dark:text-white mb-1">
                                                {achievement.title}
                                            </p>
                                            <p className="text-xs text-slate-500 dark:text-slate-400">
                                                {achievement.description}
                                            </p>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Edit Profile Modal */}
            {
                showEditProfileModal && (
                    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                        <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 w-full max-w-md">
                            <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Edit Profile</h3>
                                <button onClick={() => setShowEditProfileModal(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
                                    <X size={20} />
                                </button>
                            </div>
                            <div className="p-6">
                                {profileSaved ? (
                                    <div className="text-center py-8">
                                        <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center mx-auto mb-4">
                                            <Check size={32} className="text-emerald-600 dark:text-emerald-400" />
                                        </div>
                                        <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Profile Updated!</h4>
                                        <p className="text-sm text-slate-600 dark:text-slate-400">
                                            Your changes have been saved
                                        </p>
                                    </div>
                                ) : (
                                    <div className="space-y-4">
                                        <div>
                                            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">Name</label>
                                            <input
                                                type="text"
                                                value={editName}
                                                onChange={(e) => setEditName(e.target.value)}
                                                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-900 dark:focus:ring-blue-800"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">Email</label>
                                            <input
                                                type="email"
                                                value={editEmail}
                                                onChange={(e) => setEditEmail(e.target.value)}
                                                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-900 dark:focus:ring-blue-800"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">Phone</label>
                                            <input
                                                type="tel"
                                                value={editPhone}
                                                onChange={(e) => setEditPhone(e.target.value)}
                                                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-900 dark:focus:ring-blue-800"
                                            />
                                        </div>
                                        <div className="flex gap-3 pt-2">
                                            <button
                                                onClick={handleSaveProfile}
                                                className="flex-1 px-4 py-2 rounded-lg bg-blue-900 dark:bg-blue-800 hover:bg-blue-950 dark:hover:bg-blue-900 text-white text-sm font-medium transition-colors"
                                            >
                                                Save Changes
                                            </button>
                                            <button
                                                onClick={() => setShowEditProfileModal(false)}
                                                className="px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-sm font-medium transition-colors"
                                            >
                                                Cancel
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                )
            }

            {/* Add/Edit Place Modal */}
            {
                showAddPlaceModal && (
                    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                        <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 w-full max-w-md">
                            <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                                    {editingPlace ? 'Edit Place' : 'Add New Place'}
                                </h3>
                                <button onClick={() => setShowAddPlaceModal(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
                                    <X size={20} />
                                </button>
                            </div>
                            <div className="p-6">
                                {placeSaved ? (
                                    <div className="text-center py-8">
                                        <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center mx-auto mb-4">
                                            <Check size={32} className="text-emerald-600 dark:text-emerald-400" />
                                        </div>
                                        <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                                            {editingPlace ? 'Place Updated!' : 'Place Added!'}
                                        </h4>
                                        <p className="text-sm text-slate-600 dark:text-slate-400">
                                            Your saved place has been {editingPlace ? 'updated' : 'added'}
                                        </p>
                                    </div>
                                ) : (
                                    <div className="space-y-4">
                                        <div>
                                            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">Label</label>
                                            <input
                                                type="text"
                                                value={newPlaceLabel}
                                                onChange={(e) => setNewPlaceLabel(e.target.value)}
                                                placeholder="e.g., Home, Office, Gym"
                                                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-900 dark:focus:ring-blue-800"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">Address</label>
                                            <textarea
                                                value={newPlaceAddress}
                                                onChange={(e) => setNewPlaceAddress(e.target.value)}
                                                placeholder="Enter full address"
                                                rows={3}
                                                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-900 dark:focus:ring-blue-800"
                                            />
                                        </div>
                                        <div className="flex gap-3 pt-2">
                                            <button
                                                onClick={handleSavePlace}
                                                className="flex-1 px-4 py-2 rounded-lg bg-blue-900 dark:bg-blue-800 hover:bg-blue-950 dark:hover:bg-blue-900 text-white text-sm font-medium transition-colors"
                                            >
                                                {editingPlace ? 'Update Place' : 'Add Place'}
                                            </button>
                                            <button
                                                onClick={() => setShowAddPlaceModal(false)}
                                                className="px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-sm font-medium transition-colors"
                                            >
                                                Cancel
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                )
            }

            {/* Edit Photo Modal */}
            {
                showEditPhotoModal && (
                    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                        <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 w-full max-w-md">
                            <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Update Profile Photo</h3>
                                <button onClick={() => setShowEditPhotoModal(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
                                    <X size={20} />
                                </button>
                            </div>
                            <div className="p-6">
                                <div className="text-center py-8">
                                    <div className="w-24 h-24 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center mx-auto mb-4">
                                        <Camera size={40} className="text-blue-600 dark:text-blue-400" />
                                    </div>
                                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                                        Upload a new profile photo
                                    </p>
                                    <button className="px-4 py-2 rounded-lg bg-blue-900 dark:bg-blue-800 hover:bg-blue-950 dark:hover:bg-blue-900 text-white text-sm font-medium transition-colors">
                                        Choose Photo
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )
            }
        </>
    );
}

RiderProfile.getLayout = function getLayout(page: React.ReactElement) {
    return <RiderLayout>{page}</RiderLayout>;
};
