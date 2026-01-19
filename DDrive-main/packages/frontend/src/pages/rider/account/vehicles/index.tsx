import React, { useState } from 'react';
import { useRouter } from 'next/router';
import { RiderLayout } from '@/components/rider/layout/RiderLayout';
import { FaArrowLeft, FaCar, FaMotorcycle, FaPlus, FaChevronRight, FaCheckCircle, FaExclamationCircle } from 'react-icons/fa';

interface Vehicle {
    id: string;
    nickname: string;
    type: 'two_wheeler' | 'four_wheeler';
    category: string;
    registration: string;
    status: 'active' | 'pending' | 'inactive';
    isDefault: boolean;
}

export default function MyVehicles() {
    const router = useRouter();

    // Mock Data
    const [vehicles] = useState<Vehicle[]>([
        {
            id: 'v1',
            nickname: 'My Daily Car',
            type: 'four_wheeler',
            category: 'Hatchback',
            registration: 'TS09 •••• 1234',
            status: 'active',
            isDefault: true,
        },
        {
            id: 'v2',
            nickname: 'Office Bike',
            type: 'two_wheeler',
            category: 'Bike',
            registration: 'AP28 •••• 9876',
            status: 'pending',
            isDefault: false,
        },
    ]);

    return (
        <RiderLayout showHeader={false}>
            <div className="min-h-screen bg-slate-50 pb-24 px-4 pt-4">
                {/* 1. Entry Point Header */}
                <div className="flex items-center gap-3 mb-6">
                    <button
                        onClick={() => router.back()}
                        className="p-2 -ml-2 rounded-full hover:bg-slate-100 transition-colors text-slate-700"
                    >
                        <FaArrowLeft size={16} />
                    </button>
                    <div>
                        <h1 className="text-lg font-bold text-slate-900 leading-tight">My Vehicles</h1>
                        <p className="text-[11px] text-slate-500 font-medium">Manage your vehicles</p>
                    </div>
                </div>

                {/* 2. My Vehicles - Main Page (List View) */}
                <div className="space-y-3 mb-20">
                    {vehicles.map((vehicle) => (
                        <button
                            key={vehicle.id}
                            onClick={() => router.push(`/rider/account/vehicles/details?id=${vehicle.id}`)}
                            className="w-full bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex items-center gap-4 active:scale-[0.98] transition-all text-left outline-none group"
                        >
                            {/* Icon */}
                            <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${vehicle.type === 'four_wheeler' ? 'bg-blue-50 text-blue-600' : 'bg-orange-50 text-orange-600'}`}>
                                {vehicle.type === 'four_wheeler' ? <FaCar size={20} /> : <FaMotorcycle size={20} />}
                            </div>

                            {/* Details */}
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-0.5">
                                    <h3 className="text-sm font-bold text-slate-900 truncate">{vehicle.nickname}</h3>
                                    {vehicle.isDefault && (
                                        <span className="bg-green-100 text-green-700 text-[9px] font-bold px-1.5 py-0.5 rounded">Default</span>
                                    )}
                                </div>
                                <p className="text-[11px] text-slate-500 font-medium truncate">
                                    {vehicle.category} • <span className="font-mono text-slate-600">{vehicle.registration}</span>
                                </p>
                            </div>

                            {/* Status & Arrow */}
                            <div className="flex flex-col items-end gap-2 shrink-0">
                                {vehicle.status === 'active' ? (
                                    <FaCheckCircle size={14} className="text-green-500" />
                                ) : vehicle.status === 'pending' ? (
                                    <FaExclamationCircle size={14} className="text-amber-500" />
                                ) : (
                                    <span className="w-2 h-2 rounded-full bg-slate-300"></span>
                                )}
                                <FaChevronRight size={12} className="text-slate-300 group-hover:text-slate-400 transition-colors" />
                            </div>
                        </button>
                    ))}

                    {vehicles.length === 0 && (
                        <div className="text-center py-10">
                            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-3 text-slate-300">
                                <FaCar size={24} />
                            </div>
                            <p className="text-xs text-slate-400 font-medium">No vehicles added yet.</p>
                        </div>
                    )}
                </div>

                {/* B. Primary Action - Add New */}
                <div className="fixed bottom-6 left-4 right-4 max-w-md mx-auto z-20">
                    <button
                        onClick={() => router.push('/rider/account/vehicles/add')}
                        className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold text-sm shadow-lg shadow-slate-300/50 flex items-center justify-center gap-2 active:scale-95 transition-transform"
                    >
                        <FaPlus size={12} /> Add New Vehicle
                    </button>
                </div>
            </div>
        </RiderLayout>
    );
}
