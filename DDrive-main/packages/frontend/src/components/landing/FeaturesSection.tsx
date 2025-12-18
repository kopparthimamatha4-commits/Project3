import React from 'react';
import { RoleCard } from './RoleCard';

export const FeaturesSection: React.FC = () => {
    const features = [
        {
            icon: <img src="/Fast.gif" alt="Fast" className="w-24 h-24 object-contain" />,
            title: 'Fast',
            desc: 'Experience lightning-fast driver booking and arrival times. Our optimized routing algorithm ensures your driver reaches you in record time.'
        },
        {
            icon: <img src="/Secure.gif" alt="Secure" className="w-24 h-24 object-contain" />,
            title: 'Secure',
            desc: 'Your safety is our top priority. With verified drivers, real-time tracking, and 24/7 support, you can travel with complete peace of mind.'
        },
        {
            icon: <img src="/affordable.gif" alt="Affordable" className="w-24 h-24 object-contain" />,
            title: 'Affordable',
            desc: 'Enjoy premium chauffeur service at competitive prices. No hidden fees, transparent pricing, and regular discounts make D-Drive the smart choice.'
        },
        {
            icon: <img src="/Rate.gif" alt="Rated" className="w-24 h-24 object-contain" />,
            title: 'Rated',
            desc: 'Join a community of happy customers. Our 5-star rating system ensures high-quality service from courteous and professional drivers.'
        }
    ];

    return (
        <section className="w-full bg-white py-10 px-4">
            <div className="mx-auto max-w-6xl flex flex-col items-center">
                {/* Role Cards moved from Hero */}
                {/* Role Cards moved from Hero - REMOVED */}

                <h2 className="text-3xl font-bold text-center text-blue-800 mb-2">
                    Why Choose D-Drive?
                </h2>
                <p className="text-sm sm:text-base text-slate-500 text-center mb-8">
                    Experience the best driver-on-demand service in town
                </p>

                <div className="grid gap-6 w-full sm:grid-cols-2 lg:grid-cols-4">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="flex flex-col items-center gap-4 bg-white rounded-2xl shadow-md p-6 border-2 border-transparent hover:border-blue-600 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 cursor-pointer group h-full"
                        >
                            <div className="p-2 transition-colors">
                                {feature.icon}
                            </div>
                            <h3 className="text-lg font-semibold text-blue-800">
                                {feature.title}
                            </h3>
                            <p className="text-sm text-slate-600 text-justify leading-relaxed hyphens-auto">
                                {feature.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
