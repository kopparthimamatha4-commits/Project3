import React, { useState } from 'react';
import { useRouter } from 'next/router';
import { RiderLayout } from '@/components/rider/layout/RiderLayout';
import { FaArrowLeft, FaComments, FaPhoneAlt, FaEnvelope, FaChevronDown, FaChevronUp, FaExclamationCircle } from 'react-icons/fa';

export default function Help() {
    const router = useRouter();
    const [openFaq, setOpenFaq] = useState<number | null>(null);
    const [showIssueModal, setShowIssueModal] = useState(false);

    const faqs = [
        { id: 1, q: 'How do I cancel a ride?', a: 'You can cancel a ride from the "Finding Driver" screen or the "Driver Matched" screen by tapping the Cancel button.' },
        { id: 2, q: 'How is the fare calculated?', a: 'Fares are based on distance, time, and traffic conditions. You see the upfront price before booking.' },
        { id: 3, q: 'My driver was rude, what do I do?', a: 'We take safety seriously. Please report the issue using the "Report an Issue" button below.' },
        { id: 4, q: 'Can I change my payment method?', a: 'Yes, go to Account > Payment to manage your payment methods.' },
    ];

    const toggleFaq = (id: number) => {
        setOpenFaq(openFaq === id ? null : id);
    };

    return (
        <RiderLayout showHeader={false}>
            <div className="min-h-screen bg-slate-50 pb-20">
                {/* Header */}
                <div className="bg-white px-4 py-3 flex items-center gap-3 border-b border-slate-100 sticky top-0 z-10">
                    <button
                        onClick={() => router.back()}
                        className="p-2 -ml-2 rounded-full hover:bg-slate-50 transition-colors text-slate-700"
                    >
                        <FaArrowLeft size={16} />
                    </button>
                    <h1 className="text-sm font-bold text-slate-900">Help & Support</h1>
                </div>

                <div className="p-4 space-y-6">
                    {/* A. Quick Actions / Contact */}
                    <div className="grid grid-cols-3 gap-3">
                        <button className="bg-white p-3 rounded-xl border border-slate-100 shadow-sm flex flex-col items-center justify-center gap-2 active:scale-95 transition-transform">
                            <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center">
                                <FaComments size={16} />
                            </div>
                            <span className="text-[10px] font-bold text-slate-700">Chat</span>
                        </button>
                        <button className="bg-white p-3 rounded-xl border border-slate-100 shadow-sm flex flex-col items-center justify-center gap-2 active:scale-95 transition-transform">
                            <div className="w-10 h-10 rounded-full bg-green-50 text-green-600 flex items-center justify-center">
                                <FaPhoneAlt size={16} />
                            </div>
                            <span className="text-[10px] font-bold text-slate-700">Call</span>
                        </button>
                        <button className="bg-white p-3 rounded-xl border border-slate-100 shadow-sm flex flex-col items-center justify-center gap-2 active:scale-95 transition-transform">
                            <div className="w-10 h-10 rounded-full bg-orange-50 text-orange-600 flex items-center justify-center">
                                <FaEnvelope size={16} />
                            </div>
                            <span className="text-[10px] font-bold text-slate-700">Email</span>
                        </button>
                    </div>

                    {/* Report Issue Action */}
                    <button
                        onClick={() => setShowIssueModal(true)}
                        className="w-full bg-slate-900 text-white p-4 rounded-xl shadow-lg shadow-slate-200 flex items-center justify-between active:scale-98 transition-transform"
                    >
                        <div className="flex items-center gap-3">
                            <FaExclamationCircle size={18} className="text-yellow-400" />
                            <div className="text-left">
                                <div className="text-sm font-bold">Report an Issue</div>
                                <div className="text-[10px] text-slate-300">Problem with a recent ride?</div>
                            </div>
                        </div>
                        <div className="bg-white/10 px-3 py-1 rounded-lg text-[10px] font-bold">Start</div>
                    </button>

                    {/* B. FAQs */}
                    <div>
                        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Frequently Asked Questions</h3>
                        <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden divide-y divide-slate-50">
                            {faqs.map(faq => (
                                <div key={faq.id}>
                                    <button
                                        onClick={() => toggleFaq(faq.id)}
                                        className="w-full p-4 flex items-center justify-between text-left hover:bg-slate-50 transition-colors"
                                    >
                                        <span className="text-xs font-bold text-slate-900 pr-4">{faq.q}</span>
                                        {openFaq === faq.id ? <FaChevronUp size={10} className="text-slate-400 shrink-0" /> : <FaChevronDown size={10} className="text-slate-400 shrink-0" />}
                                    </button>
                                    {openFaq === faq.id && (
                                        <div className="px-4 pb-4 text-[11px] text-slate-500 font-medium leading-relaxed bg-slate-50 border-t border-slate-100">
                                            {faq.a}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Report Issue Modal */}
                {showIssueModal && (
                    <div className="fixed inset-0 bg-black/50 z-50 flex items-end">
                        <div className="bg-white w-full rounded-t-3xl p-5 animate-in slide-in-from-bottom duration-300 h-[80vh] flex flex-col">
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="text-sm font-bold text-slate-900">Select Issue Type</h3>
                                <button onClick={() => setShowIssueModal(false)} className="text-xs text-slate-500 font-bold">Cancel</button>
                            </div>

                            <div className="flex-1 overflow-y-auto space-y-2">
                                {['Driver did not arrive', 'Overcharged', 'Vehicle condition', 'Safety concern', 'Items lost', 'Other'].map(issue => (
                                    <button key={issue} className="w-full p-4 text-left border border-slate-100 rounded-xl text-sm font-bold text-slate-700 hover:bg-slate-50 transition-colors">
                                        {issue}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </RiderLayout>
    );
}
