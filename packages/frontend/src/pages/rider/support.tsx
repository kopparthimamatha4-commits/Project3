import React, { useState, ReactElement, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { RiderLayout } from '@/components/rider/layout/RiderLayout';
import { Modal } from '@/components/ui/Modal';
import {
    HelpCircle, Phone, Mail, MessageCircle, FileText, ChevronDown, ChevronUp,
    Search, Clock, AlertCircle, CheckCircle, Book, Video, Headphones, X, Send,
    ExternalLink, Play, Download, ArrowRight, Shield, User, Wallet, Navigation,
    Paperclip, Smile, MoreHorizontal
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
    const [selectedVideo, setSelectedVideo] = useState<any>(null);
    const [showVideoModal, setShowVideoModal] = useState(false);
    const [showGuideModal, setShowGuideModal] = useState(false);
    const [selectedGuideTopic, setSelectedGuideTopic] = useState<any>(null);
    const [showTrainingModal, setShowTrainingModal] = useState(false);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    // Email form state
    const [emailSubject, setEmailSubject] = useState('');
    const [emailMessage, setEmailMessage] = useState('');
    const [emailSent, setEmailSent] = useState(false);

    // Chat state
    const [chatMessage, setChatMessage] = useState('');
    const [isAgentTyping, setIsAgentTyping] = useState(false);
    const [attachedFile, setAttachedFile] = useState<File | null>(null);
    const fileInputRef = React.useRef<HTMLInputElement>(null);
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
        { id: '1', title: 'How to Book a Ride', duration: '2:30', embedId: 'pbKnGyIdZlk' },
        { id: '2', title: 'Using Safety Features', duration: '1:45', embedId: 'D8HI7Bg4Dqw' },
        { id: '3', title: 'Adding Payment Methods', duration: '3:20', embedId: 'D8HI7Bg4Dqw' },
        { id: '4', title: 'Scheduling a Ride', duration: '2:15', embedId: 'VSx6o6WKJJw' }
    ];

    const guideTopics = [
        {
            id: '1',
            title: 'Rider Safety Guide',
            icon: Shield,
            content: `Your safety is our priority. Please follow these guidelines:

1. Verify Your Ride: Before entering the vehicle, sempre ensure the license plate and driver photo match the details in your app.
2. Safety Features: Use our in-app SOS button for emergencies. This alerts local authorities and our 24/7 safety team.
3. Share Trip Status: Share your live location with trusted contacts throughout the journey.
4. Seatbelt Policy: For your safety, seatbelts are mandatory for all passengers in D-Drive vehicles.`
        },
        {
            id: '2',
            title: 'Community Guidelines',
            icon: User,
            content: `D-Drive promotes a respectful environment for everyone.

1. Mutual Respect: Treat your driver and their vehicle with care. Harassment or discrimination of any kind is strictly prohibited.
2. Punctuality: Please be ready at your pickup point when the driver arrives to avoid cancellation fees.
3. Cleanliness: Avoid eating or drinking inside the vehicle. Help us keep the car clean for the next rider.
4. Feedback: Rate your trip honestly. This helps us maintain high service standards.`
        },
        {
            id: '3',
            title: 'Fare & Pricing Policy',
            icon: Wallet,
            content: `Transparency is key to our pricing model.

1. Fare Breakdown: Your fare consists of a base rate plus distance and time charges.
2. Tolls & Surcharges: Any tolls incurred during the trip will be added to your final bill.
3. Cancellation Fees: A small fee may apply if you cancel after the driver has reached the pickup point or after a certain wait time.
4. Peak Pricing: During periods of very high demand, prices may increase slightly to ensure more drivers are available.`
        },
        {
            id: '4',
            title: 'Lost & Found Policy',
            icon: HelpCircle,
            content: `If you leave an item in a D-Drive vehicle, follow these steps:

1. Contact Driver Immediately: Use the 'Lost My Item' feature in your trip history to call the driver.
2. Contact Support: If you cannot reach the driver, report the lost item via the app with details of the object.
3. Retrieval: If found, we will coordinate with the driver to safely return your property. Please note that return delivery might involve a small convenience fee for the driver's time.`
        }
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
        if (!chatMessage.trim() && !attachedFile) return;

        const newMessage: ChatMessage = {
            id: Date.now().toString(),
            sender: 'user',
            message: chatMessage + (attachedFile ? `\n(Attached: ${attachedFile.name})` : ''),
            time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
        };

        setChatMessages([...chatMessages, newMessage]);
        setChatMessage('');
        setAttachedFile(null);

        // Simulate professional agent response
        setTimeout(() => {
            setIsAgentTyping(true);
            setTimeout(() => {
                const supportMessage: ChatMessage = {
                    id: (Date.now() + 1).toString(),
                    sender: 'support',
                    message: 'I understand your concern. Please give me a moment to look into this for you.',
                    time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
                };
                setChatMessages(prev => [...prev, supportMessage]);
                setIsAgentTyping(false);
            }, 2000);
        }, 1000);
    };

    return (
        <div className="relative bg-slate-50 dark:bg-slate-950">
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
                                className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-blue-50/50 dark:hover:bg-blue-900/10 hover:border-blue-200 dark:hover:border-blue-800 transition-all text-left group backdrop-blur-sm bg-opacity-50 dark:bg-opacity-50 cursor-pointer"
                            >
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                                            <Phone size={18} className="text-blue-900 dark:text-blue-400" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-semibold text-slate-900 dark:text-white">Call Support</p>
                                            <p className="text-xs text-slate-500 dark:text-slate-400">+91 1800-999-9999</p>
                                        </div>
                                    </div>
                                    <ArrowRight size={16} className="text-slate-400 group-hover:text-blue-900 dark:group-hover:text-blue-400 transition-colors" />
                                </div>
                            </button>
                            <button
                                onClick={() => setShowEmailModal(true)}
                                className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-blue-50/50 dark:hover:bg-blue-900/10 hover:border-blue-200 dark:hover:border-blue-800 transition-all text-left group backdrop-blur-sm bg-opacity-50 dark:bg-opacity-50 cursor-pointer"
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
                                className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-purple-50/50 dark:hover:bg-purple-900/10 hover:border-purple-200 dark:hover:border-purple-800 transition-all text-left group backdrop-blur-sm bg-opacity-50 dark:bg-opacity-50 cursor-pointer"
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
                            <span className="text-blue-600 dark:text-blue-400 font-medium">Online Now</span>
                        </div>
                    </div>

                    {/* Resources Section - Adapted Data for Riders */}
                    <div className="p-6 border-b border-slate-100 dark:border-slate-800 relative z-10">
                        <h2 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">Self Help</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <button
                                onClick={() => setShowVideoModal(true)}
                                className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-left group backdrop-blur-sm bg-opacity-50 dark:bg-opacity-50 cursor-pointer"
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
                                className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-left group backdrop-blur-sm bg-opacity-50 dark:bg-opacity-50 cursor-pointer"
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
                                className="px-4 py-2 rounded-lg bg-blue-900 dark:bg-blue-800 hover:bg-blue-800 dark:hover:bg-blue-700 text-white text-sm font-medium transition-colors cursor-pointer"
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
                        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between relative z-10">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Call Support</h3>
                            <button onClick={() => setShowCallModal(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
                                <X size={20} />
                            </button>
                        </div>
                        <div className="p-6 relative z-10">
                            <div className="text-center mb-6">
                                <div className="w-16 h-16 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center mx-auto mb-4">
                                    <Phone size={32} className="text-blue-900 dark:text-blue-400" />
                                </div>
                                <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">24/7 Support Hotline</p>
                                <p className="text-2xl font-bold text-slate-900 dark:text-white">+91 1800-999-9999</p>
                            </div>
                            <div className="space-y-3">
                                <a
                                    href="tel:+9118009999999"
                                    className="block w-full px-4 py-3 rounded-lg bg-blue-900 dark:bg-blue-800 hover:bg-blue-800 dark:hover:bg-blue-700 text-white text-sm font-medium text-center transition-colors shadow-lg shadow-blue-200/50"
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

            {/* Chat Modal - Redesigned Centered Modal matching user image */}
            {mounted && showChatModal && createPortal(
                <div className="fixed inset-0 z-[100000] flex items-center justify-center p-4 md:p-6">
                    {/* Backdrop */}
                    <div
                        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm pointer-events-auto"
                        onClick={() => setShowChatModal(false)}
                    ></div>

                    {/* Modal Content - Card Shape & Size */}
                    <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 w-full max-w-[400px] h-full max-h-[600px] flex flex-col relative overflow-hidden pointer-events-auto">
                        {/* Redesigned Header */}
                        <div className="bg-white dark:bg-slate-900 p-6 border-b border-slate-100 dark:border-slate-800">
                            <div className="flex items-center justify-between">
                                <div>
                                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">Live Chat</h3>
                                    <div className="flex items-center gap-2">
                                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                                        <p className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold tracking-wide">
                                            Support is online
                                        </p>
                                    </div>
                                </div>
                                <button
                                    onClick={() => setShowChatModal(false)}
                                    className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-full transition-all cursor-pointer"
                                    aria-label="Close Chat"
                                >
                                    <X size={24} />
                                </button>
                            </div>
                        </div>

                        {/* Message Area */}
                        <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-white dark:bg-slate-900">
                            {chatMessages.map((msg) => (
                                <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                                    <div className={`max-w-[85%] ${msg.sender === 'user'
                                        ? 'bg-blue-900 text-white rounded-2xl rounded-tr-none'
                                        : 'bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white rounded-xl shadow-sm'
                                        } p-4`}>
                                        <p className="text-[15px] font-medium leading-relaxed">{msg.message}</p>
                                        <p className={`text-[11px] mt-2 ${msg.sender === 'user' ? 'text-blue-200' : 'text-slate-400 dark:text-slate-500 font-medium'
                                            }`}>
                                            {msg.time}
                                        </p>
                                    </div>
                                </div>
                            ))}

                            {isAgentTyping && (
                                <div className="flex justify-start">
                                    <div className="bg-slate-50 dark:bg-slate-800 text-slate-400 rounded-xl px-5 py-3 border border-slate-100 dark:border-slate-700">
                                        <div className="flex gap-1.5">
                                            <span className="w-2 h-2 bg-slate-300 rounded-full animate-bounce"></span>
                                            <span className="w-2 h-2 bg-slate-300 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                                            <span className="w-2 h-2 bg-slate-300 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Input Area */}
                        <div className="p-6 border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900">
                            {attachedFile && (
                                <div className="mb-3 px-3 flex items-center justify-between bg-blue-50 dark:bg-blue-900/20 py-2 rounded-lg">
                                    <span className="text-[11px] text-blue-600 dark:text-blue-400 font-semibold truncate">
                                        📎 {attachedFile.name}
                                    </span>
                                    <button onClick={() => setAttachedFile(null)} className="text-slate-400 hover:text-red-500">
                                        <X size={14} />
                                    </button>
                                </div>
                            )}
                            <div className="flex items-center gap-3">
                                <div className="flex-1 relative">
                                    <input
                                        type="text"
                                        value={chatMessage}
                                        onChange={(e) => setChatMessage(e.target.value)}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter') {
                                                e.preventDefault();
                                                handleSendChatMessage();
                                            }
                                        }}
                                        placeholder="Type your message..."
                                        className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900/50 dark:text-white transition-all"
                                    />
                                </div>
                                <button
                                    onClick={handleSendChatMessage}
                                    disabled={!chatMessage.trim() && !attachedFile}
                                    className="w-12 h-12 flex items-center justify-center bg-blue-900 hover:bg-blue-800 disabled:opacity-50 text-white rounded-lg transition-all cursor-pointer shadow-sm"
                                >
                                    <Send size={20} className="relative left-[1px]" />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>,
                document.body
            )}

            {/* Video Tutorials Modal */}
            <Modal
                isOpen={showVideoModal}
                onClose={() => {
                    setShowVideoModal(false);
                    setSelectedVideo(null);
                }}
                title="Video Tutorials"
            >
                <div className="overflow-y-auto max-h-[70vh] -mx-6 px-6">
                    {selectedVideo ? (
                        <div className="space-y-4">
                            <div className="aspect-video w-full rounded-2xl overflow-hidden bg-black shadow-lg">
                                <iframe
                                    width="100%"
                                    height="100%"
                                    src={`https://www.youtube.com/embed/${selectedVideo.embedId}?autoplay=1`}
                                    title={selectedVideo.title}
                                    frameBorder="0"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                ></iframe>
                            </div>
                            <button
                                onClick={() => setSelectedVideo(null)}
                                className="text-sm font-semibold text-blue-900 dark:text-blue-400 hover:underline flex items-center gap-2"
                            >
                                <ArrowRight size={16} className="rotate-180" />
                                Back to Tutorials
                            </button>
                        </div>
                    ) : (
                        <div className="space-y-3 pb-2">
                            {videoTutorials.map((video) => (
                                <div
                                    key={video.id}
                                    onClick={() => setSelectedVideo(video)}
                                    className="p-3 rounded-2xl border border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all cursor-pointer group bg-white dark:bg-slate-900 flex items-center gap-4"
                                >
                                    {/* Thumbnail Placeholder */}
                                    <div className="w-32 h-20 rounded-xl bg-slate-200 dark:bg-slate-800 flex items-center justify-center shrink-0 relative overflow-hidden">
                                        <div className="w-8 h-8 rounded-full bg-white/90 flex items-center justify-center shadow-sm">
                                            <Play size={16} className="text-red-600 fill-red-600 relative left-[1px]" />
                                        </div>
                                        <div className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-black/70 text-[10px] text-white font-bold">
                                            {video.duration}
                                        </div>
                                    </div>

                                    <div className="flex-1 min-w-0">
                                        <p className="text-[14px] font-bold text-slate-900 dark:text-white leading-snug group-hover:text-blue-900 dark:group-hover:text-blue-400 transition-colors">
                                            {video.title}
                                        </p>
                                        <p className="text-[12px] text-slate-400 dark:text-slate-500 mt-1 font-medium">
                                            YouTube
                                        </p>
                                    </div>

                                    <div className="p-2 text-slate-300 group-hover:text-blue-900 dark:group-hover:text-blue-400 transition-colors">
                                        <ExternalLink size={18} />
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </Modal>

            {/* Policies/Guide Modal */}
            <Modal
                isOpen={showGuideModal}
                onClose={() => {
                    setShowGuideModal(false);
                    setSelectedGuideTopic(null);
                }}
                title={
                    <div className="flex items-center gap-3">
                        {selectedGuideTopic && (
                            <button
                                onClick={() => setSelectedGuideTopic(null)}
                                className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
                            >
                                <ArrowRight size={20} className="rotate-180" />
                            </button>
                        )}
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                            {selectedGuideTopic ? selectedGuideTopic.title : 'Help Center'}
                        </h3>
                    </div>
                }
            >
                <div className="relative z-10 w-full overflow-y-auto max-h-[70vh] -mx-6 px-6">
                    {selectedGuideTopic ? (
                        <div className="space-y-6 pb-2">
                            <div className="prose prose-slate dark:prose-invert max-w-none">
                                <div className="whitespace-pre-wrap text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
                                    {selectedGuideTopic.content}
                                </div>
                            </div>

                            <div className="pt-6 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                                <p className="text-xs text-slate-400 dark:text-slate-500 font-medium">
                                    Last updated: Jan 2026
                                </p>
                                <button
                                    onClick={() => setSelectedGuideTopic(null)}
                                    className="px-6 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-sm font-bold hover:bg-slate-200 dark:hover:bg-slate-700 transition-all border border-slate-200 dark:border-slate-700"
                                >
                                    Back to Guides
                                </button>
                            </div>
                        </div>
                    ) : (
                        <div className="space-y-3 pb-2">
                            {guideTopics.map((topic) => {
                                const Icon = topic.icon;
                                return (
                                    <div
                                        key={topic.id}
                                        onClick={() => setSelectedGuideTopic(topic)}
                                        className="p-4 rounded-xl border border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all cursor-pointer group bg-white dark:bg-slate-900"
                                    >
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-4">
                                                <div className="w-10 h-10 rounded-full bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400">
                                                    <Icon size={20} />
                                                </div>
                                                <p className="text-[15px] font-bold text-slate-900 dark:text-white group-hover:text-blue-900 dark:group-hover:text-blue-400 transition-colors">
                                                    {topic.title}
                                                </p>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <span className="text-[13px] font-bold text-emerald-600 dark:text-emerald-400 group-hover:translate-x-[-4px] transition-transform">
                                                    Read Guide
                                                </span>
                                                <ArrowRight size={16} className="text-slate-400 group-hover:text-blue-900 dark:group-hover:text-blue-400 transition-all" />
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
            </Modal>
        </div>
    );
}

RiderSupport.getLayout = function getLayout(page: ReactElement) {
    return <RiderLayout>{page}</RiderLayout>;
};
