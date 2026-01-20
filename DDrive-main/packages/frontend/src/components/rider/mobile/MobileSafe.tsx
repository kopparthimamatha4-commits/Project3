import React, { useState } from 'react';
import { FaArrowLeft, FaShieldAlt, FaUserCheck, FaMicrophone, FaPhoneAlt, FaChevronRight } from 'react-icons/fa';
import { IconlyShieldDone } from '@/components/common/IconlyIcons';

interface MobileSafeProps {
    onBack: () => void;
    onProceed: () => void;
}

export const MobileSafe: React.FC<MobileSafeProps> = ({ onBack, onProceed }) => {
    const [agreed, setAgreed] = useState(false);

    return (
        <div className="flex flex-col h-[calc(100vh-64px)] bg-slate-50 font-sans">
            {/* Header */}
            <div className="bg-white p-4 sticky top-0 z-10 shadow-sm flex items-center gap-3">
                <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-slate-50 text-slate-700">
                    <FaArrowLeft size={14} />
                </button>
                <div className="flex items-center gap-2 text-slate-900">
                    <IconlyShieldDone size={18} />
                    <h1 className="font-bold text-sm">Safe Ride Mode</h1>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto p-5 relative">
                {/* Hero Illustration Placeholder */}
                <div className="flex justify-center mb-8 mt-4">
                    <div className="w-32 h-32 bg-green-50 rounded-full flex items-center justify-center text-green-500 border-4 border-green-100 animate-pulse">
                        <FaShieldAlt size={40} />
                    </div>
                </div>

                <div className="text-center mb-10">
                    <h2 className="text-xl font-bold text-slate-900 mb-2">Enhanced Safety</h2>
                    <p className="text-xs text-slate-500 max-w-[200px] mx-auto leading-relaxed">
                        We prioritize your security with verified drivers and live monitoring.
                    </p>
                </div>

                {/* Features List */}
                <div className="space-y-4">
                    <div className="bg-white p-4 rounded-xl border border-slate-100 flex gap-4 items-start shadow-sm">
                        <div className="p-2 bg-blue-50 text-blue-600 rounded-lg"><FaUserCheck size={14} /></div>
                        <div>
                            <h3 className="text-sm font-bold text-slate-900">Verified Drivers</h3>
                            <p className="text-[10px] text-slate-500 mt-0.5">Top-rated drivers with complete background checks.</p>
                        </div>
                    </div>

                    <div className="bg-white p-4 rounded-xl border border-slate-100 flex gap-4 items-start shadow-sm">
                        <div className="p-2 bg-red-50 text-red-600 rounded-lg"><FaMicrophone size={14} /></div>
                        <div>
                            <h3 className="text-sm font-bold text-slate-900">Audio Recording</h3>
                            <p className="text-[10px] text-slate-500 mt-0.5">Ride audio is recorded for safety audits.</p>
                        </div>
                    </div>

                    <div className="bg-white p-4 rounded-xl border border-slate-100 flex gap-4 items-start shadow-sm">
                        <div className="p-2 bg-green-50 text-green-600 rounded-lg"><FaPhoneAlt size={14} /></div>
                        <div>
                            <h3 className="text-sm font-bold text-slate-900">24/7 Helpline</h3>
                            <p className="text-[10px] text-slate-500 mt-0.5">Direct line to our safety response team.</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer CTA */}
            <div className="p-4 bg-white border-t border-slate-50">
                <div className="flex items-center gap-3 mb-4 px-1">
                    <input
                        type="checkbox"
                        id="agree"
                        checked={agreed}
                        onChange={(e) => setAgreed(e.target.checked)}
                        className="w-4 h-4 rounded border-slate-300 text-slate-900 focus:ring-slate-900"
                    />
                    <label htmlFor="agree" className="text-[11px] font-medium text-slate-500">
                        I agree to share my location & audio.
                    </label>
                </div>

                <button
                    onClick={onProceed}
                    disabled={!agreed}
                    className="w-full bg-slate-900 disabled:opacity-50 disabled:shadow-none text-white py-3.5 rounded-xl font-bold text-sm shadow-lg active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                >
                    Enable & Request Ride <FaChevronRight size={10} />
                </button>
            </div>
        </div>
    );
};
