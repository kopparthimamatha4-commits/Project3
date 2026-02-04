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
            image: '/Instant_Driver-removebg-preview.png',
            imgScale: 'scale-[0.85]'
        },
        {
            id: 'hourly',
            title: 'Hourly Driver',
            points: ['By the hour', 'Multi-stop', 'Errands'],
            cta: 'Hire by Hour',
            image: '/Hourly Driver (1).png',
            imgScale: 'scale-[0.85]'
        },
        {
            id: 'outstation',
            title: 'Outstation Driver',
            points: ['Long-distance', 'Multi-day', 'Expert'],
            cta: 'Plan Trip',
            image: '/Outstation Driver (1).png',
            imgScale: 'scale-[0.95]'
        },
        {
            id: 'night',
            title: 'Night Driver',
            points: ['Safe', 'Night-shift', '24×7'],
            cta: 'Book Night',
            image: '/Night  Late-Hour Driver (1).png',
            imgScale: 'scale-[0.85]'
        }
    ];

    return (
        <section className="py-24 bg-white relative overflow-hidden">
            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-4xl font-black text-[#1E3A8A] mb-4 tracking-tighter">
                        Our Services
                    </h2>
                    <p className="text-slate-500 max-w-2xl mx-auto font-light leading-relaxed">
                        Professional driving solutions tailored for your every need.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
                    {services.map((service, index) => {
                        return (
                            <motion.div
                                key={service.id}
                                onClick={handleCardClick}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.7, delay: index * 0.1, ease: 'easeOut' }}
                                viewport={{ once: true }}
                                className="group cursor-pointer bg-white rounded-[2.5rem] overflow-hidden border border-slate-100 hover:border-blue-200/50 shadow-[0_10px_30px_-5px_rgba(0,0,0,0.04)] hover:shadow-xl transition-all duration-500 flex flex-col h-full"
                            >
                                {/* Upper Illustration - Normal High-Fidelity images */}
                                <div className="h-[210px] w-full p-8 flex items-center justify-center bg-white relative flex-shrink-0">
                                    <div className="absolute inset-x-12 bottom-6 h-6 bg-slate-900/5 blur-2xl rounded-full scale-x-75 group-hover:scale-x-90 transition-all duration-700" />

                                    {/* Identical Hover Transition - Lightened for subtle movement */}
                                    <div className={`w-full h-full flex items-center justify-center transition-all duration-500 ease-in-out group-hover:scale-105 group-hover:-translate-y-1.5 ${service.imgScale}`}>
                                        <img
                                            src={service.image}
                                            alt={service.title}
                                            className="w-full h-full object-contain relative z-10 transition-transform duration-500"
                                        />
                                    </div>
                                </div>

                                {/* Bottom Content - Tightened for Minimal Look */}
                                <div
                                    className="px-6 py-6 flex flex-col flex-grow items-center text-center transition-colors duration-500"
                                    style={{ backgroundColor: '#F0FDFF' }}
                                >
                                    {/* Text Content Area - Perfectly Equalized Row by Row */}
                                    <div className="w-full flex flex-col items-center">
                                        {/* Title Area - Reduced Height and Margin */}
                                        <div className="h-10 flex items-center justify-center w-full mb-2">
                                            <h3 className="text-xl font-extrabold text-[#1E3A8A] tracking-tight leading-tight">
                                                {service.title}
                                            </h3>
                                        </div>

                                        {/* Pills Area - Reduced Height and Margin */}
                                        <div className="min-h-[50px] flex flex-wrap justify-center items-center gap-1.5 mb-4">
                                            {service.points.map((point, idx) => (
                                                <span
                                                    key={idx}
                                                    className="px-3 py-1 rounded-full bg-white text-[10px] font-bold text-[#4B70FF] shadow-[0_2px_4px_rgba(30,58,138,0.04)] border border-blue-50/40 whitespace-nowrap"
                                                >
                                                    {point}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Action Button - Longer (Wider) and Slimmer (Shorter) */}
                                    <div className="w-full mt-auto flex justify-center">
                                        <button className="max-w-[190px] w-full h-10 rounded-2xl font-bold text-[13px] transition-all duration-300 flex items-center justify-center gap-2.5 
                                            bg-white text-[#1E3A8A] shadow-[0_4px_10px_rgba(30,58,138,0.05)] border border-transparent
                                            group-hover:bg-[#1E3A8A] group-hover:text-white group-hover:shadow-[0_12px_24px_rgba(30,58,138,0.2)]"
                                        >
                                            <span className="mb-[1px]">{service.cta}</span>
                                            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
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
