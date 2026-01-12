import React from 'react';
import { useRouter } from 'next/router';
import { useAuth } from '@/context/AuthContext';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { FaCar } from "react-icons/fa";
import { MdWorkspacePremium } from "react-icons/md";
import { RiUserShared2Line } from "react-icons/ri";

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
            id: 'standard',
            title: 'Standard Rides',
            description: 'Reliable and comfortable rides for your everyday commute. Perfect for getting to work or meeting friends.',
            price: 'Starting at ₹49',
            icon: FaCar,
            color: 'blue',
            features: ['AC Vehicles', '4 Seater', 'Instant Booking']
        },
        {
            id: 'premium',
            title: 'Premium Rides',
            description: 'Experience luxury with top-rated drivers and high-end vehicles. Elevate your travel experience.',
            price: 'Starting at ₹99',
            icon: MdWorkspacePremium,
            color: 'purple',
            popular: true,
            features: ['Luxury Sedans/SUVs', 'Top-rated Drivers', 'Priority Support']
        },
        {
            id: 'shared',
            title: 'Shared Rides',
            description: 'Save money and the environment by sharing your ride with verified passengers traveling your way.',
            price: 'Starting at ₹29',
            icon: RiUserShared2Line,
            color: 'emerald',
            features: ['Split Fare', 'Verified Co-riders', 'Eco-friendly']
        }
    ];

    const getColorClasses = (color: string) => {
        switch (color) {
            case 'purple':
                return {
                    bg: 'bg-purple-50 group-hover:bg-purple-100',
                    text: 'text-purple-700',
                    border: 'border-purple-200 group-hover:border-purple-300',
                    iconBg: 'bg-transparent',
                    button: 'bg-purple-600 hover:bg-purple-700'
                };
            case 'emerald':
                return {
                    bg: 'bg-emerald-50 group-hover:bg-emerald-100',
                    text: 'text-emerald-700',
                    border: 'border-emerald-200 group-hover:border-emerald-300',
                    iconBg: 'bg-transparent',
                    button: 'bg-emerald-600 hover:bg-emerald-700'
                };
            default: // blue
                return {
                    bg: 'bg-blue-50 group-hover:bg-blue-100',
                    text: 'text-blue-700',
                    border: 'border-blue-200 group-hover:border-blue-300',
                    iconBg: 'bg-transparent',
                    button: 'bg-blue-600 hover:bg-blue-700'
                };
        }
    };

    return (
        <section className="py-12 bg-slate-50 relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
                <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center max-w-2xl mx-auto mb-8">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 tracking-tight">
                        Our Services
                    </h2>
                    <p className="text-base text-slate-600 leading-relaxed">
                        Whether you need a quick ride, a touch of luxury, or want to save cost, we have the perfect option for you.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto">
                    {services.map((service, index) => {
                        const colors = getColorClasses(service.color);
                        const Icon = service.icon;

                        return (
                            <motion.div
                                key={service.id}
                                onClick={handleCardClick}
                                whileHover={{ y: -8 }}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className={`cursor-pointer relative group bg-white rounded-2xl p-6 border hover:shadow-xl transition-all duration-300 flex flex-col items-start h-full
                                    ${service.popular ? 'border-purple-200 shadow-lg ring-1 ring-purple-100' : 'border-slate-100 shadow-md'}
                                `}
                            >
                                {service.popular && (
                                    <div className="absolute top-0 right-0 bg-purple-600 text-white text-[10px] font-bold px-3 py-1 rounded-bl-lg rounded-tr-xl uppercase tracking-wider">
                                        Most Popular
                                    </div>
                                )}

                                <div className={`mb-4 transition-colors duration-300`}>
                                    <Icon className={`w-12 h-12 ${colors.text}`} style={{ fontSize: '45px' }} />
                                </div>

                                <h3 className="text-xl font-bold text-slate-900 mb-2">{service.title}</h3>
                                <p className="text-slate-600 mb-4 text-xs leading-relaxed min-h-[40px]">
                                    {service.description}
                                </p>

                                <div className="space-y-2 mb-6 w-full">
                                    {service.features.map((feature, idx) => (
                                        <div key={idx} className="flex items-center gap-2">
                                            <CheckCircle2 className={`w-4 h-4 ${colors.text} opacity-70`} />
                                            <span className="text-slate-700 text-xs font-medium">{feature}</span>
                                        </div>
                                    ))}
                                </div>

                                <div className="mt-auto w-full pt-4 border-t border-slate-100 flex items-center justify-between">
                                    <div className="flex flex-col">
                                        <span className="text-[10px] text-slate-500 font-medium uppercase tracking-wider">Starts From</span>
                                        <span className={`text-lg font-bold ${colors.text}`}>{service.price}</span>
                                    </div>

                                    <button className={`w-10 h-10 rounded-full flex items-center justify-center text-white transition-all transform group-hover:scale-110 shadow-md ${colors.button}`}>
                                        <ArrowRight className="w-4 h-4" />
                                    </button>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};
