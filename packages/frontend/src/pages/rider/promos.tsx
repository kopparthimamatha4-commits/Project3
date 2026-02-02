import React, { useState } from 'react';
import { RiderLayout } from '@/components/rider/layout/RiderLayout';
import { Tag, Copy, Check, ChevronRight, Gift, Percent } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export default function RiderPromos() {
    const [copiedCode, setCopiedCode] = useState<string | null>(null);
    const [inputCode, setInputCode] = useState('');
    const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
    const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

    const handleCopy = (code: string) => {
        navigator.clipboard.writeText(code);
        setCopiedCode(code);
        setTimeout(() => setCopiedCode(null), 2000);
    };

    const handleApply = () => {
        if (!inputCode) return;

        // Simulate validation
        const validCodes = ['WELCOME50', 'HDRIVE20', 'AIRPORT100'];
        if (validCodes.includes(inputCode.toUpperCase())) {
            setAppliedPromo(inputCode.toUpperCase());
            setMessage({ type: 'success', text: `Promo code ${inputCode.toUpperCase()} applied successfully!` });
            setInputCode('');
        } else {
            setMessage({ type: 'error', text: 'Invalid promo code. Please try again.' });
        }

        setTimeout(() => setMessage(null), 3000);
    };

    const promos = [
        { code: 'WELCOME50', discount: '50% OFF', desc: 'Get 50% off on your first 3 rides', max: 'Max ₹100', expiry: 'Expires in 2 days', color: 'from-blue-500 to-blue-600' },
        { code: 'HDRIVE20', discount: '20% OFF', desc: 'Flat 20% off on all city rides', max: 'Max ₹50', expiry: 'Valid till Sunday', color: 'from-purple-500 to-purple-600' },
        { code: 'AIRPORT100', discount: '₹100 OFF', desc: 'Save on your next airport drop', max: 'Min ride ₹500', expiry: 'Valid for 1 month', color: 'from-emerald-500 to-emerald-600' },
        { code: 'WEEKEND30', discount: '30% OFF', desc: 'Special weekend offer for you', max: 'Max ₹75', expiry: 'Valid Sat-Sun', color: 'from-orange-500 to-orange-600' },
        { code: 'NIGHTRIDE', discount: '15% OFF', desc: 'Late night rides made cheaper', max: '11 PM - 5 AM', expiry: 'Valid daily', color: 'from-indigo-500 to-indigo-600' },
    ];

    const [showTermsModal, setShowTermsModal] = useState(false);
    const [selectedRepoTerms, setSelectedRepoTerms] = useState<string | null>(null);

    const handleViewTerms = (code: string) => {
        setSelectedRepoTerms(code);
        setShowTermsModal(true);
    };

    return (
        <RiderLayout>
            <div className="min-h-full p-4 lg:p-8 bg-slate-50 relative">
                <div className="max-w-7xl mx-auto space-y-8">

                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div>
                            <h1 className="text-2xl font-bold text-slate-900">Promo Codes</h1>
                            <p className="text-slate-500">Unlock exclusive discounts and offers</p>
                        </div>

                        {/* Enter Code Input */}
                        <div className="flex gap-2 w-full md:w-auto">
                            <input
                                type="text"
                                placeholder="Enter promo code"
                                value={inputCode}
                                onChange={(e) => setInputCode(e.target.value)}
                                className="px-4 py-2 h-10 bg-white border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 transition-all uppercase font-bold text-slate-900 placeholder:font-normal placeholder:normal-case w-full md:w-64"
                            />
                            <Button onClick={handleApply} className="h-10 rounded-lg">Apply</Button>
                        </div>
                    </div>

                    {message && (
                        <div className={`p-4 rounded-lg border ${message.type === 'success' ? 'bg-green-50 border-green-100 text-green-700' : 'bg-red-50 border-red-100 text-red-700'} animate-in slide-in-from-top-2`}>
                            <p className="font-medium flex items-center gap-2">
                                {message.type === 'success' ? <Check size={18} /> : null}
                                {message.text}
                            </p>
                        </div>
                    )}

                    {/* Promos Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {promos.map((promo) => (
                            <div key={promo.code} className="bg-white rounded-lg border border-slate-200 overflow-hidden shadow-sm hover:shadow-lg transition-all group relative">
                                {/* Decorative Background */}
                                <div className={`h-24 bg-gradient-to-r ${promo.color} relative overflow-hidden`}>
                                    <div className="absolute -right-6 -top-6 w-24 h-24 bg-white/10 rounded-full blur-2xl"></div>
                                    <div className="absolute -left-6 -bottom-6 w-24 h-24 bg-black/10 rounded-full blur-2xl"></div>
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <h3 className="text-3xl font-bold text-white tracking-tight">{promo.discount}</h3>
                                    </div>
                                </div>

                                <div className="p-6">
                                    <div className="flex justify-between items-start mb-4">
                                        <div>
                                            <p className="font-bold text-slate-900 text-lg mb-1">{promo.desc}</p>
                                            <p className="text-xs text-slate-500 font-medium">{promo.max} • {promo.expiry}</p>
                                        </div>
                                    </div>

                                    <div className="bg-slate-50 border border-dashed border-slate-300 rounded-lg p-3 flex justify-between items-center group-hover:border-blue-300 transition-colors">
                                        <span className="font-mono font-bold text-slate-700 tracking-wider">{promo.code}</span>
                                        <button
                                            onClick={() => handleCopy(promo.code)}
                                            className="text-slate-400 hover:text-blue-600 transition-colors p-1.5 hover:bg-white rounded-lg"
                                            title="Copy Code"
                                        >
                                            {copiedCode === promo.code ? <Check size={18} className="text-green-600" /> : <Copy size={18} />}
                                        </button>
                                    </div>

                                    <div className="mt-4 pt-4 border-t border-slate-100 flex justify-between items-center">
                                        <button
                                            onClick={() => handleViewTerms(promo.code)}
                                            className="text-xs font-bold text-slate-400 hover:text-slate-600 underline decoration-slate-300 hover:decoration-slate-500 underline-offset-2 transition-all"
                                        >
                                            Terms & Conditions
                                        </button>
                                        <button
                                            onClick={() => {
                                                setInputCode(promo.code);
                                                window.scrollTo({ top: 0, behavior: 'smooth' });
                                            }}
                                            className="text-sm font-bold text-blue-600 hover:underline"
                                        >
                                            Use Code
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                </div>

                {/* Terms Modal */}
                {showTermsModal && (
                    <div className="fixed inset-0 bg-black/50 backdrop-blur-[2px] z-50 flex items-center justify-center p-4">
                        <div className="bg-white rounded-xl shadow-2xl max-w-md w-full overflow-hidden">
                            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                                <div>
                                    <h3 className="font-bold text-lg text-slate-900">Terms & Conditions</h3>
                                    <p className="text-xs text-slate-500 font-medium">Code: {selectedRepoTerms}</p>
                                </div>
                                <button
                                    onClick={() => setShowTermsModal(false)}
                                    className="p-2 hover:bg-slate-100 rounded-full text-slate-400 hover:text-slate-600 transition-colors"
                                >
                                    ✕
                                </button>
                            </div>
                            <div className="p-6 max-h-[60vh] overflow-y-auto">
                                <ul className="space-y-4 text-sm text-slate-600 list-disc pl-4">
                                    <li>This offer is valid only for users in standard service areas.</li>
                                    <li>The discount is capped at the maximum value specified in the promo card.</li>
                                    <li>Cannot be clubbed with other offers or wallet promotions.</li>
                                    <li>Rider reserves the right to modify or cancel the offer at any time.</li>
                                    <li>Valid on select ride categories (Mini, Sedan, SUV).</li>
                                    <li>Expiry date applies as per the promotional period.</li>
                                </ul>
                            </div>
                            <div className="p-4 border-t border-slate-100 bg-slate-50">
                                <button
                                    onClick={() => setShowTermsModal(false)}
                                    className="w-full bg-slate-900 text-white font-bold py-3 rounded-lg hover:bg-slate-800 transition-colors"
                                >
                                    I Understand
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </RiderLayout>
    );
}
