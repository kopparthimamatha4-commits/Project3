import React from 'react';
import { useRouter } from 'next/router';
import {
    MapPin, Clock, Shield, Star, TrendingUp, Users, Car, Smartphone,
    CheckCircle, ArrowRight, Zap, Award, Lock, Bell
} from 'lucide-react';

import { HeroSection } from '@/components/landing/HeroSection';
import { FeaturesSection } from '@/components/landing/FeaturesSection';
import { ServicesSection } from '@/components/landing/ServicesSection';
import { HowItWorksSection } from '@/components/landing/HowItWorksSection';

export default function LandingPage() {
    const router = useRouter();


    const whyChooseUs = [
        { icon: Lock, title: 'Secure Payments', description: 'Multiple payment options with bank-level security' },
        { icon: Bell, title: '24/7 Support', description: 'Round-the-clock customer support for any issues' },
        { icon: Award, title: 'Rewards Program', description: 'Earn points on every ride and get exclusive offers' },
        { icon: Shield, title: 'Safety First', description: 'Emergency SOS, ride sharing, and driver verification' }
    ];

    return (
        <div className="min-h-screen bg-white dark:bg-slate-950">
            <HeroSection />
            <FeaturesSection />
            <ServicesSection />
            <HowItWorksSection />

            {/* Why Choose Us Section */}
            <section className="py-12 bg-slate-50 dark:bg-slate-900">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-8">
                        <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">Built for Trust</h2>
                        <p className="text-xl text-slate-600 dark:text-slate-400">Your safety and satisfaction are our top priorities</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {whyChooseUs.map((item, index) => {
                            const Icon = item.icon;
                            return (
                                <div
                                    key={index}
                                    className="bg-white dark:bg-slate-950 border-2 border-slate-200 dark:border-slate-800 hover:border-[#1A3A86] dark:hover:border-blue-600 rounded-2xl p-6 transition-all hover:shadow-lg"
                                >
                                    <Icon size={32} className="text-[#1A3A86] dark:text-blue-400 mb-4" />
                                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{item.title}</h3>
                                    <p className="text-sm text-slate-600 dark:text-slate-400">{item.description}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="relative py-12 bg-gradient-to-br from-slate-900 to-slate-800 overflow-hidden">
                <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-5"></div>
                <div className="relative z-10 max-w-5xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
                    <div className="text-center md:text-left">
                        <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight mb-2">
                            Ready to get started?
                        </h2>
                        <p className="text-slate-400 text-lg max-w-xl">
                            Join thousands of users experiencing the future of transport.
                        </p>
                    </div>

                    <button
                        onClick={() => router.push('/choose-role')}
                        className="group relative px-8 py-3 bg-white text-slate-900 rounded-full font-semibold text-sm hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] transition-all duration-300 transform hover:-translate-y-0.5"
                    >
                        <span className="relative z-10 flex items-center gap-2">
                            Start Your Journey
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </span>
                    </button>
                </div>
            </section>

            {/* Footer */}

        </div>
    );
}
