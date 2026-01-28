import React, { useState } from 'react';
import { FaArrowLeft, FaCalendarAlt, FaMapMarkerAlt, FaCar, FaChevronRight, FaExchangeAlt } from 'react-icons/fa';
import { IconlyEarth } from '@/components/common/IconlyIcons';

interface MobileOutstationProps {
    onBack: () => void;
    onBook: (details: any) => void;
}

export const MobileOutstation: React.FC<MobileOutstationProps> = ({ onBack, onBook }) => {
    const [tripType, setTripType] = useState<'oneway' | 'round'>('oneway');
    const [destCity, setDestCity] = useState('');
    const [date, setDate] = useState('');

    return (
        <div className="flex flex-col h-[calc(100vh-64px)] bg-slate-50 font-sans">
            {/* Header */}
            <div className="bg-white p-4 sticky top-0 z-10 shadow-sm flex items-center gap-3">
                <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-slate-50 text-slate-700">
                    <FaArrowLeft size={14} />
                </button>
                <div className="flex items-center gap-2 text-slate-900">
                    <IconlyEarth size={18} />
                    <h1 className="font-bold text-sm">Outstation</h1>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-8">

                {/* 1. Trip Type Toggle */}
                <div className="bg-slate-100 p-1 rounded-xl flex">
                    <button
                        onClick={() => setTripType('oneway')}
                        className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${tripType === 'oneway' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                    >
                        One Way
                    </button>
                    <button
                        onClick={() => setTripType('round')}
                        className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${tripType === 'round' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                    >
                        Round Trip
                    </button>
                </div>

                {/* 2. Destination Input */}
                <div className="space-y-4">
                    <div className="relative">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 block">City</label>
                        <div className="flex items-center bg-white border border-slate-200 rounded-xl px-4 py-3 gap-3">
                            <FaMapMarkerAlt className="text-red-500" size={14} />
                            <input
                                value={destCity}
                                onChange={(e) => setDestCity(e.target.value)}
                                placeholder="Enter destination city"
                                className="flex-1 text-sm font-bold text-slate-900 outline-none placeholder:text-slate-300 font-sans"
                            />
                        </div>
                    </div>

                    <div className="relative">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 block">Depart Date</label>
                        <div className="flex items-center bg-white border border-slate-200 rounded-xl px-4 py-3 gap-3">
                            <FaCalendarAlt className="text-blue-500" size={14} />
                            <input
                                type="date"
                                value={date}
                                onChange={(e) => setDate(e.target.value)}
                                className="flex-1 text-sm font-bold text-slate-900 outline-none bg-transparent font-sans"
                            />
                        </div>
                    </div>
                </div>

                {/* Info Card */}
                <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex gap-3">
                    <div className="bg-blue-100 p-2 rounded-full h-fit text-blue-600"><FaCar size={12} /></div>
                    <div>
                        <h4 className="font-bold text-xs text-blue-900">Intercity Travel</h4>
                        <p className="text-[10px] text-blue-700 mt-0.5 leading-relaxed">
                            Pay only for one-way distance. Tolls & taxes extra.
                        </p>
                    </div>
                </div>
            </div>

            {/* Footer CTA */}
            <div className="p-4 bg-white border-t border-slate-50">
                <button
                    onClick={() => onBook({ tripType, destCity, date })}
                    disabled={!destCity || !date}
                    className="w-full bg-slate-900 disabled:opacity-50 disabled:shadow-none text-white py-3.5 rounded-xl font-bold text-sm shadow-lg active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                >
                    Find Cars <FaChevronRight size={10} />
                </button>
            </div>
        </div>
    );
};
