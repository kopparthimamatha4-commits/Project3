import React, { useState } from 'react';
import { useRouter } from 'next/router';
import { RiderLayout } from '@/components/rider/layout/RiderLayout';
import { FaArrowLeft, FaShieldAlt, FaPhoneAlt, FaShareAlt, FaUserPlus, FaTrash, FaExclamationTriangle } from 'react-icons/fa';

export default function Safety() {
    const router = useRouter();
    const [contacts, setContacts] = useState([
        { id: 1, name: 'Mom', phone: '+91 98765 00001' },
        { id: 2, name: 'Rahul (Brother)', phone: '+91 98765 00002' },
    ]);
    const [showAddContact, setShowAddContact] = useState(false);
    const [newContact, setNewContact] = useState({ name: '', phone: '' });

    const handleDelete = (id: number) => {
        if (confirm('Remove this emergency contact?')) {
            setContacts(prev => prev.filter(c => c.id !== id));
        }
    };

    const handleAdd = () => {
        if (!newContact.name || !newContact.phone) return;
        setContacts([...contacts, { id: Date.now(), ...newContact }]);
        setNewContact({ name: '', phone: '' });
        setShowAddContact(false);
    };

    return (
        <RiderLayout showHeader={false}>
            <div className="min-h-screen bg-slate-50 pb-20">
                {/* Header */}
                <div className="bg-white px-4 py-3 flex items-center gap-3 border-b border-slate-100 sticky top-0 z-10">
                    <button
                        onClick={() => router.back()}
                        className="p-2 -ml-2 rounded-full hover:bg-slate-50 transition-colors text-slate-700"
                    >
                        <FaArrowLeft size={16} />
                    </button>
                    <h1 className="text-sm font-bold text-slate-900">Safety Center</h1>
                </div>

                <div className="p-4 space-y-6">
                    {/* Hero Safety Status */}
                    <div className="bg-green-50 rounded-xl p-4 flex items-center gap-3 border border-green-100">
                        <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-green-600 shadow-sm">
                            <FaShieldAlt size={18} />
                        </div>
                        <div>
                            <h2 className="text-sm font-bold text-green-800">Safety Features Active</h2>
                            <p className="text-[10px] text-green-700">Your rides are monitored for verified safety.</p>
                        </div>
                    </div>

                    {/* A. Emergency Contacts */}
                    <div>
                        <div className="flex items-center justify-between mb-3">
                            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Emergency Contacts</h3>
                            <button
                                onClick={() => setShowAddContact(true)}
                                className="text-[10px] font-bold text-blue-600 flex items-center gap-1"
                            >
                                <FaUserPlus /> Add New
                            </button>
                        </div>

                        <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
                            {contacts.length === 0 && (
                                <div className="p-4 text-center text-xs text-slate-400">No contacts added.</div>
                            )}
                            {contacts.map((contact) => (
                                <div key={contact.id} className="p-3 border-b border-slate-50 last:border-0 flex items-center justify-between">
                                    <div>
                                        <div className="text-sm font-bold text-slate-900">{contact.name}</div>
                                        <div className="text-[10px] text-slate-500 font-medium">{contact.phone}</div>
                                    </div>
                                    <button
                                        onClick={() => handleDelete(contact.id)}
                                        className="p-2 text-slate-300 hover:text-red-500 transition-colors"
                                    >
                                        <FaTrash size={12} />
                                    </button>
                                </div>
                            ))}
                        </div>
                        <p className="text-[10px] text-slate-400 mt-2 px-1">
                            Added contacts will receive ride details via SMS when you use the SOS features.
                        </p>
                    </div>

                    {/* B. Safety Tools */}
                    <div>
                        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Safety Tools</h3>

                        <div className="space-y-2">
                            <button className="w-full bg-white p-3 rounded-xl border border-slate-100 shadow-sm flex items-center gap-3 active:scale-98 transition-transform">
                                <div className="w-8 h-8 rounded-full bg-red-50 text-red-500 flex items-center justify-center">
                                    <FaPhoneAlt size={12} />
                                </div>
                                <div className="text-left flex-1">
                                    <div className="text-sm font-bold text-slate-900">Emergency Call</div>
                                    <div className="text-[10px] text-slate-500">Call police or ambulance immediately</div>
                                </div>
                            </button>
                            <button className="w-full bg-white p-3 rounded-xl border border-slate-100 shadow-sm flex items-center gap-3 active:scale-98 transition-transform">
                                <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-500 flex items-center justify-center">
                                    <FaShareAlt size={12} />
                                </div>
                                <div className="text-left flex-1">
                                    <div className="text-sm font-bold text-slate-900">Share Trip Status</div>
                                    <div className="text-[10px] text-slate-500">Share live location with trusted contacts</div>
                                </div>
                            </button>
                            <button className="w-full bg-white p-3 rounded-xl border border-slate-100 shadow-sm flex items-center gap-3 active:scale-98 transition-transform">
                                <div className="w-8 h-8 rounded-full bg-yellow-50 text-amber-500 flex items-center justify-center">
                                    <FaExclamationTriangle size={12} />
                                </div>
                                <div className="text-left flex-1">
                                    <div className="text-sm font-bold text-slate-900">Safety Guidelines</div>
                                    <div className="text-[10px] text-slate-500">Read our community safety standards</div>
                                </div>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Add Contact Modal Sheet */}
                {showAddContact && (
                    <div className="fixed inset-0 bg-black/50 z-50 flex items-end">
                        <div className="bg-white w-full rounded-t-3xl p-5 animate-in slide-in-from-bottom duration-300">
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="text-sm font-bold text-slate-900">Add Trusted Contact</h3>
                                <button onClick={() => setShowAddContact(false)} className="text-xs text-slate-500 font-bold">Cancel</button>
                            </div>

                            <div className="space-y-3 mb-4">
                                <div>
                                    <label className="text-[10px] font-bold text-slate-400 block mb-1">Name</label>
                                    <input
                                        type="text"
                                        value={newContact.name}
                                        onChange={e => setNewContact({ ...newContact, name: e.target.value })}
                                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-bold outline-none focus:border-slate-400"
                                        placeholder="e.g. Mom"
                                    />
                                </div>
                                <div>
                                    <label className="text-[10px] font-bold text-slate-400 block mb-1">Phone Number</label>
                                    <input
                                        type="tel"
                                        value={newContact.phone}
                                        onChange={e => setNewContact({ ...newContact, phone: e.target.value })}
                                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-bold outline-none focus:border-slate-400"
                                        placeholder="+91 00000 00000"
                                    />
                                </div>
                            </div>

                            <button
                                onClick={handleAdd}
                                className="w-full bg-slate-900 text-white py-3 rounded-xl font-bold text-sm shadow-md"
                            >
                                Save Contact
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </RiderLayout>
    );
}
