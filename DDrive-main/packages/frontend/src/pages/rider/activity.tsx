import React from 'react';
import { RiderLayout } from '@/components/rider/layout/RiderLayout';
import { FaClock, FaRupeeSign, FaRedo, FaMapMarkerAlt } from 'react-icons/fa';

export default function ActivityPage() {
    const rides = [
        { id: 1, date: 'Today, 10:23 AM', from: 'Home', to: 'Office, Hitech City', price: '145', status: 'Completed', vehicle: 'Auto', color: 'text-green-600 bg-green-50' },
        { id: 2, date: 'Yesterday, 6:45 PM', from: 'Office, Hitech City', to: 'Gym, Gachibowli', price: '85', status: 'Completed', vehicle: 'Bike', color: 'text-green-600 bg-green-50' },
        { id: 3, date: 'Mon, 12 Sep, 9:00 AM', from: 'Airport', to: 'Home', price: '450', status: 'Cancelled', vehicle: 'Car', color: 'text-red-500 bg-red-50' },
        { id: 4, date: 'Sun, 11 Sep, 8:30 PM', from: 'Inorbit Mall', to: 'Home', price: '120', status: 'Completed', vehicle: 'Auto', color: 'text-green-600 bg-green-50' },
    ];

    return (
        <RiderLayout showHeader={false}>
            <div className="min-h-screen bg-slate-50/50 pb-20 px-3 pt-4">
                <div className="flex items-center justify-between mb-4 px-1">
                    <h1 className="text-lg font-bold text-slate-900">Activity</h1>
                </div>

                {/* Tabs */}
                <div className="flex bg-slate-200/50 p-1 rounded-xl mb-4">
                    <button className="flex-1 py-1.5 text-xs font-semibold rounded-lg bg-white shadow-sm text-slate-900 transition-all">Past</button>
                    <button className="flex-1 py-1.5 text-xs font-medium rounded-lg text-slate-500 hover:bg-slate-200/50 transition-all">Upcoming</button>
                </div>

                <div className="space-y-3">
                    {rides.map((ride) => (
                        <div key={ride.id} className="bg-white rounded-xl border border-slate-100 shadow-sm p-3">
                            {/* Header: Date & Status */}
                            <div className="flex items-center justify-between mb-3">
                                <span className={`text-[9px] font-bold px-2 py-0.5 rounded ${ride.color}`}>
                                    {ride.status}
                                </span>
                                <span className="text-[10px] font-medium text-slate-400">{ride.date}</span>
                            </div>

                            {/* Route */}
                            <div className="pl-1 space-y-3 relative mb-3">
                                {/* Dotted Line */}
                                <div className="absolute left-[3.5px] top-1.5 bottom-1.5 w-0.5 border-l border-dashed border-slate-200"></div>

                                <div className="flex items-start gap-3 relative z-10">
                                    <div className="w-2 h-2 rounded-full bg-green-500 shrink-0 mt-1"></div>
                                    <div className="text-xs font-medium text-slate-800 leading-tight">{ride.from}</div>
                                </div>
                                <div className="flex items-start gap-3 relative z-10">
                                    <div className="w-2 h-2 rounded-sm bg-red-500 shrink-0 mt-1"></div>
                                    <div className="text-xs font-medium text-slate-800 leading-tight">{ride.to}</div>
                                </div>
                            </div>

                            {/* Footer: Details & Action */}
                            <div className="flex items-center justify-between pt-3 border-t border-slate-50">
                                <div className="flex items-center gap-3">
                                    <span className="text-xs font-bold text-slate-900 flex items-center gap-0.5">
                                        <FaRupeeSign size={10} /> {ride.price}
                                    </span>
                                    <span className="text-[10px] text-slate-400">• {ride.vehicle}</span>
                                </div>
                                <button className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-50 hover:bg-slate-100 text-slate-600 text-[10px] font-bold transition-colors">
                                    <FaRedo size={8} /> Rebook
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </RiderLayout>
    );
}
