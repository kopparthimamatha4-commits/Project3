import React, { useState } from 'react';
import { useRouter } from 'next/router';
import { RiderLayout } from '@/components/rider/layout/RiderLayout';
import { FaArrowLeft, FaCamera, FaStar, FaSave } from 'react-icons/fa';

export default function ProfileDetails() {
    const router = useRouter();
    const [isEditing, setIsEditing] = useState(false);
    const [loading, setLoading] = useState(false);

    // Form State
    const [formData, setFormData] = useState({
        fullName: 'John Doe',
        email: 'john.doe@example.com',
        gender: 'Male',
        dob: '1990-01-01'
    });

    const handleChange = (field: string, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleSave = () => {
        setLoading(true);
        // Simulate API call
        setTimeout(() => {
            setLoading(false);
            setIsEditing(false);
            // In a real app, show toast here
        }, 1000);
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
                    <h1 className="text-sm font-bold text-slate-900 flex-1">Profile Details</h1>
                    {isEditing ? (
                        <button
                            onClick={handleSave}
                            disabled={loading}
                            className="text-xs font-bold text-blue-600 disabled:opacity-50"
                        >
                            {loading ? 'Saving...' : 'Save'}
                        </button>
                    ) : (
                        <button
                            onClick={() => setIsEditing(true)}
                            className="text-xs font-bold text-blue-600"
                        >
                            Edit
                        </button>
                    )}
                </div>

                <div className="p-4 space-y-6">
                    {/* A. Profile Header */}
                    <div className="flex flex-col items-center justify-center">
                        <div className="relative mb-3">
                            <div className="w-20 h-20 rounded-full bg-slate-200 border-4 border-white shadow-sm overflow-hidden">
                                <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="Profile" className="w-full h-full object-cover" />
                            </div>
                            {isEditing && (
                                <button className="absolute bottom-0 right-0 p-1.5 bg-blue-600 text-white rounded-full border-2 border-white shadow-sm">
                                    <FaCamera size={10} />
                                </button>
                            )}
                        </div>
                        <h2 className="text-base font-bold text-slate-900">{formData.fullName}</h2>
                        <div className="flex items-center gap-2 mt-1">
                            <span className="text-xs text-slate-500 font-medium">+91 98765 43210</span>
                            <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                            <div className="flex items-center gap-1 bg-yellow-50 px-1.5 py-0.5 rounded text-amber-700">
                                <span className="text-[10px] font-bold">4.8</span>
                                <FaStar size={8} />
                            </div>
                        </div>
                    </div>

                    {/* B. Personal Information */}
                    <div className="space-y-4">
                        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Personal Information</h3>

                        <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
                            {/* Full Name */}
                            <div className="flex flex-col p-3 border-b border-slate-50">
                                <label className="text-[10px] font-medium text-slate-400 mb-1">Full Name</label>
                                {isEditing ? (
                                    <input
                                        type="text"
                                        value={formData.fullName}
                                        onChange={(e) => handleChange('fullName', e.target.value)}
                                        className="text-sm font-semibold text-slate-900 outline-none w-full bg-transparent p-0"
                                    />
                                ) : (
                                    <div className="text-sm font-semibold text-slate-900">{formData.fullName}</div>
                                )}
                            </div>

                            {/* Email */}
                            <div className="flex flex-col p-3 border-b border-slate-50">
                                <label className="text-[10px] font-medium text-slate-400 mb-1">Email Address</label>
                                {isEditing ? (
                                    <input
                                        type="email"
                                        value={formData.email}
                                        onChange={(e) => handleChange('email', e.target.value)}
                                        className="text-sm font-semibold text-slate-900 outline-none w-full bg-transparent p-0"
                                    />
                                ) : (
                                    <div className="text-sm font-semibold text-slate-900">{formData.email}</div>
                                )}
                            </div>

                            {/* Gender (Optional) */}
                            <div className="flex flex-col p-3 border-b border-slate-50">
                                <label className="text-[10px] font-medium text-slate-400 mb-1">Gender</label>
                                {isEditing ? (
                                    <select
                                        value={formData.gender}
                                        onChange={(e) => handleChange('gender', e.target.value)}
                                        className="text-sm font-semibold text-slate-900 outline-none w-full bg-transparent p-0"
                                    >
                                        <option>Male</option>
                                        <option>Female</option>
                                        <option>Other</option>
                                    </select>
                                ) : (
                                    <div className="text-sm font-semibold text-slate-900">{formData.gender}</div>
                                )}
                            </div>

                            {/* DOB (Optional) */}
                            <div className="flex flex-col p-3">
                                <label className="text-[10px] font-medium text-slate-400 mb-1">Date of Birth</label>
                                {isEditing ? (
                                    <input
                                        type="date"
                                        value={formData.dob}
                                        onChange={(e) => handleChange('dob', e.target.value)}
                                        className="text-sm font-semibold text-slate-900 outline-none w-full bg-transparent p-0"
                                    />
                                ) : (
                                    <div className="text-sm font-semibold text-slate-900">{formData.dob}</div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* C. Account Info (Read-only) */}
                    <div className="space-y-4">
                        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Account Info</h3>
                        <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden p-3 space-y-3">
                            <div className="flex justify-between items-center">
                                <span className="text-xs text-slate-500 font-medium">User ID</span>
                                <span className="text-xs font-mono text-slate-900 bg-slate-100 px-2 py-0.5 rounded">RID-883492</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-xs text-slate-500 font-medium">Joined Since</span>
                                <span className="text-xs font-semibold text-slate-900">Dec 2023</span>
                            </div>
                        </div>
                    </div>

                    {isEditing && (
                        <button
                            onClick={handleSave}
                            disabled={loading}
                            className="w-full py-3 bg-blue-600 text-white rounded-xl font-bold text-sm shadow-lg shadow-blue-100 active:scale-95 transition-all flex items-center justify-center gap-2"
                        >
                            {loading ? (
                                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            ) : (
                                <>
                                    <FaSave size={14} /> Save Changes
                                </>
                            )}
                        </button>
                    )}
                </div>
            </div>
        </RiderLayout>
    );
}
