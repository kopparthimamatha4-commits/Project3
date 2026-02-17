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
        <section className="w-full bg-white py-10 px-6">
            <div className="mx-auto max-w-6xl">
                <div className="text-center mb-8">
                    <h2 className="text-3xl md:text-4xl font-semibold text-[#1E3A8A] mb-4 tracking-tight">
                        Why Choose D-Drive?
                    </h2>
                    <p className="text-slate-500 max-w-2xl mx-auto font-light leading-relaxed">
                        Experience the best driver-on-demand service in town
                    </p>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 justify-center">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="group flex flex-col items-center text-center p-8 rounded-xl bg-white border border-slate-200 transition-all duration-300 hover:bg-[#eff6ff] hover:border-blue-100"
                        >
                            <div className="mb-5 text-[#1E3A8A] group-hover:scale-110 transition-transform duration-300 bg-transparent">
                                {React.cloneElement(feature.icon as React.ReactElement<any>, {
                                    size: 36,
                                    strokeWidth: 1.5,
                                    className: "text-[#1E3A8A] group-hover:text-blue-700 transition-colors"
                                })}
                            </div>
                            <h3 className="text-lg font-bold text-slate-800 group-hover:text-[#1E3A8A] mb-3 transition-colors">
                                {feature.title}
                            </h3>
                            <p className="text-sm text-slate-500 group-hover:text-slate-700 leading-relaxed transition-colors">
                                {feature.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
