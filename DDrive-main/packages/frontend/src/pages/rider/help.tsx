import React, { useState } from 'react';
import { RiderLayout } from '@/components/rider/layout/RiderLayout';
import {
    HelpCircle, MessageCircle, Phone, Mail, ChevronDown, ChevronUp,
    Send, X, Check, Search, Book, Wallet, Shield, User, AlertCircle
} from 'lucide-react';

interface FAQ {
    id: string;
    category: string;
    question: string;
    answer: string;
}

interface SupportTicket {
    id: string;
    subject: string;
    status: 'open' | 'resolved' | 'pending';
    date: string;
}

export default function RiderHelp() {
    const [expandedFAQ, setExpandedFAQ] = useState<string | null>(null);
    const [showContactModal, setShowContactModal] = useState(false);
    const [showTicketModal, setShowTicketModal] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [ticketSubject, setTicketSubject] = useState('');
    const [ticketMessage, setTicketMessage] = useState('');
    const [ticketCategory, setTicketCategory] = useState('');
    const [ticketSubmitted, setTicketSubmitted] = useState(false);

    const faqs: FAQ[] = [
        {
            id: '1',
            category: 'booking',
            question: 'How do I book a ride?',
            answer: 'To book a ride, go to the Dashboard, enter your destination in the search bar, select your pickup location, choose your vehicle type, and confirm your booking. You can also use the "Book a Ride" button.'
        },
        {
            id: '2',
            category: 'booking',
            question: 'Can I schedule a ride in advance?',
            answer: 'Yes! When booking a ride, select the "Schedule for Later" option and choose your preferred date and time. The driver will be assigned closer to your scheduled time.'
        },
        {
            id: '3',
            category: 'booking',
            question: 'How do I cancel a ride?',
            answer: 'You can cancel a ride from the "My Rides" section. Open the ride details and click the "Cancel Ride" button. Note that cancellation charges may apply based on the timing.'
        },
        {
            id: '4',
            category: 'payment',
            question: 'What payment methods are accepted?',
            answer: 'We accept Wallet, UPI, Credit/Debit Cards, and Cash. You can manage your payment methods in the Wallet section.'
        },
        {
            id: '5',
            category: 'payment',
            question: 'How do I add money to my wallet?',
            answer: 'Go to the Wallet section, click "Add Money", enter the amount, select your payment method, and confirm. The money will be added instantly.'
        },
        {
            id: '6',
            category: 'payment',
            question: 'Can I get a refund for a cancelled ride?',
            answer: 'Yes, if you cancel within the free cancellation window, you will receive a full refund to your wallet. Late cancellations may incur charges.'
        },
        {
            id: '7',
            category: 'safety',
            question: 'How do I ensure my safety during a ride?',
            answer: 'Share your ride details with friends/family, verify the driver and vehicle details before boarding, and use the in-app emergency SOS feature if needed.'
        },
        {
            id: '8',
            category: 'safety',
            question: 'What is the SOS feature?',
            answer: 'The SOS feature allows you to quickly alert emergency contacts and our support team if you feel unsafe. It shares your live location and ride details.'
        },
        {
            id: '9',
            category: 'account',
            question: 'How do I update my profile information?',
            answer: 'Go to the Profile section, click the "Edit" button, update your information (name, email, phone), and save your changes.'
        },
        {
            id: '10',
            category: 'account',
            question: 'How do I add saved places?',
            answer: 'In the Profile section, go to "Saved Places", click "Add Place", enter the label and address, and save. You can add Home, Office, and other frequently visited locations.'
        }
    ];

    const tickets: SupportTicket[] = [
        { id: 'TKT-001', subject: 'Payment issue with ride #R-1234', status: 'resolved', date: 'Dec 20, 2025' },
        { id: 'TKT-002', subject: 'Driver did not arrive', status: 'open', date: 'Dec 22, 2025' }
    ];

    const categories = [
        { id: 'all', label: 'All', icon: HelpCircle },
        { id: 'booking', label: 'Booking', icon: Book },
        { id: 'payment', label: 'Payment', icon: Wallet },
        { id: 'safety', label: 'Safety', icon: Shield },
        { id: 'account', label: 'Account', icon: User }
    ];

    const filteredFAQs = faqs.filter(faq => {
        const matchesCategory = selectedCategory === 'all' || faq.category === selectedCategory;
        const matchesSearch = searchQuery === '' ||
            faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
            faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    const toggleFAQ = (id: string) => {
        setExpandedFAQ(expandedFAQ === id ? null : id);
    };

    const handleSubmitTicket = () => {
        if (!ticketSubject || !ticketMessage || !ticketCategory) {
            alert('Please fill all fields');
            return;
        }
        setTicketSubmitted(true);
        setTimeout(() => {
            setTicketSubmitted(false);
            setShowTicketModal(false);
            setTicketSubject('');
            setTicketMessage('');
            setTicketCategory('');
        }, 2000);
    };

    return (
        <>
            <div className="h-full overflow-y-auto bg-slate-50 dark:bg-slate-950">
                {/* Header */}
                <div className="p-5 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
                    <h1 className="text-xl font-bold text-slate-900 dark:text-white">Help & Support</h1>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                        Get help with your rides and account
                    </p>
                </div>

                <div className="max-w-7xl mx-auto p-5">
                    {/* Single Encompassing Card */}
                    <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800">

                        {/* Quick Contact Section */}
                        <div className="p-6 border-b border-slate-100 dark:border-slate-800">
                            <h2 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">Quick Contact</h2>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                                <button
                                    onClick={() => setShowContactModal(true)}
                                    className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-blue-50/50 dark:hover:bg-blue-900/10 hover:border-blue-200 dark:hover:border-blue-800 transition-all text-center group"
                                >
                                    <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                                        <MessageCircle size={20} className="text-blue-600 dark:text-blue-400" />
                                    </div>
                                    <p className="text-sm font-semibold text-slate-900 dark:text-white mb-1">Live Chat</p>
                                    <p className="text-xs text-slate-500 dark:text-slate-400">Chat with support</p>
                                </button>
                                <button className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-blue-50/50 dark:hover:bg-blue-900/10 hover:border-blue-200 dark:hover:border-blue-800 transition-all text-center group">
                                    <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                                        <Phone size={20} className="text-emerald-600 dark:text-emerald-400" />
                                    </div>
                                    <p className="text-sm font-semibold text-slate-900 dark:text-white mb-1">Call Us</p>
                                    <p className="text-xs text-slate-500 dark:text-slate-400">1800-123-4567</p>
                                </button>
                                <button className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-blue-50/50 dark:hover:bg-blue-900/10 hover:border-blue-200 dark:hover:border-blue-800 transition-all text-center group">
                                    <div className="w-12 h-12 rounded-full bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                                        <Mail size={20} className="text-purple-600 dark:text-purple-400" />
                                    </div>
                                    <p className="text-sm font-semibold text-slate-900 dark:text-white mb-1">Email</p>
                                    <p className="text-xs text-slate-500 dark:text-slate-400">support@ddrive.com</p>
                                </button>
                            </div>
                        </div>

                        {/* Support Tickets Section */}
                        <div className="p-6 border-b border-slate-100 dark:border-slate-800">
                            <div className="flex items-center justify-between mb-4">
                                <h2 className="text-sm font-semibold text-slate-900 dark:text-white">My Support Tickets</h2>
                                <button
                                    onClick={() => setShowTicketModal(true)}
                                    className="px-3 py-1.5 rounded-lg bg-blue-900 dark:bg-blue-800 hover:bg-blue-950 dark:hover:bg-blue-900 text-white text-xs font-medium transition-colors flex items-center gap-1"
                                >
                                    <Send size={14} />
                                    New Ticket
                                </button>
                            </div>
                            {tickets.length === 0 ? (
                                <div className="text-center py-8">
                                    <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mx-auto mb-3">
                                        <AlertCircle size={24} className="text-slate-400" />
                                    </div>
                                    <p className="text-sm text-slate-500 dark:text-slate-400">No support tickets</p>
                                </div>
                            ) : (
                                <div className="space-y-3">
                                    {tickets.map((ticket) => (
                                        <div
                                            key={ticket.id}
                                            className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-blue-50/30 dark:hover:bg-blue-900/5 transition-colors"
                                        >
                                            <div className="flex items-start justify-between">
                                                <div className="flex-1">
                                                    <div className="flex items-center gap-2 mb-1">
                                                        <span className="text-xs font-mono font-semibold text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">
                                                            {ticket.id}
                                                        </span>
                                                        <span className={`text-xs font-medium px-2 py-0.5 rounded ${ticket.status === 'resolved'
                                                            ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400'
                                                            : ticket.status === 'open'
                                                                ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
                                                                : 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400'
                                                            }`}>
                                                            {ticket.status.charAt(0).toUpperCase() + ticket.status.slice(1)}
                                                        </span>
                                                    </div>
                                                    <p className="text-sm font-semibold text-slate-900 dark:text-white mb-1">
                                                        {ticket.subject}
                                                    </p>
                                                    <p className="text-xs text-slate-500 dark:text-slate-400">{ticket.date}</p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* FAQ Section */}
                        <div className="p-6">
                            <h2 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">Frequently Asked Questions</h2>

                            {/* Search */}
                            <div className="mb-4">
                                <div className="relative">
                                    <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                                    <input
                                        type="text"
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        placeholder="Search FAQs..."
                                        className="w-full pl-10 pr-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-900 dark:focus:ring-blue-800"
                                    />
                                </div>
                            </div>

                            {/* Categories */}
                            <div className="flex flex-wrap gap-2 mb-4">
                                {categories.map((cat) => {
                                    const Icon = cat.icon;
                                    return (
                                        <button
                                            key={cat.id}
                                            onClick={() => setSelectedCategory(cat.id)}
                                            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center gap-1 ${selectedCategory === cat.id
                                                ? 'bg-blue-900 dark:bg-blue-800 text-white'
                                                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                                                }`}
                                        >
                                            <Icon size={14} />
                                            {cat.label}
                                        </button>
                                    );
                                })}
                            </div>

                            {/* FAQ List */}
                            <div className="space-y-3">
                                {filteredFAQs.length === 0 ? (
                                    <div className="text-center py-8">
                                        <p className="text-sm text-slate-500 dark:text-slate-400">No FAQs found</p>
                                    </div>
                                ) : (
                                    filteredFAQs.map((faq) => (
                                        <div
                                            key={faq.id}
                                            className="rounded-lg border border-slate-200 dark:border-slate-700 overflow-hidden"
                                        >
                                            <button
                                                onClick={() => toggleFAQ(faq.id)}
                                                className="w-full p-4 flex items-center justify-between hover:bg-blue-50/30 dark:hover:bg-blue-900/5 transition-colors"
                                            >
                                                <p className="text-sm font-semibold text-slate-900 dark:text-white text-left">
                                                    {faq.question}
                                                </p>
                                                {expandedFAQ === faq.id ? (
                                                    <ChevronUp size={18} className="text-slate-400 flex-shrink-0 ml-2" />
                                                ) : (
                                                    <ChevronDown size={18} className="text-slate-400 flex-shrink-0 ml-2" />
                                                )}
                                            </button>
                                            {expandedFAQ === faq.id && (
                                                <div className="px-4 pb-4 border-t border-slate-100 dark:border-slate-800 pt-3">
                                                    <p className="text-sm text-slate-600 dark:text-slate-400">
                                                        {faq.answer}
                                                    </p>
                                                </div>
                                            )}
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Contact Modal */}
            {showContactModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 w-full max-w-md">
                        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Live Chat</h3>
                            <button onClick={() => setShowContactModal(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
                                <X size={20} />
                            </button>
                        </div>
                        <div className="p-6">
                            <div className="text-center py-8">
                                <div className="w-16 h-16 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center mx-auto mb-4">
                                    <MessageCircle size={32} className="text-blue-600 dark:text-blue-400" />
                                </div>
                                <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Start Live Chat</h4>
                                <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">
                                    Connect with our support team instantly
                                </p>
                                <button className="px-6 py-2 rounded-lg bg-blue-900 dark:bg-blue-800 hover:bg-blue-950 dark:hover:bg-blue-900 text-white text-sm font-medium transition-colors">
                                    Start Chat
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* New Ticket Modal */}
            {showTicketModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 w-full max-w-md">
                        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Create Support Ticket</h3>
                            <button onClick={() => setShowTicketModal(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
                                <X size={20} />
                            </button>
                        </div>
                        <div className="p-6">
                            {ticketSubmitted ? (
                                <div className="text-center py-8">
                                    <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center mx-auto mb-4">
                                        <Check size={32} className="text-emerald-600 dark:text-emerald-400" />
                                    </div>
                                    <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Ticket Submitted!</h4>
                                    <p className="text-sm text-slate-600 dark:text-slate-400">
                                        We'll get back to you within 24 hours
                                    </p>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">Category</label>
                                        <select
                                            value={ticketCategory}
                                            onChange={(e) => setTicketCategory(e.target.value)}
                                            className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-900 dark:focus:ring-blue-800"
                                        >
                                            <option value="">Select category</option>
                                            <option value="booking">Booking Issue</option>
                                            <option value="payment">Payment Issue</option>
                                            <option value="safety">Safety Concern</option>
                                            <option value="account">Account Issue</option>
                                            <option value="other">Other</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">Subject</label>
                                        <input
                                            type="text"
                                            value={ticketSubject}
                                            onChange={(e) => setTicketSubject(e.target.value)}
                                            placeholder="Brief description of your issue"
                                            className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-900 dark:focus:ring-blue-800"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">Message</label>
                                        <textarea
                                            value={ticketMessage}
                                            onChange={(e) => setTicketMessage(e.target.value)}
                                            placeholder="Describe your issue in detail..."
                                            rows={4}
                                            className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-900 dark:focus:ring-blue-800"
                                        />
                                    </div>
                                    <div className="flex gap-3 pt-2">
                                        <button
                                            onClick={handleSubmitTicket}
                                            className="flex-1 px-4 py-2 rounded-lg bg-blue-900 dark:bg-blue-800 hover:bg-blue-950 dark:hover:bg-blue-900 text-white text-sm font-medium transition-colors"
                                        >
                                            Submit Ticket
                                        </button>
                                        <button
                                            onClick={() => setShowTicketModal(false)}
                                            className="px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-sm font-medium transition-colors"
                                        >
                                            Cancel
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}

RiderHelp.getLayout = function getLayout(page: React.ReactElement) {
    return <RiderLayout>{page}</RiderLayout>;
};
