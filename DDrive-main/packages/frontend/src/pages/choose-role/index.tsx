import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { User, Car, Shield, ArrowRight, Check } from 'lucide-react';
import { StepIndicator } from '../../components/onboarding/StepIndicator';
import { AnimatedIllustration } from '../../components/onboarding/AnimatedIllustration';

type Role = 'rider' | 'driver' | 'admin';

export default function ChooseRole() {
    const router = useRouter();
    const [step, setStep] = useState(1);
    const [selectedRole, setSelectedRole] = useState<Role | null>(null);

    // Step 2: Auto-advance after animation
    useEffect(() => {
        if (step === 2) {
            const timer = setTimeout(() => {
                setStep(3);
            }, 2000);
            return () => clearTimeout(timer);
        }
    }, [step]);

    // Step 3: Redirect logic
    useEffect(() => {
        if (step === 3 && selectedRole) {
            const timer = setTimeout(() => {
                const timer = setTimeout(() => {
                    // Route to signup with the selected role as a query parameter
                    router.push(`/signup?role=${selectedRole}`);
                }, 1500);
            }, 1500);
            return () => clearTimeout(timer);
        }
    }, [step, selectedRole, router]);

    const handleRoleSelect = (role: Role) => {
        setSelectedRole(role);
    };

    const handleNext = () => {
        if (selectedRole) {
            setStep(2);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center py-12 px-4">

            {/* Header Area */}
            <div className="w-full max-w-3xl mb-8 text-center">
                <StepIndicator currentStep={step} />
            </div>

            <div className="w-full max-w-3xl bg-white rounded-2xl shadow-xl border border-slate-100 p-8 md:p-12 transition-all duration-500 min-h-[500px] flex flex-col justify-center">

                {/* STEP 1: Choose Role */}
                {step === 1 && (
                    <div className="animate-fade-in flex flex-col h-full">
                        <div className="text-center mb-10">
                            <h1 className="text-3xl font-bold text-slate-900 mb-3">Choose Your Role</h1>
                            <p className="text-slate-500">Select how you want to use D-Drive today.</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                            {/* Rider Card */}
                            <button
                                onClick={() => handleRoleSelect('rider')}
                                className={`
                  relative p-6 rounded-xl border-2 text-left transition-all duration-300 group
                  ${selectedRole === 'rider'
                                        ? 'border-blue-600 bg-blue-50 shadow-md ring-1 ring-blue-600'
                                        : 'border-slate-100 hover:border-blue-200 hover:shadow-lg bg-white'}
                `}
                            >
                                <div className="w-24 h-24 flex items-center justify-center mb-4">
                                    <img
                                        src="/Rider-Illustraion-removebg-preview.png"
                                        alt="Rider"
                                        className="w-full h-full object-contain"
                                    />
                                </div>
                                <h3 className="font-bold text-slate-900 mb-1">Rider</h3>
                                <p className="text-xs text-slate-500">Book rides and track drivers in real-time.</p>
                                {selectedRole === 'rider' && (
                                    <div className="absolute top-4 right-4 text-blue-600">
                                        <Check className="w-5 h-5" />
                                    </div>
                                )}
                            </button>

                            {/* Driver Card */}
                            <button
                                onClick={() => handleRoleSelect('driver')}
                                className={`
                  relative p-6 rounded-xl border-2 text-left transition-all duration-300 group
                  ${selectedRole === 'driver'
                                        ? 'border-emerald-500 bg-emerald-50 shadow-md ring-1 ring-emerald-500'
                                        : 'border-slate-100 hover:border-emerald-200 hover:shadow-lg bg-white'}
                `}
                            >
                                <div className="w-24 h-24 flex items-center justify-center mb-4">
                                    <img
                                        src="/Driver-illustration-removebg-preview.png"
                                        alt="Driver"
                                        className="w-full h-full object-contain"
                                    />
                                </div>
                                <h3 className="font-bold text-slate-900 mb-1">Driver</h3>
                                <p className="text-xs text-slate-500">Earn money by driving your own vehicle.</p>
                                {selectedRole === 'driver' && (
                                    <div className="absolute top-4 right-4 text-emerald-600">
                                        <Check className="w-5 h-5" />
                                    </div>
                                )}
                            </button>

                            {/* Admin Card */}
                            <button
                                onClick={() => handleRoleSelect('admin')}
                                className={`
                  relative p-6 rounded-xl border-2 text-left transition-all duration-300 group
                  ${selectedRole === 'admin'
                                        ? 'border-slate-800 bg-slate-50 shadow-md ring-1 ring-slate-800'
                                        : 'border-slate-100 hover:border-slate-300 hover:shadow-lg bg-white'}
                `}
                            >
                                <div className="w-24 h-24 flex items-center justify-center mb-4">
                                    <img
                                        src="/Admin-illustration-removebg-preview.png"
                                        alt="Admin"
                                        className="w-full h-full object-contain"
                                    />
                                </div>
                                <h3 className="font-bold text-slate-900 mb-1">Admin</h3>
                                <p className="text-xs text-slate-500">Manage platform settings and users.</p>
                                {selectedRole === 'admin' && (
                                    <div className="absolute top-4 right-4 text-slate-800">
                                        <Check className="w-5 h-5" />
                                    </div>
                                )}
                            </button>
                        </div>

                        <div className="mt-auto text-center">
                            <button
                                onClick={handleNext}
                                disabled={!selectedRole}
                                className={`
                  px-10 py-3 rounded-full font-semibold text-white shadow-lg transition-all transform flex items-center gap-2 mx-auto
                  ${selectedRole
                                        ? 'bg-blue-600 hover:bg-blue-700 hover:shadow-blue-500/30 hover:-translate-y-1'
                                        : 'bg-slate-300 cursor-not-allowed'}
                `}
                            >
                                Continue <ArrowRight className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                )}

                {/* STEP 2: Setup Animation */}
                {step === 2 && (
                    <div className="animate-fade-in flex flex-col items-center justify-center h-full text-center">
                        <div className="mb-8">
                            <AnimatedIllustration />
                        </div>
                        <h2 className="text-2xl font-bold text-slate-900 mb-2">Setting things up...</h2>
                        <p className="text-slate-500 max-w-sm">
                            Preparing your {selectedRole} experience. This will just take a moment.
                        </p>
                    </div>
                )}

                {/* STEP 3: Redirect Loader */}
                {step === 3 && (
                    <div className="animate-fade-in flex flex-col items-center justify-center h-full text-center">
                        <div className="w-16 h-16 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin mb-8"></div>
                        <h2 className="text-xl font-bold text-slate-900 mb-2">Redirecting...</h2>
                        <p className="text-slate-500">Taking you to your dashboard.</p>
                    </div>
                )}

            </div>
        </div>
    );
}
