import React, { useState } from 'react';
import { RiderLayout } from '@/components/rider/layout/RiderLayout';
import { Shield, Phone, Users, MapPin, AlertTriangle, Plus, Trash2, Check, X } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface EmergencyContact {
    id: string;
    name: string;
    phone: string;
    relationship: string;
}

export default function RiderSafety() {
    const [emergencyContacts, setEmergencyContacts] = useState<EmergencyContact[]>([
        { id: '1', name: 'Mom', phone: '+91 98765 11111', relationship: 'Mother' },
        { id: '2', name: 'Dad', phone: '+91 98765 22222', relationship: 'Father' }
    ]);

    const [isAdding, setIsAdding] = useState(false);
    const [newContact, setNewContact] = useState({ name: '', phone: '', relationship: '' });
    const [sosEnabled, setSosEnabled] = useState(true);
    const [autoShareEnabled, setAutoShareEnabled] = useState(false);

    const handleAddContact = () => {
        if (newContact.name && newContact.phone) {
            setEmergencyContacts([
                ...emergencyContacts,
                { id: Date.now().toString(), ...newContact }
            ]);
            setNewContact({ name: '', phone: '', relationship: '' });
            setIsAdding(false);
        }
    };

    const handleDeleteContact = (id: string) => {
        setEmergencyContacts(emergencyContacts.filter(c => c.id !== id));
    };

    const safetyFeatures = [
        {
            icon: Shield,
            title: 'SOS Button',
            description: 'Quick access to emergency services during your ride',
            enabled: sosEnabled,
            toggle: () => setSosEnabled(!sosEnabled),
            color: 'text-red-600 bg-red-50'
        },
        {
            icon: Users,
            title: 'Auto Share Ride',
            description: 'Automatically share trip details with emergency contacts',
            enabled: autoShareEnabled,
            toggle: () => setAutoShareEnabled(!autoShareEnabled),
            color: 'text-blue-600 bg-blue-50'
        }
    ];

    return (
        <RiderLayout>
            <div className="min-h-full p-4 lg:p-8 bg-slate-50">
                <div className="max-w-4xl mx-auto space-y-8">

                    {/* Header */}
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900">Safety & Emergency</h1>
                        <p className="text-slate-500">Manage your safety settings and emergency contacts</p>
                    </div>

                    {/* Safety Features */}
                    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                        <div className="p-6 border-b border-slate-100">
                            <h2 className="text-lg font-bold text-slate-900">Safety Features</h2>
                        </div>
                        <div className="p-6 space-y-4">
                            {safetyFeatures.map((feature, index) => (
                                <div key={index} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100">
                                    <div className="flex items-center gap-4">
                                        <div className={`w-12 h-12 rounded-full flex items-center justify-center ${feature.color}`}>
                                            <feature.icon size={24} />
                                        </div>
                                        <div>
                                            <p className="font-bold text-slate-900">{feature.title}</p>
                                            <p className="text-sm text-slate-500">{feature.description}</p>
                                        </div>
                                    </div>
                                    <button
                                        onClick={feature.toggle}
                                        className={`w-12 h-7 rounded-full transition-colors relative ${feature.enabled ? 'bg-[#1A3A86]' : 'bg-slate-200'}`}
                                    >
                                        <div className={`w-5 h-5 bg-white rounded-full absolute top-1 shadow-sm transition-all ${feature.enabled ? 'left-6' : 'left-1'}`}></div>
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Emergency Contacts */}
                    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                        <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                            <div>
                                <h2 className="text-lg font-bold text-slate-900">Emergency Contacts</h2>
                                <p className="text-sm text-slate-500">Add up to 5 trusted contacts</p>
                            </div>
                            {!isAdding && emergencyContacts.length < 5 && (
                                <Button
                                    onClick={() => setIsAdding(true)}
                                    className="bg-[#1A3A86] hover:bg-[#152e6b] text-white"
                                >
                                    <Plus size={18} className="mr-2" /> Add Contact
                                </Button>
                            )}
                        </div>

                        <div className="p-6 space-y-4">
                            {emergencyContacts.map((contact) => (
                                <div key={contact.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100 group hover:border-blue-200 transition-all">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-[#1A3A86] font-bold text-lg">
                                            {contact.name.charAt(0)}
                                        </div>
                                        <div>
                                            <p className="font-bold text-slate-900">{contact.name}</p>
                                            <p className="text-sm text-slate-500">{contact.phone}</p>
                                            <p className="text-xs text-slate-400">{contact.relationship}</p>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => handleDeleteContact(contact.id)}
                                        className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            ))}

                            {isAdding && (
                                <div className="p-4 bg-blue-50 rounded-xl border border-blue-200 space-y-4 animate-in fade-in slide-in-from-top-2">
                                    <h3 className="font-bold text-slate-900">Add Emergency Contact</h3>
                                    <div className="space-y-3">
                                        <input
                                            type="text"
                                            placeholder="Name"
                                            className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#1A3A86]/20"
                                            value={newContact.name}
                                            onChange={e => setNewContact({ ...newContact, name: e.target.value })}
                                        />
                                        <input
                                            type="tel"
                                            placeholder="Phone Number"
                                            className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#1A3A86]/20"
                                            value={newContact.phone}
                                            onChange={e => setNewContact({ ...newContact, phone: e.target.value })}
                                        />
                                        <input
                                            type="text"
                                            placeholder="Relationship (e.g., Mother, Friend)"
                                            className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#1A3A86]/20"
                                            value={newContact.relationship}
                                            onChange={e => setNewContact({ ...newContact, relationship: e.target.value })}
                                        />
                                    </div>
                                    <div className="flex gap-3">
                                        <Button onClick={handleAddContact} className="bg-[#1A3A86] hover:bg-[#152e6b] text-white">
                                            <Check size={18} className="mr-2" /> Save Contact
                                        </Button>
                                        <Button variant="ghost" onClick={() => setIsAdding(false)}>
                                            <X size={18} className="mr-2" /> Cancel
                                        </Button>
                                    </div>
                                </div>
                            )}

                            {emergencyContacts.length === 0 && !isAdding && (
                                <div className="text-center py-12 text-slate-400">
                                    <Users size={48} className="mx-auto mb-4 opacity-50" />
                                    <p>No emergency contacts added yet</p>
                                    <p className="text-sm">Add trusted contacts for quick access during emergencies</p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Safety Tips */}
                    <div className="bg-gradient-to-r from-blue-50 to-teal-50 rounded-xl border border-blue-100 p-6">
                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-[#1A3A86] shrink-0">
                                <AlertTriangle size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold text-slate-900 mb-2">Safety Tips</h3>
                                <ul className="space-y-2 text-sm text-slate-600">
                                    <li className="flex items-start gap-2">
                                        <Check size={16} className="text-[#20B59A] mt-0.5 shrink-0" />
                                        <span>Always verify the driver's name, photo, and vehicle details before getting in</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <Check size={16} className="text-[#20B59A] mt-0.5 shrink-0" />
                                        <span>Share your trip details with family or friends for night rides</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <Check size={16} className="text-[#20B59A] mt-0.5 shrink-0" />
                                        <span>Use the SOS button if you feel unsafe during your ride</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <Check size={16} className="text-[#20B59A] mt-0.5 shrink-0" />
                                        <span>Keep emergency contacts updated and easily accessible</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Emergency Numbers */}
                    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                        <div className="p-6 border-b border-slate-100">
                            <h2 className="text-lg font-bold text-slate-900">Emergency Numbers</h2>
                        </div>
                        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                            <a href="tel:100" className="flex items-center justify-between p-4 bg-red-50 rounded-xl border border-red-100 hover:bg-red-100 transition-colors group">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-red-100 group-hover:bg-red-200 flex items-center justify-center text-red-600">
                                        <Phone size={20} />
                                    </div>
                                    <div>
                                        <p className="font-bold text-slate-900">Police</p>
                                        <p className="text-sm text-slate-500">100</p>
                                    </div>
                                </div>
                            </a>
                            <a href="tel:108" className="flex items-center justify-between p-4 bg-blue-50 rounded-xl border border-blue-100 hover:bg-blue-100 transition-colors group">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-blue-100 group-hover:bg-blue-200 flex items-center justify-center text-blue-600">
                                        <Phone size={20} />
                                    </div>
                                    <div>
                                        <p className="font-bold text-slate-900">Ambulance</p>
                                        <p className="text-sm text-slate-500">108</p>
                                    </div>
                                </div>
                            </a>
                        </div>
                    </div>

                </div>
            </div>
        </RiderLayout>
    );
}
