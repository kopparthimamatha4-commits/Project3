import React from 'react';
import { Zap, Shield, Wallet, Star } from 'lucide-react';

export const FeaturesSection: React.FC = () => {
    const features = [
        {
            icon: <Zap size={24} className="text-[#1E3A8A]" />,
            title: 'Fast',
            desc: 'Lightning-fast booking and arrival times.'
        },
        {
            icon: <Shield size={24} className="text-[#1E3A8A]" />,
            title: 'Secure',
            desc: 'Verified drivers and real-time tracking.'
        },
        {
            icon: <Wallet size={24} className="text-[#1E3A8A]" />,
            title: 'Affordable',
            desc: 'Premium service at competitive prices.'
        },
        {
            icon: <Star size={24} className="text-[#1E3A8A]" />,
            title: 'Rated',
            desc: 'Top-rated professionals you can trust.'
        }
    ];

    return (
        <section className="w-full bg-slate-50/50 py-24 px-4">
            <div className="mx-auto max-w-7xl">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-[#1E3A8A] mb-3 tracking-tight">
                        Why Choose D-Drive?
                    </h2>
                    <p className="text-slate-500 max-w-2xl mx-auto font-light leading-relaxed">
                        Experience the best driver-on-demand service in town
                    </p>
                </div>

                <div className="grid gap-6 w-full sm:grid-cols-2 lg:grid-cols-4">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="relative group rounded-2xl overflow-hidden bg-[#F0F9FF] hover:shadow-lg transition-all duration-300 border border-transparent hover:border-blue-100"
                        >
                            {/* Top Right Blob */}
                            <div className="absolute -top-6 -right-6 w-24 h-24 bg-blue-200/40 blur-2xl rounded-full transition-all duration-500 group-hover:bg-blue-300/50" />

                            <div className="relative z-10 p-6 flex flex-col items-start text-left h-full">
                                <div className="p-2.5 mb-4 rounded-xl bg-white shadow-sm border border-blue-100 flex-shrink-0 group-hover:scale-105 transition-transform duration-300">
                                    {feature.icon}
                                </div>
                                <h3 className="text-lg font-bold text-[#1E3A8A] mb-2 tracking-tight">
                                    {feature.title}
                                </h3>
                                <p className="text-xs text-slate-600 font-medium leading-relaxed">
                                    {feature.desc}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
