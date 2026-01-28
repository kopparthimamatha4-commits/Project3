import React from 'react';
import { Shield, CheckCircle2, AlertCircle, Clock, Car, Wallet } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface OnboardingCardsProps {
    data: {
        status: string;
        profileCompletion: number;
        stats: {
            trips: number;
            earnings: number;
        };
    };
    onCompleteProfile: () => void;
}

const StatusBadge = ({ status }: { status: string }) => {
    const styles = {
        Pending: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-500",
        Approved: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-500",
        Rejected: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-500"
    };
    // @ts-ignore
    const activeStyle = styles[status] || styles.Pending;

    return (
        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 ${activeStyle}`}>
            {status === 'Pending' && <Clock size={10} />}
            {status === 'Approved' && <CheckCircle2 size={10} />}
            {status === 'Rejected' && <AlertCircle size={10} />}
            {status} Verification
        </span>
    );
};

export const OnboardingCards: React.FC<OnboardingCardsProps> = ({ data, onCompleteProfile }) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 animate-in slide-in-from-bottom-4 duration-500">
            {/* Card 1: Verification Status */}
            <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm relative overflow-hidden group hover:border-emerald-200 dark:hover:border-emerald-900 transition-all cursor-default">
                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity transform group-hover:scale-110 duration-500">
                    <Shield size={64} className="text-slate-900 dark:text-white" />
                </div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Account Status</p>
                <div className="flex items-center gap-2 mb-3">
                    <StatusBadge status={data.status} />
                </div>
                <p className="text-xs text-slate-500 leading-relaxed font-medium">
                    Your documents are under review. usually takes 24-48 hours.
                </p>
            </div>

            {/* Card 2: Profile Completion */}
            <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm relative overflow-hidden flex flex-col justify-between">
                <div>
                    <div className="flex justify-between items-start mb-2">
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Profile Setup</p>
                        <span className="text-xs font-black text-emerald-500">{data.profileCompletion}%</span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full mb-4 overflow-hidden">
                        <div className="h-full bg-emerald-500 rounded-full transition-all duration-1000 ease-out" style={{ width: `${data.profileCompletion}%` }}></div>
                    </div>
                </div>
                <Button
                    variant="outline"
                    onClick={onCompleteProfile}
                    className="w-full h-9 text-xs font-bold border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl transition-colors"
                >
                    Complete Profile
                </Button>
            </div>

            {/* Card 3: Trips */}
            <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col justify-between group hover:shadow-md transition-shadow">
                <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Total Trips</p>
                    <h3 className="text-3xl font-black text-slate-900 dark:text-white group-hover:text-emerald-600 transition-colors">{data.stats.trips}</h3>
                </div>
                <div className="flex items-center gap-2 text-[10px] text-slate-400 font-bold bg-slate-50 dark:bg-slate-800/50 p-2 rounded-lg mt-3">
                    <Car size={12} />
                    <span>No active rides yet</span>
                </div>
            </div>

            {/* Card 4: Earnings */}
            <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col justify-between group hover:shadow-md transition-shadow">
                <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Total Earnings</p>
                    <h3 className="text-3xl font-black text-slate-900 dark:text-white group-hover:text-emerald-600 transition-colors">₹{data.stats.earnings}</h3>
                </div>
                <div className="flex items-center gap-2 text-[10px] text-slate-400 font-bold bg-slate-50 dark:bg-slate-800/50 p-2 rounded-lg mt-3">
                    <Wallet size={12} />
                    <span>Set up bank details</span>
                </div>
            </div>
        </div>
    );
};
