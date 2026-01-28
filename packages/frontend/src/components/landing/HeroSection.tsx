import React from 'react';
import { useRouter } from 'next/router';
import { ArrowRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const HeroSection: React.FC = () => {
    const router = useRouter();
    const { user } = useAuth() || {};

    const handleBookDriver = () => {
        if (user) {
            router.push('/rider/dashboard');
        } else {
            router.push('/signup?role=rider');
        }
    };

    return (
        <section className="relative w-full min-h-[480px] lg:min-h-[550px] bg-[#f8fafc] overflow-hidden flex items-center py-8">

            {/* Premium Soft Background Base */}
            <div className="absolute inset-0 z-0 bg-gradient-to-br from-blue-50 via-white to-emerald-50" />

            {/* Ambient Soft Color Washes */}
            <div className="absolute inset-0 z-0 opacity-60 mix-blend-multiply pointer-events-none">
                <div className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] bg-[#93C5FD] blur-[120px] rounded-full opacity-40 animate-pulse-slow" />
                <div
                    className="absolute bottom-[-20%] left-[-10%] w-[800px] h-[800px] bg-[#A7F3D0] blur-[120px] rounded-full opacity-40 animate-pulse-slow"
                    style={{ animationDelay: '2s' }}
                />
            </div>

            {/* Deep Color Blobs */}
            <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
                <div className="absolute top-[10%] right-[5%] w-[250px] h-[250px] bg-[#1E3A8A] blur-[70px] rounded-full mix-blend-multiply opacity-20 animate-blob" />
                <div className="absolute bottom-[10%] left-[5%] w-[300px] h-[300px] bg-[#14532D] blur-[80px] rounded-full mix-blend-multiply opacity-20 animate-blob animation-delay-4000" />
            </div>

            {/* Grain Texture */}
            <div
                className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-darken z-[1]"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E")`
                }}
            />

            {/* Content Wrapper - Centered but not centered */}
            <div className="relative z-10 container mx-auto px-6 max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

                {/* LEFT COLUMN — TEXT + CTA (Span 7 cols to push slightly center) */}
                <div className="lg:col-span-7 flex flex-col items-center lg:items-start z-20 pl-4 lg:pl-12">

                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-6 leading-[1.15] flex flex-col gap-1 items-center lg:items-start">
                        {/* Smart Drivers - Deep Blue with Typing Animation */}
                        <span
                            className="text-[#1E3A8A] inline-block overflow-hidden whitespace-nowrap animate-typing border-r-0 hover:scale-[1.02] transition-transform duration-300 origin-left"
                            style={{ animationTimingFunction: 'steps(40, end)', width: '0%', animationFillMode: 'forwards', animationDelay: '0s', animationDuration: '1.5s' }}
                        >
                            Smart Drivers.
                        </span>

                        {/* Smooth Journeys - Deep Green with Typing Animation */}
                        <span
                            className="text-[#14532D] inline-block overflow-hidden whitespace-nowrap animate-typing border-r-0 hover:scale-[1.02] transition-transform duration-300 origin-left"
                            style={{ animationTimingFunction: 'steps(40, end)', width: '0%', animationFillMode: 'forwards', animationDelay: '1.2s', animationDuration: '1.5s' }}
                        >
                            Smooth Journeys.
                        </span>
                    </h1>

                    {/* Custom Typing Keyframes */}
                    <style jsx>{`
                        @keyframes typing {
                            from { width: 0 }
                            to { width: 100% }
                        }
                        .animate-typing {
                            animation-name: typing;
                        }
                    `}</style>

                    <p
                        className="text-sm md:text-base text-slate-600 max-w-md text-center lg:text-left mb-8 animate-slide-in leading-relaxed font-medium tracking-wide opacity-0"
                        style={{ animationDelay: '2.5s', animationFillMode: 'forwards' }}
                    >
                        Book your driver instantly and track them in real time.
                        <br className="hidden sm:block" />
                        Experience the future of comfortable and reliable travel.
                    </p>

                    <div
                        className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 animate-slide-in opacity-0"
                        style={{ animationDelay: '2.8s', animationFillMode: 'forwards' }}
                    >
                        <button
                            onClick={handleBookDriver}
                            className="group w-44 h-11 bg-[#1E3A8A] hover:bg-[#172554] text-white rounded-lg font-bold text-sm shadow-lg hover:shadow-xl hover:shadow-blue-900/20 transition-all duration-300 transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
                        >
                            <span>Book a Driver</span>
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                        </button>

                        <button
                            onClick={() => router.push('/signup?role=driver')}
                            className="group w-44 h-11 bg-[#14532D] hover:bg-[#052e16] text-white rounded-lg font-bold text-sm shadow-lg hover:shadow-xl hover:shadow-green-900/20 transition-all duration-300 transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
                        >
                            <span>Become a Driver</span>
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                        </button>
                    </div>
                </div>

                {/* RIGHT COLUMN — VISUAL SLOT (Span 5 cols) */}
                <div className="lg:col-span-5 relative flex items-center justify-center lg:justify-start mt-8 lg:mt-0 pointer-events-none pr-4 lg:pr-12">
                    <div className="relative w-full max-w-[260px] sm:max-w-[320px] lg:max-w-[380px] hover:scale-105 transition-transform duration-700 ease-out">
                        <img
                            src="\landing-hero-mobile-screen.png"
                            alt="Mobile App Interface"
                            className="relative z-10 w-full h-auto animate-zoom-in"
                            style={{ filter: "drop-shadow(0 30px 50px rgba(0,0,0,0.2))" }}
                        />
                    </div>
                </div>

            </div>
        </section>
    );
};
