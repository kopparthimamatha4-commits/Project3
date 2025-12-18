import React from 'react';
import { useRouter } from 'next/router';
import { Navigation, ArrowRight } from 'lucide-react';
import { useAuthContext } from '../../context/AuthContext';

export const HeroSection: React.FC = () => {
    const router = useRouter();
    const { user } = useAuthContext() || {}; // Fallback if context is missing

    const handleBookDriver = () => {
        if (user) {
            router.push('/rider/dashboard');
        } else {
            router.push('/signup?role=rider');
        }
    };

    // Straight road path, positioned lower for better perspective
    const roadPath = "M -200,500 L 1640,500";

    return (
        <section className="relative w-full min-h-[85vh] bg-slate-50 overflow-hidden flex flex-col justify-center pt-16 pb-24">

            {/* Grey Map Background Pattern */}
            <div className="absolute inset-0 z-0 opacity-30 pointer-events-none">
                <svg className="w-full h-full" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <pattern id="grid-map" width="60" height="60" patternUnits="userSpaceOnUse">
                            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#94a3b8" strokeWidth="1.5" />
                            <path d="M 0 30 L 60 30 M 30 0 L 30 60" fill="none" stroke="#cbd5e1" strokeWidth="0.5" />
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#grid-map)" />
                    {/* Abstract Map Lines */}
                    <path d="M -100 100 Q 400 300 800 100 T 1600 200" fill="none" stroke="#cbd5e1" strokeWidth="2" />
                    <path d="M -100 300 Q 400 500 800 300 T 1600 400" fill="none" stroke="#cbd5e1" strokeWidth="2" />
                </svg>
                <div className="absolute inset-0 bg-gradient-to-b from-slate-50/80 via-transparent to-slate-50/90"></div>
            </div>

            {/* Background Ambient Glows */}
            <div className="absolute top-20 left-20 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" />
            <div className="absolute top-20 right-20 w-72 h-72 bg-gray-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000" />

            {/* Hero Text Content */}
            <div className="relative z-20 container mx-auto px-4 text-center mb-8">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/80 border border-slate-200 text-slate-600 text-xs font-medium mb-6 animate-fade-in backdrop-blur-sm shadow-sm">
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                    </span>
                    Live Tracking Available
                </div>

                <h1 className="text-3xl md:text-5xl font-bold text-slate-900 tracking-tight mb-4 animate-slide-in">
                    Smart Drivers. <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-blue-500">Smooth Journeys.</span>
                </h1>

                <p className="text-sm md:text-base text-slate-600 max-w-2xl mx-auto mb-8 animate-slide-in leading-relaxed" style={{ animationDelay: '0.1s' }}>
                    Book your driver instantly and track them in real time. <br className="hidden sm:block" />
                    Experience the future of comfortable and reliable travel in your own car.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-in" style={{ animationDelay: '0.2s' }}>
                    <button
                        onClick={handleBookDriver}
                        className="w-48 justify-center px-5 py-2.5 bg-blue-700 hover:bg-blue-800 text-white rounded-full font-semibold text-sm shadow-lg hover:shadow-blue-500/30 transition-all transform hover:-translate-y-1 flex items-center gap-2"
                    >
                        Book a Driver
                        <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                        onClick={() => router.push('/choose-role')}
                        className="w-48 justify-center px-5 py-2.5 bg-green-600 hover:bg-green-700 text-white rounded-full font-semibold text-sm shadow-lg hover:shadow-green-500/30 transition-all transform hover:-translate-y-1 flex items-center gap-2"
                    >
                        Become a Driver
                        <ArrowRight className="w-4 h-4" />
                    </button>
                </div>
            </div>

            {/* Road Scene */}
            <div className="absolute bottom-0 w-full h-[35vh] z-10">
                {/* SVG Road Background */}
                <svg
                    className="absolute top-0 left-0 w-full h-full pointer-events-none"
                    viewBox="0 0 1440 600"
                    preserveAspectRatio="xMidYMax slice"
                >
                    <defs>
                        <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                            <feGaussianBlur stdDeviation="5" result="blur" />
                            <feComposite in="SourceGraphic" in2="blur" operator="over" />
                        </filter>
                        <linearGradient id="roadGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stopColor="#334155" />
                            <stop offset="100%" stopColor="#475569" />
                        </linearGradient>
                    </defs>

                    {/* Road Base with Shadow */}
                    <path
                        d={roadPath}
                        fill="none"
                        stroke="#000000"
                        strokeOpacity="0.3"
                        strokeWidth="140"
                        transform="translate(0, 15)"
                        filter="url(#glow)"
                    />

                    {/* Main Road Structure */}
                    <path
                        d={roadPath}
                        fill="none"
                        stroke="#1e293b"
                        strokeWidth="120"
                    />

                    {/* Road Surface */}
                    <path
                        d={roadPath}
                        fill="none"
                        stroke="url(#roadGradient)"
                        strokeWidth="100"
                    />

                    {/* Road Markings */}
                    <path
                        d={roadPath}
                        fill="none"
                        stroke="#ffffff"
                        strokeWidth="4"
                        strokeDasharray="60 90"
                        className="animate-dash-flow"
                    />
                </svg>

                {/* Animated Iconic Car Overlay */}
                <div className="absolute bottom-[19%] left-0 w-full h-32 z-30 pointer-events-none">
                    <div className="animate-drive-linear absolute left-0 flex flex-col items-center">
                        {/* Car Image */}
                        <img
                            src="/car (1).png"
                            alt="Smart Car"
                            className="w-28 h-auto object-contain drop-shadow-xl"
                        />
                        {/* Shadow */}
                        <div className="w-20 h-3 bg-black/40 rounded-[100%] blur-md -mt-2 ml-2"></div>
                    </div>
                </div>
            </div>

        </section>
    );
};
