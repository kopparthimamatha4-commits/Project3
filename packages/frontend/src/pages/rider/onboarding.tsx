import React, { useState } from 'react';
import { User, CheckCircle, ArrowRight, MapPin, CreditCard, ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export default function RiderOnboarding() {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        home: '',
        work: ''
    });

    const nextStep = () => setStep(prev => Math.min(prev + 1, 4));
    const prevStep = () => setStep(prev => Math.max(prev - 1, 1));

    const renderStep = () => {
        switch (step) {
            case 1:
                return (
                    <div className="space-y-6 animate-in slide-in-from-right duration-300">
                        <div className="text-center mb-8">
                            <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                <User size={32} />
                            </div>
                            <h2 className="text-2xl font-bold text-slate-900">Tell us about yourself</h2>
                            <p className="text-slate-500">We need a few details to create your profile</p>
                        </div>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                                <input
                                    type="text"
                                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                                    placeholder="e.g. John Doe"
                                    value={formData.name}
                                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
                                <input
                                    type="email"
                                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                                    placeholder="e.g. john@example.com"
                                    value={formData.email}
                                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                                />
                            </div>
                        </div>
                    </div>
                );
            case 2:
                return (
                    <div className="space-y-6 animate-in slide-in-from-right duration-300">
                        <div className="text-center mb-8">
                            <div className="w-16 h-16 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                <MapPin size={32} />
                            </div>
                            <h2 className="text-2xl font-bold text-slate-900">Set your favorites</h2>
                            <p className="text-slate-500">Save your frequent destinations for faster booking</p>
                        </div>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Home Address</label>
                                <input
                                    type="text"
                                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-purple-500 transition-all"
                                    placeholder="Search for home address"
                                    value={formData.home}
                                    onChange={e => setFormData({ ...formData, home: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Work Address</label>
                                <input
                                    type="text"
                                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-purple-500 transition-all"
                                    placeholder="Search for work address"
                                    value={formData.work}
                                    onChange={e => setFormData({ ...formData, work: e.target.value })}
                                />
                            </div>
                        </div>
                    </div>
                );
            case 3:
                return (
                    <div className="space-y-6 animate-in slide-in-from-right duration-300">
                        <div className="text-center mb-8">
                            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                <CreditCard size={32} />
                            </div>
                            <h2 className="text-2xl font-bold text-slate-900">Add Payment Method</h2>
                            <p className="text-slate-500">Securely link a card for cashless rides</p>
                        </div>
                        <div className="space-y-3">
                            <button className="w-full p-4 border border-slate-200 rounded-xl flex items-center gap-4 hover:bg-slate-50 transition-colors text-left group">
                                <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center group-hover:bg-emerald-100 group-hover:text-emerald-600 transition-colors">
                                    <CreditCard size={20} />
                                </div>
                                <span className="font-medium text-slate-900">Credit or Debit Card</span>
                            </button>
                            <button className="w-full p-4 border border-slate-200 rounded-xl flex items-center gap-4 hover:bg-slate-50 transition-colors text-left group">
                                <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center group-hover:bg-blue-100 group-hover:text-blue-600 transition-colors">
                                    <span className="font-bold text-xs">UPI</span>
                                </div>
                                <span className="font-medium text-slate-900">UPI / Wallets</span>
                            </button>
                            <button className="w-full p-4 border border-slate-200 rounded-xl flex items-center gap-4 hover:bg-slate-50 transition-colors text-left group">
                                <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center group-hover:bg-orange-100 group-hover:text-orange-600 transition-colors">
                                    <span className="font-bold text-xs">$$</span>
                                </div>
                                <span className="font-medium text-slate-900">Cash</span>
                            </button>
                        </div>
                    </div>
                );
            case 4:
                return (
                    <div className="text-center space-y-6 animate-in zoom-in duration-300">
                        <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
                            <CheckCircle size={48} />
                        </div>
                        <h2 className="text-3xl font-bold text-slate-900">You're all set!</h2>
                        <p className="text-slate-500 text-lg max-w-md mx-auto">
                            Your profile has been created successfully. You are now ready to book your first ride.
                        </p>
                        <div className="pt-8">
                            <Button size="lg" className="w-full max-w-xs mx-auto text-lg h-14 rounded-full shadow-xl shadow-blue-200">
                                Go to Dashboard
                            </Button>
                        </div>
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
            <div className="max-w-xl w-full bg-white rounded-3xl shadow-xl p-8 md:p-12 border border-slate-100 relative overflow-hidden">

                {/* Progress Bar */}
                {step < 4 && (
                    <div className="absolute top-0 left-0 w-full h-2 bg-slate-100">
                        <div
                            className="h-full bg-blue-600 transition-all duration-500 ease-out"
                            style={{ width: `${(step / 3) * 100}%` }}
                        />
                    </div>
                )}

                {/* Back Button */}
                {step > 1 && step < 4 && (
                    <button
                        onClick={prevStep}
                        className="absolute top-8 left-8 text-slate-400 hover:text-slate-600 transition-colors"
                    >
                        <ChevronLeft size={24} />
                    </button>
                )}

                <div className="mt-4">
                    {renderStep()}
                </div>

                {/* Navigation Buttons */}
                {step < 4 && (
                    <div className="mt-10 flex justify-end">
                        <Button
                            onClick={nextStep}
                            size="lg"
                            className="rounded-full px-8"
                        >
                            {step === 3 ? 'Finish Setup' : 'Continue'} <ArrowRight size={18} className="ml-2" />
                        </Button>
                    </div>
                )}
            </div>
        </div>
    );
}
