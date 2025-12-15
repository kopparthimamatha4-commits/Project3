import React from 'react';
import { useRouter } from 'next/router';
import {
    MapPin, Clock, Shield, Star, TrendingUp, Users, Car, Smartphone,
    CheckCircle, ArrowRight, Zap, Award, Lock, Bell
} from 'lucide-react';

export default function LandingPage() {
    const router = useRouter();

    const features = [
        { icon: MapPin, title: 'Real-Time Tracking', description: 'Track your ride in real-time with live GPS updates' },
        { icon: Shield, title: 'Safe & Secure', description: 'Verified drivers and 24/7 safety support' },
        { icon: Star, title: 'Top Rated Drivers', description: 'Professional drivers with 4.5+ ratings' },
        { icon: Zap, title: 'Quick Booking', description: 'Book a ride in less than 30 seconds' }
    ];

    const services = [
        {
            icon: Car,
            title: 'Standard Rides',
            description: 'Comfortable and affordable rides for daily commute',
            price: 'Starting at ₹49',
            color: 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-900/40'
        },
        {
            icon: Award,
            title: 'Premium Rides',
            description: 'Luxury vehicles with professional chauffeurs',
            price: 'Starting at ₹99',
            color: 'bg-purple-50 dark:bg-purple-900/20 border-purple-200 dark:border-purple-900/40'
        },
        {
            icon: Users,
            title: 'Shared Rides',
            description: 'Save money by sharing rides with others',
            price: 'Starting at ₹29',
            color: 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-900/40'
        }
    ];

    const timeline = [
        { step: 1, title: 'Enter Destination', description: 'Tell us where you want to go', icon: MapPin },
        { step: 2, title: 'Choose Ride Type', description: 'Select from Standard, Premium, or Shared', icon: Car },
        { step: 3, title: 'Get Matched', description: 'We find the nearest driver for you', icon: Users },
        { step: 4, title: 'Track & Ride', description: 'Track your driver and enjoy the ride', icon: Smartphone },
        { step: 5, title: 'Rate & Pay', description: 'Rate your experience and pay securely', icon: Star }
    ];

    const stats = [
        { value: '10M+', label: 'Happy Riders' },
        { value: '50K+', label: 'Professional Drivers' },
        { value: '100+', label: 'Cities Covered' },
        { value: '4.8', label: 'Average Rating' }
    ];

    const whyChooseUs = [
        { icon: Lock, title: 'Secure Payments', description: 'Multiple payment options with bank-level security' },
        { icon: Bell, title: '24/7 Support', description: 'Round-the-clock customer support for any issues' },
        { icon: Award, title: 'Rewards Program', description: 'Earn points on every ride and get exclusive offers' },
        { icon: Shield, title: 'Safety First', description: 'Emergency SOS, ride sharing, and driver verification' }
    ];

    return (
        <div className="min-h-screen bg-white dark:bg-slate-950">
            {/* Navbar */}
            <nav className="bg-white dark:bg-slate-900 border-b-2 border-slate-200 dark:border-slate-800 sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-6 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <div className="w-10 h-10 bg-[#1A3A86] flex items-center justify-center rounded-none">
                                <Car size={24} className="text-white" />
                            </div>
                            <span className="text-2xl font-bold text-slate-900 dark:text-white">D-Drive</span>
                        </div>
                        <div className="flex items-center gap-4">
                            <button
                                onClick={() => router.push('/login')}
                                className="px-6 py-2 text-slate-700 dark:text-slate-300 font-medium hover:text-[#1A3A86] dark:hover:text-blue-400 transition-colors"
                            >
                                Login
                            </button>
                            <button
                                onClick={() => router.push('/choose-role')}
                                className="px-6 py-2 bg-[#1A3A86] hover:bg-[#152e6b] text-white font-medium rounded-none transition-colors"
                            >
                                Get Started
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="bg-gradient-to-b from-slate-50 to-white dark:from-slate-900 dark:to-slate-950 py-20">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <h1 className="text-5xl lg:text-6xl font-bold text-slate-900 dark:text-white mb-6 leading-tight">
                                Move Better.<br />
                                <span className="text-[#1A3A86] dark:text-blue-400">Live Better.</span>
                            </h1>
                            <p className="text-xl text-slate-600 dark:text-slate-400 mb-8">
                                Your reliable ride partner. Safe, affordable, and always on time.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4">
                                <button
                                    onClick={() => router.push('/choose-role')}
                                    className="px-8 py-4 bg-[#1A3A86] hover:bg-[#152e6b] text-white font-bold rounded-none transition-all flex items-center justify-center gap-2 group"
                                >
                                    Book Your Ride
                                    <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                                </button>
                                <button
                                    onClick={() => router.push('/signup?role=driver')}
                                    className="px-8 py-4 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-bold rounded-none hover:border-[#1A3A86] dark:hover:border-blue-600 transition-all"
                                >
                                    Become a Driver
                                </button>
                            </div>
                        </div>
                        <div className="relative">
                            <div className="w-full h-96 bg-gradient-to-br from-[#1A3A86] to-[#2a4a96] rounded-none flex items-center justify-center">
                                <Car size={120} className="text-white opacity-20" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="bg-[#1A3A86] dark:bg-slate-900 py-16 border-y-4 border-[#152e6b] dark:border-slate-800">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                        {stats.map((stat, index) => (
                            <div key={index} className="text-center">
                                <p className="text-4xl lg:text-5xl font-bold text-white mb-2">{stat.value}</p>
                                <p className="text-blue-100 dark:text-slate-400">{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-20 bg-white dark:bg-slate-950">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">Why Choose D-Drive?</h2>
                        <p className="text-xl text-slate-600 dark:text-slate-400">Experience the difference with our premium features</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {features.map((feature, index) => {
                            const Icon = feature.icon;
                            return (
                                <div
                                    key={index}
                                    className="bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 hover:border-[#1A3A86] dark:hover:border-blue-600 rounded-none p-6 transition-all group"
                                >
                                    <div className="w-12 h-12 bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center rounded-none mb-4 group-hover:bg-[#1A3A86] transition-colors">
                                        <Icon size={24} className="text-[#1A3A86] dark:text-blue-400 group-hover:text-white transition-colors" />
                                    </div>
                                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{feature.title}</h3>
                                    <p className="text-sm text-slate-600 dark:text-slate-400">{feature.description}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section className="py-20 bg-slate-50 dark:bg-slate-900">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">Our Services</h2>
                        <p className="text-xl text-slate-600 dark:text-slate-400">Choose the ride that fits your needs</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {services.map((service, index) => {
                            const Icon = service.icon;
                            return (
                                <div
                                    key={index}
                                    className={`bg-white dark:bg-slate-950 border-2 ${service.color} rounded-none p-8 transition-all hover:shadow-lg`}
                                >
                                    <div className="w-16 h-16 bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 flex items-center justify-center rounded-none mb-6">
                                        <Icon size={32} className="text-[#1A3A86] dark:text-blue-400" />
                                    </div>
                                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">{service.title}</h3>
                                    <p className="text-slate-600 dark:text-slate-400 mb-4">{service.description}</p>
                                    <p className="text-lg font-bold text-[#1A3A86] dark:text-blue-400">{service.price}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Timeline Section */}
            <section className="py-20 bg-white dark:bg-slate-950">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">How It Works</h2>
                        <p className="text-xl text-slate-600 dark:text-slate-400">Book your ride in 5 simple steps</p>
                    </div>
                    <div className="relative">
                        {/* Timeline Line */}
                        <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-slate-200 dark:bg-slate-800 -translate-y-1/2"></div>

                        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 relative">
                            {timeline.map((item, index) => {
                                const Icon = item.icon;
                                return (
                                    <div key={index} className="flex flex-col items-center text-center">
                                        <div className="w-20 h-20 bg-[#1A3A86] dark:bg-blue-600 flex items-center justify-center rounded-none mb-4 relative z-10 border-4 border-white dark:border-slate-950">
                                            <Icon size={32} className="text-white" />
                                        </div>
                                        <div className="w-8 h-8 bg-[#1A3A86] dark:bg-blue-600 flex items-center justify-center rounded-full mb-4 text-white font-bold text-sm">
                                            {item.step}
                                        </div>
                                        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{item.title}</h3>
                                        <p className="text-sm text-slate-600 dark:text-slate-400">{item.description}</p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Choose Us Section */}
            <section className="py-20 bg-slate-50 dark:bg-slate-900">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">Built for Trust</h2>
                        <p className="text-xl text-slate-600 dark:text-slate-400">Your safety and satisfaction are our top priorities</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {whyChooseUs.map((item, index) => {
                            const Icon = item.icon;
                            return (
                                <div
                                    key={index}
                                    className="bg-white dark:bg-slate-950 border-2 border-slate-200 dark:border-slate-800 hover:border-[#1A3A86] dark:hover:border-blue-600 rounded-none p-6 transition-all"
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
            <section className="py-20 bg-gradient-to-r from-[#1A3A86] to-[#2a4a96] dark:from-slate-800 dark:to-slate-900">
                <div className="max-w-4xl mx-auto px-6 text-center">
                    <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">Ready to Get Started?</h2>
                    <p className="text-xl text-blue-100 dark:text-slate-300 mb-8">
                        Join millions of riders who trust D-Drive for their daily commute
                    </p>
                    <button
                        onClick={() => router.push('/choose-role')}
                        className="px-12 py-4 bg-white text-[#1A3A86] font-bold rounded-none hover:bg-blue-50 transition-all inline-flex items-center gap-2 group"
                    >
                        Start Your Journey
                        <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-slate-900 dark:bg-black text-white py-12 border-t-4 border-slate-800">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                        <div>
                            <div className="flex items-center gap-2 mb-4">
                                <div className="w-8 h-8 bg-[#1A3A86] flex items-center justify-center rounded-none">
                                    <Car size={20} className="text-white" />
                                </div>
                                <span className="text-xl font-bold">D-Drive</span>
                            </div>
                            <p className="text-sm text-slate-400">Your reliable ride partner</p>
                        </div>
                        <div>
                            <h4 className="font-bold mb-4">Company</h4>
                            <ul className="space-y-2 text-sm text-slate-400">
                                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Press</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-bold mb-4">Support</h4>
                            <ul className="space-y-2 text-sm text-slate-400">
                                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Safety</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-bold mb-4">Legal</h4>
                            <ul className="space-y-2 text-sm text-slate-400">
                                <li><a href="#" className="hover:text-white transition-colors">Terms</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Cookies</a></li>
                            </ul>
                        </div>
                    </div>
                    <div className="border-t border-slate-800 pt-8 text-center text-sm text-slate-400">
                        <p>© 2024 D-Drive. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
