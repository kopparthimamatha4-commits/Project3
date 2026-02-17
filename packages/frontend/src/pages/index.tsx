import React from 'react';
import Link from 'next/link';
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
        <div className="min-h-screen bg-white">
            <HeroSection />
            <FeaturesSection />
            <ServicesSection />
            <HowItWorksSection />

            {/* Why Choose Us Section */}
            <section className="py-10 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-8">
                        <h2 className="text-3xl md:text-4xl font-bold text-[#1E3A8A] mb-3 tracking-tight">Built for Trust</h2>
                        <p className="text-slate-500 max-w-2xl mx-auto font-light leading-relaxed">
                            Experience the difference with a platform designed around your safety and satisfaction.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 justify-center">
                        {whyChooseUs.map((item, index) => {
                            const Icon = item.icon;
                            return (
                                <div
                                    key={index}
                                    className="group flex flex-col items-center text-center p-8 rounded-xl bg-white border border-slate-200 transition-all duration-300 hover:bg-[#eff6ff] hover:border-blue-100"
                                >
                                    <div className="mb-5 text-[#1E3A8A] group-hover:scale-110 transition-transform duration-300 bg-transparent">
                                        <Icon
                                            size={36}
                                            strokeWidth={1.5}
                                            className="text-[#1E3A8A] group-hover:text-blue-700 transition-colors"
                                        />
                                    </div>
                                    <h3 className="text-lg font-bold text-slate-800 group-hover:text-[#1E3A8A] mb-3 transition-colors">
                                        {item.title}
                                    </h3>
                                    <p className="text-sm text-slate-500 group-hover:text-slate-700 leading-relaxed transition-colors">
                                        {item.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="relative py-12 bg-[#1E3A8A] overflow-hidden">
                <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-10"></div>
                <div className="relative z-10 max-w-5xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
                    <div className="text-center md:text-left">
                        <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight mb-2">
                            Ready to get started?
                        </h2>
                        <p className="text-blue-100 text-lg max-w-xl">
                            Join thousands of users experiencing the future of transport.
                        </p>
                    </div>

                    <Link
                        href="/signup?role=rider"
                        className="group relative px-8 py-3 bg-white text-[#1E3A8A] rounded-full font-semibold text-sm hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5 inline-block text-center"
                    >
                        <span className="relative z-10 flex items-center gap-2">
                            Start Your Journey
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </span>
                    </Link>
                </div>
            </section>

            {/* Footer */}

        </div>
    );
}
