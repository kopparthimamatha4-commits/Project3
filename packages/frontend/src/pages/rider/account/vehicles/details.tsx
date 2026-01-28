import React, { useState } from 'react';
import { useRouter } from 'next/router';
import { RiderLayout } from '@/components/rider/layout/RiderLayout';
import { FaArrowLeft, FaCar, FaMotorcycle, FaTrash, FaCheckCircle, FaEdit, FaFileAlt, FaShieldAlt } from 'react-icons/fa';

export default function VehicleDetails() {
    const router = useRouter();
    const { id } = router.query;

    const [vehicle, setVehicle] = useState({
        id: 'v1',
        nickname: 'My Daily Car',
        type: 'four_wheeler',
        category: 'Hatchback',
        model: 'Maruti Suzuki Swift',
        year: '2022',
        fuel: 'Petrol',
        registration: 'TS09 EA 1234',
        status: 'active',
        isDefault: true,
        image: 'https://imgd.aeplcdn.com/370x208/n/cw/ec/54399/exterior-right-front-three-quarter-10.jpeg?q=75'
    });

    const isFourWheeler = vehicle.type === 'four_wheeler';

    const handleDelete = () => {
        if (confirm('Are you sure you want to remove this vehicle?')) {
            router.push('/rider/account/vehicles');
        }
    };

    return (
        <RiderLayout showHeader={false}>
            <div className="min-h-screen bg-slate-50 pb-24 px-4 pt-4">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                    <button onClick={() => router.back()} className="p-2 -ml-2 rounded-full hover:bg-slate-100 transition-colors text-slate-700">
                        <FaArrowLeft size={16} />
                    </button>
                    {/* Actions */}
                    <div className="flex gap-2">
                        <button className="p-2 rounded-full bg-white text-slate-400 hover:text-blue-600 border border-slate-100 shadow-sm">
                            <FaEdit size={14} />
                        </button>
                        <button onClick={handleDelete} className="p-2 rounded-full bg-white text-slate-400 hover:text-red-500 border border-slate-100 shadow-sm">
                            <FaTrash size={14} />
                        </button>
                    </div>
                </div>

                {/* A. Vehicle Summary Card */}
                <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden mb-4">
                    <div className="aspect-video bg-slate-100 relative">
                        {/* Mock Image */}
                        <img src={vehicle.image} alt="Vehicle" className="w-full h-full object-cover" />

                        {/* Status Badge */}
                        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur px-2 py-1 rounded-lg flex items-center gap-1.5 shadow-sm">
                            <FaCheckCircle size={12} className="text-green-500" />
                            <span className="text-[10px] font-bold text-slate-900 uppercase tracking-wide">Verified</span>
                        </div>
                    </div>

                    <div className="p-4">
                        <div className="flex items-start justify-between mb-2">
                            <div>
                                <h1 className="text-lg font-bold text-slate-900">{vehicle.nickname}</h1>
                                <p className="text-xs text-slate-500 font-medium">{vehicle.model} • {vehicle.fuel}</p>
                            </div>
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${isFourWheeler ? 'bg-blue-50 text-blue-600' : 'bg-orange-50 text-orange-600'}`}>
                                {isFourWheeler ? <FaCar size={18} /> : <FaMotorcycle size={18} />}
                            </div>
                        </div>

                        <div className="bg-slate-50 rounded-xl p-3 flex items-center justify-between border border-slate-100">
                            <span className="font-mono font-bold text-slate-900 text-sm tracking-wider">{vehicle.registration}</span>
                            {vehicle.isDefault && (
                                <span className="text-[9px] font-bold bg-green-100 text-green-700 px-2 py-1 rounded">Default Vehicle</span>
                            )}
                        </div>
                    </div>
                </div>

                {/* B. Documents Status */}
                <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden mb-4 px-4 py-3">
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Documents</h3>
                    <div className="space-y-3">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-green-50 text-green-600 flex items-center justify-center">
                                    <FaFileAlt size={12} />
                                </div>
                                <span className="text-xs font-bold text-slate-700">Registration Certificate (RC)</span>
                            </div>
                            <FaCheckCircle size={14} className="text-green-500" />
                        </div>
                        <div className="flex items-center justify-between opacity-50">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-slate-50 text-slate-400 flex items-center justify-center">
                                    <FaShieldAlt size={12} />
                                </div>
                                <span className="text-xs font-bold text-slate-700">Insurance</span>
                            </div>
                            <span className="text-[10px] bg-slate-100 text-slate-500 px-2 py-0.5 rounded">Optional</span>
                        </div>
                    </div>
                </div>

                {/* D. Actions */}
                {!vehicle.isDefault && (
                    <button className="w-full bg-slate-900 text-white py-3.5 rounded-xl font-bold text-sm shadow-md active:scale-95 transition-transform mb-3">
                        Set as Default
                    </button>
                )}
            </div>
        </RiderLayout>
    );
}
