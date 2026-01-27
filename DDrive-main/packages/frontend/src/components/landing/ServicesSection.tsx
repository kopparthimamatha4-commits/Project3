import React from 'react';
import { useRouter } from 'next/router';
import { useAuth } from '@/context/AuthContext';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export const ServicesSection: React.FC = () => {
    const router = useRouter();
    const { user } = useAuth() || {};

    const handleCardClick = () => {
        if (user) {
            router.push('/rider/dashboard');
        } else {
            router.push('/signup?role=rider');
        }
    };

    const services = [
        {
            id: 'on-demand',
            title: 'Instant Driver',
            points: ['Instant', 'Verified', 'Flexible'],
            cta: 'Book Now',
            image: '/Instant_Driver-removebg-preview.png'
        },
        {
            id: 'hourly',
            title: 'Hourly Driver',
            points: ['By the hour', 'Multi-stop', 'Errands'],
            cta: 'Hire by Hour',
            image: '/Hourly Driver (1).png'
        },
        {
            id: 'outstation',
            title: 'Outstation Driver',
            points: ['Long-distance', 'Multi-day', 'Expert'],
            cta: 'Plan Trip',
            image: '/Outstation Driver (1).png'
        },
        {
            id: 'night',
            title: 'Night Driver',
            points: ['Safe', 'Night-shift', '24×7'],
            cta: 'Book Night',
            image: '/Night  Late-Hour Driver (1).png'
        }
    ];

    return (
        <section className="py-12 bg-[#1E3A8A] relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-500/20 rounded-full mix-blend-overlay filter blur-3xl opacity-50"></div>
                <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-[#152a65]/50 to-transparent opacity-80"></div>
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center max-w-2xl mx-auto mb-8">
                    <h2 className="text-2xl md:text-3xl font-bold text-white mb-2 tracking-tight">
                        Our Services
                    </h2>
                    <p className="text-sm text-blue-200 leading-relaxed font-light">
                        Professional driving solutions for every need.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto">
                    {services.map((service, index) => {
                        return (
                            <motion.div
                                key={service.id}
                                onClick={handleCardClick}
                                whileHover={{ y: -4 }}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.4, delay: index * 0.05 }}
                                className="group cursor-pointer bg-white rounded-xl overflow-hidden border border-transparent hover:shadow-xl hover:shadow-black/20 transition-all duration-300 flex flex-col h-full"
                            >
                                {/* Image Area - Minimal & Clean */}
                                <div className="aspect-[4/3] w-full bg-slate-50/50 relative overflow-hidden group-hover:bg-slate-100/50 transition-colors duration-300 flex items-center justify-center p-6">
                                    <div className="absolute inset-0 bg-gradient-to-t from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                    <img
                                        src={service.image}
                                        alt={service.title}
                                        className="w-full h-full object-contain drop-shadow-sm group-hover:scale-105 transition-transform duration-500"
                                    />
                                </div>

                                <div className="p-4 flex flex-col flex-grow">
                                    <h3 className="text-base font-bold text-slate-900 mb-3 group-hover:text-blue-700 transition-colors text-center">
                                        {service.title}
                                    </h3>

                                    {/* Labels Grid */}
                                    <div className="flex flex-wrap justify-center gap-1.5 mb-4 flex-grow content-start">
                                        {service.points.map((point, idx) => (
                                            <span
                                                key={idx}
                                                className="px-2 py-1 rounded-md bg-slate-50 border border-slate-100 text-[10px] font-medium text-slate-500 group-hover:bg-blue-50 group-hover:text-blue-600 group-hover:border-blue-100 transition-colors"
                                            >
                                                {point}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="mt-auto pt-3 border-t border-slate-50">
                                        <button className="w-full py-2 px-3 rounded-lg font-semibold text-[10px] uppercase tracking-wide transition-all duration-300 flex items-center justify-center gap-2 group-hover:shadow-sm
                                            bg-blue-50 text-[#1E3A8A] border border-blue-100/50 
                                            group-hover:bg-[#1E3A8A] group-hover:text-white group-hover:border-[#1E3A8A]"
                                        >
                                            {service.cta}
                                            <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};
