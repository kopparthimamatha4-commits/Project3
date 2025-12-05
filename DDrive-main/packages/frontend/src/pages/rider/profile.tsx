import React, { useState } from 'react';
import { RiderLayout } from '@/components/rider/layout/RiderLayout';
import { User, Mail, Phone, Star, MapPin, Camera, Award, Shield, Clock, Calendar, Car, X, Plus, Trash2, FileText, Check } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { AnimatedButton } from '@/components/ui/AnimatedButton';

interface Vehicle {
    id: string;
    fullName: string;
    panNumber: string;
    type: string;
    brand: string;
    model: string;
    features: string;
    rcFile: File | null;
    images: File[];
}

export default function RiderProfile() {
    const [isEditing, setIsEditing] = useState(false);
    const [showImageModal, setShowImageModal] = useState(false);
    const [showVehicleModal, setShowVehicleModal] = useState(false);

    const [profile, setProfile] = useState({
        name: 'Rider Name',
        email: 'rider@example.com',
        phone: '+91 98765 43210',
        location: 'Hyderabad, Telangana'
    });

    const [vehicles, setVehicles] = useState<Vehicle[]>([
        {
            id: '1',
            fullName: 'Rider Name',
            panNumber: 'ABCDE1234F',
            type: 'Sedan',
            brand: 'Toyota',
            model: 'Innova Crysta',
            features: 'AC, Music System, Sunroof',
            rcFile: null,
            images: []
        }
    ]);

    const [currentVehicle, setCurrentVehicle] = useState<Vehicle>({
        id: '',
        fullName: '',
        panNumber: '',
        type: 'Sedan',
        brand: '',
        model: '',
        features: '',
        rcFile: null,
        images: []
    });

    const handleSave = () => {
        setIsEditing(false);
        // Simulate API call
        console.log('Saved profile:', profile, vehicles);
    };

    const handleAddVehicle = () => {
        setCurrentVehicle({
            id: '',
            fullName: '',
            panNumber: '',
            type: 'Sedan',
            brand: '',
            model: '',
            features: '',
            rcFile: null,
            images: []
        });
        setShowVehicleModal(true);
    };

    const handleEditVehicle = (vehicle: Vehicle) => {
        setCurrentVehicle(vehicle);
        setShowVehicleModal(true);
    };

    const handleSaveVehicle = () => {
        if (currentVehicle.id) {
            setVehicles(vehicles.map(v => v.id === currentVehicle.id ? currentVehicle : v));
        } else {
            setVehicles([...vehicles, { ...currentVehicle, id: Date.now().toString() }]);
        }
        setShowVehicleModal(false);
    };

    const handleDeleteVehicle = (id: string) => {
        setVehicles(vehicles.filter(v => v.id !== id));
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, field: 'rcFile' | 'images') => {
        if (e.target.files && e.target.files.length > 0) {
            if (field === 'rcFile') {
                setCurrentVehicle({ ...currentVehicle, rcFile: e.target.files[0] });
            } else {
                setCurrentVehicle({ ...currentVehicle, images: [...currentVehicle.images, ...Array.from(e.target.files)] });
            }
        }
    };

    return (
        <RiderLayout>
            <div className="min-h-full p-4 lg:p-8 bg-slate-50">
                <div className="max-w-4xl mx-auto space-y-8">

                    {/* Header */}
                    <div className="flex justify-between items-end">
                        <div>
                            <h1 className="text-2xl font-bold text-slate-900">My Profile</h1>
                            <p className="text-slate-500">Manage your personal information and view stats</p>
                        </div>
                        {!isEditing && (
                            <Button variant="outline" onClick={() => setIsEditing(true)}>Edit Profile</Button>
                        )}
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                        {/* Left Column: Profile Card */}
                        <div className="space-y-8">
                            <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden relative group">
                                {/* Cover Gradient */}
                                <div className="h-40 bg-gradient-to-r from-[#1A3A86] to-[#20B59A] relative overflow-hidden">
                                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/10 to-transparent opacity-30"></div>
                                    <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
                                </div>

                                <div className="px-8 pb-8">
                                    <div className="relative -mt-16 mb-6 flex justify-between items-end">
                                        <div className="relative">
                                            <div className="w-32 h-32 bg-white rounded-full p-1.5 shadow-xl">
                                                <div className="w-full h-full bg-slate-100 rounded-full flex items-center justify-center text-slate-400 overflow-hidden relative">
                                                    <User size={64} className="opacity-50" />
                                                    {/* Placeholder for actual image */}
                                                </div>
                                            </div>
                                            <button
                                                onClick={() => setShowImageModal(true)}
                                                className="absolute bottom-1 right-1 p-2 bg-[#1A3A86] text-white rounded-full shadow-lg hover:bg-[#152e6b] transition-all hover:scale-110"
                                            >
                                                <Camera size={16} />
                                            </button>
                                        </div>
                                        <div className="mb-2 hidden sm:block">
                                            <div className="flex items-center gap-2 bg-blue-50 text-[#1A3A86] px-3 py-1.5 rounded-full text-sm font-bold border border-blue-100">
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
                                                    className="text-3xl font-bold text-slate-900 border-b-2 border-blue-500 outline-none w-full bg-transparent pb-1"
                                                />
                                            ) : (
                                                <h2 className="text-3xl font-bold text-slate-900">{profile.name}</h2>
                                            )}
                                            <p className="text-slate-500 font-medium">Member since 2023</p>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div className="space-y-1">
                                                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Phone</label>
                                                {isEditing ? (
                                                    <input
                                                        type="text"
                                                        value={profile.phone}
                                                        onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                                                        className="block w-full text-slate-900 font-medium border-b border-slate-300 focus:border-blue-500 outline-none py-1"
                                                    />
                                                ) : (
                                                    <div className="flex items-center gap-3 text-slate-700 font-medium">
                                                        <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500"><Phone size={16} /></div>
                                                        {profile.phone}
                                                    </div>
                                                )}
                                            </div>
                                            <div className="space-y-1">
                                                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Email</label>
                                                {isEditing ? (
                                                    <input
                                                        type="text"
                                                        value={profile.email}
                                                        onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                                                        className="block w-full text-slate-900 font-medium border-b border-slate-300 focus:border-blue-500 outline-none py-1"
                                                    />
                                                ) : (
                                                    <div className="flex items-center gap-3 text-slate-700 font-medium">
                                                        <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500"><Mail size={16} /></div>
                                                        {profile.email}
                                                    </div>
                                                )}
                                            </div>
                                            <div className="space-y-1 md:col-span-2">
                                                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Location</label>
                                                {isEditing ? (
                                                    <input
                                                        type="text"
                                                        value={profile.location}
                                                        onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                                                        className="block w-full text-slate-900 font-medium border-b border-slate-300 focus:border-blue-500 outline-none py-1"
                                                    />
                                                ) : (
                                                    <div className="flex items-center gap-3 text-slate-700 font-medium">
                                                        <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500"><MapPin size={16} /></div>
                                                        {profile.location}
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        {isEditing && (
                                            <div className="flex gap-3 pt-4 border-t border-slate-100">
                                                <Button onClick={handleSave}>Save Changes</Button>
                                                <Button variant="outline" onClick={() => setIsEditing(false)}>Cancel</Button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Vehicle Information */}
                            <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-5">
                                <div className="flex justify-between items-center mb-4">
                                    <h3 className="font-bold text-slate-900 flex items-center gap-2">
                                        <Car className="text-[#1A3A86]" /> Vehicle Information
                                    </h3>

                                    {/* Animated Add Button */}
                                    <AnimatedButton text="Add Vehicle" icon={Plus} onClick={handleAddVehicle} />
                                </div>

                                <div className="space-y-4">
                                    {vehicles.map((v) => (
                                        <div key={v.id} className="border border-slate-200 rounded-xl p-4 hover:border-blue-200 transition-all">
                                            <div className="flex justify-between items-start mb-2">
                                                <div>
                                                    <h4 className="text-base font-bold text-slate-900">{v.brand} {v.model}</h4>
                                                    <p className="text-slate-500 text-xs">{v.type} • {v.features}</p>
                                                </div>
                                                <div className="flex gap-1">
                                                    <button onClick={() => handleEditVehicle(v)} className="p-1.5 text-slate-400 hover:text-[#1A3A86] hover:bg-blue-50 rounded-lg transition-colors">
                                                        <FileText size={14} />
                                                    </button>
                                                    <button onClick={() => handleDeleteVehicle(v.id)} className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                                                        <Trash2 size={14} />
                                                    </button>
                                                </div>
                                            </div>

                                            <div className="space-y-2 text-xs">
                                                <div className="flex justify-between">
                                                    <span className="text-slate-400 font-bold uppercase">Owner</span>
                                                    <span className="font-medium text-slate-900">{v.fullName}</span>
                                                </div>
                                                <div className="flex justify-between">
                                                    <span className="text-slate-400 font-bold uppercase">PAN</span>
                                                    <span className="font-medium text-slate-900">{v.panNumber}</span>
                                                </div>
                                                <div className="flex justify-between items-center">
                                                    <span className="text-slate-400 font-bold uppercase">Docs</span>
                                                    <div className="flex gap-1">
                                                        {v.rcFile ? (
                                                            <span className="px-1.5 py-0.5 bg-green-50 text-green-700 rounded text-[10px] font-bold flex items-center gap-1"><Check size={10} /> RC</span>
                                                        ) : (
                                                            <span className="px-1.5 py-0.5 bg-slate-100 text-slate-500 rounded text-[10px] font-bold">No RC</span>
                                                        )}
                                                        {v.images.length > 0 ? (
                                                            <span className="px-1.5 py-0.5 bg-green-50 text-green-700 rounded text-[10px] font-bold flex items-center gap-1"><Check size={10} /> Imgs</span>
                                                        ) : (
                                                            <span className="px-1.5 py-0.5 bg-slate-100 text-slate-500 rounded text-[10px] font-bold">No Imgs</span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}

                                    {vehicles.length === 0 && (
                                        <div className="text-center py-6 text-slate-400">
                                            <Car size={32} className="mx-auto mb-2 opacity-20" />
                                            <p className="text-sm">No vehicles added yet.</p>
                                            <div className="mt-4 flex justify-center">
                                                <AnimatedButton text="Add Vehicle" icon={Plus} onClick={handleAddVehicle} />
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>




                        </div>

                        {/* Right Column: Stats */}
                        <div className="space-y-6">
                            {/* Stats */}
                            <div className="bg-slate-900 text-white rounded-lg p-6 shadow-xl relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500 rounded-full blur-3xl opacity-20"></div>
                                <div className="absolute bottom-0 left-0 w-32 h-32 bg-purple-500 rounded-full blur-3xl opacity-20"></div>

                                <h3 className="font-bold text-lg mb-4 relative z-10">Rider Stats</h3>
                                <div className="space-y-4 relative z-10">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center">
                                                <Star size={16} className="text-yellow-400 fill-yellow-400" />
                                            </div>
                                            <div>
                                                <p className="text-xs text-slate-400">Rating</p>
                                                <p className="font-bold text-lg">4.8</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center">
                                                <Clock size={16} className="text-blue-400" />
                                            </div>
                                            <div>
                                                <p className="text-xs text-slate-400">Total Hours</p>
                                                <p className="font-bold text-lg">42.5 hrs</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center">
                                                <Calendar size={16} className="text-green-400" />
                                            </div>
                                            <div>
                                                <p className="text-xs text-slate-400">Total Trips</p>
                                                <p className="font-bold text-lg">124</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Account Status */}
                            <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-5">
                                <h3 className="font-bold text-slate-900 mb-3">Account Status</h3>
                                <div className="space-y-3">
                                    <div className="flex justify-between items-center p-2.5 bg-slate-50 rounded-lg">
                                        <span className="text-sm font-medium text-slate-600">Membership</span>
                                        <span className="text-xs font-bold text-yellow-600 bg-yellow-50 px-2 py-1 rounded-lg border border-yellow-100">Gold Tier</span>
                                    </div>
                                    <div className="flex justify-between items-center p-2.5 bg-slate-50 rounded-lg">
                                        <span className="text-sm font-medium text-slate-600">Verification</span>
                                        <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded-lg border border-green-100">Verified</span>
                                    </div>
                                </div>
                            </div>

                            {/* Achievements */}
                            <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-5">
                                <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                                    <Award className="text-yellow-500" /> Achievements
                                </h3>
                                <div className="space-y-3">
                                    {[
                                        { label: 'First Ride', image: '/First-ride-illustration.png', color: 'bg-blue-50' },
                                        { label: '50 Trips', image: '/Trips-illustrtion.png', color: 'bg-yellow-50' },
                                        { label: 'Top Rider', image: '/top-rider-illustration.png', color: 'bg-purple-50' },
                                        { label: 'Eco Friendly', image: '/eco-friendly-illustration.png', color: 'bg-green-50' },
                                    ].map((badge, idx) => (
                                        <div key={idx} className="flex items-center gap-4 p-2 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer group">
                                            <div className={`w-20 h-14 ${badge.color} rounded-lg flex items-center justify-center p-1 group-hover:scale-105 transition-transform shrink-0 overflow-hidden`}>
                                                <img
                                                    src={badge.image}
                                                    alt={badge.label}
                                                    className="w-full h-full object-contain drop-shadow-sm"
                                                />
                                            </div>
                                            <div>
                                                <span className="text-sm font-bold text-slate-900 block">{badge.label}</span>
                                                <span className="text-xs text-slate-500">Earned on Dec 2023</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>

            {/* Image Upload Modal */}
            {showImageModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
                    <div className="bg-white p-6 rounded-2xl shadow-2xl w-full max-w-md m-4 scale-100 animate-in zoom-in-95 duration-200">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl font-bold text-slate-900">Update Profile Photo</h3>
                            <button onClick={() => setShowImageModal(false)} className="p-1 hover:bg-slate-100 rounded-full transition-colors">
                                <X size={24} className="text-slate-400" />
                            </button>
                        </div>

                        <div className="border-2 border-dashed border-slate-200 rounded-xl p-8 flex flex-col items-center justify-center text-slate-500 hover:bg-slate-50 hover:border-blue-200 transition-all cursor-pointer group">
                            <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center text-[#1A3A86] mb-4 group-hover:scale-110 transition-transform">
                                <Camera size={32} />
                            </div>
                            <p className="font-bold text-slate-900 text-lg mb-1">Click to upload</p>
                            <p className="text-sm text-slate-400">SVG, PNG, JPG or GIF (max. 800x400px)</p>
                        </div>

                        <div className="mt-8 flex gap-3">
                            <Button variant="outline" className="flex-1" onClick={() => setShowImageModal(false)}>Cancel</Button>
                            <Button className="flex-1 bg-[#1A3A86] hover:bg-[#152e6b]">Upload Photo</Button>
                        </div>
                    </div>
                </div>
            )}

            {/* Vehicle Modal */}
            {showVehicleModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-in fade-in duration-200 overflow-y-auto py-10">
                    <div className="bg-white p-5 rounded-2xl shadow-2xl w-full max-w-lg m-4 scale-100 animate-in zoom-in-95 duration-200">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl font-bold text-slate-900">{currentVehicle.id ? 'Update Vehicle' : 'Add New Vehicle'}</h3>
                            <button onClick={() => setShowVehicleModal(false)} className="p-1 hover:bg-slate-100 rounded-full transition-colors">
                                <X size={24} className="text-slate-400" />
                            </button>
                        </div>

                        <div className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <label className="text-xs font-bold text-slate-400 uppercase">Full Name</label>
                                    <input
                                        type="text"
                                        value={currentVehicle.fullName}
                                        onChange={(e) => setCurrentVehicle({ ...currentVehicle, fullName: e.target.value })}
                                        placeholder="Owner Name"
                                        className="w-full p-2.5 bg-slate-50 rounded-xl text-sm font-bold text-slate-900 outline-none focus:ring-2 focus:ring-blue-100"
                                    />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-bold text-slate-400 uppercase">PAN Number</label>
                                    <input
                                        type="text"
                                        value={currentVehicle.panNumber}
                                        onChange={(e) => setCurrentVehicle({ ...currentVehicle, panNumber: e.target.value })}
                                        placeholder="ABCDE1234F"
                                        className="w-full p-2.5 bg-slate-50 rounded-xl text-sm font-bold text-slate-900 outline-none focus:ring-2 focus:ring-blue-100"
                                    />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-bold text-slate-400 uppercase">Vehicle Type</label>
                                    <select
                                        value={currentVehicle.type}
                                        onChange={(e) => setCurrentVehicle({ ...currentVehicle, type: e.target.value })}
                                        className="w-full p-2.5 bg-slate-50 rounded-xl text-sm font-bold text-slate-900 outline-none focus:ring-2 focus:ring-blue-100"
                                    >
                                        <option>Sedan</option>
                                        <option>SUV</option>
                                        <option>Hatchback</option>
                                        <option>Bike</option>
                                        <option>Auto</option>
                                    </select>
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-bold text-slate-400 uppercase">Brand</label>
                                    <input
                                        type="text"
                                        value={currentVehicle.brand}
                                        onChange={(e) => setCurrentVehicle({ ...currentVehicle, brand: e.target.value })}
                                        placeholder="e.g. Toyota"
                                        className="w-full p-2.5 bg-slate-50 rounded-xl text-sm font-bold text-slate-900 outline-none focus:ring-2 focus:ring-blue-100"
                                    />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-bold text-slate-400 uppercase">Model</label>
                                    <input
                                        type="text"
                                        value={currentVehicle.model}
                                        onChange={(e) => setCurrentVehicle({ ...currentVehicle, model: e.target.value })}
                                        placeholder="e.g. Innova Crysta"
                                        className="w-full p-2.5 bg-slate-50 rounded-xl text-sm font-bold text-slate-900 outline-none focus:ring-2 focus:ring-blue-100"
                                    />
                                </div>
                            </div>

                            <div className="space-y-1">
                                <label className="text-xs font-bold text-slate-400 uppercase">Features</label>
                                <input
                                    type="text"
                                    value={currentVehicle.features}
                                    onChange={(e) => setCurrentVehicle({ ...currentVehicle, features: e.target.value })}
                                    placeholder="e.g. AC, Music System, Sunroof, WiFi"
                                    className="w-full p-2.5 bg-slate-50 rounded-xl text-sm font-bold text-slate-900 outline-none focus:ring-2 focus:ring-blue-100"
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-slate-400 uppercase">Registration Certificate (RC)</label>
                                    <div className="border-2 border-dashed border-slate-200 rounded-xl p-3 flex flex-col items-center justify-center text-slate-400 hover:bg-slate-50 hover:border-blue-200 transition-all cursor-pointer relative">
                                        <input
                                            type="file"
                                            className="absolute inset-0 opacity-0 cursor-pointer"
                                            onChange={(e) => handleFileChange(e, 'rcFile')}
                                            accept="image/*,application/pdf"
                                        />
                                        <FileText size={20} className="mb-1" />
                                        <span className="text-xs font-bold">
                                            {currentVehicle.rcFile ? currentVehicle.rcFile.name : 'Upload RC'}
                                        </span>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-slate-400 uppercase">Vehicle Images</label>
                                    <div className="border-2 border-dashed border-slate-200 rounded-xl p-3 flex flex-col items-center justify-center text-slate-400 hover:bg-slate-50 hover:border-blue-200 transition-all cursor-pointer relative">
                                        <input
                                            type="file"
                                            multiple
                                            className="absolute inset-0 opacity-0 cursor-pointer"
                                            onChange={(e) => handleFileChange(e, 'images')}
                                            accept="image/*"
                                        />
                                        <Camera size={20} className="mb-1" />
                                        <span className="text-xs font-bold">
                                            {currentVehicle.images.length > 0 ? `${currentVehicle.images.length} Images Selected` : 'Upload Images'}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex gap-3 pt-2">
                                <Button variant="outline" className="flex-1" onClick={() => setShowVehicleModal(false)}>Cancel</Button>
                                <Button className="flex-1 bg-[#1A3A86] hover:bg-[#152e6b]" onClick={handleSaveVehicle}>
                                    {currentVehicle.id ? 'Update Vehicle' : 'Add Vehicle'}
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </RiderLayout>
    );
}
