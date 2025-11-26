import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export default function LandingPage() {
    return (
        <div
            className="min-h-screen w-full flex flex-col items-center"
            style={{ backgroundColor: '#F4F4F4' }}
        >
            {/* Hero Section */}
            <section className="py-20 px-4 w-full">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-12">
                        <h1
                            className="text-5xl md:text-6xl font-bold mb-4 animate-fade-in"
                            style={{ color: '#1A3A86' }}
                        >
                            Welcome to D-Drive
                        </h1>
                        <p
                            className="text-xl md:text-2xl mb-2"
                            style={{ color: '#333333' }}
                        >
                            Your trusted ride-sharing platform
                        </p>
                        <p
                            className="text-lg"
                            style={{ color: '#666666' }}
                        >
                            Book rides, drive and earn, or manage the platform
                        </p>
                    </div>

                    {/* Animated Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                        <div
                            className="rounded-lg p-6 shadow-lg transform transition-all hover:scale-105 animate-slide-in"
                            style={{
                                backgroundColor: '#FFFFFF',
                                animationDelay: '0.1s'
                            }}
                        >
                            <div className="text-4xl mb-4">🚗</div>
                            <h3
                                className="text-xl font-semibold mb-2"
                                style={{ color: '#1A3A86' }}
                            >
                                For Riders
                            </h3>
                            <p style={{ color: '#333333' }}>
                                Book comfortable rides anytime, anywhere with our easy-to-use platform.
                            </p>
                        </div>

                        <div
                            className="rounded-lg p-6 shadow-lg transform transition-all hover:scale-105 animate-slide-in"
                            style={{
                                backgroundColor: '#FFFFFF',
                                animationDelay: '0.2s'
                            }}
                        >
                            <div className="text-4xl mb-4">👨‍✈️</div>
                            <h3
                                className="text-xl font-semibold mb-2"
                                style={{ color: '#1A3A86' }}
                            >
                                For Drivers
                            </h3>
                            <p style={{ color: '#333333' }}>
                                Drive and earn money on your schedule. Join thousands of drivers today.
                            </p>
                        </div>

                        <div
                            className="rounded-lg p-6 shadow-lg transform transition-all hover:scale-105 animate-slide-in"
                            style={{
                                backgroundColor: '#FFFFFF',
                                animationDelay: '0.3s'
                            }}
                        >
                            <div className="text-4xl mb-4">👨‍💼</div>
                            <h3
                                className="text-xl font-semibold mb-2"
                                style={{ color: '#1A3A86' }}
                            >
                                For Admins
                            </h3>
                            <p style={{ color: '#333333' }}>
                                Manage and monitor the platform with powerful admin tools.
                            </p>
                        </div>
                    </div>

                    {/* CTA Section */}
                    <div className="text-center">
                        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                            <Link href="/signup">
                                <Button variant="primary" className="px-8 py-3 text-lg">
                                    Get Started
                                </Button>
                            </Link>
                            <Link href="/login">
                                <Button variant="secondary" className="px-8 py-3 text-lg">
                                    Sign In
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section
                className="py-16 px-4 w-full"
                style={{ backgroundColor: '#FFFFFF' }}
            >
                <div className="max-w-6xl mx-auto">
                    <h2
                        className="text-3xl font-bold text-center mb-12"
                        style={{ color: '#1A3A86' }}
                    >
                        Why Choose D-Drive?
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            { icon: '⚡', title: 'Fast', desc: 'Quick booking and pickup' },
                            { icon: '🔒', title: 'Secure', desc: 'Safe and reliable rides' },
                            { icon: '💰', title: 'Affordable', desc: 'Competitive pricing' },
                            { icon: '⭐', title: 'Rated', desc: '5-star service quality' }
                        ].map((feature, index) => (
                            <div
                                key={index}
                                className="text-center p-4"
                            >
                                <div className="text-4xl mb-3">{feature.icon}</div>
                                <h3
                                    className="font-semibold mb-2"
                                    style={{ color: '#1A3A86' }}
                                >
                                    {feature.title}
                                </h3>
                                <p style={{ color: '#333333' }}>{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
