import React, { useState } from 'react';
import { RiderLayout } from '@/components/rider/layout/RiderLayout';
import { Bell, Globe, Shield, User, Info, LogOut, MapPin, Plus, Trash2, Home, Briefcase, Moon, Sun, ChevronRight, FileText, HelpCircle } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export default function RiderSettings() {
    const [activeTab, setActiveTab] = useState('saved-places');
    const [settings, setSettings] = useState({
        pushNotifications: true,
        emailNotifications: false,
        promoNotifications: true,
        darkMode: false,
        language: 'English',
        twoFactor: false,
        locationSharing: true
    });

    const [savedPlaces, setSavedPlaces] = useState([
        { id: 1, name: 'Home', address: 'Flat 402, Sunshine Apts, Madhapur', type: 'home' },
        { id: 2, name: 'Work', address: 'Building 12, Raheja Mindspace, Hitech City', type: 'work' },
        { id: 3, name: 'Gym', address: 'Cult Fit, Jubilee Hills', type: 'other' }
    ]);

    const [newPlace, setNewPlace] = useState({ name: '', address: '' });
    const [isAddingPlace, setIsAddingPlace] = useState(false);

    const toggleSetting = (key: keyof typeof settings) => {
        setSettings(prev => ({ ...prev, [key]: !prev[key] }));
    };

    const handleAddPlace = () => {
        if (newPlace.name && newPlace.address) {
            setSavedPlaces([...savedPlaces, {
                id: Date.now(),
                name: newPlace.name,
                address: newPlace.address,
                type: 'other'
            }]);
            setNewPlace({ name: '', address: '' });
            setIsAddingPlace(false);
        }
    };

    const handleDeletePlace = (id: number) => {
        setSavedPlaces(savedPlaces.filter(p => p.id !== id));
    };

    const tabs = [
        { id: 'account', label: 'Account', icon: User },
        { id: 'saved-places', label: 'Saved Places', icon: MapPin },
        { id: 'notifications', label: 'Notifications', icon: Bell },
        { id: 'privacy', label: 'Privacy & Security', icon: Shield },
        { id: 'preferences', label: 'App Preferences', icon: Globe },
        { id: 'about', label: 'About & Support', icon: Info },
    ];

    return (
        <RiderLayout>
            <div className="h-full flex flex-col bg-slate-50">
                <div className="px-8 py-6 bg-white border-b border-slate-200 shrink-0">
                    <h1 className="text-2xl font-bold text-slate-900">Settings</h1>
                    <p className="text-slate-500 text-sm">Manage your preferences and account details</p>
                </div>

                <div className="flex-1 flex overflow-hidden max-w-7xl mx-auto w-full p-4 lg:p-8 gap-8">

                    {/* Left Sidebar: Categories */}
                    <div className="w-full lg:w-64 shrink-0">
                        <div className="bg-white rounded-lg border border-slate-200 overflow-hidden shadow-sm">
                            <div className="p-2 space-y-1">
                                {tabs.map((tab) => (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveTab(tab.id)}
                                        className={`w-full flex items-center gap-3 px-4 h-10 rounded-lg text-sm font-medium transition-all ${activeTab === tab.id
                                            ? 'bg-blue-50 text-[#1A3A86] shadow-sm'
                                            : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                                            }`}
                                    >
                                        <tab.icon size={18} className={activeTab === tab.id ? 'text-[#1A3A86]' : 'text-slate-400'} />
                                        {tab.label}
                                    </button>
                                ))}
                            </div>
                            <div className="p-2 mt-2 border-t border-slate-100">
                                <button className="w-full flex items-center gap-3 px-4 h-10 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition-colors">
                                    <LogOut size={18} />
                                    Log Out
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Right Content Area */}
                    <div className="flex-1 bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden flex flex-col">
                        <div className="p-6 border-b border-slate-100">
                            <h2 className="text-lg font-bold text-slate-900">
                                {tabs.find(t => t.id === activeTab)?.label}
                            </h2>
                        </div>

                        <div className="p-6 flex-1 overflow-y-auto">

                            {/* SAVED PLACES TAB */}
                            {activeTab === 'saved-places' && (
                                <div className="max-w-2xl space-y-6">
                                    <div className="space-y-4">
                                        {savedPlaces.map((place) => (
                                            <div key={place.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100 group hover:border-blue-200 transition-all">
                                                <div className="flex items-center gap-4">
                                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${place.type === 'home' ? 'bg-blue-100 text-[#1A3A86]' :
                                                        place.type === 'work' ? 'bg-teal-100 text-[#20B59A]' :
                                                            'bg-slate-200 text-slate-600'
                                                        }`}>
                                                        {place.type === 'home' ? <Home size={20} /> :
                                                            place.type === 'work' ? <Briefcase size={20} /> :
                                                                <MapPin size={20} />}
                                                    </div>
                                                    <div>
                                                        <p className="font-bold text-slate-900">{place.name}</p>
                                                        <p className="text-sm text-slate-500">{place.address}</p>
                                                    </div>
                                                </div>
                                                <button
                                                    onClick={() => handleDeletePlace(place.id)}
                                                    className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                                                >
                                                    <Trash2 size={18} />
                                                </button>
                                            </div>
                                        ))}
                                    </div>

                                    {isAddingPlace ? (
                                        <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-4 animate-in fade-in slide-in-from-top-2">
                                            <h3 className="font-bold text-slate-900">Add New Place</h3>
                                            <div className="space-y-3">
                                                <input
                                                    type="text"
                                                    placeholder="Name (e.g. Gym, Mom's House)"
                                                    className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#1A3A86]/20"
                                                    value={newPlace.name}
                                                    onChange={e => setNewPlace({ ...newPlace, name: e.target.value })}
                                                />
                                                <input
                                                    type="text"
                                                    placeholder="Address"
                                                    className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#1A3A86]/20"
                                                    value={newPlace.address}
                                                    onChange={e => setNewPlace({ ...newPlace, address: e.target.value })}
                                                />
                                            </div>
                                            <div className="flex gap-3">
                                                <Button onClick={handleAddPlace} className="bg-[#1A3A86] hover:bg-[#152e6b] text-white">Save Place</Button>
                                                <Button variant="ghost" onClick={() => setIsAddingPlace(false)}>Cancel</Button>
                                            </div>
                                        </div>
                                    ) : (
                                        <button
                                            onClick={() => setIsAddingPlace(true)}
                                            className="flex items-center gap-2 text-[#1A3A86] font-bold hover:underline"
                                        >
                                            <Plus size={20} /> Add New Place
                                        </button>
                                    )}
                                </div>
                            )}

                            {/* NOTIFICATIONS TAB */}
                            {activeTab === 'notifications' && (
                                <div className="space-y-6 max-w-2xl">
                                    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg border border-slate-100">
                                        <div>
                                            <p className="font-bold text-slate-900">Push Notifications</p>
                                            <p className="text-sm text-slate-500">Receive updates about your rides and driver status</p>
                                        </div>
                                        <button
                                            onClick={() => toggleSetting('pushNotifications')}
                                            className={`w-12 h-7 rounded-full transition-colors relative ${settings.pushNotifications ? 'bg-[#1A3A86]' : 'bg-slate-200'}`}
                                        >
                                            <div className={`w-5 h-5 bg-white rounded-full absolute top-1 shadow-sm transition-all ${settings.pushNotifications ? 'left-6' : 'left-1'}`}></div>
                                        </button>
                                    </div>
                                    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg border border-slate-100">
                                        <div>
                                            <p className="font-bold text-slate-900">Email Notifications</p>
                                            <p className="text-sm text-slate-500">Receive ride receipts and exclusive offers via email</p>
                                        </div>
                                        <button
                                            onClick={() => toggleSetting('emailNotifications')}
                                            className={`w-12 h-7 rounded-full transition-colors relative ${settings.emailNotifications ? 'bg-[#1A3A86]' : 'bg-slate-200'}`}
                                        >
                                            <div className={`w-5 h-5 bg-white rounded-full absolute top-1 shadow-sm transition-all ${settings.emailNotifications ? 'left-6' : 'left-1'}`}></div>
                                        </button>
                                    </div>
                                </div>
                            )}

                            {/* PREFERENCES TAB */}
                            {activeTab === 'preferences' && (
                                <div className="space-y-6 max-w-2xl">
                                    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg border border-slate-100">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-600">
                                                {settings.darkMode ? <Moon size={20} /> : <Sun size={20} />}
                                            </div>
                                            <div>
                                                <p className="font-bold text-slate-900">Dark Mode</p>
                                                <p className="text-sm text-slate-500">Switch between light and dark themes</p>
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => toggleSetting('darkMode')}
                                            className={`w-12 h-7 rounded-full transition-colors relative ${settings.darkMode ? 'bg-[#1A3A86]' : 'bg-slate-200'}`}
                                        >
                                            <div className={`w-5 h-5 bg-white rounded-full absolute top-1 shadow-sm transition-all ${settings.darkMode ? 'left-6' : 'left-1'}`}></div>
                                        </button>
                                    </div>

                                    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg border border-slate-100">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-600">
                                                <Globe size={20} />
                                            </div>
                                            <div>
                                                <p className="font-bold text-slate-900">Language</p>
                                                <p className="text-sm text-slate-500">Change the app language</p>
                                            </div>
                                        </div>
                                        <select
                                            className="bg-white border border-slate-200 text-sm font-medium rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-[#1A3A86]"
                                            value={settings.language}
                                            onChange={(e) => setSettings({ ...settings, language: e.target.value })}
                                        >
                                            <option>English</option>
                                            <option>Hindi</option>
                                            <option>Telugu</option>
                                        </select>
                                    </div>
                                </div>
                            )}

                            {/* ABOUT TAB */}
                            {activeTab === 'about' && (
                                <div className="space-y-6 max-w-2xl">
                                    <div className="p-4 bg-slate-50 rounded-lg border border-slate-100 hover:bg-slate-100 transition-colors cursor-pointer flex items-center justify-between group">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-[#1A3A86]">
                                                <HelpCircle size={20} />
                                            </div>
                                            <span className="font-bold text-slate-900">Help & Support</span>
                                        </div>
                                        <ChevronRight size={20} className="text-slate-400 group-hover:text-slate-600" />
                                    </div>
                                    <div className="p-4 bg-slate-50 rounded-lg border border-slate-100 hover:bg-slate-100 transition-colors cursor-pointer flex items-center justify-between group">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-600">
                                                <FileText size={20} />
                                            </div>
                                            <span className="font-bold text-slate-900">Terms of Service</span>
                                        </div>
                                        <ChevronRight size={20} className="text-slate-400 group-hover:text-slate-600" />
                                    </div>
                                    <div className="p-4 bg-slate-50 rounded-lg border border-slate-100 hover:bg-slate-100 transition-colors cursor-pointer flex items-center justify-between group">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-600">
                                                <Shield size={20} />
                                            </div>
                                            <span className="font-bold text-slate-900">Privacy Policy</span>
                                        </div>
                                        <ChevronRight size={20} className="text-slate-400 group-hover:text-slate-600" />
                                    </div>

                                    <div className="text-center pt-8">
                                        <p className="text-slate-400 font-bold text-sm">D-Drive App</p>
                                        <p className="text-slate-400 text-xs">Version 1.0.0 (Build 20231203)</p>
                                    </div>
                                </div>
                            )}

                            {/* Other tabs placeholders */}
                            {['account', 'privacy'].includes(activeTab) && (
                                <div className="flex flex-col items-center justify-center h-64 text-slate-400">
                                    <Info size={48} className="mb-4 opacity-50" />
                                    <p>This section is under development.</p>
                                </div>
                            )}

                        </div>
                    </div>
                </div>
            </div>
        </RiderLayout>
    );
}
