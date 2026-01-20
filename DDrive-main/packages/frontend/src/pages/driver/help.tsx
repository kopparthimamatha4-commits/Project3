
import React, { useState } from 'react';
import { DriverLayout } from '@/components/driver/layout/DriverLayout';
import {
    HelpCircle, Phone, Mail, MessageCircle, FileText, ChevronDown, ChevronUp,
    Search, Clock, AlertCircle, CheckCircle, Book, Video, Headphones, X, Send,
    ExternalLink, Play, Download, ArrowRight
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

export default function HelpSupport() {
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
        { id: '1', sender: 'support', message: 'Hello! How can I help you today?', time: '10:30 AM' }
    ]);

    const faqs: FAQ[] = [
        {
            id: '1',
            category: 'earnings',
            question: 'How do I request a payout?',
            answer: 'Go to the Earnings page and click on "Request Payout" button. Enter the amount you want to withdraw (minimum ₹500) and confirm. The payout will be processed within 1-2 business days to your registered bank account.'
        },
        {
            id: '2',
            category: 'earnings',
            question: 'When will I receive my earnings?',
            answer: 'Earnings are credited to your wallet immediately after trip completion. You can request a payout anytime, and it will be transferred to your bank account within 1-2 business days.'
        },
        {
            id: '3',
            category: 'trips',
            question: 'How do I accept a ride request?',
            answer: 'When you receive a ride request notification, tap "Accept" within 30 seconds. You will see the pickup location and passenger details. Navigate to the pickup point using the in-app navigation.'
        },
        {
            id: '4',
            category: 'trips',
            question: 'Can I cancel a trip after accepting?',
            answer: 'Yes, but frequent cancellations may affect your acceptance rate and eligibility for bonuses. Only cancel if absolutely necessary. Your cancellation rate should stay below 10%.'
        },
        {
            id: '5',
            category: 'account',
            question: 'How do I update my bank details?',
            answer: 'Go to Profile → Bank Details → Add/Update Bank Details. Enter your account information and verify with OTP. Changes will be reflected within 24 hours after verification.'
        },
        {
            id: '6',
            category: 'account',
            question: 'How do I upload or renew documents?',
            answer: 'Navigate to Documents page, select the document type you want to upload/renew, click "Upload" or "Replace", choose the file, and submit. Our team will verify within 24-48 hours.'
        },
        {
            id: '7',
            category: 'membership',
            question: 'What are the benefits of Gold membership?',
            answer: 'Gold membership offers 12% commission (vs 18% standard), priority support, exclusive bonuses, and advanced analytics. Upgrade from your Profile page for ₹999/month.'
        },
        {
            id: '8',
            category: 'membership',
            question: 'How do I upgrade my membership?',
            answer: 'Go to Profile page, find the Membership section, click "Upgrade to Gold" or "Upgrade to Premium", choose your payment method, and complete the payment. Benefits activate immediately.'
        },
        {
            id: '9',
            category: 'technical',
            question: 'The app is not working properly. What should I do?',
            answer: 'Try these steps: 1) Close and restart the app, 2) Check your internet connection, 3) Update to the latest version, 4) Clear app cache, 5) If issue persists, contact support with details.'
        },
        {
            id: '10',
            category: 'technical',
            question: 'How do I enable location services?',
            answer: 'Go to your phone Settings → Apps → D-Drive → Permissions → Location → Allow all the time. This is required for accepting rides and navigation.'
        }
    ];

    const categories = [
        { id: 'all', label: 'All Topics', icon: Book },
        { id: 'earnings', label: 'Earnings & Payouts', icon: FileText },
        { id: 'trips', label: 'Trips & Rides', icon: HelpCircle },
        { id: 'account', label: 'Account & Profile', icon: AlertCircle },
        { id: 'membership', label: 'Membership', icon: CheckCircle },
        { id: 'technical', label: 'Technical Issues', icon: AlertCircle }
    ];

    const videoTutorials = [
        { id: '1', title: 'Getting Started with D-Drive', duration: '5:30' },
        { id: '2', title: 'How to Accept Rides', duration: '3:45' },
        { id: '3', title: 'Managing Your Earnings', duration: '4:20' },
        { id: '4', title: 'Document Upload Guide', duration: '6:15' }
    ];

    const guideTopics = [
        { id: '1', title: 'Driver Onboarding Process', icon: CheckCircle },
        { id: '2', title: 'Earning & Commission Structure', icon: FileText },
        { id: '3', title: 'Safety Guidelines', icon: AlertCircle },
        { id: '4', title: 'App Features & Navigation', icon: Book }
    ];

    const trainingModules = [
        { id: '1', title: 'Customer Service Excellence', progress: 75 },
        { id: '2', title: 'Safe Driving Practices', progress: 100 },
        { id: '3', title: 'Route Optimization', progress: 45 },
        { id: '4', title: 'Conflict Resolution', progress: 0 }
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
                message: 'Thank you for your message. Our team is reviewing your query and will respond shortly.',
                time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
            };
            setChatMessages(prev => [...prev, supportMessage]);
        }, 1500);
    };

    return (
        <>
            <div className="h-full overflow-y-auto bg-slate-50 dark:bg-slate-950">
                {/* Header */}
                <div className="p-5 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
                    <h1 className="text-xl font-bold text-slate-900 dark:text-white">Help & Support</h1>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                        Get help with your account, trips, and earnings
                    </p>
                </div>

                <div className="max-w-7xl mx-auto p-5">
                    {/* Single Encompassing Card */}
                    <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 relative overflow-hidden">
                        {/* Blobs */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
                        <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl -ml-16 -mb-16 pointer-events-none"></div>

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
                                                <p className="text-sm font-semibold text-slate-900 dark:text-white">Call Us</p>
                                                <p className="text-xs text-slate-500 dark:text-slate-400">+91 1800-123-4567</p>
                                            </div>
                                        </div>
                                        <ArrowRight size={16} className="text-slate-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors" />
                                    </div>
                                </button>
                                <button
                                    onClick={() => setShowEmailModal(true)}
                                    className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-emerald-50/50 dark:hover:bg-emerald-900/10 hover:border-emerald-200 dark:hover:border-emerald-800 transition-all text-left group backdrop-blur-sm bg-opacity-50 dark:bg-opacity-50"
                                >
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                                                <Mail size={18} className="text-blue-600 dark:text-blue-400" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-semibold text-slate-900 dark:text-white">Email Us</p>
                                                <p className="text-xs text-slate-500 dark:text-slate-400">support@ddrive.com</p>
                                            </div>
                                        </div>
                                        <ArrowRight size={16} className="text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors" />
                                    </div>
                                </button>
                                <button
                                    onClick={() => setShowChatModal(true)}
                                    className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-emerald-50/50 dark:hover:bg-emerald-900/10 hover:border-emerald-200 dark:hover:border-emerald-800 transition-all text-left group backdrop-blur-sm bg-opacity-50 dark:bg-opacity-50"
                                >
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
                                                <MessageCircle size={18} className="text-purple-600 dark:text-purple-400" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-semibold text-slate-900 dark:text-white">Live Chat</p>
                                                <p className="text-xs text-slate-500 dark:text-slate-400">Chat with support</p>
                                            </div>
                                        </div>
                                        <ArrowRight size={16} className="text-slate-400 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors" />
                                    </div>
                                </button>
                            </div>
                        </div>

                        {/* Support Hours */}
                        <div className="p-6 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 relative z-10">
                            <div className="flex items-center gap-2 text-sm">
                                <Clock size={16} className="text-slate-500 dark:text-slate-400" />
                                <span className="text-slate-600 dark:text-slate-400">Support Hours:</span>
                                <span className="font-semibold text-slate-900 dark:text-white">24/7 Available</span>
                                <span className="text-slate-500 dark:text-slate-400">•</span>
                                <span className="text-emerald-600 dark:text-emerald-400 font-medium">Online Now</span>
                            </div>
                        </div>

                        {/* Resources Section */}
                        <div className="p-6 border-b border-slate-100 dark:border-slate-800 relative z-10">
                            <h2 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">Resources</h2>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                                <button
                                    onClick={() => setShowVideoModal(true)}
                                    className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-left group backdrop-blur-sm bg-opacity-50 dark:bg-opacity-50"
                                >
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-start gap-3">
                                            <Video size={18} className="text-slate-600 dark:text-slate-400 mt-0.5" />
                                            <div>
                                                <p className="text-sm font-semibold text-slate-900 dark:text-white mb-1">Video Tutorials</p>
                                                <p className="text-xs text-slate-500 dark:text-slate-400">Learn how to use the app</p>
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
                                                <p className="text-sm font-semibold text-slate-900 dark:text-white mb-1">Driver Guide</p>
                                                <p className="text-xs text-slate-500 dark:text-slate-400">Complete documentation</p>
                                            </div>
                                        </div>
                                        <ArrowRight size={14} className="text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300 transition-colors flex-shrink-0" />
                                    </div>
                                </button>
                                <button
                                    onClick={() => setShowTrainingModal(true)}
                                    className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-left group backdrop-blur-sm bg-opacity-50 dark:bg-opacity-50"
                                >
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-start gap-3">
                                            <Headphones size={18} className="text-slate-600 dark:text-slate-400 mt-0.5" />
                                            <div>
                                                <p className="text-sm font-semibold text-slate-900 dark:text-white mb-1">Training Center</p>
                                                <p className="text-xs text-slate-500 dark:text-slate-400">Improve your skills</p>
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
                                        placeholder="Search for help..."
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        className="w-full pl-10 pr-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-700"
                                    />
                                </div>
                            </div>

                            {/* Category Filter */}
                            <div className="mb-4 flex gap-2 flex-wrap">
                                {categories.map((cat) => {
                                    const Icon = cat.icon;
                                    return (
                                        <button
                                            key={cat.id}
                                            onClick={() => setSelectedCategory(cat.id)}
                                            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center gap-1 ${selectedCategory === cat.id
                                                ? 'bg-emerald-800 dark:bg-emerald-700 text-white'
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
                                                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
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
                                    className="px-4 py-2 rounded-lg bg-emerald-800 dark:bg-emerald-700 hover:bg-emerald-900 dark:hover:bg-emerald-800 text-white text-sm font-medium transition-colors"
                                >
                                    Contact Support
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Call Modal */}
            {showCallModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 w-full max-w-md relative overflow-hidden">
                        {/* Blob in Modal */}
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
                                <p className="text-2xl font-bold text-slate-900 dark:text-white">+91 1800-123-4567</p>
                            </div>
                            <div className="space-y-3">
                                <a
                                    href="tel:+911800123456"
                                    className="block w-full px-4 py-3 rounded-lg bg-emerald-800 dark:bg-emerald-700 hover:bg-emerald-900 dark:hover:bg-emerald-800 text-white text-sm font-medium text-center transition-colors"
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
                        {/* Blob in Modal */}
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
                                    <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center mx-auto mb-4">
                                        <CheckCircle size={32} className="text-emerald-600 dark:text-emerald-400" />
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
                                            className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-700"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">Message</label>
                                        <textarea
                                            value={emailMessage}
                                            onChange={(e) => setEmailMessage(e.target.value)}
                                            placeholder="Describe your issue..."
                                            rows={6}
                                            className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-700 resize-none"
                                        />
                                    </div>
                                    <div className="flex gap-3">
                                        <button
                                            onClick={handleSendEmail}
                                            disabled={!emailSubject || !emailMessage}
                                            className="flex-1 px-4 py-3 rounded-lg bg-emerald-800 dark:bg-emerald-700 hover:bg-emerald-900 dark:hover:bg-emerald-800 text-white text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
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
                        {/* Blob in Modal */}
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
                                    <div className={`max-w-[70%] ${msg.sender === 'user' ? 'bg-emerald-800 dark:bg-emerald-700 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white'} rounded-lg p-3`}>
                                        <p className="text-sm">{msg.message}</p>
                                        <p className={`text-xs mt-1 ${msg.sender === 'user' ? 'text-emerald-200 dark:text-emerald-300' : 'text-slate-500 dark:text-slate-400'}`}>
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
                                    className="flex-1 px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-700"
                                />
                                <button
                                    onClick={handleSendChatMessage}
                                    disabled={!chatMessage.trim()}
                                    className="px-4 py-2 rounded-lg bg-emerald-800 dark:bg-emerald-700 hover:bg-emerald-900 dark:hover:bg-emerald-800 text-white text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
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
                        {/* Blob in Modal */}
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

            {/* Driver Guide Modal */}
            {showGuideModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 w-full max-w-2xl max-h-[90vh] overflow-y-auto relative overflow-hidden">
                        {/* Blob in Modal */}
                        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none"></div>

                        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between sticky top-0 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm z-20">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Driver Guide</h3>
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

            {/* Training Center Modal */}
            {showTrainingModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 w-full max-w-2xl max-h-[90vh] overflow-y-auto relative overflow-hidden">
                        {/* Blob in Modal */}
                        <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-500/10 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none"></div>

                        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between sticky top-0 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm z-20">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Training Center</h3>
                            <button onClick={() => setShowTrainingModal(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
                                <X size={20} />
                            </button>
                        </div>
                        <div className="p-6 relative z-10 w-full">
                            <div className="space-y-4">
                                {trainingModules.map((module) => (
                                    <div key={module.id} className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer backdrop-blur-sm bg-opacity-50 dark:bg-opacity-50">
                                        <div className="flex items-center justify-between mb-3">
                                            <p className="text-sm font-semibold text-slate-900 dark:text-white">{module.title}</p>
                                            <span className="text-xs font-medium text-slate-600 dark:text-slate-400">{module.progress}%</span>
                                        </div>
                                        <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                                            <div
                                                className="bg-emerald-600 dark:bg-emerald-500 h-2 rounded-full transition-all"
                                                style={{ width: `${module.progress}%` }}
                                            ></div>
                                        </div>
                                        {module.progress === 100 && (
                                            <div className="flex items-center gap-1 mt-2 text-xs text-emerald-600 dark:text-emerald-400">
                                                <CheckCircle size={12} />
                                                Completed
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}

HelpSupport.getLayout = function getLayout(page: React.ReactElement) {
    return <DriverLayout>{page}</DriverLayout>;
};
