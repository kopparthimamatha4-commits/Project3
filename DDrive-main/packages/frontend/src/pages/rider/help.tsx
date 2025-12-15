import React, { useState, useEffect } from 'react';
import { RiderLayout } from '@/components/rider/layout/RiderLayout';
import { AlertTriangle, Car, CreditCard, User, Gift, MessageSquare, Phone, Mail, ArrowLeft, Send, X, Plus, Minus, MessageCircle, ExternalLink, Clock, ChevronRight, Search, HelpCircle } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { api } from '../../services/api';
import { useRouter } from 'next/router';

interface HelpTopic {
    id: string;
    title: string;
    description: string;
    articleCount: number;
    icon: string;
    articles: { id: string; title: string, content: string }[];
}

interface FAQ {
    id: string;
    question: string;
    answer: string;
}

interface HelpData {
    topics: HelpTopic[];
    faqs: FAQ[];
    canned_responses: string[];
    inbox_templates: { subject: string; body: string }[];
}

interface ChatMessage {
    text: string;
    isUser: boolean;
    time: string;
}

export default function HelpCenter() {
    const router = useRouter();
    const [data, setData] = useState<HelpData | null>(null);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');

    // Modal States
    const [activeModal, setActiveModal] = useState<'NONE' | 'CHAT' | 'CALL' | 'EMAIL' | 'SAFETY' | 'TOPIC'>('NONE');
    const [selectedTopic, setSelectedTopic] = useState<HelpTopic | null>(null);

    // FAQ State
    const [expandedFaqId, setExpandedFaqId] = useState<string | null>(null);

    // Chat State
    const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
        { text: "Hi! I'm D-Bot, your virtual assistant. How can I help you today?", isUser: false, time: 'Now' }
    ]);
    const [chatInput, setChatInput] = useState('');
    const [isBotTyping, setIsBotTyping] = useState(false);

    // Email State
    const [selectedTemplate, setSelectedTemplate] = useState<number | null>(null);
    const [emailSubject, setEmailSubject] = useState('');
    const [emailBody, setEmailBody] = useState('');

    // Safety Report State
    const [safetyIssueType, setSafetyIssueType] = useState('');
    const [safetyDescription, setSafetyDescription] = useState('');
    const [submittingReport, setSubmittingReport] = useState(false);

    // Fetch help data
    useEffect(() => {
        const fetchHelpData = async () => {
            try {
                const result = await api.get('/data/help');
                setData(result);
            } catch (error) {
                console.error('Failed to load help center data', error);
                // Fallback data
                setData({
                    topics: [
                        {
                            id: 'trips', title: 'Trips & Fares', description: 'Booking, pricing & ride details', articleCount: 12, icon: 'Car', articles: [
                                { id: 't1', title: 'How to book a ride', content: 'Open the app, enter your destination, select vehicle type, and confirm booking.' },
                                { id: 't2', title: 'Understanding surge pricing', content: 'Surge pricing activates during high demand periods to ensure availability.' }
                            ]
                        },
                        {
                            id: 'payment', title: 'Payments & Wallet', description: 'Cards, wallet, refunds & receipts', articleCount: 8, icon: 'CreditCard', articles: [
                                { id: 'p1', title: 'Adding money to wallet', content: 'Go to Wallet section, click Add Money, enter amount and select payment method.' }
                            ]
                        },
                        { id: 'account', title: 'Account & Profile', description: 'Settings, privacy & security', articleCount: 5, icon: 'User', articles: [] },
                        { id: 'rewards', title: 'Rewards & Referrals', description: 'Earn points & invite friends', articleCount: 4, icon: 'Gift', articles: [] }
                    ],
                    faqs: [
                        { id: 'f1', question: 'How do I book a ride?', answer: 'Enter your destination on the home screen, select a vehicle type, and tap "Confirm Booking".' },
                        { id: 'f2', question: 'Can I schedule a ride for later?', answer: 'Yes, tap the clock icon on the booking screen to schedule a ride for a future time.' },
                        { id: 'f3', question: 'What if I leave an item in the vehicle?', answer: 'Go to your trip history, select the ride, and use "Report Lost Item" to contact the driver.' },
                        { id: 'f4', question: 'How do I contact my driver?', answer: 'Once a driver is assigned, you can call or message them directly through the app.' },
                        { id: 'f5', question: 'Is my payment information secure?', answer: 'Yes, we use bank-level encryption to protect all payment information.' }
                    ],
                    canned_responses: ['Booking Issue', 'Payment Problem', 'Driver Complaint', 'App Not Working', 'Lost Item'],
                    inbox_templates: [
                        { subject: 'Payment Dispute', body: 'I was charged incorrectly for my recent ride. Please review the fare.' },
                        { subject: 'Safety Concern', body: 'I want to report a safety incident that occurred during my trip.' },
                        { subject: 'Driver Feedback', body: 'I have feedback about my driver\'s behavior.' },
                        { subject: 'App Issue', body: 'I am experiencing technical issues with the application.' }
                    ]
                });
            } finally {
                setLoading(false);
            }
        };
        fetchHelpData();
    }, []);

    // Icon mapper
    const getIcon = (name: string) => {
        const icons: Record<string, any> = {
            'Car': Car,
            'CreditCard': CreditCard,
            'User': User,
            'Gift': Gift
        };
        return icons[name] || HelpCircle;
    };

    // Chat bot logic
    const handleChatSend = async () => {
        if (!chatInput.trim()) return;

        const userMessage: ChatMessage = {
            text: chatInput,
            isUser: true,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };

        setChatMessages(prev => [...prev, userMessage]);
        setChatInput('');
        setIsBotTyping(true);

        // Simple bot responses
        setTimeout(() => {
            let botReply = "I'm here to help! Could you provide more details about your issue?";
            const input = userMessage.text.toLowerCase();

            if (input.includes('book') || input.includes('ride')) {
                botReply = "To book a ride: Open the app homepage, enter your destination, choose your vehicle, and tap 'Book Now'. Need help with anything else?";
            } else if (input.includes('pay') || input.includes('money') || input.includes('wallet')) {
                botReply = "For wallet issues: Go to Payments & Wallet section. You can add money, view transactions, or manage payment methods. What specifically do you need help with?";
            } else if (input.includes('cancel')) {
                botReply = "To cancel a ride: Tap the 'Cancel Ride' button on your active booking screen. Note: Cancellation fees may apply if driver is nearby.";
            } else if (input.includes('driver') || input.includes('contact')) {
                botReply = "You can call or message your driver once they accept your ride. Look for the contact icons on your active ride screen.";
            } else if (input.includes('lost') || input.includes('item') || input.includes('forget')) {
                botReply = "For lost items: Go to your ride history, select the trip, and use 'Report Lost Item'. We'll help you connect with the driver.";
            } else if (input.includes('refund') || input.includes('charge')) {
                botReply = "For fare disputes or refunds: Please use the 'Email Support' option to submit your concern with trip details. Our team will review within 24 hours.";
            } else if (input.includes('hello') || input.includes('hi') || input.includes('hey')) {
                botReply = "Hello! 👋 I'm here to help with any questions about D-Drive. What can I assist you with?";
            } else if (input.includes('thank')) {
                botReply = "You're welcome! Feel free to reach out anytime you need help. Have a great day! 😊";
            }

            const botMessage: ChatMessage = {
                text: botReply,
                isUser: false,
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            };

            setChatMessages(prev => [...prev, botMessage]);
            setIsBotTyping(false);
        }, 1200);
    };

    // Quick reply handler
    const handleQuickReply = (text: string) => {
        setChatInput(text);
    };

    // Email handler with backend submission
    const handleEmailSubmit = async () => {
        if (!emailSubject.trim() || !emailBody.trim()) {
            alert('Please fill in both subject and body.');
            return;
        }

        try {
            await api.post('/data/help/email', {
                userId: '1',
                subject: emailSubject,
                body: emailBody,
                timestamp: new Date().toISOString()
            });

            const mailtoLink = `mailto:support@ddrive.com?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
            window.open(mailtoLink, '_blank');

            setActiveModal('NONE');
            setEmailSubject('');
            setEmailBody('');
            setSelectedTemplate(null);
        } catch (error) {
            console.error('Error submitting email:', error);
            alert('Failed to submit email request. Please try again.');
        }
    };

    // Safety report handler
    const handleSafetySubmit = async () => {
        if (!safetyIssueType || !safetyDescription.trim()) {
            alert('Please select an issue type and provide details.');
            return;
        }

        setSubmittingReport(true);
        try {
            const response = await api.post('/data/help/safety', {
                userId: '1',
                issueType: safetyIssueType,
                description: safetyDescription,
                timestamp: new Date().toISOString()
            });

            alert(response.message || 'Safety report submitted successfully. Our team will contact you shortly.');
            setActiveModal('NONE');
            setSafetyIssueType('');
            setSafetyDescription('');
        } catch (error) {
            console.error('Error submitting safety report:', error);
            alert('Failed to submit safety report. For urgent matters, please call emergency services immediately.');
        } finally {
            setSubmittingReport(false);
        }
    };

    // FAQ toggle
    const toggleFaq = (id: string) => {
        setExpandedFaqId(expandedFaqId === id ? null : id);
    };

    // Template selection
    const handleTemplateSelect = (index: number) => {
        if (data?.inbox_templates[index]) {
            const template = data.inbox_templates[index];
            setSelectedTemplate(index);
            setEmailSubject(template.subject);
            setEmailBody(template.body);
        }
    };

    if (loading) {
        return (
            <RiderLayout>
                <div className="flex items-center justify-center min-h-screen bg-white dark:bg-slate-950">
                    <div className="text-center">
                        <div className="w-12 h-12 border-4 border-slate-200 dark:border-slate-800 border-t-[#1A3A86] rounded-full animate-spin mx-auto mb-4"></div>
                        <p className="text-sm text-slate-500 dark:text-slate-400">Loading Help Center...</p>
                    </div>
                </div>
            </RiderLayout>
        );
    }

    if (!data) return null;

    return (
        <RiderLayout>
            <div className="min-h-screen bg-white dark:bg-slate-950">
                {/* Header Section */}
                <div className="bg-[#1A3A86] dark:bg-slate-900 text-white px-6 py-10 border-b-4 border-[#152e6b] dark:border-slate-800">
                    <div className="max-w-5xl mx-auto">
                        <h1 className="text-3xl font-bold mb-2">Help & Support Center</h1>
                        <p className="text-blue-100 dark:text-slate-400 text-sm">Get instant help or browse our resources</p>

                        {/* Search Bar */}
                        <div className="mt-6 relative">
                            <input
                                type="text"
                                placeholder="Search for help articles, FAQs..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full px-4 py-3 pl-12 bg-white dark:bg-slate-800 text-slate-900 dark:text-white border-2 border-transparent focus:border-white dark:focus:border-slate-600 rounded-none outline-none text-sm"
                            />
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        </div>
                    </div>
                </div>

                <div className="max-w-5xl mx-auto px-6 py-8 space-y-8">
                    {/* Quick Actions - Support Channels */}
                    <section>
                        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Quick Support</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {/* Live Chat */}
                            <button
                                onClick={() => setActiveModal('CHAT')}
                                className="bg-[#1A3A86] dark:bg-slate-800 text-white p-6 rounded-none border-2 border-[#1A3A86] dark:border-slate-700 hover:bg-[#152e6b] dark:hover:bg-slate-700 transition-all group"
                            >
                                <div className="flex items-start justify-between mb-3">
                                    <div className="w-12 h-12 bg-white/10 dark:bg-white/5 flex items-center justify-center rounded-none">
                                        <MessageSquare size={24} />
                                    </div>
                                    <ChevronRight size={20} className="opacity-50 group-hover:opacity-100 transition-opacity" />
                                </div>
                                <h3 className="font-bold text-lg mb-1 text-left">Live Chat</h3>
                                <p className="text-sm text-blue-100 dark:text-slate-400 text-left">Chat with D-Bot instantly</p>
                            </button>

                            {/* Call Support */}
                            <button
                                onClick={() => setActiveModal('CALL')}
                                className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white p-6 rounded-none border-2 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition-all group"
                            >
                                <div className="flex items-start justify-between mb-3">
                                    <div className="w-12 h-12 bg-slate-100 dark:bg-slate-800 flex items-center justify-center rounded-none">
                                        <Phone size={24} className="text-[#1A3A86] dark:text-blue-400" />
                                    </div>
                                    <ChevronRight size={20} className="text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300 transition-colors" />
                                </div>
                                <h3 className="font-bold text-lg mb-1 text-left">Call Support</h3>
                                <p className="text-sm text-slate-500 dark:text-slate-400 text-left">Talk to our support team</p>
                            </button>

                            {/* Email Support */}
                            <button
                                onClick={() => setActiveModal('EMAIL')}
                                className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white p-6 rounded-none border-2 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition-all group"
                            >
                                <div className="flex items-start justify-between mb-3">
                                    <div className="w-12 h-12 bg-slate-100 dark:bg-slate-800 flex items-center justify-center rounded-none">
                                        <Mail size={24} className="text-[#1A3A86] dark:text-blue-400" />
                                    </div>
                                    <ChevronRight size={20} className="text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300 transition-colors" />
                                </div>
                                <h3 className="font-bold text-lg mb-1 text-left">Email Support</h3>
                                <p className="text-sm text-slate-500 dark:text-slate-400 text-left">Send us your query</p>
                            </button>
                        </div>
                    </section>

                    {/* Safety Alert Banner */}
                    <section>
                        <div className="bg-red-50 dark:bg-red-900/10 border-2 border-red-200 dark:border-red-900/30 p-6 rounded-none">
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-red-100 dark:bg-red-900/30 flex items-center justify-center rounded-none shrink-0">
                                    <AlertTriangle size={24} className="text-red-600 dark:text-red-400" />
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-lg font-bold text-red-700 dark:text-red-400 mb-1">Report Safety Issue</h3>
                                    <p className="text-sm text-red-600 dark:text-red-300 mb-4">
                                        Your safety is our priority. Report any safety concerns immediately.
                                    </p>
                                    <button
                                        onClick={() => setActiveModal('SAFETY')}
                                        className="px-6 py-2 bg-red-600 hover:bg-red-700 text-white font-medium rounded-none transition-colors text-sm border-2 border-red-600 hover:border-red-700"
                                    >
                                        Report Safety Concern
                                    </button>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Recent Trips - Quick Help */}
                    <section>
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Help with Recent Trips</h2>
                            <button
                                onClick={() => router.push('/rider/history')}
                                className="text-sm text-[#1A3A86] dark:text-blue-400 font-medium hover:underline flex items-center gap-1"
                            >
                                View All Trips <ChevronRight size={16} />
                            </button>
                        </div>
                        <div className="bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 rounded-none divide-y-2 divide-slate-100 dark:divide-slate-800">
                            {/* Mock recent trip */}
                            <div className="p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer transition-colors flex items-center justify-between group">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 bg-slate-100 dark:bg-slate-800 flex items-center justify-center rounded-none">
                                        <Car size={18} className="text-slate-600 dark:text-slate-400" />
                                    </div>
                                    <div>
                                        <p className="font-bold text-slate-900 dark:text-white text-sm">Hitech City to Jubilee Hills</p>
                                        <p className="text-xs text-slate-500 dark:text-slate-400">Today, 2:30 PM • ₹285</p>
                                    </div>
                                </div>
                                <ChevronRight size={18} className="text-slate-300 dark:text-slate-600 group-hover:text-slate-600 dark:group-hover:text-slate-400" />
                            </div>
                            <div className="p-4 text-center">
                                <button
                                    onClick={() => router.push('/rider/history')}
                                    className="text-sm text-[#1A3A86] dark:text-blue-400 font-medium hover:underline"
                                >
                                    View All Trip History
                                </button>
                            </div>
                        </div>
                    </section>

                    {/* Browse Topics */}
                    <section>
                        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Browse by Topic</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {data.topics.map((topic) => {
                                const Icon = getIcon(topic.icon);
                                return (
                                    <button
                                        key={topic.id}
                                        onClick={() => {
                                            setSelectedTopic(topic);
                                            setActiveModal('TOPIC');
                                        }}
                                        className="bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 p-6 rounded-none hover:border-[#1A3A86] dark:hover:border-blue-600 hover:shadow-lg transition-all text-left group"
                                    >
                                        <div className="flex items-start gap-4">
                                            <div className="w-12 h-12 bg-slate-100 dark:bg-slate-800 flex items-center justify-center rounded-none shrink-0 group-hover:bg-blue-50 dark:group-hover:bg-blue-900/20 transition-colors">
                                                <Icon size={24} className="text-[#1A3A86] dark:text-blue-400" />
                                            </div>
                                            <div className="flex-1">
                                                <h3 className="font-bold text-slate-900 dark:text-white mb-1">{topic.title}</h3>
                                                <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">{topic.description}</p>
                                                <p className="text-xs font-medium text-slate-400 dark:text-slate-600">
                                                    {topic.articleCount} articles
                                                </p>
                                            </div>
                                            <ChevronRight size={20} className="text-slate-300 dark:text-slate-600 group-hover:text-[#1A3A86] dark:group-hover:text-blue-400" />
                                        </div>
                                    </button>
                                );
                            })}
                        </div>
                    </section>

                    {/* FAQs */}
                    <section>
                        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Frequently Asked Questions</h2>
                        <div className="space-y-3">
                            {data.faqs.map((faq) => {
                                const isExpanded = expandedFaqId === faq.id;
                                return (
                                    <div
                                        key={faq.id}
                                        className="bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 rounded-none overflow-hidden"
                                    >
                                        <button
                                            onClick={() => toggleFaq(faq.id)}
                                            className="w-full p-4 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                                        >
                                            <h3 className="font-bold text-slate-900 dark:text-white text-sm text-left pr-4">
                                                {faq.question}
                                            </h3>
                                            <div className="w-8 h-8 bg-slate-100 dark:bg-slate-800 flex items-center justify-center rounded-none shrink-0 hover:bg-[#1A3A86] hover:text-white dark:hover:bg-blue-600 transition-colors">
                                                {isExpanded ? <Minus size={16} /> : <Plus size={16} />}
                                            </div>
                                        </button>
                                        {isExpanded && (
                                            <div className="px-4 pb-4 border-t-2 border-slate-100 dark:border-slate-800 pt-4">
                                                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                                                    {faq.answer}
                                                </p>
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </section>

                    {/* Contact Information */}
                    <section className="pb-8">
                        <div className="bg-slate-50 dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 p-6 rounded-none">
                            <h3 className="font-bold text-slate-900 dark:text-white mb-4">Still Need Help?</h3>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                                <div>
                                    <p className="font-medium text-slate-600 dark:text-slate-400 mb-1">Email Us</p>
                                    <p className="text-[#1A3A86] dark:text-blue-400 font-medium">support@ddrive.com</p>
                                </div>
                                <div>
                                    <p className="font-medium text-slate-600 dark:text-slate-400 mb-1">Call Us</p>
                                    <p className="text-[#1A3A86] dark:text-blue-400 font-medium">+91 1800-123-4567</p>
                                </div>
                                <div>
                                    <p className="font-medium text-slate-600 dark:text-slate-400 mb-1">Working Hours</p>
                                    <p className="text-slate-900 dark:text-white font-medium">24/7 Available</p>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>

                {/* MODALS */}

                {/* Chat Modal */}
                {activeModal === 'CHAT' && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
                        <div className="bg-white dark:bg-slate-900 w-full max-w-md h-[600px] rounded-none border-2 border-slate-300 dark:border-slate-700 flex flex-col shadow-2xl">
                            {/* Chat Header */}
                            <div className="bg-[#1A3A86] dark:bg-slate-800 text-white p-4 border-b-2 border-[#152e6b] dark:border-slate-700 flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-white/10 flex items-center justify-center rounded-none relative">
                                        <MessageSquare size={20} />
                                        <span className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-400 border-2 border-[#1A3A86] dark:border-slate-800 rounded-full"></span>
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-sm">D-Bot Assistant</h3>
                                        <p className="text-xs text-blue-100 dark:text-slate-400">Online • Instant replies</p>
                                    </div>
                                </div>
                                <button
                                    onClick={() => setActiveModal('NONE')}
                                    className="w-8 h-8 flex items-center justify-center hover:bg-white/10 rounded-none transition-colors"
                                >
                                    <X size={20} />
                                </button>
                            </div>

                            {/* Chat Messages */}
                            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50 dark:bg-slate-950">
                                {chatMessages.map((msg, idx) => (
                                    <div key={idx} className={`flex ${msg.isUser ? 'justify-end' : 'justify-start'}`}>
                                        <div className={`max-w-[80%]`}>
                                            <div
                                                className={`p-3 rounded-none text-sm ${msg.isUser
                                                        ? 'bg-[#1A3A86] text-white'
                                                        : 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white border-2 border-slate-200 dark:border-slate-700'
                                                    }`}
                                            >
                                                {msg.text}
                                            </div>
                                            <p className={`text-xs text-slate-400 mt-1 ${msg.isUser ? 'text-right' : 'text-left'}`}>
                                                {msg.time}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                                {isBotTyping && (
                                    <div className="flex justify-start">
                                        <div className="bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 p-3 rounded-none">
                                            <div className="flex gap-1">
                                                <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                                                <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                                                <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Quick Replies */}
                            <div className="px-4 py-3 bg-white dark:bg-slate-900 border-t-2 border-slate-200 dark:border-slate-800">
                                <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                                    {data.canned_responses.map((response, i) => (
                                        <button
                                            key={i}
                                            onClick={() => handleQuickReply(response)}
                                            className="px-3 py-1 bg-slate-100 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-none text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-[#1A3A86] hover:text-white hover:border-[#1A3A86] dark:hover:bg-blue-600 dark:hover:border-blue-600 transition-colors whitespace-nowrap"
                                        >
                                            {response}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Chat Input */}
                            <div className="p-4 bg-white dark:bg-slate-900 border-t-2 border-slate-200 dark:border-slate-800">
                                <div className="flex gap-2">
                                    <input
                                        type="text"
                                        value={chatInput}
                                        onChange={(e) => setChatInput(e.target.value)}
                                        onKeyPress={(e) => e.key === 'Enter' && handleChatSend()}
                                        placeholder="Type your message..."
                                        className="flex-1 px-4 py-2 bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-none text-sm outline-none focus:border-[#1A3A86] dark:focus:border-blue-600 transition-colors"
                                    />
                                    <button
                                        onClick={handleChatSend}
                                        disabled={!chatInput.trim()}
                                        className="w-10 h-10 bg-[#1A3A86] hover:bg-[#152e6b] dark:bg-blue-600 dark:hover:bg-blue-700 text-white flex items-center justify-center rounded-none disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                    >
                                        <Send size={18} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Call Support Modal */}
                {activeModal === 'CALL' && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
                        <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-none border-2 border-slate-300 dark:border-slate-700 shadow-2xl">
                            <div className="p-6 border-b-2 border-slate-200 dark:border-slate-800 flex items-center justify-between">
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white">Contact Support</h3>
                                <button
                                    onClick={() => setActiveModal('NONE')}
                                    className="w-8 h-8 flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800 rounded-none transition-colors"
                                >
                                    <X size={20} className="text-slate-500 dark:text-slate-400" />
                                </button>
                            </div>
                            <div className="p-6">
                                <div className="w-16 h-16 bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center rounded-none mx-auto mb-4">
                                    <Phone size={32} className="text-[#1A3A86] dark:text-blue-400" />
                                </div>
                                <p className="text-center text-sm text-slate-600 dark:text-slate-400 mb-6">
                                    Choose your preferred method to contact our support team
                                </p>
                                <div className="space-y-3">
                                    <button
                                        onClick={() => window.open('https://wa.me/911234567890', '_blank')}
                                        className="w-full flex items-center justify-between p-4 bg-[#25D366]/10 hover:bg-[#25D366]/20 border-2 border-[#25D366]/30 hover:border-[#25D366]/50 rounded-none transition-all group"
                                    >
                                        <div className="flex items-center gap-3">
                                            <MessageCircle size={24} className="text-[#25D366]" />
                                            <div className="text-left">
                                                <p className="font-bold text-slate-900 dark:text-white">WhatsApp Call</p>
                                                <p className="text-xs text-slate-500 dark:text-slate-400">Instant response</p>
                                            </div>
                                        </div>
                                        <ExternalLink size={16} className="text-slate-400 group-hover:text-[#25D366]" />
                                    </button>
                                    <button
                                        onClick={() => window.open('tel:+911234567890', '_self')}
                                        className="w-full flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 border-2 border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 rounded-none transition-all group"
                                    >
                                        <div className="flex items-center gap-3">
                                            <Phone size={24} className="text-[#1A3A86] dark:text-blue-400" />
                                            <div className="text-left">
                                                <p className="font-bold text-slate-900 dark:text-white">Direct Phone Call</p>
                                                <p className="text-xs text-slate-500 dark:text-slate-400">+91 1800-123-4567</p>
                                            </div>
                                        </div>
                                        <ExternalLink size={16} className="text-slate-400 group-hover:text-[#1A3A86] dark:group-hover:text-blue-400" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Email Support Modal */}
                {activeModal === 'EMAIL' && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
                        <div className="bg-white dark:bg-slate-900 w-full max-w-2xl rounded-none border-2 border-slate-300 dark:border-slate-700 shadow-2xl max-h-[90vh] flex flex-col">
                            <div className="p-6 border-b-2 border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-800/50">
                                <div className="flex items-center gap-3">
                                    <Mail size={24} className="text-[#1A3A86] dark:text-blue-400" />
                                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">Email Support</h3>
                                </div>
                                <button
                                    onClick={() => {
                                        setActiveModal('NONE');
                                        setSelectedTemplate(null);
                                        setEmailSubject('');
                                        setEmailBody('');
                                    }}
                                    className="w-8 h-8 flex items-center justify-center hover:bg-slate-200 dark:hover:bg-slate-700 rounded-none transition-colors"
                                >
                                    <X size={20} className="text-slate-500 dark:text-slate-400" />
                                </button>
                            </div>
                            <div className="flex-1 overflow-y-auto p-6 space-y-6">
                                {/* Templates */}
                                <div>
                                    <label className="block text-sm font-bold text-slate-900 dark:text-white mb-3">
                                        Choose a Template (Optional)
                                    </label>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                        {data.inbox_templates.map((template, i) => (
                                            <button
                                                key={i}
                                                onClick={() => handleTemplateSelect(i)}
                                                className={`p-4 border-2 rounded-none text-left transition-all ${selectedTemplate === i
                                                        ? 'border-[#1A3A86] dark:border-blue-600 bg-blue-50 dark:bg-blue-900/20'
                                                        : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
                                                    }`}
                                            >
                                                <p className="font-bold text-sm text-slate-900 dark:text-white mb-1">
                                                    {template.subject}
                                                </p>
                                                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                                                    {template.body}
                                                </p>
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Subject */}
                                <div>
                                    <label className="block text-sm font-bold text-slate-900 dark:text-white mb-2">
                                        Subject <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        value={emailSubject}
                                        onChange={(e) => setEmailSubject(e.target.value)}
                                        placeholder="Enter subject"
                                        className="w-full px-4 py-2 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-none text-sm outline-none focus:border-[#1A3A86] dark:focus:border-blue-600 transition-colors"
                                    />
                                </div>

                                {/* Message Body */}
                                <div>
                                    <label className="block text-sm font-bold text-slate-900 dark:text-white mb-2">
                                        Message <span className="text-red-500">*</span>
                                    </label>
                                    <textarea
                                        value={emailBody}
                                        onChange={(e) => setEmailBody(e.target.value)}
                                        placeholder="Describe your issue in detail..."
                                        rows={6}
                                        className="w-full px-4 py-3 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-none text-sm outline-none focus:border-[#1A3A86] dark:focus:border-blue-600 resize-none transition-colors"
                                    ></textarea>
                                </div>
                            </div>
                            <div className="p-6 border-t-2 border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 flex justify-end gap-3">
                                <button
                                    onClick={() => {
                                        setActiveModal('NONE');
                                        setSelectedTemplate(null);
                                        setEmailSubject('');
                                        setEmailBody('');
                                    }}
                                    className="px-6 py-2 bg-white dark:bg-slate-800 border-2 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-medium rounded-none hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleEmailSubmit}
                                    disabled={!emailSubject.trim() || !emailBody.trim()}
                                    className="px-6 py-2 bg-[#1A3A86] hover:bg-[#152e6b] dark:bg-blue-600 dark:hover:bg-blue-700 text-white font-medium rounded-none disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
                                >
                                    <Mail size={16} />
                                    Open Email Client
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Safety Report Modal */}
                {activeModal === 'SAFETY' && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
                        <div className="bg-white dark:bg-slate-900 w-full max-w-2xl rounded-none border-2 border-red-300 dark:border-red-900/50 shadow-2xl max-h-[90vh] flex flex-col">
                            <div className="p-6 border-b-2 border-red-200 dark:border-red-900/30 flex items-center justify-between bg-red-50 dark:bg-red-900/10">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-red-100 dark:bg-red-900/30 flex items-center justify-center rounded-none">
                                        <AlertTriangle size={24} className="text-red-600 dark:text-red-400" />
                                    </div>
                                    <h3 className="text-xl font-bold text-red-700 dark:text-red-400">Report Safety Issue</h3>
                                </div>
                                <button
                                    onClick={() => {
                                        setActiveModal('NONE');
                                        setSafetyIssueType('');
                                        setSafetyDescription('');
                                    }}
                                    className="w-8 h-8 flex items-center justify-center hover:bg-red-100 dark:hover:bg-red-900/20 rounded-none transition-colors"
                                >
                                    <X size={20} className="text-slate-500 dark:text-slate-400" />
                                </button>
                            </div>
                            <div className="flex-1 overflow-y-auto p-6 space-y-6">
                                {/* Emergency Notice */}
                                <div className="bg-yellow-50 dark:bg-yellow-900/10 border-l-4 border-yellow-500 dark:border-yellow-600 p-4 rounded-none">
                                    <p className="text-sm text-yellow-800 dark:text-yellow-300 font-medium">
                                        ⚠️ If this is an emergency, please call local emergency services (100) immediately before submitting this report.
                                    </p>
                                </div>

                                {/* Issue Type */}
                                <div>
                                    <label className="block text-sm font-bold text-slate-900 dark:text-white mb-3">
                                        What happened? <span className="text-red-500">*</span>
                                    </label>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                        {['Accident / Collision', 'Unsafe Driving', 'Driver Misbehavior', 'Vehicle Safety Issue', 'Harassment', 'Other Safety Concern'].map((issue) => (
                                            <button
                                                key={issue}
                                                onClick={() => setSafetyIssueType(issue)}
                                                className={`p-4 border-2 rounded-none text-left text-sm font-medium transition-all ${safetyIssueType === issue
                                                        ? 'border-red-500 dark:border-red-600 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400'
                                                        : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-red-200 dark:hover:border-red-900/30'
                                                    }`}
                                            >
                                                {issue}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Description */}
                                <div>
                                    <label className="block text-sm font-bold text-slate-900 dark:text-white mb-2">
                                        Provide Details <span className="text-red-500">*</span>
                                    </label>
                                    <textarea
                                        value={safetyDescription}
                                        onChange={(e) => setSafetyDescription(e.target.value)}
                                        placeholder="Please provide as much detail as possible including location, time, and what happened..."
                                        rows={6}
                                        className="w-full px-4 py-3 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-none text-sm outline-none focus:border-red-500 dark:focus:border-red-600 resize-none transition-colors"
                                    ></textarea>
                                </div>
                            </div>
                            <div className="p-6 border-t-2 border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 flex justify-end gap-3">
                                <button
                                    onClick={() => {
                                        setActiveModal('NONE');
                                        setSafetyIssueType('');
                                        setSafetyDescription('');
                                    }}
                                    className="px-6 py-2 bg-white dark:bg-slate-800 border-2 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-medium rounded-none hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleSafetySubmit}
                                    disabled={!safetyIssueType || !safetyDescription.trim() || submittingReport}
                                    className="px-6 py-2 bg-red-600 hover:bg-red-700 text-white font-medium rounded-none disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                >
                                    {submittingReport ? 'Submitting...' : 'Submit Safety Report'}
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Topic Detail Modal */}
                {activeModal === 'TOPIC' && selectedTopic && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
                        <div className="bg-white dark:bg-slate-900 w-full max-w-3xl rounded-none border-2 border-slate-300 dark:border-slate-700 shadow-2xl max-h-[90vh] flex flex-col">
                            <div className="p-6 border-b-2 border-slate-200 dark:border-slate-800 flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <button
                                        onClick={() => setActiveModal('NONE')}
                                        className="w-8 h-8 flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800 rounded-none transition-colors"
                                    >
                                        <ArrowLeft size={20} className="text-slate-600 dark:text-slate-400" />
                                    </button>
                                    <div className="flex items-center gap-3">
                                        {React.createElement(getIcon(selectedTopic.icon), { size: 24, className: 'text-[#1A3A86] dark:text-blue-400' })}
                                        <h3 className="text-xl font-bold text-slate-900 dark:text-white">{selectedTopic.title}</h3>
                                    </div>
                                </div>
                                <button
                                    onClick={() => setActiveModal('NONE')}
                                    className="w-8 h-8 flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800 rounded-none transition-colors"
                                >
                                    <X size={20} className="text-slate-500 dark:text-slate-400" />
                                </button>
                            </div>
                            <div className="flex-1 overflow-y-auto p-6">
                                <p className="text-slate-600 dark:text-slate-400 mb-6">{selectedTopic.description}</p>
                                {selectedTopic.articles.length > 0 ? (
                                    <div className="space-y-4">
                                        {selectedTopic.articles.map((article) => (
                                            <div key={article.id} className="bg-slate-50 dark:bg-slate-800 p-5 rounded-none border-2 border-slate-200 dark:border-slate-700">
                                                <h4 className="font-bold text-slate-900 dark:text-white mb-2">{article.title}</h4>
                                                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{article.content}</p>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="text-center py-12">
                                        <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-none mx-auto mb-4 flex items-center justify-center">
                                            <HelpCircle size={32} className="text-slate-400" />
                                        </div>
                                        <p className="text-slate-500 dark:text-slate-400">No articles available in this category yet.</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </RiderLayout>
    );
}
