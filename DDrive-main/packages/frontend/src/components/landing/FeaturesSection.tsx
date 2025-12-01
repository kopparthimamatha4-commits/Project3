import React from 'react';
import { RoleCard } from './RoleCard';
import { Zap, ShieldCheck, Wallet, ThumbsUp } from 'lucide-react';

export const FeaturesSection: React.FC = () => {
    const features = [
        {
            icon: <Zap className="w-10 h-10 text-blue-600" />,
            title: 'Fast',
            desc: 'Quick booking and pickup'
        },
        {
            icon: <ShieldCheck className="w-10 h-10 text-blue-600" />,
            title: 'Secure',
            desc: 'Safe and reliable rides'
        },
        {
            icon: <Wallet className="w-10 h-10 text-blue-600" />,
            title: 'Affordable',
            desc: 'Competitive pricing'
        },
        {
            icon: <ThumbsUp className="w-10 h-10 text-blue-600" />,
            title: 'Rated',
            desc: '5-star service quality'
        }
    ];

    return (
        <section className="w-full bg-white py-16 px-4">
            <div className="mx-auto max-w-6xl flex flex-col items-center">
                {/* Role Cards moved from Hero */}
                <div className="grid gap-6 w-full md:grid-cols-3 justify-items-center mb-20">
                    <RoleCard
                        imageSrc="/Rider-Illustraion-removebg-preview.png"
                        title="For Riders"
                    />
                    <RoleCard
                        imageSrc="/Driver-illustration-removebg-preview.png"
                        title="For Drivers"
                    />
                    <RoleCard
                        imageSrc="/Admin-illustration-removebg-preview.png"
                        title="For Admins"
                    />
                </div>

                <h2 className="text-3xl font-bold text-center text-blue-800 mb-2">
                    Why Choose D-Drive?
                </h2>
                <p className="text-sm sm:text-base text-slate-500 text-center mb-12">
                    Experience the best ride-sharing service in town
                </p>

                <div className="grid gap-6 w-full sm:grid-cols-2 lg:grid-cols-4">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="flex flex-col items-center gap-4 bg-white rounded-2xl shadow-md p-6 border-2 border-transparent hover:border-blue-600 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 cursor-pointer group"
                        >
                            <div className="p-4 bg-blue-50 rounded-full group-hover:bg-blue-100 transition-colors">
                                {feature.icon}
                            </div>
                            <h3 className="text-lg font-semibold text-blue-800">
                                {feature.title}
                            </h3>
                            <p className="text-sm text-slate-600 text-center">
                                {feature.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
