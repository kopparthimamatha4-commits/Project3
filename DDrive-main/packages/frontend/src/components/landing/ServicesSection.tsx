import React from 'react';
import { useRouter } from 'next/router';
import { useAuth } from '@/context/AuthContext';
import {
    ArrowRight,
    Clock,
    Timer,
    Calendar,
    MapPin,
    Moon,
    CalendarCheck,
    Star,
    ShieldAlert
} from 'lucide-react';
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
            title: 'On-Demand Driver',
            description: 'Book a professional driver instantly for your personal vehicle. Ideal for daily errands, short trips, or immediate travel needs.',
            points: ['Instant availability', 'Verified drivers', 'Flexible duration'],
            cta: 'Book Now',
            icon: Clock
        },
        {
            id: 'hourly',
            title: 'Hourly Driver Hire',
            description: 'Hire a driver by the hour for meetings, shopping, city travel, or multiple stops—pay only for the time you use.',
            points: ['Hourly pricing', 'Multi-stop travel', 'Cost-effective'],
            cta: 'Hire by Hour',
            icon: Timer
        },
        {
            id: 'daily',
            title: 'Daily Driver Service',
            description: 'Get a dedicated driver for a full day. Perfect for business trips, events, or continuous travel within the city.',
            points: ['Full-day availability', 'Professional conduct', 'Fixed daily pricing'],
            cta: 'Book for a Day',
            icon: Calendar
        },
        {
            id: 'outstation',
            title: 'Outstation Driver',
            description: 'Travel outside your city with confidence. Hire experienced drivers for long-distance and multi-day trips using your own car.',
            points: ['Long-distance expertise', 'Multi-day trips', 'Route-experienced drivers'],
            cta: 'Plan Outstation Trip',
            icon: MapPin
        },
        {
            id: 'night',
            title: 'Night & Late-Hour Driver',
            description: 'Book trusted drivers for late-night travel, early morning trips, or overnight drives when safety and alertness matter most.',
            points: ['Safety-focused', 'Night-shift trained', '24×7 availability'],
            cta: 'Book Night Driver',
            icon: Moon
        },
        {
            id: 'monthly',
            title: 'Monthly Driver Service',
            description: 'Hire a driver on a monthly basis for regular personal or family use without long-term employment commitments.',
            points: ['Monthly plans', 'Dedicated driver', 'Hassle-free replacement'],
            cta: 'View Plans',
            icon: CalendarCheck
        },
        {
            id: 'event',
            title: 'Event & Occasion Driver',
            description: 'Book drivers for weddings, parties, corporate events, or special occasions and focus fully on your event.',
            points: ['Event-ready drivers', 'Professional appearance', 'Timely service'],
            cta: 'Book for Event',
            icon: Star
        },
        {
            id: 'emergency',
            title: 'Emergency Driver Assistance',
            description: 'Need a driver urgently due to fatigue, medical reasons, or unexpected situations? Get quick driver support when it matters most.',
            points: ['Fast response', 'Trusted professionals', 'Peace of mind'],
            cta: 'Get Help Now',
            icon: ShieldAlert
        }
    ];

    return (
        <section className="py-16 bg-slate-50 relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-100/50 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
                <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-white to-transparent opacity-80"></div>
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-10">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 tracking-tight">
                        Our Services
                    </h2>
                    <p className="text-lg text-slate-600 leading-relaxed font-light">
                        Professional driving solutions tailored to your specific needs.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-7xl mx-auto">
                    {services.map((service, index) => {
                        const Icon = service.icon;

                        return (
                            <motion.div
                                key={service.id}
                                onClick={handleCardClick}
                                whileHover={{ y: -6 }}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.4, delay: index * 0.05 }}
                                className="group cursor-pointer bg-white rounded-2xl overflow-hidden border border-slate-100 hover:shadow-lg transition-all duration-300 flex flex-col h-full"
                            >
                                {/* Image Placeholder Area - 1:1 Aspect Ratio */}
                                <div className="aspect-square w-full bg-slate-100 relative overflow-hidden group-hover:bg-slate-200/50 transition-colors duration-300 flex items-center justify-center">
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                    <Icon className="w-10 h-10 text-slate-300 group-hover:scale-110 transition-transform duration-500" />
                                </div>

                                <div className="p-5 flex flex-col flex-grow">
                                    <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-blue-700 transition-colors line-clamp-1">
                                        {service.title}
                                    </h3>

                                    <p className="text-slate-500 text-xs leading-relaxed mb-4 font-light line-clamp-3">
                                        {service.description}
                                    </p>

                                    <div className="space-y-2 mb-4 flex-grow">
                                        {service.points.slice(0, 3).map((point, idx) => (
                                            <div key={idx} className="flex items-center gap-2">
                                                <div className="w-1 h-1 rounded-full bg-blue-600 flex-shrink-0" />
                                                <span className="text-[11px] font-medium text-slate-600 truncate">{point}</span>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="mt-auto pt-3 border-t border-slate-50">
                                        <button className="w-full py-2.5 px-4 rounded-lg font-semibold text-[11px] uppercase tracking-wide transition-all duration-300 flex items-center justify-between group-hover:shadow-md
                                            bg-slate-50 text-slate-900 group-hover:bg-blue-600 group-hover:text-white"
                                        >
                                            {service.cta}
                                            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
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
