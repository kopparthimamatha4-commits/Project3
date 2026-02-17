import React from 'react';
import { useRouter } from 'next/router';
import { useAuth } from '@/context/AuthContext';
import { ArrowRight, Zap, Clock, Map, Moon } from 'lucide-react';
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
            image: '/instant-driver.png',
            imgScale: 'scale-[0.90]',
            icon: Zap,
            blobColor: 'text-amber-100',
            iconColor: 'text-amber-600'
        },
        {
            id: 'hourly',
            title: 'Hourly Driver',
            points: ['By the hour', 'Multi-stop', 'Errands'],
            cta: 'Hire by Hour',
            image: '/hourly-driver.png',
            imgScale: 'scale-[0.90]',
            icon: Clock,
            blobColor: 'text-blue-100',
            iconColor: 'text-blue-600'
        },
        {
            id: 'outstation',
            title: 'Outstation Driver',
            points: ['Long-distance', 'Multi-day', 'Expert'],
            cta: 'Plan Trip',
            image: '/outstation-driver.png',
            imgScale: 'scale-[0.90]',
            icon: Map,
            blobColor: 'text-emerald-100',
            iconColor: 'text-emerald-600'
        },
        {
            id: 'night',
            title: 'Night Driver',
            points: ['Safe', 'Night-shift', '24×7'],
            cta: 'Book Night',
            image: '/night-driver.png',
            imgScale: 'scale-[0.90]',
            icon: Moon,
            blobColor: 'text-indigo-100',
            iconColor: 'text-indigo-600'
        }
    ];

    return (
        <section className="py-10 bg-white relative overflow-hidden">
            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center max-w-2xl mx-auto mb-8">
                    <h2 className="text-3xl md:text-4xl font-semibold text-[#1E3A8A] mb-4 tracking-tight">
                        Our Services
                    </h2>
                    <p className="text-slate-500 max-w-2xl mx-auto font-light leading-relaxed">
                        Professional driving solutions tailored for your every need.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 max-w-7xl mx-auto px-4">
                    {services.map((service, index) => {
                        const Icon = service.icon;
                        return (
                            <motion.div
                                key={service.id}
                                onClick={handleCardClick}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className="group flex flex-col cursor-pointer bg-white rounded-xl overflow-hidden border border-slate-200 hover:border-blue-100 hover:bg-[#eff6ff] transition-all duration-300 h-full p-4 text-center shadow-none hover:shadow-none relative"
                            >
                                {/* Context Icon Corner Blob */}
                                <div className="absolute top-0 right-0 w-24 h-24 pointer-events-none rounded-tr-xl overflow-hidden">
                                    <svg viewBox="0 0 100 100" className={`w-full h-full fill-current ${service.blobColor} transition-colors duration-300`} preserveAspectRatio="none">
                                        <path d="M100 0V85C100 85 60 85 30 45C10 20 0 0 0 0H100Z" />
                                    </svg>
                                    <div className={`absolute top-5 right-5 ${service.iconColor} transition-colors duration-300`}>
                                        <Icon size={22} strokeWidth={2} />
                                    </div>
                                </div>

                                {/* Image Area - Reduced height */}
                                <div className="h-32 w-full flex items-center justify-center mb-3 relative">
                                    <div className={`w-full h-full flex items-center justify-center transition-transform duration-500 ease-out group-hover:scale-105 ${service.imgScale}`}>
                                        <img
                                            src={service.image}
                                            alt={service.title}
                                            className="w-full h-full object-contain relative z-10"
                                        />
                                    </div>
                                </div>

                                {/* Content Area */}
                                <div className="flex flex-col flex-grow items-center w-full">
                                    <h3 className="text-base font-bold text-slate-900 group-hover:text-[#1E3A8A] mb-2 transition-colors tracking-tight">
                                        {service.title}
                                    </h3>

                                    {/* Points - Single line forced */}
                                    <div className="flex flex-nowrap justify-center gap-1.5 mb-4 w-full overflow-hidden">
                                        {service.points.map((point, idx) => (
                                            <span
                                                key={idx}
                                                className="px-2 py-0.5 rounded-md bg-slate-50 text-[10px] font-medium text-slate-600 border border-slate-100 group-hover:bg-white group-hover:text-blue-600 group-hover:border-blue-100 transition-colors whitespace-nowrap"
                                            >
                                                {point}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="mt-auto w-full">
                                        <button className="w-full py-2 rounded-lg text-xs font-bold transition-all duration-300 flex items-center justify-center gap-1.5 
                                            bg-white text-slate-700 border border-slate-200
                                            group-hover:bg-[#1E3A8A] group-hover:text-white group-hover:border-[#1E3A8A]"
                                        >
                                            <span>{service.cta}</span>
                                            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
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
