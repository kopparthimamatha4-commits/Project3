import React from 'react';
import { Car, CheckCircle, ArrowRight } from 'lucide-react';

export default function DriverOnboarding() {
    return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
            <div className="max-w-2xl w-full bg-white rounded-2xl shadow-xl p-12 text-center border border-slate-100">
                <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce-slow">
                    <Car className="w-10 h-10 text-emerald-600" />
                </div>

                <h1 className="text-3xl font-bold text-slate-900 mb-4">Driver Onboarding</h1>
                <p className="text-slate-600 text-lg mb-8 max-w-md mx-auto">
                    Complete your profile, upload documents, and get ready to earn with D-Drive.
                </p>

                <div className="flex flex-col gap-4 max-w-sm mx-auto mb-10 text-left">
                    <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl border border-slate-100">
                        <CheckCircle className="w-5 h-5 text-emerald-500" />
                        <span className="text-slate-700 font-medium">Vehicle Information</span>
                    </div>
                    <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl border border-slate-100 opacity-60">
                        <div className="w-5 h-5 rounded-full border-2 border-slate-300" />
                        <span className="text-slate-500">Upload License</span>
                    </div>
                    <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl border border-slate-100 opacity-60">
                        <div className="w-5 h-5 rounded-full border-2 border-slate-300" />
                        <span className="text-slate-500">Background Check</span>
                    </div>
                </div>

                <button className="px-8 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full font-semibold shadow-lg hover:shadow-emerald-500/30 transition-all flex items-center gap-2 mx-auto">
                    Continue Application <ArrowRight className="w-4 h-4" />
                </button>
            </div>
            <style jsx>{`
                @keyframes bounce-slow {
                    0%, 100% { transform: translateY(-5%); animation-timing-function: cubic-bezier(0.8,0,1,1); }
                    50% { transform: none; animation-timing-function: cubic-bezier(0,0,0.2,1); }
                }
                .animate-bounce-slow {
                    animation: bounce-slow 2s infinite;
                }
            `}</style>
        </div>
    );
}
