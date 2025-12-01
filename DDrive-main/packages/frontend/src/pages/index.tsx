import React from 'react';
import { HeroSection } from '@/components/landing/HeroSection';
import { FeaturesSection } from '@/components/landing/FeaturesSection';

export default function LandingPage() {
    return (
        <div className="min-h-screen w-full flex flex-col items-center animate-gradient-bg">
            <HeroSection />
            <FeaturesSection />
        </div>
    );
}
