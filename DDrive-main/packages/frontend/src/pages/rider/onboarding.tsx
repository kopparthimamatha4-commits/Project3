import React from 'react';
import { User, CheckCircle, ArrowRight } from 'lucide-react';

export default function RiderOnboarding() {
    return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
            <div className="max-w-2xl w-full bg-white rounded-2xl shadow-xl p-12 text-center border border-slate-100">
                <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce-slow">
                    <User className="w-10 h-10 text-blue-600" />
                </div>

                <h1 className="text-3xl font-bold text-slate-900 mb-4">Rider Onboarding</h1>
                <p className="text-slate-600 text-lg mb-8 max-w-md mx-auto">
                    Welcome to D-Drive! Let's get your profile set up so you can start booking rides instantly.
                </p>

                <div className="flex flex-col gap-4 max-w-sm mx-auto mb-10 text-left">
                    <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl border border-slate-100">
                        <CheckCircle className="w-5 h-5 text-emerald-500" />
                        <span className="text-slate-700 font-medium">Verify Phone Number</span>
                    </div>
                    <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl border border-slate-100 opacity-60">
                        <div className="w-5 h-5 rounded-full border-2 border-slate-300" />
                        <span className="text-slate-500">Add Payment Method</span>
                    </div>
                    <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl border border-slate-100 opacity-60">
                        <div className="w-5 h-5 rounded-full border-2 border-slate-300" />
                        <span className="text-slate-500">Set Home Location</span>
                    </div>
                </div>

                <button className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-semibold shadow-lg hover:shadow-blue-500/30 transition-all flex items-center gap-2 mx-auto">
                    Start Setup <ArrowRight className="w-4 h-4" />
                </button>
            </div>
        </div>
    );
}
