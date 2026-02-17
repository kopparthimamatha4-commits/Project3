import React from 'react';
import { motion } from 'framer-motion';

export const HowItWorksSection: React.FC = () => {
    const steps = [
        {
            title: 'Enter Destination',
            description: 'Tell us where you want to go',
            image: '/Enter Trip Details.png'
        },
        {
            title: 'Choose Ride Type',
            description: 'Select from Standard, Premium, or Shared',
            image: '/Select Driver Type.png'
        },
        {
            title: 'Get Matched',
            description: 'We find the nearest driver for you',
            image: '/Get Assigned a Driver.png'
        },
        {
            title: 'Track & Ride',
            description: 'Track your driver and enjoy the ride',
            image: '/Track Driver Arrival.png'
        },
        {
            title: 'Rate & Pay',
            description: 'Rate your experience and pay securely',
            image: '/Pay & Rate Driver.png'
        }
    ];

    return (
        <section className="py-10 bg-white dark:bg-slate-950">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-8">
                    <h2 className="text-3xl md:text-4xl font-semibold text-[#1E3A8A] mb-4 tracking-tight">
                        How It Works
                    </h2>
                    <p className="text-slate-500 max-w-2xl mx-auto font-light leading-relaxed">
                        Book your ride in 5 simple steps
                    </p>
                </div>

                <div className="relative">
                    {/* Connecting Line (Desktop) */}
                    <div className="hidden lg:block absolute top-[15.5rem] left-0 right-0 h-0.5 bg-slate-200 dark:bg-slate-800 -translate-y-1/2 z-0" />

                    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 relative z-10">
                        {steps.map((step, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className="flex flex-col items-center text-center group"
                            >
                                <div className="h-40 md:h-52 w-full flex items-end justify-center transition-transform duration-300 group-hover:-translate-y-2 relative z-10 mb-6">
                                    <img
                                        src={step.image}
                                        alt={step.title}
                                        className={`w-auto h-auto max-h-full max-w-full object-contain drop-shadow-lg ${index === 1 ? 'translate-x-4' : ''}`}
                                    />
                                </div>

                                {/* Number Badge */}
                                <div className="w-8 h-8 rounded-full bg-[#1A3A86] text-white font-bold flex items-center justify-center text-sm shadow-md mb-4 z-10 ring-4 ring-white dark:ring-slate-950">
                                    {index + 1}
                                </div>

                                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{step.title}</h3>
                                <p className="text-sm text-slate-600 dark:text-slate-400 max-w-[150px]">{step.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};
