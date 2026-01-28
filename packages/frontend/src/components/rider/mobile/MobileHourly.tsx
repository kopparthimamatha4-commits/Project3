import React, { useState } from 'react';
import { FaClock, FaCheckCircle, FaCar, FaChevronRight, FaArrowLeft } from 'react-icons/fa';
import { IconlyTimeCircle } from '@/components/common/IconlyIcons';

interface MobileHourlyProps {
    onBack: () => void;
    onBook: (packageId: string, vehicleType: string) => void;
}

export const MobileHourly: React.FC<MobileHourlyProps> = ({ onBack, onBook }) => {
    const [selectedPackage, setSelectedPackage] = useState('1h');
    const [selectedVehicle, setSelectedVehicle] = useState('sedan');

    const packages = [
        { id: '1h', duration: '1 hr', distance: '10 km', price: '₹299' },
        { id: '2h', duration: '2 hrs', distance: '20 km', price: '₹499' },
        { id: '4h', duration: '4 hrs', distance: '40 km', price: '₹899' },
        { id: '8h', duration: '8 hrs', distance: '80 km', price: '₹1699' },
    ];

    const vehicles = [
        { id: 'mini', name: 'Mini', desc: 'Comfy hatchbacks', image: '/rider-app-assets/mini.png' },
        { id: 'sedan', name: 'Sedan', desc: 'Spacious sedans', image: '/rider-app-assets/sedan.png' },
        { id: 'suv', name: 'SUV', desc: 'Large SUVs', image: '/rider-app-assets/suv.png' },
    ];

    return (
        <div className="flex flex-col h-[calc(100vh-64px)] bg-slate-50 font-sans">
            {/* Header */}
            <div className="bg-white p-4 sticky top-0 z-10 shadow-sm flex items-center gap-3">
                <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-slate-50 text-slate-700">
                    <FaArrowLeft size={14} />
                </button>
                <div className="flex items-center gap-2 text-slate-900">
                    <IconlyTimeCircle size={18} />
                    <h1 className="font-bold text-sm">Hourly Rentals</h1>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-6">

                {/* 1. Select Package */}
                <div>
                    <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Select Package</h2>
                    <div className="grid grid-cols-2 gap-3">
                        {packages.map(pkg => (
                            <button
                                key={pkg.id}
                                onClick={() => setSelectedPackage(pkg.id)}
                                className={`relative p-4 rounded-xl border text-left transition-all ${selectedPackage === pkg.id
                                    ? 'bg-slate-900 border-slate-900 text-white shadow-lg shadow-slate-200'
                                    : 'bg-white border-slate-200 text-slate-600'}`}
                            >
                                <div className="text-lg font-bold mb-0.5">{pkg.duration}</div>
                                <div className={`text-xs ${selectedPackage === pkg.id ? 'text-slate-300' : 'text-slate-400'}`}>{pkg.distance}</div>
                                <div className={`absolute top-4 right-4 text-sm font-bold ${selectedPackage === pkg.id ? 'text-slate-200' : 'text-slate-900'}`}>{pkg.price}</div>
                            </button>
                        ))}
                    </div>
                </div>

                {/* 2. Select Vehicle */}
                <div>
                    <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Select Vehicle</h2>
                    <div className="space-y-3">
                        {vehicles.map(v => (
                            <button
                                key={v.id}
                                onClick={() => setSelectedVehicle(v.id)}
                                className={`w-full flex items-center p-3 rounded-xl border transition-all ${selectedVehicle === v.id
                                    ? 'bg-white border-slate-900 ring-1 ring-slate-900 shadow-md'
                                    : 'bg-white border-slate-100'
                                    }`}
                            >
                                <div className="w-14 h-8 bg-slate-100 rounded-lg mr-4 flex items-center justify-center text-slate-300 relative overflow-hidden">
                                    {/* Placeholder image logic */}
                                    <FaCar size={20} />
                                </div>
                                <div className="flex-1 text-left">
                                    <div className="text-sm font-bold text-slate-900">{v.name}</div>
                                    <div className="text-[10px] text-slate-500">{v.desc}</div>
                                </div>
                                {selectedVehicle === v.id && (
                                    <FaCheckCircle className="text-slate-900" />
                                )}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Footer CTA */}
            <div className="p-4 bg-white border-t border-slate-50">
                <button
                    onClick={() => onBook(selectedPackage, selectedVehicle)}
                    className="w-full bg-slate-900 text-white py-3.5 rounded-xl font-bold text-sm shadow-lg active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                >
                    Book Hourly <FaChevronRight size={10} />
                </button>
            </div>
        </div>
    );
};
