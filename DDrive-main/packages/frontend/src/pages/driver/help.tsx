import React, { useState } from 'react';
import { DriverLayout } from '@/components/driver/layout/DriverLayout';
import { MessageSquare, FileText, Send, ChevronDown, CheckCircle, Clock } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { ShineButton } from '@/components/ui/ShineButton';

// Dummy Tickets
const TICKETS_DATA = [
    { id: "TCK-9021", issue: "Payout Issue", status: "Open", date: "Today", description: "My payout from yesterday is still pending." },
    { id: "TCK-8901", issue: "Fare Dispute", status: "Resolved", date: "Dec 10", description: "Fare was calculated incorrectly for Trip #TR-8810." },
];

export default function DriverHelp() {
    const [issueType, setIssueType] = useState('Payment Issue');
    const [description, setDescription] = useState('');
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
        // Reset after 3 seconds for demo
        setTimeout(() => {
            setSubmitted(false);
            setDescription('');
        }, 3000);
    };

    return (
        <DriverLayout>
            <div className="max-w-3xl mx-auto p-4 lg:p-8 space-y-8">

                {/* Header */}
                <div>
                    <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">Help & Support</h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400 font-medium mt-2">
                        Raise a ticket or chat with our support team.
                    </p>
                </div>

                {/* Create Ticket Form */}
                <div className="bg-white dark:bg-slate-900 p-6 md:p-8 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-xl shadow-slate-200/50 dark:shadow-none relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50 dark:bg-indigo-900/20 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

                    <h3 className="text-lg font-black text-slate-900 dark:text-white mb-6 relative z-10">Raise a New Ticket</h3>

                    {submitted ? (
                        <div className="bg-emerald-50 dark:bg-emerald-900/20 p-8 rounded-2xl flex flex-col items-center text-center animate-in zoom-in duration-300 border border-emerald-100 dark:border-emerald-900/50">
                            <div className="w-20 h-20 bg-emerald-100 dark:bg-emerald-800 rounded-full flex items-center justify-center mb-4 shadow-sm">
                                <CheckCircle size={40} className="text-emerald-600 dark:text-emerald-400" />
                            </div>
                            <h4 className="text-2xl font-black text-emerald-700 dark:text-emerald-400">Ticket Submitted!</h4>
                            <p className="text-sm text-emerald-600/80 dark:text-emerald-500 max-w-xs mt-2 font-medium">
                                We've received your request (ID: TCK-NEW). Our team will respond within 24 hours.
                            </p>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                            <div>
                                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 ml-1">Issue Type</label>
                                <div className="relative">
                                    <select
                                        value={issueType}
                                        onChange={(e) => setIssueType(e.target.value)}
                                        className="w-full appearance-none bg-slate-50 dark:bg-slate-950 border-0 text-slate-900 dark:text-white rounded-xl px-5 py-4 text-sm font-bold focus:ring-2 focus:ring-indigo-500 outline-none shadow-sm"
                                    >
                                        <option>Payment Issue</option>
                                        <option>App Bug</option>
                                        <option>Ride Dispute</option>
                                        <option>Document Verification</option>
                                        <option>Other</option>
                                    </select>
                                    <ChevronDown size={18} className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 ml-1">Description</label>
                                <textarea
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    placeholder="Describe your issue in detail..."
                                    className="w-full bg-slate-50 dark:bg-slate-950 border-0 text-slate-900 dark:text-white rounded-xl px-5 py-4 text-sm font-bold focus:ring-2 focus:ring-indigo-500 outline-none shadow-sm h-40 resize-none leading-relaxed"
                                    required
                                />
                            </div>

                            <div className="pt-2">
                                <ShineButton
                                    text="SUBMIT TICKET"
                                    type="submit"
                                    className="w-full h-14 rounded-xl font-bold tracking-widest text-base"
                                    bgColor="bg-slate-900 dark:bg-white dark:text-slate-900"
                                />
                            </div>
                        </form>
                    )}
                </div>

                {/* Ticket History */}
                <div>
                    <div className="flex items-center justify-between mb-4 px-2">
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">Recent Tickets</h3>
                        <span className="text-xs font-bold text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-md">{TICKETS_DATA.length} Total</span>
                    </div>

                    <div className="space-y-4">
                        {TICKETS_DATA.map((ticket) => (
                            <div key={ticket.id} className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex items-start justify-between hover:border-slate-200 dark:hover:border-slate-700 transition-colors group cursor-default">
                                <div className="flex gap-4">
                                    <div className="w-12 h-12 rounded-2xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center shrink-0 group-hover:bg-indigo-50 dark:group-hover:bg-indigo-900/20 group-hover:text-indigo-600 transition-colors">
                                        <FileText size={20} className="text-slate-400 group-hover:text-indigo-600" />
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-2 mb-1">
                                            <span className="text-sm font-bold text-slate-900 dark:text-white">{ticket.issue}</span>
                                            <span className="text-[10px] bg-slate-100 dark:bg-slate-800 text-slate-500 px-1.5 py-0.5 rounded font-mono font-bold tracking-tight">{ticket.id}</span>
                                        </div>
                                        <p className="text-xs text-slate-500 line-clamp-1 font-medium">{ticket.description}</p>
                                    </div>
                                </div>
                                <div className="text-right shrink-0">
                                    <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wide mb-1 ${ticket.status === 'Open'
                                        ? 'bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400'
                                        : 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400'
                                        }`}>
                                        {ticket.status === 'Open' ? <Clock size={10} strokeWidth={3} /> : <CheckCircle size={10} strokeWidth={3} />}
                                        {ticket.status}
                                    </div>
                                    <p className="text-[10px] text-slate-400 font-bold">{ticket.date}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </DriverLayout>
    );
}
