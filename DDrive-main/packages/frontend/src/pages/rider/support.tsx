import React, { useState, ReactElement } from 'react';
import { RiderLayout } from '@/components/rider/layout/RiderLayout';
import {
    HelpCircle, Phone, Mail, MessageCircle, FileText, ChevronDown, ChevronUp,
    Search, Clock, AlertCircle, CheckCircle, Book, Video, Headphones, X, Send,
    ExternalLink, Play, Download, ArrowRight, Shield, User, Wallet, Navigation
} from 'lucide-react';

interface FAQ {
    id: string;
    question: string;
    answer: string;
    category: string;
}

interface ChatMessage {
    id: string;
    sender: 'user' | 'support';
    message: string;
    time: string;
}

export default function RiderSupport() {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<string>('all');
    const [expandedFAQ, setExpandedFAQ] = useState<string | null>(null);

    // Modal states
    const [showCallModal, setShowCallModal] = useState(false);
    const [showEmailModal, setShowEmailModal] = useState(false);
    const [showChatModal, setShowChatModal] = useState(false);
    const [showVideoModal, setShowVideoModal] = useState(false);
    const [showGuideModal, setShowGuideModal] = useState(false);
    const [showTrainingModal, setShowTrainingModal] = useState(false);

    // Email form state
    const [emailSubject, setEmailSubject] = useState('');
    const [emailMessage, setEmailMessage] = useState('');
    const [emailSent, setEmailSent] = useState(false);

    // Chat state
    const [chatMessage, setChatMessage] = useState('');
    const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
        { id: '1', sender: 'support', message: 'Hi there! How can we assist you today?', time: '10:30 AM' }
    ]);

    const faqs: FAQ[] = [
        {
            id: '1',
            category: 'booking',
            question: 'How do I request a ride?',
            answer: 'Enter your destination in the "Where to?" box on the home screen. Choose your ride type (Standard, Premium, etc.), review the fare, and tap "Confirm Ride". The nearest driver will be assigned to you.'
        },
        {
            id: '2',
            category: 'booking',
            question: 'Can I schedule a ride for later?',
            answer: 'Yes! Tap the clock icon next to the "Where to?" box. Select your desired date and time, then confirm your pickup location and ride type.'
        },
        {
            id: '3',
            category: 'payments',
            question: 'What payment methods are accepted?',
            answer: 'We accept credit/debit cards, UPI, digital wallets (like PayTM, Google Pay), and cash. You can manage your payment methods in the Wallet section.'
        },
        {
            id: '4',
            category: 'safety',
            question: 'How do I share my trip status?',
            answer: 'During a ride, swipe up on the trip card and tap "Share Trip Status". You can send a link to your trusted contacts via WhatsApp, SMS, or other apps.'
        },
        {
            id: '5',
            category: 'safety',
            question: 'What is the SOS button for?',
            answer: 'The SOS button connects you immediately to local emergency services and notifies our safety team. Use this only in emergencies.'
        },
        {
            id: '6',
            category: 'account',
            question: 'How do I change my profile picture?',
            answer: 'Go to Settings > Profile > Edit. Tap on your profile picture to upload a new one or take a photo.'
        },
        {
            id: '7',
            category: 'account',
            question: 'I lost an item in a car. What do I do?',
            answer: 'Go to "Your Trips", select the relevant trip, and tap "I lost an item". We will connect you with the driver. If you cant reach them, contact our support.'
        },
        {
            id: '8',
            category: 'rewards',
            question: 'How do I earn reward points?',
            answer: 'You earn points for every completed ride. Gold members earn 2x points. Points can be redeemed for ride discounts.'
        }
    ];

    const categories = [
        { id: 'all', label: 'All Topics', icon: Book },
        { id: 'booking', label: 'Booking', icon: Navigation },
        { id: 'payments', label: 'Payments', icon: Wallet },
        { id: 'safety', label: 'Safety', icon: Shield },
        { id: 'account', label: 'Account', icon: User },
    ];

    const videoTutorials = [
        { id: '1', title: 'How to Book a Ride', duration: '2:30' },
        { id: '2', title: 'Using Safety Features', duration: '1:45' },
        { id: '3', title: 'Adding Payment Methods', duration: '3:20' },
        { id: '4', title: 'Scheduling a Ride', duration: '2:15' }
    ];

    const guideTopics = [
        { id: '1', title: 'Rider Safety Guide', icon: Shield },
        { id: '2', title: 'Community Guidelines', icon: User },
        { id: '3', title: 'Fare & Pricing Rules', icon: Wallet },
        { id: '4', title: 'Lost & Found Policy', icon: HelpCircle }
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

    const handleSendEmail = () => {
        setEmailSent(true);
        setTimeout(() => {
            setEmailSent(false);
            setEmailSubject('');
            setEmailMessage('');
            setShowEmailModal(false);
        }, 2000);
    };

    const handleSendChatMessage = () => {
        if (!chatMessage.trim()) return;

        const newMessage: ChatMessage = {
            id: Date.now().toString(),
            sender: 'user',
            message: chatMessage,
            time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
        };

        setChatMessages([...chatMessages, newMessage]);
        setChatMessage('');

        // Simulate support response
        setTimeout(() => {
            const supportMessage: ChatMessage = {
                id: (Date.now() + 1).toString(),
                sender: 'support',
                message: 'Thanks for reaching out! A support agent will be with you shortly.',
                time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
            };
            setChatMessages(prev => [...prev, supportMessage]);
        }, 1500);
    };

    return (
        <div className="h-full relative overflow-y-auto bg-slate-50 dark:bg-slate-950 z-0">
            {/* Header */}
            <div className="relative p-5 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
                <div className="relative z-10">
                    <h1 className="text-xl font-bold text-slate-900 dark:text-white">Help & Support</h1>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                        Find answers and contact support
                    </p>
                </div>

                {/* Polished Premium Wave Blob */}
                <div className="absolute top-0 right-0 h-full w-1/2 pointer-events-none overflow-hidden">
                    <svg viewBox="0 0 500 200" preserveAspectRatio="none" className="w-full h-full absolute top-0 right-0 text-sky-100/50 dark:text-sky-900/20 fill-current">
                        <defs>
                            <linearGradient id="header-gradient-support" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" style={{ stopColor: 'rgb(224 242 254)' }} />
                                <stop offset="100%" style={{ stopColor: 'rgb(219 234 254)' }} />
                            </linearGradient>
                        </defs>
                        <path d="M500 0H0C20 60 120 180 280 140C400 110 460 200 500 200V0Z" fill="url(#header-gradient-support)" />
                    </svg>
                </div>
            </div>

            <div className="max-w-7xl mx-auto p-5 pb-20">
                {/* Single Encompassing Card */}
                <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 relative overflow-hidden">
                    {/* Blobs converted to blue/purple for User theme */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl -ml-16 -mb-16 pointer-events-none"></div>

                    {/* Quick Contact Section */}
                    <div className="p-6 border-b border-slate-100 dark:border-slate-800 relative z-10">
                        <h2 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">Quick Contact</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                            <button
                                onClick={() => setShowCallModal(true)}
                                className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-emerald-50/50 dark:hover:bg-emerald-900/10 hover:border-emerald-200 dark:hover:border-emerald-800 transition-all text-left group backdrop-blur-sm bg-opacity-50 dark:bg-opacity-50"
                            >
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
                                            <Phone size={18} className="text-emerald-600 dark:text-emerald-400" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-semibold text-slate-900 dark:text-white">Call Support</p>
                                            <p className="text-xs text-slate-500 dark:text-slate-400">+91 1800-999-9999</p>
                                        </div>
                                    </div>
                                    <ArrowRight size={16} className="text-slate-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors" />
                                </div>
                            </button>
                            <button
                                onClick={() => setShowEmailModal(true)}
                                className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-blue-50/50 dark:hover:bg-blue-900/10 hover:border-blue-200 dark:hover:border-blue-800 transition-all text-left group backdrop-blur-sm bg-opacity-50 dark:bg-opacity-50"
                            >
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                                            <Mail size={18} className="text-blue-600 dark:text-blue-400" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-semibold text-slate-900 dark:text-white">Email Us</p>
                                            <p className="text-xs text-slate-500 dark:text-slate-400">help@ddrive.com</p>
                                        </div>
                                    </div>
                                    <ArrowRight size={16} className="text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors" />
                                </div>
                            </button>
                            <button
                                onClick={() => setShowChatModal(true)}
                                className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-purple-50/50 dark:hover:bg-purple-900/10 hover:border-purple-200 dark:hover:border-purple-800 transition-all text-left group backdrop-blur-sm bg-opacity-50 dark:bg-opacity-50"
                            >
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
                                            <MessageCircle size={18} className="text-purple-600 dark:text-purple-400" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-semibold text-slate-900 dark:text-white">Live Chat</p>
                                            <p className="text-xs text-slate-500 dark:text-slate-400">Instant support</p>
                                        </div>
                                    </div>
                                    <ArrowRight size={16} className="text-slate-400 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors" />
                                </div>
                            </button>
                        </div>
                    </div>

                    {/* Support Hours - Identical to Driver App */}
                    <div className="p-6 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 relative z-10">
                        <div className="flex items-center gap-2 text-sm">
                            <Clock size={16} className="text-slate-500 dark:text-slate-400" />
                            <span className="text-slate-600 dark:text-slate-400">Support Hours:</span>
                            <span className="font-semibold text-slate-900 dark:text-white">24/7 Available</span>
                            <span className="text-slate-500 dark:text-slate-400">•</span>
                            <span className="text-emerald-600 dark:text-emerald-400 font-medium">Online Now</span>
                        </div>
                    </div>

                    {/* Resources Section - Adapted Data for Riders */}
                    <div className="p-6 border-b border-slate-100 dark:border-slate-800 relative z-10">
                        <h2 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">Self Help</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <button
                                onClick={() => setShowVideoModal(true)}
                                className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-left group backdrop-blur-sm bg-opacity-50 dark:bg-opacity-50"
                            >
                                <div className="flex items-center justify-between">
                                    <div className="flex items-start gap-3">
                                        <Video size={18} className="text-slate-600 dark:text-slate-400 mt-0.5" />
                                        <div>
                                            <p className="text-sm font-semibold text-slate-900 dark:text-white mb-1">App Tutorials</p>
                                            <p className="text-xs text-slate-500 dark:text-slate-400">How to book, schedule & more</p>
                                        </div>
                                    </div>
                                    <ArrowRight size={14} className="text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300 transition-colors flex-shrink-0" />
                                </div>
                            </button>
                            <button
                                onClick={() => setShowGuideModal(true)}
                                className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-left group backdrop-blur-sm bg-opacity-50 dark:bg-opacity-50"
                            >
                                <div className="flex items-center justify-between">
                                    <div className="flex items-start gap-3">
                                        <Book size={18} className="text-slate-600 dark:text-slate-400 mt-0.5" />
                                        <div>
                                            <p className="text-sm font-semibold text-slate-900 dark:text-white mb-1">Knowledge Base</p>
                                            <p className="text-xs text-slate-500 dark:text-slate-400">Policies & Safety Guidelines</p>
                                        </div>
                                    </div>
                                    <ArrowRight size={14} className="text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300 transition-colors flex-shrink-0" />
                                </div>
                            </button>
                        </div>
                    </div>

                    {/* FAQ Section */}
                    <div className="p-6 relative z-10">
                        <h2 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">Frequently Asked Questions</h2>

                        {/* Search */}
                        <div className="mb-4">
                            <div className="relative">
                                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                                <input
                                    type="text"
                                    placeholder="Search help articles..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full pl-10 pr-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-900"
                                />
                            </div>
                        </div>

                        {/* Category Filter - Using Blue for Active State matching Rider App */}
                        <div className="mb-4 flex gap-2 flex-wrap">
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
                                        <Icon size={12} />
                                        {cat.label}
                                    </button>
                                );
                            })}
                        </div>

                        {/* FAQ List */}
                        {filteredFAQs.length === 0 ? (
                            <div className="text-center py-12">
                                <HelpCircle size={48} className="mx-auto mb-4 text-slate-300 dark:text-slate-700" />
                                <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-1">No results found</h3>
                                <p className="text-xs text-slate-500 dark:text-slate-400">
                                    Try adjusting your search or category filter
                                </p>
                            </div>
                        ) : (
                            <div className="space-y-2">
                                {filteredFAQs.map((faq) => (
                                    <div
                                        key={faq.id}
                                        className="border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden backdrop-blur-sm bg-opacity-50 dark:bg-opacity-50"
                                    >
                                        <button
                                            onClick={() => toggleFAQ(faq.id)}
                                            className="w-full p-4 flex items-center justify-between text-left hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                                        >
                                            <span className="text-sm font-semibold text-slate-900 dark:text-white pr-4">
                                                {faq.question}
                                            </span>
                                            {expandedFAQ === faq.id ? (
                                                <ChevronUp size={18} className="text-slate-500 dark:text-slate-400 flex-shrink-0" />
                                            ) : (
                                                <ChevronDown size={18} className="text-slate-500 dark:text-slate-400 flex-shrink-0" />
                                            )}
                                        </button>
                                        {expandedFAQ === faq.id && (
                                            <div className="px-4 pb-4 pt-0">
                                                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed border-t border-slate-100 dark:border-slate-800 pt-3 mt-1">
                                                    {faq.answer}
                                                </p>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Still Need Help */}
                    <div className="p-6 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 relative z-10">
                        <div className="text-center">
                            <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-2">Still need help?</h3>
                            <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
                                Our support team is available 24/7 to assist you
                            </p>
                            <button
                                onClick={() => setShowChatModal(true)}
                                className="px-4 py-2 rounded-lg bg-blue-900 dark:bg-blue-800 hover:bg-blue-800 dark:hover:bg-blue-700 text-white text-sm font-medium transition-colors"
                            >
                                Contact Support
                            </button>
                        </div>
                    </div>

                </div>
            </div>

            {/* Call Modal */}
            {showCallModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 w-full max-w-md relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl -ml-10 -mt-10 pointer-events-none"></div>

                        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between relative z-10">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Call Support</h3>
                            <button onClick={() => setShowCallModal(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
                                <X size={20} />
                            </button>
                        </div>
                        <div className="p-6 relative z-10">
                            <div className="text-center mb-6">
                                <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center mx-auto mb-4">
                                    <Phone size={32} className="text-emerald-600 dark:text-emerald-400" />
                                </div>
                                <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">24/7 Support Hotline</p>
                                <p className="text-2xl font-bold text-slate-900 dark:text-white">+91 1800-999-9999</p>
                            </div>
                            <div className="space-y-3">
                                <a
                                    href="tel:+9118009999999"
                                    className="block w-full px-4 py-3 rounded-lg bg-emerald-600 dark:bg-emerald-500 hover:bg-emerald-700 dark:hover:bg-emerald-600 text-white text-sm font-medium text-center transition-colors"
                                >
                                    Call Now
                                </a>
                                <button
                                    onClick={() => setShowCallModal(false)}
                                    className="w-full px-4 py-3 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-sm font-medium transition-colors"
                                >
                                    Cancel
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Email Modal */}
            {showEmailModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 w-full max-w-2xl max-h-[90vh] overflow-y-auto relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none"></div>

                        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between sticky top-0 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm z-20">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Email Support</h3>
                            <button onClick={() => setShowEmailModal(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
                                <X size={20} />
                            </button>
                        </div>
                        <div className="p-6 relative z-10 w-full">
                            {emailSent ? (
                                <div className="text-center py-8">
                                    <div className="w-16 h-16 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center mx-auto mb-4">
                                        <CheckCircle size={32} className="text-blue-600 dark:text-blue-400" />
                                    </div>
                                    <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Email Sent!</h4>
                                    <p className="text-sm text-slate-600 dark:text-slate-400">
                                        We'll respond within 24 hours
                                    </p>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">Subject</label>
                                        <input
                                            type="text"
                                            value={emailSubject}
                                            onChange={(e) => setEmailSubject(e.target.value)}
                                            placeholder="Enter subject..."
                                            className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-900"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">Message</label>
                                        <textarea
                                            value={emailMessage}
                                            onChange={(e) => setEmailMessage(e.target.value)}
                                            placeholder="Describe your issue..."
                                            rows={6}
                                            className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-900 resize-none"
                                        />
                                    </div>
                                    <div className="flex gap-3">
                                        <button
                                            onClick={handleSendEmail}
                                            disabled={!emailSubject || !emailMessage}
                                            className="flex-1 px-4 py-3 rounded-lg bg-blue-900 dark:bg-blue-800 hover:bg-blue-800 dark:hover:bg-blue-700 text-white text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                        >
                                            <Send size={16} />
                                            Send Email
                                        </button>
                                        <button
                                            onClick={() => setShowEmailModal(false)}
                                            className="px-4 py-3 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-sm font-medium transition-colors"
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

            {/* Chat Modal */}
            {showChatModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 w-full max-w-2xl h-[600px] flex flex-col relative overflow-hidden">
                        <div className="absolute bottom-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-3xl -mr-10 -mb-10 pointer-events-none"></div>

                        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between relative z-10">
                            <div>
                                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Live Chat</h3>
                                <p className="text-xs text-emerald-600 dark:text-emerald-400 flex items-center gap-1 mt-1">
                                    <span className="w-2 h-2 rounded-full bg-emerald-600 dark:bg-emerald-400"></span>
                                    Support is online
                                </p>
                            </div>
                            <button onClick={() => setShowChatModal(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
                                <X size={20} />
                            </button>
                        </div>
                        <div className="flex-1 overflow-y-auto p-6 space-y-4 relative z-10 w-full">
                            {chatMessages.map((msg) => (
                                <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                                    <div className={`max-w-[70%] ${msg.sender === 'user' ? 'bg-blue-900 dark:bg-blue-800 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white'} rounded-lg p-3`}>
                                        <p className="text-sm">{msg.message}</p>
                                        <p className={`text-xs mt-1 ${msg.sender === 'user' ? 'text-blue-200 dark:text-blue-300' : 'text-slate-500 dark:text-slate-400'}`}>
                                            {msg.time}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="p-6 border-t border-slate-100 dark:border-slate-800 relative z-10">
                            <div className="flex gap-3">
                                <input
                                    type="text"
                                    value={chatMessage}
                                    onChange={(e) => setChatMessage(e.target.value)}
                                    onKeyPress={(e) => e.key === 'Enter' && handleSendChatMessage()}
                                    placeholder="Type your message..."
                                    className="flex-1 px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-900"
                                />
                                <button
                                    onClick={handleSendChatMessage}
                                    disabled={!chatMessage.trim()}
                                    className="px-4 py-2 rounded-lg bg-blue-900 dark:bg-blue-800 hover:bg-blue-800 dark:hover:bg-blue-700 text-white text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                                >
                                    <Send size={16} />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Video Tutorials Modal */}
            {showVideoModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 w-full max-w-2xl max-h-[90vh] overflow-y-auto relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/10 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none"></div>

                        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between sticky top-0 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm z-20">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Video Tutorials</h3>
                            <button onClick={() => setShowVideoModal(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
                                <X size={20} />
                            </button>
                        </div>
                        <div className="p-6 relative z-10 w-full">
                            <div className="space-y-3">
                                {videoTutorials.map((video) => (
                                    <div key={video.id} className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer group backdrop-blur-sm bg-opacity-50 dark:bg-opacity-50">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-lg bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                                                    <Play size={18} className="text-red-600 dark:text-red-400" />
                                                </div>
                                                <div>
                                                    <p className="text-sm font-semibold text-slate-900 dark:text-white">{video.title}</p>
                                                    <p className="text-xs text-slate-500 dark:text-slate-400">{video.duration}</p>
                                                </div>
                                            </div>
                                            <ExternalLink size={16} className="text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300" />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Policies/Guide Modal */}
            {showGuideModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 w-full max-w-2xl max-h-[90vh] overflow-y-auto relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none"></div>

                        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between sticky top-0 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm z-20">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Knowledge Base</h3>
                            <button onClick={() => setShowGuideModal(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
                                <X size={20} />
                            </button>
                        </div>
                        <div className="p-6 relative z-10 w-full">
                            <div className="space-y-3">
                                {guideTopics.map((topic) => {
                                    const Icon = topic.icon;
                                    return (
                                        <div key={topic.id} className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer group backdrop-blur-sm bg-opacity-50 dark:bg-opacity-50">
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-3">
                                                    <Icon size={18} className="text-slate-600 dark:text-slate-400" />
                                                    <p className="text-sm font-semibold text-slate-900 dark:text-white">{topic.title}</p>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <Download size={14} className="text-slate-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400" />
                                                    <ExternalLink size={14} className="text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300" />
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

RiderSupport.getLayout = function getLayout(page: ReactElement) {
    return <RiderLayout>{page}</RiderLayout>;
};
