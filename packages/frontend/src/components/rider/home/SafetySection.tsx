import React from 'react';
import { Shield, AlertCircle, Share2, Phone } from 'lucide-react';
import { useRouter } from 'next/router';

const SAFETY_TOOLS = [
    { id: 1, title: 'Emergency SOS', description: 'Quick access to emergency services', icon: AlertCircle, color: 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-900/40' },
    { id: 2, title: 'Share Trip', description: 'Share your ride with friends', icon: Share2, color: 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-900/40' },
    { id: 3, title: 'Safety Helpline', description: '24/7 support hotline', icon: Phone, color: 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-900/40' },
    { id: 4, title: 'Ride Check', description: 'Verify driver details', icon: Shield, color: 'bg-purple-50 dark:bg-purple-900/20 border-purple-200 dark:border-purple-900/40' }
];

export const SafetySection: React.FC = () => {
    const router = useRouter();

    return (
        <div>
            <div className="flex items-center gap-2 mb-4 px-1">
                <Shield size={24} className="text-[#1A3A86] dark:text-blue-400" />
                <h2 className="text-xl font-black text-slate-900 dark:text-white">Safety Toolkit</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {SAFETY_TOOLS.map((tool) => {
                    const Icon = tool.icon;
                    return (
                        <button
                            key={tool.id}
                            onClick={() => router.push('/rider/safety')}
                            className={`bg-white dark:bg-slate-950 border-2 ${tool.color} rounded-2xl p-5 hover:shadow-lg transition-all text-left group hover:scale-[1.02] duration-300`}
                        >
                            <div className="w-10 h-10 rounded-full bg-white dark:bg-slate-900 flex items-center justify-center mb-3 shadow-sm group-hover:scale-110 transition-transform">
                                <Icon size={20} className="text-slate-900 dark:text-white" />
                            </div>
                            <p className="text-sm font-bold text-slate-900 dark:text-white mb-1 group-hover:translate-x-1 transition-transform">{tool.title}</p>
                            <p className="text-[10px] text-slate-600 dark:text-slate-400 font-medium leading-tight">{tool.description}</p>
                        </button>
                    );
                })}
            </div>
        </div>
    );
};
