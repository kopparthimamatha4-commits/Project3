import React from 'react';
import Link from 'next/link';
<<<<<<< HEAD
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
            <section className="py-20 bg-slate-50/50">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-[#1E3A8A] mb-3 tracking-tight">Built for Trust</h2>
                        <p className="text-slate-500 max-w-2xl mx-auto font-light leading-relaxed">
                            Experience the difference with a platform designed around your safety and satisfaction.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {whyChooseUs.map((item, index) => {
                            const Icon = item.icon;
                            return (
                                <div
                                    key={index}
                                    className="relative group rounded-2xl overflow-hidden bg-[#F0F9FF] hover:shadow-lg transition-all duration-300 border border-transparent hover:border-blue-100"
                                >
                                    {/* Top Right Blob */}
                                    <div className="absolute -top-6 -right-6 w-24 h-24 bg-blue-200/40 blur-2xl rounded-full transition-all duration-500 group-hover:bg-blue-300/50" />

                                    <div className="relative z-10 p-6 flex flex-col items-start text-left h-full">
                                        <div className="w-12 h-12 rounded-xl bg-white shadow-sm border border-blue-100 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform duration-300">
                                            <Icon size={24} className="text-[#1E3A8A]" />
                                        </div>
                                        <h3 className="text-lg font-bold text-[#1E3A8A] mb-2 tracking-tight">{item.title}</h3>
                                        <p className="text-sm text-slate-600 leading-relaxed font-medium">
                                            {item.description}
                                        </p>
                                    </div>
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

=======

export default function LandingPage() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
            <h1 className="text-4xl font-bold mb-8">Welcome to D-Drive</h1>
            <div className="space-x-4">
                <Link href="/login" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
                    Login
                </Link>
                <Link href="/signup" className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700">
                    Sign Up
                </Link>
            </div>
>>>>>>> origin/feature/all-ui-updates
        </div>
    );
}
