import React, { useState } from 'react';
import { RiderLayout } from '@/components/rider/layout/RiderLayout';
import { FaCar, FaMapMarkedAlt, FaClock, FaCalendarAlt, FaHistory, FaHeart, FaChevronRight, FaWineGlassAlt, FaUserMd, FaChild, FaHandsHelping, FaExclamationCircle } from 'react-icons/fa';

interface PricingModalProps {
    service: any;
    onClose: () => void;
}

const PricingModal = ({ service, onClose }: PricingModalProps) => {
    if (!service) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/20 backdrop-blur-[2px] p-4">
            <div className="absolute inset-0 z-0" onClick={onClose}></div>
            <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-6 relative z-10 border border-slate-100">
                <div className="flex items-center gap-4 mb-5">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white shadow-sm ${service.color.replace('bg-', 'bg-opacity-100 bg-').split(' ')[0]}`}>
                        {service.icon}
                    </div>
                    <div>
                        <h3 className="text-lg font-bold text-slate-900">{service.name}</h3>
                        <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">{service.sub}</p>
                    </div>
                </div>

                <div className="bg-slate-50 rounded-xl p-5 mb-5 border border-slate-100">
                    <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-3">Pricing Structure</h4>
                    <div className="space-y-3">
                        {service.pricing.map((item: any, idx: number) => (
                            <div key={idx} className="flex justify-between text-sm">
                                <span className="text-slate-600 font-bold">{item.label}</span>
                                <span className="text-slate-900 font-bold">{item.value}</span>
                            </div>
                        ))}
                    </div>
                    <div className="mt-4 pt-4 border-t border-slate-200 text-xs font-medium text-slate-500 leading-relaxed">
                        {service.helper}
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                    <button onClick={onClose} className="py-3.5 rounded-xl bg-slate-50 text-slate-700 font-bold text-sm hover:bg-slate-100 transition-colors border border-slate-200">
                        Cancel
                    </button>
                    <button className="py-3.5 rounded-xl bg-slate-900 text-white font-bold text-sm hover:bg-slate-800 transition-all shadow-lg hover:shadow-slate-900/20 active:scale-[0.98]">
                        {service.cta}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default function ServicesPage() {
    const [selectedService, setSelectedService] = useState<any>(null);

    // 2. PRIMARY SERVICES
    const primaryServices = [
        {
            id: 'daily',
            name: 'Daily Driver',
            icon: <FaCar size={16} />,
            sub: 'For everyday city travel in your car',
            color: 'bg-blue-50 text-blue-600',
            pricing: [
                { label: 'Base Fee', value: '₹250' },
                { label: 'Per Minute', value: '₹2.5' },
                { label: 'Minimum', value: '1 Hour' },
            ],
            helper: 'Best for work, errands, and routine travel. You drive your own car, we provide the professional driver.',
            cta: 'Continue'
        },
        {
            id: 'safe',
            name: 'Safe Drive',
            icon: <FaWineGlassAlt size={16} />,
            sub: 'Reach home safely (Night / Alcohol)',
            color: 'bg-purple-50 text-purple-600',
            pricing: [
                { label: 'Base Fare', value: '₹400' },
                { label: 'After 11 PM', value: '1.2x Surge' },
            ],
            helper: 'Ideal after late nights or parties. We ensure you and your car get home safely.',
            cta: 'Book Now'
        },
        {
            id: 'outstation',
            name: 'Outstation Driver',
            icon: <FaMapMarkedAlt size={16} />,
            sub: 'Professional drivers for long trips',
            color: 'bg-green-50 text-green-600',
            pricing: [
                { label: 'Per Day', value: '₹1200' },
                { label: 'Food/Stay', value: 'Extra' },
            ],
            helper: 'Highway-experienced drivers for your weekend getaways or business trips.',
            cta: 'Plan Trip'
        },
        {
            id: 'hourly',
            name: 'Hourly Driver',
            icon: <FaClock size={16} />,
            sub: 'Hire a driver by the hour',
            color: 'bg-orange-50 text-orange-600',
            pricing: [
                { label: '2 Hours', value: '₹399' },
                { label: '4 Hours', value: '₹699' },
                { label: 'Extra Hour', value: '₹150' },
            ],
            helper: 'Perfect for multiple stops, shopping trips, or attending meetings.',
            cta: 'Select Hours'
        },
    ];

    // 3. SITUATIONAL SERVICES
    const situationalServices = [
        {
            id: 'emergency',
            name: 'Emergency Driver',
            icon: <FaExclamationCircle size={14} />,
            sub: 'Immediate assistance',
            color: 'bg-red-50 text-red-600',
            pricing: [{ label: 'Priority Fee', value: '₹100' }],
            helper: 'Fast matching and priority support for urgent situations.',
            cta: 'Request Now'
        },
        {
            id: 'senior',
            name: 'Senior Support',
            icon: <FaUserMd size={14} />,
            sub: 'Trained for elderly',
            color: 'bg-teal-50 text-teal-600',
            pricing: [{ label: 'Rate', value: 'Standard' }],
            helper: 'Careful, patient, and supportive drivers for senior citizens.',
            cta: 'Book Driver'
        },
        {
            id: 'family',
            name: 'Family Driver',
            icon: <FaChild size={14} />,
            sub: 'Comfort for families',
            color: 'bg-indigo-50 text-indigo-600',
            pricing: [{ label: 'Rate', value: 'Standard' }],
            helper: 'Safe driving focused on comfort for kids and families.',
            cta: 'Continue'
        },
        {
            id: 'assisted',
            name: 'Assisted Drive',
            icon: <FaHandsHelping size={14} />,
            sub: 'For new car owners',
            color: 'bg-yellow-50 text-amber-600',
            pricing: [{ label: 'Per Hour', value: '₹300' }],
            helper: 'Build confidence on the road with an experienced co-driver.',
            cta: 'Get Support'
        },
    ];

    return (
        <RiderLayout>
            <div className="min-h-screen bg-slate-50/50 pb-24 px-3 pt-4">
                {/* 1. App Bar */}
                <div className="mb-6 px-1">
                    <h1 className="text-lg font-bold text-slate-900">Services</h1>
                    <p className="text-[11px] text-slate-500 font-medium">Book a professional driver for your car</p>
                </div>

                {/* 2. PRIMARY SERVICES SECTION */}
                <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden mb-6">
                    {primaryServices.map((service, index) => (
                        <button
                            key={service.id}
                            onClick={() => setSelectedService(service)}
                            className="w-full flex items-center gap-3 p-4 hover:bg-slate-50 transition-colors group border-b border-slate-50 last:border-0 text-left active:bg-slate-50 outline-none"
                        >
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-transform group-hover:scale-105 ${service.color}`}>
                                {service.icon}
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="text-xs font-bold text-slate-900 mb-0.5">{service.name}</div>
                                <div className="text-[10px] text-slate-500 font-medium truncate">{service.sub}</div>
                            </div>
                            <div className="w-6 h-6 rounded-full bg-slate-50 flex items-center justify-center">
                                <FaChevronRight size={10} className="text-slate-300" />
                            </div>
                        </button>
                    ))}
                </div>

                {/* 3. SITUATIONAL SERVICES SECTION */}
                <div className="mb-6">
                    <h2 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2 px-1">Special Use Cases</h2>
                    <div className="grid grid-cols-2 gap-2">
                        {situationalServices.map((service) => (
                            <button
                                key={service.id}
                                onClick={() => setSelectedService(service)}
                                className="bg-white p-3 rounded-xl border border-slate-100 shadow-sm hover:bg-slate-50 transition-colors text-left active:scale-[0.98] outline-none h-full flex flex-col justify-between group"
                            >
                                <div className="mb-2">
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center mb-2 ${service.color}`}>
                                        {service.icon}
                                    </div>
                                    <div className="text-xs font-bold text-slate-900 leading-tight">{service.name}</div>
                                </div>
                                <div className="text-[9px] text-slate-400 font-medium leading-tight">{service.sub}</div>
                            </button>
                        ))}
                    </div>
                </div>

                {/* 4. QUICK ACTIONS */}
                <div className="grid grid-cols-3 gap-2">
                    <button className="bg-white py-3 px-2 rounded-xl border border-slate-100 shadow-sm flex flex-col items-center gap-1.5 active:scale-95 transition-transform hover:bg-slate-50">
                        <FaCalendarAlt size={14} className="text-blue-600" />
                        <span className="text-[9px] font-bold text-slate-700 text-center">Schedule</span>
                    </button>
                    <button className="bg-white py-3 px-2 rounded-xl border border-slate-100 shadow-sm flex flex-col items-center gap-1.5 active:scale-95 transition-transform hover:bg-slate-50">
                        <FaHistory size={14} className="text-slate-600" />
                        <span className="text-[9px] font-bold text-slate-700 text-center">Rebook</span>
                    </button>
                    <button className="bg-white py-3 px-2 rounded-xl border border-slate-100 shadow-sm flex flex-col items-center gap-1.5 active:scale-95 transition-transform hover:bg-slate-50">
                        <FaHeart size={14} className="text-red-500" />
                        <span className="text-[9px] font-bold text-slate-700 text-center">Saved</span>
                    </button>
                </div>
            </div>

            {/* Pricing / Details Modal */}
            {selectedService && (
                <PricingModal service={selectedService} onClose={() => setSelectedService(null)} />
            )}
        </RiderLayout>
    );
}
