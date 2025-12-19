import React, { useState, useEffect, useRef } from 'react';
import { RiderLayout } from '@/components/rider/layout/RiderLayout';
import { AlertTriangle, Car, CreditCard, User, Gift, MessageSquare, Phone, Mail, ArrowLeft, Send, X, Plus, Minus, MessageCircle, ExternalLink, Clock, ChevronRight, Search, HelpCircle, FileText, ThumbsUp, ThumbsDown, Copy, Check } from 'lucide-react';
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
    const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
    const [chatInput, setChatInput] = useState('');
    const [isBotTyping, setIsBotTyping] = useState(false);
    const [chatRating, setChatRating] = useState<number>(0);
    const [showRating, setShowRating] = useState(false);

    // Call State
    const [waitTime, setWaitTime] = useState<string>('2 mins');
    const [callbackRequested, setCallbackRequested] = useState(false);
    const [requestingCallback, setRequestingCallback] = useState(false);

    // Email State
    const [selectedTemplate, setSelectedTemplate] = useState<number | null>(null);
    const [emailSubject, setEmailSubject] = useState('');
    const [emailBody, setEmailBody] = useState('');
    const [attachments, setAttachments] = useState<{ name: string; size: string }[]>([]);
    const [emailSubmitted, setEmailSubmitted] = useState(false);
    const [ticketId, setTicketId] = useState('');

    // Safety Report State
    const [safetyIssueType, setSafetyIssueType] = useState('');
    const [safetyDescription, setSafetyDescription] = useState('');
    const [submittingReport, setSubmittingReport] = useState(false);
    const [safetyStep, setSafetyStep] = useState<1 | 2 | 3>(1); // 1: Category, 2: Details, 3: Success
    const [safetyReportId, setSafetyReportId] = useState('');

    // Topic State
    const [articleFeedback, setArticleFeedback] = useState<Record<string, 'up' | 'down'>>({});
    const [topicSearchQuery, setTopicSearchQuery] = useState('');
    const [expandedArticles, setExpandedArticles] = useState<Set<string>>(new Set());
    const [recentlyViewed, setRecentlyViewed] = useState<{ id: string, title: string, type: 'topic' | 'article' }[]>([]);
    const [copiedId, setCopiedId] = useState<string | null>(null);

    const mainSearchRef = useRef<HTMLInputElement>(null);
    const topicSearchRef = useRef<HTMLInputElement>(null);

    // Fetch help data (defined here to be accessible by initial useEffect)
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
                    {
                        id: 'account', title: 'Account & Profile', description: 'Settings, privacy & security', articleCount: 5, icon: 'User', articles: [
                            { id: 'a1', title: 'Updating your phone number', content: 'Navigate to Profile Settings, tap on Phone Number, and follow the verification steps to update your mobile number.' },
                            { id: 'a2', title: 'Managing saved addresses', content: 'In settings, select "Saved Places" to add, edit or remove Home, Work, and other frequent destinations.' },
                            { id: 'a3', title: 'How to delete your account', content: 'Account deletion can be requested via the Privacy section in settings. Please note this action is permanent.' },
                            { id: 'a4', title: 'Privacy settings and data', content: 'You can control what data is shared with us and third parties through the comprehensive Privacy Dashboard.' },
                            { id: 'a5', title: 'Linking social accounts', content: 'Securely link your Google or Apple ID to your D-Drive account for faster and safer sign-ins.' }
                        ]
                    },
                    {
                        id: 'rewards', title: 'Rewards & Referrals', description: 'Earn points & invite friends', articleCount: 4, icon: 'Gift', articles: [
                            { id: 'r1', title: 'How to refer a friend', content: 'Share your unique referral code found in the Rewards tab. Once your friend completes their first ride, you both earn points!' },
                            { id: 'r2', title: 'Checking referral status', content: 'Keep track of your active and completed referrals directly in the referrals dashboard within the app.' },
                            { id: 'r3', title: 'Understanding D-Points', content: 'D-Points are earned on every ride. 100 points = $1. Points can be used to pay for future rides or redeem vouchers.' },
                            { id: 'r4', title: 'Redeeming rewards', content: 'Vouchers and discounts can be redeemed in the Rewards Store using your accumulated D-Points.' }
                        ]
                    }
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

    // Load chat history, recently viewed, feedback, and safety state from localStorage
    useEffect(() => {
        const savedMessages = localStorage.getItem('ddrive_chat_history');
        if (savedMessages) {
            setChatMessages(JSON.parse(savedMessages));
        } else {
            setChatMessages([
                { text: "Hi! I'm D-Bot, your virtual assistant. How can I help you today?", isUser: false, time: 'Now' }
            ]);
        }

        const savedRecent = localStorage.getItem('ddrive_recent_help');
        if (savedRecent) setRecentlyViewed(JSON.parse(savedRecent));

        const savedFeedback = localStorage.getItem('ddrive_article_feedback');
        if (savedFeedback) setArticleFeedback(JSON.parse(savedFeedback));

        const savedSafetyReportId = localStorage.getItem('ddrive_safety_report_id');
        const savedSafetyStep = localStorage.getItem('ddrive_safety_step');
        if (savedSafetyReportId) {
            setSafetyReportId(savedSafetyReportId);
            setActiveModal('SAFETY'); // Auto-restore safety modal if a report is in progress or completed
        }
        if (savedSafetyStep) setSafetyStep(parseInt(savedSafetyStep) as 1 | 2 | 3);

        fetchHelpData();
    }, []);

    // Save chat history to localStorage
    useEffect(() => {
        if (chatMessages.length > 0) {
            localStorage.setItem('ddrive_chat_history', JSON.stringify(chatMessages));
        }
    }, [chatMessages]);

    // Save recently viewed to localStorage
    useEffect(() => {
        localStorage.setItem('ddrive_recent_help', JSON.stringify(recentlyViewed));
    }, [recentlyViewed]);

    // Sync feedback and safety state to localStorage
    useEffect(() => {
        if (Object.keys(articleFeedback).length > 0) {
            localStorage.setItem('ddrive_article_feedback', JSON.stringify(articleFeedback));
        }
    }, [articleFeedback]);

    useEffect(() => {
        if (safetyReportId) {
            localStorage.setItem('ddrive_safety_report_id', safetyReportId);
        } else {
            localStorage.removeItem('ddrive_safety_report_id');
        }
    }, [safetyReportId]);

    useEffect(() => {
        localStorage.setItem('ddrive_safety_step', safetyStep.toString());
    }, [safetyStep]);

    // Simulate wait time updates
    useEffect(() => {
        const times = ['1 min', '2 mins', '3 mins', 'Less than a minute'];
        const interval = setInterval(() => {
            const randomTime = times[Math.floor(Math.random() * times.length)];
            setWaitTime(randomTime);
        }, 15000);
        return () => clearInterval(interval);
    }, []);

    // Text Highlighting Helper (Multi-keyword support)
    const highlightText = (text: string, query: string) => {
        if (!query.trim()) return text;

        // Split query into keywords, escape them, and filter out short words
        const keywords = query.trim().split(/\s+/).filter(k => k.length > 1);
        if (keywords.length === 0) return text;

        // Use a more predictable regex pattern
        const escapedKeywords = keywords.map(k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
        const pattern = new RegExp(`(${escapedKeywords.join('|')})`, 'gi');
        const parts = text.split(pattern);

        return (
            <>
                {parts.map((part, i) => {
                    const isMatch = keywords.some(k => part.toLowerCase() === k.toLowerCase());
                    return isMatch ? (
                        <mark key={i} className="bg-yellow-200 dark:bg-yellow-800/50 text-slate-900 dark:text-white rounded-sm px-0.5">
                            {part}
                        </mark>
                    ) : (
                        part
                    );
                })}
            </>
        );
    };

    // Copy to Clipboard Helper
    const copyToClipboard = (text: string, id: string) => {
        if (typeof window !== 'undefined' && navigator.clipboard) {
            navigator.clipboard.writeText(text).then(() => {
                setCopiedId(id);
                setTimeout(() => setCopiedId(null), 2000);
            });
        }
    };

    // Relevancy Score Helper
    const getRelevancyScore = (text: string, subtext: string, query: string) => {
        if (!query.trim()) return 0;
        const keywords = query.toLowerCase().trim().split(/\s+/).filter(k => k.length > 1);
        if (keywords.length === 0) return 0;

        let score = 0;
        const combinedText = (text + ' ' + subtext).toLowerCase();

        keywords.forEach(word => {
            // Title matches get higher weight
            if (text.toLowerCase().includes(word)) score += 10;
            // Subtext matches
            if (subtext.toLowerCase().includes(word)) score += 5;
            // Exact word match
            const regex = new RegExp(`\\b${word}\\b`, 'i');
            if (regex.test(text)) score += 5;
        });

        return score;
    };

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

        // Simple bot responses with realistic typing simulation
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
                setShowRating(true);
            }

            const botMessage: ChatMessage = {
                text: botReply,
                isUser: false,
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            };

            setChatMessages(prev => [...prev, botMessage]);
            setIsBotTyping(false);
        }, 1500 + Math.random() * 1000); // Random delay between 1.5s and 2.5s
    };

    // Chat Rating Handler
    const handleChatRating = (rating: number) => {
        setChatRating(rating);
        setTimeout(() => {
            setChatMessages(prev => [...prev, {
                text: `Thank you for the ${rating}-star rating! We appreciate your feedback.`,
                isUser: false,
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            }]);
            setShowRating(false);
        }, 800);
    };

    // Clear Chat
    const clearChat = () => {
        if (confirm('Are you sure you want to clear your chat history?')) {
            setChatMessages([{ text: "Hi! I'm D-Bot, your virtual assistant. How can I help you today?", isUser: false, time: 'Now' }]);
            localStorage.removeItem('ddrive_chat_history');
            setShowRating(false);
            setChatRating(0);
        }
    };

    // Quick reply handler
    const handleQuickReply = (text: string) => {
        setChatInput(text);
    };

    // Email handler with mock implementation
    const handleEmailSubmit = async () => {
        if (!emailSubject.trim() || !emailBody.trim()) {
            alert('Please fill in both subject and body.');
            return;
        }

        try {
            // Mock API call
            await new Promise(resolve => setTimeout(resolve, 1500));

            setTicketId(`DD-${Math.floor(100000 + Math.random() * 900000)}`);
            setEmailSubmitted(true);

            // In a real app, this would be a real API call
            console.log('Email ticket created:', {
                subject: emailSubject,
                body: emailBody,
                attachments: attachments.map(a => a.name)
            });
        } catch (error) {
            console.error('Error submitting email:', error);
            alert('Failed to submit email request. Please try again.');
        }
    };

    // Attachment simulation
    const addMockAttachment = () => {
        const mockFiles = [
            { name: 'receipt_trip_123.pdf', size: '245 KB' },
            { name: 'screenshot_error.png', size: '1.2 MB' },
            { name: 'booking_details.jpg', size: '450 KB' }
        ];
        const randomFile = mockFiles[Math.floor(Math.random() * mockFiles.length)];
        if (!attachments.find(a => a.name === randomFile.name)) {
            setAttachments(prev => [...prev, randomFile]);
        }
    };

    const removeAttachment = (index: number) => {
        setAttachments(prev => prev.filter((_, i) => i !== index));
    };

    // Callback Request Simulation
    const handleCallbackRequest = async () => {
        setRequestingCallback(true);
        await new Promise(resolve => setTimeout(resolve, 2000));
        setCallbackRequested(true);
        setRequestingCallback(false);

        setTimeout(() => {
            setCallbackRequested(false);
            setActiveModal('NONE');
        }, 3000);
    };

    // Safety report handler
    const handleSafetySubmit = async () => {
        if (!safetyIssueType || safetyDescription.trim().length < 10) {
            alert('Please provide a detailed description (min 10 characters).');
            return;
        }

        setSubmittingReport(true);
        try {
            // Mock API call simulation
            await new Promise(resolve => setTimeout(resolve, 2000));

            setSafetyReportId(`SAFE-${Math.floor(100000 + Math.random() * 900000)}`);
            setSafetyStep(3);

            console.log('Safety report submitted:', {
                issueType: safetyIssueType,
                description: safetyDescription,
                timestamp: new Date().toISOString()
            });
        } catch (error) {
            console.error('Error submitting safety report:', error);
            alert('Failed to submit report. Please call emergency services if needed.');
        } finally {
            setSubmittingReport(false);
        }
    };

    const handleCategorySelect = (type: string) => {
        setSafetyIssueType(type);
        setSafetyStep(2);
    };

    const resetSafetyModal = () => {
        setActiveModal('NONE');
        setTimeout(() => {
            setSafetyStep(1);
            setSafetyIssueType('');
            setSafetyDescription('');
            setSafetyReportId('');
        }, 300);
    };

    const toggleArticle = (id: string) => {
        setExpandedArticles(prev => {
            const next = new Set(prev);
            if (next.has(id)) next.delete(id);
            else next.add(id);
            return next;
        });

        // Track recently viewed article
        if (selectedTopic) {
            const article = selectedTopic.articles.find(a => a.id === id);
            if (article) {
                addToRecentlyViewed(article.id, article.title, 'article');
            }
        }
    };

    const addToRecentlyViewed = (id: string, title: string, type: 'topic' | 'article') => {
        setRecentlyViewed(prev => {
            const filtered = prev.filter(item => item.id !== id);
            return [{ id, title, type }, ...filtered].slice(0, 5);
        });
    };

    const handleTopicOpen = (topic: any) => {
        setSelectedTopic(topic);
        setActiveModal('TOPIC');
        setTopicSearchQuery('');
        setExpandedArticles(new Set());
        addToRecentlyViewed(topic.id, topic.title, 'topic');
    };

    // FAQ toggle with persistence
    const toggleFaq = (id: string) => {
        const newId = expandedFaqId === id ? null : id;
        setExpandedFaqId(newId);
        if (newId) {
            sessionStorage.setItem('ddrive_active_faq', newId);
        } else {
            sessionStorage.removeItem('ddrive_active_faq');
        }
    };

    // Load persisted FAQ state
    useEffect(() => {
        const savedFaqId = sessionStorage.getItem('ddrive_active_faq');
        if (savedFaqId) setExpandedFaqId(savedFaqId);

        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setExpandedFaqId(null);
        };
        window.addEventListener('keydown', handleEscape);
        return () => window.removeEventListener('keydown', handleEscape);
    }, []);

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
                        <div className="mt-6 relative group">
                            <input
                                ref={mainSearchRef}
                                type="text"
                                placeholder="Search for help articles, FAQs..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className={`w-full px-4 py-3 pl-12 pr-12 bg-white dark:bg-slate-800 text-slate-900 dark:text-white border-2 rounded-lg transition-all outline-none text-sm ${searchQuery ? 'border-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.1)]' : 'border-transparent focus:border-blue-500'}`}
                            />
                            <button
                                onClick={() => mainSearchRef.current?.focus()}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
                            >
                                <Search size={18} />
                            </button>
                            {searchQuery && (
                                <button
                                    onClick={() => {
                                        setSearchQuery('');
                                        mainSearchRef.current?.focus();
                                    }}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors p-1"
                                >
                                    <X size={18} />
                                </button>
                            )}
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
                                className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white p-6 rounded-xl border-2 border-slate-200 dark:border-slate-800 hover:border-blue-500 dark:hover:border-blue-600 hover:shadow-lg transition-all group"
                            >
                                <div className="flex items-start justify-between mb-3">
                                    <div className="w-12 h-12 bg-slate-100 dark:bg-slate-800 flex items-center justify-center rounded-lg group-hover:bg-blue-50 dark:group-hover:bg-blue-900/20 transition-colors">
                                        <MessageSquare size={24} className="text-[#1A3A86] dark:text-blue-400" />
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <ChevronRight size={20} className="text-slate-400 group-hover:text-[#1A3A86] dark:group-hover:text-blue-400 group-hover:translate-x-1 transition-all" />
                                    </div>
                                </div>
                                <h3 className="font-bold text-lg mb-1 text-left">Live Chat</h3>
                                <p className="text-sm text-slate-500 dark:text-slate-400 text-left">Chat with D-Bot instantly</p>
                            </button>

                            {/* Call Support */}
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    copyToClipboard('+91 1800-123-4567', 'call-card');
                                    // Also show the modal if the user expects more info, or just stay as is
                                    setActiveModal('CALL');
                                }}
                                className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white p-6 rounded-xl border-2 border-slate-200 dark:border-slate-800 hover:border-blue-500 dark:hover:border-blue-600 hover:shadow-lg transition-all group relative"
                            >
                                <div className="flex items-start justify-between mb-3">
                                    <div className="w-12 h-12 bg-slate-100 dark:bg-slate-800 flex items-center justify-center rounded-lg group-hover:bg-blue-50 dark:group-hover:bg-blue-900/20 transition-colors">
                                        {copiedId === 'call-card' ? <Check size={24} className="text-green-500" /> : <Phone size={24} className="text-[#1A3A86] dark:text-blue-400" />}
                                    </div>
                                    <div className="flex items-center gap-2">
                                        {copiedId === 'call-card' && <span className="text-[10px] font-bold text-green-500 uppercase tracking-widest animate-in fade-in slide-in-from-right-1">Copied</span>}
                                        <ChevronRight size={20} className="text-slate-400 group-hover:text-[#1A3A86] dark:group-hover:text-blue-400 group-hover:translate-x-1 transition-all" />
                                    </div>
                                </div>
                                <h3 className="font-bold text-lg mb-1 text-left">Call Support</h3>
                                <p className="text-sm text-slate-500 dark:text-slate-400 text-left">Talk to our support team</p>
                            </button>

                            {/* Email Support */}
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    copyToClipboard('support@ddrive.com', 'email-card');
                                    setActiveModal('EMAIL');
                                }}
                                className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white p-6 rounded-xl border-2 border-slate-200 dark:border-slate-800 hover:border-blue-500 dark:hover:border-blue-600 hover:shadow-lg transition-all group relative"
                            >
                                <div className="flex items-start justify-between mb-3">
                                    <div className="w-12 h-12 bg-slate-100 dark:bg-slate-800 flex items-center justify-center rounded-lg group-hover:bg-blue-50 dark:group-hover:bg-blue-900/20 transition-colors">
                                        {copiedId === 'email-card' ? <Check size={24} className="text-green-500" /> : <Mail size={24} className="text-[#1A3A86] dark:text-blue-400" />}
                                    </div>
                                    <div className="flex items-center gap-2">
                                        {copiedId === 'email-card' && <span className="text-[10px] font-bold text-green-500 uppercase tracking-widest animate-in fade-in slide-in-from-right-1">Copied</span>}
                                        <ChevronRight size={20} className="text-slate-400 group-hover:text-[#1A3A86] dark:group-hover:text-blue-400 group-hover:translate-x-1 transition-all" />
                                    </div>
                                </div>
                                <h3 className="font-bold text-lg mb-1 text-left">Email Support</h3>
                                <p className="text-sm text-slate-500 dark:text-slate-400 text-left">Send us your query</p>
                            </button>
                        </div>
                    </section>

                    {/* Safety Alert Banner */}
                    <section>
                        <div className="bg-red-50 dark:bg-red-900/10 border-2 border-red-200 dark:border-red-900/30 p-6 rounded-2xl shadow-sm overflow-hidden">
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-red-100 dark:bg-red-900/30 flex items-center justify-center rounded-xl shrink-0">
                                    <AlertTriangle size={24} className="text-red-600 dark:text-red-400" />
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-lg font-bold text-red-700 dark:text-red-400 mb-1">Report Safety Issue</h3>
                                    <p className="text-sm text-red-600 dark:text-red-300 mb-4">
                                        Your safety is our priority. Report any safety concerns immediately.
                                    </p>
                                    <button
                                        onClick={() => setActiveModal('SAFETY')}
                                        className="px-6 py-2 bg-red-600 hover:bg-red-700 text-white font-bold rounded-lg transition-all text-sm border-2 border-red-600 hover:border-red-700 active:scale-95 shadow-lg shadow-red-500/10"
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
                        <div className="bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden divide-y-2 divide-slate-100 dark:divide-slate-800">
                            {/* Mock recent trip */}
                            <div className="p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer transition-all flex items-center justify-between group">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-slate-100 dark:bg-slate-800 flex items-center justify-center rounded-xl transition-all group-hover:scale-105 group-hover:bg-white dark:group-hover:bg-slate-700">
                                        <Car size={18} className="text-slate-600 dark:text-slate-400" />
                                    </div>
                                    <div>
                                        <p className="font-bold text-slate-900 dark:text-white text-sm">Hitech City to Jubilee Hills</p>
                                        <p className="text-xs text-slate-500 dark:text-slate-400">Today, 2:30 PM • ₹285</p>
                                    </div>
                                </div>
                                <ChevronRight size={18} className="text-slate-300 dark:text-slate-600 group-hover:text-blue-500 group-hover:translate-x-1 transition-all" />
                            </div>
                            <div className="p-4 text-center">
                                <button
                                    onClick={() => router.push('/rider/history')}
                                    className="text-sm text-[#1A3A86] dark:text-blue-400 font-bold hover:underline"
                                >
                                    View All Trip History
                                </button>
                            </div>
                        </div>
                    </section>

                    {/* Recently Viewed */}
                    {recentlyViewed.length > 0 && (
                        <section className="animate-in fade-in slide-in-from-left-4 duration-500">
                            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                                <Clock size={20} className="text-blue-500" />
                                Recently Viewed
                            </h2>
                            <div className="flex flex-wrap gap-2">
                                {recentlyViewed.map((item, idx) => (
                                    <button
                                        key={`${item.id}-${idx}`}
                                        onClick={() => {
                                            if (item.type === 'topic') {
                                                const topic = data?.topics.find((t: any) => t.id === item.id);
                                                if (topic) handleTopicOpen(topic);
                                            } else {
                                                const topic = data?.topics.find((t: any) => t.articles.some((a: any) => a.id === item.id));
                                                if (topic) {
                                                    handleTopicOpen(topic);
                                                    setTimeout(() => toggleArticle(item.id), 100);
                                                }
                                            }
                                        }}
                                        className="bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 px-4 py-2 rounded-lg hover:border-blue-500 hover:text-blue-500 transition-all text-sm font-bold flex items-center gap-2"
                                    >
                                        {item.type === 'topic' ? <HelpCircle size={14} /> : <FileText size={14} />}
                                        {item.title}
                                    </button>
                                ))}
                                <button
                                    onClick={() => setRecentlyViewed([])}
                                    className="px-4 py-2 text-xs font-bold text-slate-400 hover:text-red-500 transition-colors"
                                >
                                    CLEAR
                                </button>
                            </div>
                        </section>
                    )}

                    <section>
                        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Browse by Topic</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {data.topics
                                .map(topic => ({
                                    ...topic,
                                    score: getRelevancyScore(topic.title, topic.description, searchQuery) +
                                        (topic.articles.some(a => a.title.toLowerCase().includes(searchQuery.toLowerCase())) ? 2 : 0)
                                }))
                                .filter(topic => searchQuery ? topic.score > 0 : true)
                                .sort((a, b) => b.score - a.score)
                                .map((topic) => {
                                    const Icon = getIcon(topic.icon);
                                    return (
                                        <button
                                            key={topic.id}
                                            onClick={() => handleTopicOpen(topic)}
                                            className="bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 p-6 rounded-xl hover:border-[#1A3A86] dark:hover:border-blue-600 hover:shadow-lg transition-all text-left group"
                                        >
                                            <div className="flex items-start gap-4">
                                                <div className="w-12 h-12 bg-slate-100 dark:bg-slate-800 flex items-center justify-center rounded-lg shrink-0 group-hover:bg-blue-50 dark:group-hover:bg-blue-900/20 transition-colors">
                                                    <Icon size={24} className="text-[#1A3A86] dark:text-blue-400" />
                                                </div>
                                                <div className="flex-1">
                                                    <h3 className="font-bold text-slate-900 dark:text-white mb-1 tracking-tight">{topic.title}</h3>
                                                    <p className="text-sm text-slate-500 dark:text-slate-400 mb-2 line-clamp-2">{topic.description}</p>
                                                    <div className="flex items-center gap-2">
                                                        <span className="text-[10px] font-black text-slate-400 dark:text-slate-600 uppercase tracking-widest bg-slate-50 dark:bg-slate-800 px-1.5 py-0.5">
                                                            {topic.articles.length} ARTICLE{topic.articles.length !== 1 ? 'S' : ''}
                                                        </span>
                                                    </div>
                                                </div>
                                                <ChevronRight size={20} className="text-slate-300 dark:text-slate-600 group-hover:text-[#1A3A86] dark:group-hover:text-blue-400" />
                                            </div>
                                        </button>
                                    );
                                })}
                        </div>
                    </section>

                    {/* FAQs */}
                    <section id="faq-section">
                        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Frequently Asked Questions</h2>
                        <div className="space-y-3">
                            {data.faqs
                                .map(faq => ({
                                    ...faq,
                                    score: getRelevancyScore(faq.question, faq.answer, searchQuery)
                                }))
                                .filter(faq => searchQuery ? faq.score > 0 : true)
                                .sort((a, b) => b.score - a.score)
                                .map((faq) => {
                                    const isExpanded = expandedFaqId === faq.id;
                                    return (
                                        <div
                                            key={faq.id}
                                            className={`bg-white dark:bg-slate-900 border-2 transition-all duration-300 overflow-hidden ${isExpanded ? 'border-blue-500 dark:border-blue-500 shadow-xl ring-2 ring-blue-500/10 rounded-2xl mx-1 my-4 scale-[1.02]' : 'border-slate-100 dark:border-slate-800 rounded-none first:rounded-t-2xl last:rounded-b-2xl first:border-t-2 last:border-b-2'}`}
                                        >
                                            <button
                                                onClick={() => toggleFaq(faq.id)}
                                                id={`faq-btn-${faq.id}`}
                                                aria-expanded={isExpanded}
                                                aria-controls={`faq-content-${faq.id}`}
                                                className={`w-full p-5 flex items-center justify-between transition-all ${isExpanded ? 'bg-blue-50/10' : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'}`}
                                            >
                                                <h3 className={`font-bold text-sm text-left pr-4 transition-colors ${isExpanded ? 'text-blue-600 dark:text-blue-400' : 'text-slate-900 dark:text-white'}`}>
                                                    {highlightText(faq.question, searchQuery)}
                                                </h3>
                                                <div className={`w-8 h-8 flex items-center justify-center rounded-lg shrink-0 transition-all duration-300 ${isExpanded ? 'bg-blue-600 dark:bg-blue-600 text-white rotate-180 shadow-md' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'}`}>
                                                    {isExpanded ? <Minus size={16} /> : <Plus size={16} />}
                                                </div>
                                            </button>
                                            {isExpanded && (
                                                <div
                                                    id={`faq-content-${faq.id}`}
                                                    role="region"
                                                    aria-labelledby={`faq-btn-${faq.id}`}
                                                    className="px-5 pb-5 animate-in slide-in-from-top-4 duration-500"
                                                >
                                                    <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                                                        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                                                            {highlightText(faq.answer, searchQuery)}
                                                        </p>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    );
                                })}
                        </div>
                    </section>

                    {/* Contact Information */}
                    <section className="pb-8">
                        <div className="bg-slate-50 dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 p-8 rounded-2xl shadow-sm">
                            <h3 className="font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
                                <span className="w-1.5 h-6 bg-[#1A3A86] dark:bg-blue-500"></span>
                                Still Need Help?
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
                                <div className="space-y-1">
                                    <p className="font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest text-[10px]">Email Us</p>
                                    <div className="flex items-center gap-2 group">
                                        <a href="mailto:support@ddrive.com" className="text-[#1A3A86] dark:text-blue-400 font-bold hover:underline">
                                            support@ddrive.com
                                        </a>
                                        <button
                                            onClick={() => copyToClipboard('support@ddrive.com', 'email')}
                                            className="p-1 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors rounded-sm"
                                            title="Copy email"
                                        >
                                            {copiedId === 'email' ? <Check size={14} className="text-green-500" /> : <Copy size={14} className="text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity" />}
                                        </button>
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <p className="font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest text-[10px]">Call Us</p>
                                    <div className="flex items-center gap-2 group">
                                        <a href="tel:+9118001234567" className="text-[#1A3A86] dark:text-blue-400 font-bold hover:underline">
                                            +91 1800-123-4567
                                        </a>
                                        <button
                                            onClick={() => copyToClipboard('+91 1800-123-4567', 'phone')}
                                            className="p-1 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors rounded-sm"
                                            title="Copy phone number"
                                        >
                                            {copiedId === 'phone' ? <Check size={14} className="text-green-500" /> : <Copy size={14} className="text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity" />}
                                        </button>
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <p className="font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest text-[10px]">Working Hours</p>
                                    <div className="flex items-center gap-2">
                                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                                        <p className="text-slate-900 dark:text-white font-bold">24/7 Available</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>

                {/* MODALS */}

                {/* Chat Modal */}
                {
                    activeModal === 'CHAT' && (
                        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
                            <div className="bg-white dark:bg-slate-900 w-full max-w-md h-[600px] rounded-2xl border-2 border-slate-300 dark:border-slate-700 flex flex-col shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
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
                                    <div className="flex items-center gap-2">
                                        <button
                                            onClick={clearChat}
                                            title="Clear History"
                                            className="w-8 h-8 flex items-center justify-center hover:bg-white/10 rounded-none transition-colors"
                                        >
                                            <Clock size={16} />
                                        </button>
                                        <button
                                            onClick={() => setActiveModal('NONE')}
                                            className="w-8 h-8 flex items-center justify-center hover:bg-white/10 rounded-none transition-colors"
                                        >
                                            <X size={20} />
                                        </button>
                                    </div>
                                </div>

                                {/* Chat Messages */}
                                <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50 dark:bg-slate-950">
                                    {chatMessages.map((msg, idx) => (
                                        <div key={idx} className={`flex ${msg.isUser ? 'justify-end' : 'justify-start'}`}>
                                            <div className={`max-w-[80%]`}>
                                                <div
                                                    className={`p-3 rounded-xl text-sm ${msg.isUser
                                                        ? 'bg-[#1A3A86] text-white rounded-tr-none'
                                                        : 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white border-2 border-slate-200 dark:border-slate-700 rounded-tl-none'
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

                                    {showRating && (
                                        <div className="bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 p-4 rounded-none text-center animate-in fade-in slide-in-from-bottom-2">
                                            <p className="text-sm font-bold text-slate-900 dark:text-white mb-3">How was your interaction?</p>
                                            <div className="flex justify-center gap-2">
                                                {[1, 2, 3, 4, 5].map((star) => (
                                                    <button
                                                        key={star}
                                                        onClick={() => handleChatRating(star)}
                                                        className="w-8 h-8 flex items-center justify-center text-yellow-400 hover:scale-110 transition-transform"
                                                    >
                                                        <Gift size={24} className={chatRating >= star ? 'fill-yellow-400' : 'fill-transparent'} />
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    )}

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
                                                className="px-3 py-1 bg-slate-100 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-lg text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-[#1A3A86] hover:text-white hover:border-[#1A3A86] dark:hover:bg-blue-600 dark:hover:border-blue-600 transition-colors whitespace-nowrap"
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
                                            className="flex-1 px-4 py-2 bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-lg text-sm outline-none focus:border-[#1A3A86] dark:focus:border-blue-600 transition-colors"
                                        />
                                        <button
                                            onClick={handleChatSend}
                                            disabled={!chatInput.trim()}
                                            className="w-10 h-10 bg-[#1A3A86] hover:bg-[#152e6b] dark:bg-blue-600 dark:hover:bg-blue-700 text-white flex items-center justify-center rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                        >
                                            <Send size={18} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )
                }

                {/* Call Support Modal */}
                {
                    activeModal === 'CALL' && (
                        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
                            <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-2xl border-2 border-slate-300 dark:border-slate-700 shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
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
                                    <div className="w-16 h-16 bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center rounded-lg mx-auto mb-4">
                                        <Phone size={32} className="text-[#1A3A86] dark:text-blue-400" />
                                    </div>
                                    <p className="text-center text-sm text-slate-600 dark:text-slate-400 mb-2">
                                        Choose your preferred method to contact our support team
                                    </p>
                                    <div className="text-center mb-6">
                                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 dark:bg-blue-900/20 text-[#1A3A86] dark:text-blue-400 text-xs font-bold rounded-full">
                                            <Clock size={12} />
                                            Current Wait Time: {waitTime}
                                        </div>
                                    </div>
                                    <div className="space-y-3">
                                        {callbackRequested ? (
                                            <div className="p-6 bg-green-50 dark:bg-green-900/20 border-2 border-green-200 dark:border-green-800 text-center animate-in zoom-in-95 duration-300">
                                                <div className="w-12 h-12 bg-green-100 dark:bg-green-800 flex items-center justify-center rounded-none mx-auto mb-3">
                                                    <Clock size={24} className="text-green-600 dark:text-green-300" />
                                                </div>
                                                <h4 className="font-bold text-green-800 dark:text-green-400 text-sm mb-1">Callback Requested!</h4>
                                                <p className="text-xs text-green-700 dark:text-green-500">A representative will call you back within {waitTime}.</p>
                                            </div>
                                        ) : (
                                            <>
                                                <button
                                                    onClick={handleCallbackRequest}
                                                    disabled={requestingCallback}
                                                    className="w-full flex items-center justify-between p-4 bg-[#1A3A86] hover:bg-[#152e6b] dark:bg-blue-600 dark:hover:bg-blue-700 text-white border-2 border-transparent rounded-xl transition-all group disabled:opacity-70"
                                                >
                                                    <div className="flex items-center gap-3">
                                                        {requestingCallback ? (
                                                            <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                                        ) : (
                                                            <Clock size={24} />
                                                        )}
                                                        <div className="text-left">
                                                            <p className="font-bold">Request a Callback</p>
                                                            <p className="text-xs text-blue-100 dark:text-blue-200">We'll call you back shortly</p>
                                                        </div>
                                                    </div>
                                                    <ChevronRight size={16} />
                                                </button>
                                                <button
                                                    onClick={() => window.open('https://wa.me/911234567890', '_blank')}
                                                    className="w-full flex items-center justify-between p-4 bg-[#25D366]/10 hover:bg-[#25D366]/20 border-2 border-[#25D366]/30 hover:border-[#25D366]/50 rounded-xl transition-all group"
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
                                                    className="w-full flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 border-2 border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 rounded-xl transition-all group"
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
                                            </>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )
                }

                {/* Email Support Modal */}
                {
                    activeModal === 'EMAIL' && (
                        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
                            <div className="bg-white dark:bg-slate-900 w-full max-w-2xl rounded-2xl border-2 border-slate-300 dark:border-slate-700 shadow-2xl max-h-[90vh] flex flex-col overflow-hidden animate-in zoom-in-95 duration-200">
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
                                                    className={`p-4 border-2 rounded-xl text-left transition-all ${selectedTemplate === i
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
                                            className="w-full px-4 py-2 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-lg text-sm outline-none focus:border-[#1A3A86] dark:focus:border-blue-600 transition-colors"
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
                                            className="w-full px-4 py-3 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-lg text-sm outline-none focus:border-[#1A3A86] dark:focus:border-blue-600 resize-none transition-colors"
                                        ></textarea>
                                    </div>

                                    {/* Attachments */}
                                    <div>
                                        <div className="flex items-center justify-between mb-3">
                                            <label className="block text-sm font-bold text-slate-900 dark:text-white">
                                                Attachments
                                            </label>
                                            <button
                                                onClick={addMockAttachment}
                                                className="text-xs text-[#1A3A86] dark:text-blue-400 font-bold flex items-center gap-1 hover:underline"
                                            >
                                                <Plus size={14} /> Add Mock File
                                            </button>
                                        </div>
                                        <div className="space-y-2">
                                            {attachments.map((file, i) => (
                                                <div key={i} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-8 h-8 bg-white dark:bg-slate-700 flex items-center justify-center rounded-none border-2 border-slate-100 dark:border-slate-600">
                                                            <ExternalLink size={14} className="text-slate-400" />
                                                        </div>
                                                        <div>
                                                            <p className="text-xs font-bold text-slate-900 dark:text-white">{file.name}</p>
                                                            <p className="text-[10px] text-slate-500">{file.size}</p>
                                                        </div>
                                                    </div>
                                                    <button
                                                        onClick={() => removeAttachment(i)}
                                                        className="w-6 h-6 flex items-center justify-center text-slate-400 hover:text-red-500 transition-colors"
                                                    >
                                                        <X size={14} />
                                                    </button>
                                                </div>
                                            ))}
                                            {attachments.length === 0 && (
                                                <div className="px-4 py-6 border-2 border-dashed border-slate-200 dark:border-slate-700 text-center">
                                                    <p className="text-xs text-slate-400">No files attached. Screenshots or receipts help us resolve issues faster.</p>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                                <div className="p-6 border-t-2 border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 flex justify-end gap-3">
                                    <button
                                        onClick={() => {
                                            setActiveModal('NONE');
                                            setSelectedTemplate(null);
                                            setEmailSubject('');
                                            setEmailBody('');
                                            setAttachments([]);
                                        }}
                                        className="px-6 py-2 bg-white dark:bg-slate-800 border-2 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-medium rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        onClick={handleEmailSubmit}
                                        disabled={!emailSubject.trim() || !emailBody.trim()}
                                        className="px-6 py-2 bg-[#1A3A86] hover:bg-[#152e6b] dark:bg-blue-600 dark:hover:bg-blue-700 text-white font-medium rounded-none disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
                                    >
                                        <Send size={16} />
                                        Submit Request
                                    </button>
                                </div>

                                {/* Success Overlay */}
                                {emailSubmitted && (
                                    <div className="absolute inset-0 z-10 bg-white dark:bg-slate-900 flex flex-col items-center justify-center p-8 text-center animate-in fade-in duration-300">
                                        <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 flex items-center justify-center rounded-none mb-6">
                                            <Mail size={40} className="text-green-600 dark:text-green-400" />
                                        </div>
                                        <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Request Submitted!</h3>
                                        <p className="text-slate-500 dark:text-slate-400 mb-6 max-w-sm">
                                            Your support ticket has been created. Our team will get back to you within 24 hours.
                                        </p>
                                        <div className="bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 px-6 py-3 rounded-none mb-8">
                                            <p className="text-[10px] uppercase tracking-wider font-bold text-slate-400 mb-1">Ticket Reference ID</p>
                                            <p className="text-xl font-mono font-bold text-[#1A3A86] dark:text-blue-400">{ticketId}</p>
                                        </div>
                                        <button
                                            onClick={() => {
                                                setActiveModal('NONE');
                                                setEmailSubmitted(false);
                                                setEmailSubject('');
                                                setEmailBody('');
                                                setAttachments([]);
                                                setSelectedTemplate(null);
                                            }}
                                            className="px-8 py-3 bg-[#1A3A86] hover:bg-[#152e6b] dark:bg-blue-600 dark:hover:bg-blue-700 text-white font-bold rounded-none transition-colors"
                                        >
                                            Back to Help Center
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    )
                }

                {/* Safety Report Modal */}
                {
                    activeModal === 'SAFETY' && (
                        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
                            <div className="bg-white dark:bg-slate-900 w-full max-w-2xl rounded-none border-2 border-red-300 dark:border-red-900/50 shadow-2xl max-h-[90vh] flex flex-col overflow-hidden animate-in zoom-in-95 duration-200">
                                {/* Persistent Header - Always visible */}
                                <div className="p-6 border-b-2 border-red-200 dark:border-red-900/30 flex items-center justify-between bg-red-50 dark:bg-red-800/50 shrink-0">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-red-100 dark:bg-red-900/30 flex items-center justify-center rounded-none">
                                            <AlertTriangle size={24} className="text-red-600 dark:text-red-400" />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold text-red-700 dark:text-red-400">Manage Safety Issue</h3>
                                            <p className="text-[10px] text-red-600 dark:text-red-500 font-bold uppercase tracking-widest">Priority Support</p>
                                        </div>
                                    </div>
                                    <button
                                        onClick={resetSafetyModal}
                                        className="w-8 h-8 flex items-center justify-center hover:bg-red-100 dark:hover:bg-red-900/20 rounded-none transition-colors"
                                    >
                                        <X size={20} className="text-slate-500 dark:text-slate-400" />
                                    </button>
                                </div>

                                {/* Scrollable Content Area */}
                                <div className="flex-1 overflow-y-auto p-6 space-y-8 CustomScrollbar">
                                    {safetyStep === 1 && (
                                        <div className="space-y-8 animate-in fade-in slide-in-from-left-4 duration-300">
                                            {/* Emergency Banner */}
                                            <div className="bg-red-600 dark:bg-red-700 p-5 rounded-none text-white flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 bg-white/20 flex items-center justify-center rounded-full animate-pulse">
                                                        <Phone size={20} />
                                                    </div>
                                                    <div className="text-left">
                                                        <p className="font-bold text-base">Immediate Emergency?</p>
                                                        <p className="text-xs text-red-100">Contact local authorities right away</p>
                                                    </div>
                                                </div>
                                                <button
                                                    onClick={() => window.open('tel:100', '_self')}
                                                    className="w-full sm:w-auto px-6 py-2 bg-white text-red-600 font-black text-sm rounded-none border-2 border-white hover:bg-red-50 transition-all active:scale-95"
                                                >
                                                    CALL 100 NOW
                                                </button>
                                            </div>

                                            {/* Category Selection */}
                                            <div>
                                                <h4 className="text-base font-bold text-slate-900 dark:text-white mb-4 border-l-4 border-red-500 pl-3">What type of issue are you reporting?</h4>
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                                    {[
                                                        { id: 'accident', title: 'Accident / Collision', desc: 'Involved in a crash or minor hit' },
                                                        { id: 'driving', title: 'Unsafe Driving', desc: 'Rash driving, speeding or distraction' },
                                                        { id: 'behavior', title: 'Driver Misbehavior', desc: 'Impatience, rude language or threats' },
                                                        { id: 'vehicle', title: 'Vehicle Safety', desc: 'Seatbelts, brakes or cleanliness' },
                                                        { id: 'harassment', title: 'Harassment', desc: 'Unwanted attention or comments' },
                                                        { id: 'other', title: 'Other Concern', desc: 'Financial extortion or other' }
                                                    ].map((cat) => (
                                                        <button
                                                            key={cat.id}
                                                            onClick={() => handleCategorySelect(cat.title)}
                                                            className="p-5 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 hover:border-red-500 dark:hover:border-red-600 rounded-2xl text-left transition-all group hover:shadow-lg hover:scale-[1.02]"
                                                        >
                                                            <h5 className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-red-600 transition-colors uppercase tracking-tight">{cat.title}</h5>
                                                            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">{cat.desc}</p>
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>

                                            {/* Safety Guidelines Expansion */}
                                            <div className="bg-slate-50 dark:bg-slate-800/50 p-6 border-2 border-slate-200 dark:border-slate-700">
                                                <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                                                    <HelpCircle size={16} className="text-blue-500" />
                                                    D-Drive Safety Guidelines
                                                </h4>
                                                <ul className="space-y-3 text-xs text-slate-600 dark:text-slate-400">
                                                    <li className="flex gap-2">
                                                        <div className="w-1.5 h-1.5 bg-red-400 rounded-full mt-1 shrink-0"></div>
                                                        Always verify the vehicle number and driver photo before entering.
                                                    </li>
                                                    <li className="flex gap-2">
                                                        <div className="w-1.5 h-1.5 bg-red-400 rounded-full mt-1 shrink-0"></div>
                                                        Share your ride status with trusted contacts using the 'Share Trip' feature.
                                                    </li>
                                                    <li className="flex gap-2">
                                                        <div className="w-1.5 h-1.5 bg-red-400 rounded-full mt-1 shrink-0"></div>
                                                        If you feel unsafe at any point, ask the driver to stop in a well-lit public area.
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                    )}

                                    {safetyStep === 2 && (
                                        <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                                            <button
                                                onClick={() => setSafetyStep(1)}
                                                className="text-xs text-red-600 dark:text-red-400 font-bold flex items-center gap-1 hover:underline mb-2 transition-transform hover:-translate-x-1"
                                            >
                                                <ArrowLeft size={14} /> Back to Categories
                                            </button>

                                            <div>
                                                <div className="flex items-center gap-2 mb-4">
                                                    <span className="px-3 py-1 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 text-[10px] font-black uppercase tracking-widest border-2 border-red-200 dark:border-red-800">
                                                        REPORTING: {safetyIssueType}
                                                    </span>
                                                </div>
                                                <label className="block text-sm font-bold text-slate-900 dark:text-white mb-3">
                                                    Please describe the incident in detail
                                                </label>
                                                <textarea
                                                    value={safetyDescription}
                                                    onChange={(e) => setSafetyDescription(e.target.value.slice(0, 500))}
                                                    placeholder="Include location markers, exact time, vehicle behavior, and any verbal interaction..."
                                                    rows={10}
                                                    className="w-full px-4 py-4 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-none text-sm outline-none focus:border-red-500 dark:focus:border-red-600 resize-none transition-all font-medium CustomScrollbar"
                                                ></textarea>
                                                <div className="flex items-center justify-between mt-3">
                                                    <div className="flex items-center gap-2">
                                                        <Clock size={12} className="text-slate-400" />
                                                        <p className="text-[10px] text-slate-400">Response time: ~5 minutes</p>
                                                    </div>
                                                    <p className={`text-[10px] font-bold ${safetyDescription.length >= 450 ? 'text-red-500' : 'text-slate-400'}`}>
                                                        {safetyDescription.length} / 500 characters
                                                    </p>
                                                </div>
                                            </div>

                                            {/* Privacy Note */}
                                            <div className="p-4 bg-blue-50 dark:bg-blue-900/10 border-l-4 border-blue-500 text-[11px] text-blue-700 dark:text-blue-300">
                                                <strong>Privacy Note:</strong> This report is encrypted and sent directly to our Senior Safety Response Team. No trip data is shared with the driver during this process.
                                            </div>
                                        </div>
                                    )}

                                    {safetyStep === 3 && (
                                        <div className="py-10 flex flex-col items-center justify-center text-center animate-in zoom-in-95 duration-500">
                                            <div className="w-24 h-24 bg-red-100 dark:bg-red-900/30 flex items-center justify-center rounded-none mb-6 relative">
                                                <AlertTriangle size={48} className="text-red-600 dark:text-red-400 animate-pulse" />
                                                <div className="absolute -inset-2 border-2 border-red-100 dark:border-red-900/20 rounded-none animate-ping opacity-50"></div>
                                            </div>
                                            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Safety Report Logged</h3>
                                            <p className="text-slate-500 dark:text-slate-400 mb-8 max-w-sm leading-relaxed">
                                                We've received your report for <span className="font-bold text-red-600">{safetyIssueType}</span>. A safety coordinator is reviewing the trip data and will contact you via phone <span className="font-bold underline decoration-red-500 decoration-2">within 5 minutes</span>.
                                            </p>

                                            <div className="bg-slate-50 dark:bg-slate-800 border-2 border-red-100 dark:border-red-900/20 px-8 py-5 rounded-2xl mb-8 w-full max-w-sm shadow-inner">
                                                <p className="text-[10px] uppercase tracking-widest font-black text-red-600 mb-2">Safety INCIDENT ID</p>
                                                <p className="text-2xl font-mono font-bold text-slate-900 dark:text-white tracking-widest">{safetyReportId}</p>
                                            </div>

                                            {/* Next Steps for Success */}
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full text-left mb-8">
                                                <div className="p-4 border-2 border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-xl">
                                                    <h5 className="text-[10px] font-black uppercase text-slate-400 mb-2">Step 1</h5>
                                                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300">Keep your phone nearby for our call.</p>
                                                </div>
                                                <div className="p-4 border-2 border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-xl">
                                                    <h5 className="text-[10px] font-black uppercase text-slate-400 mb-2">Step 2</h5>
                                                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300">Stay in a safe, well-lit public area.</p>
                                                </div>
                                            </div>

                                            <button
                                                onClick={resetSafetyModal}
                                                className="w-full sm:w-auto px-10 py-4 bg-red-600 hover:bg-red-700 text-white font-black rounded-xl transition-all hover:scale-105 active:scale-95 shadow-lg shadow-red-500/20"
                                            >
                                                RETURN TO DASHBOARD
                                            </button>
                                        </div>
                                    )}
                                </div>

                                {/* Persistent Footer Actions */}
                                {safetyStep === 2 && (
                                    <div className="p-6 border-t-2 border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 flex flex-col sm:flex-row justify-end gap-3 shrink-0">
                                        <button
                                            onClick={() => setSafetyStep(1)}
                                            className="px-6 py-2 bg-white dark:bg-slate-800 border-2 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-bold rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors uppercase text-xs"
                                        >
                                            Back
                                        </button>
                                        <button
                                            onClick={handleSafetySubmit}
                                            disabled={safetyDescription.length < 10 || submittingReport}
                                            className="px-8 py-3 bg-red-600 hover:bg-red-700 text-white font-black rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 shadow-lg active:scale-95"
                                        >
                                            {submittingReport ? (
                                                <>
                                                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                                    SUBMITTING...
                                                </>
                                            ) : (
                                                <>
                                                    <Send size={16} />
                                                    SUBMIT PRIORITY REPORT
                                                </>
                                            )}
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    )
                }

                {/* Topic Detail Modal */}
                {
                    activeModal === 'TOPIC' && selectedTopic && (
                        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
                            <div className="bg-white dark:bg-slate-900 w-full max-w-3xl rounded-2xl border-2 border-slate-300 dark:border-slate-700 shadow-2xl max-h-[90vh] flex flex-col overflow-hidden animate-in zoom-in-95 duration-200">
                                <div className="p-6 border-b-2 border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-800/30">
                                    <div className="flex items-center gap-4">
                                        <button
                                            onClick={() => setActiveModal('NONE')}
                                            className="w-8 h-8 flex items-center justify-center hover:bg-slate-200 dark:hover:bg-slate-700/50 rounded-none transition-colors"
                                        >
                                            <ArrowLeft size={18} className="text-slate-600 dark:text-slate-400" />
                                        </button>
                                        <div className="flex flex-col">
                                            <div className="flex items-center gap-2 text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                                                <span>Help Center</span>
                                                <ChevronRight size={10} />
                                                <span>Topics</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                {React.createElement(getIcon(selectedTopic.icon), { size: 20, className: 'text-[#1A3A86] dark:text-blue-400' })}
                                                <h3 className="text-xl font-bold text-slate-900 dark:text-white leading-none">{selectedTopic.title}</h3>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex items-center">
                                        {/* Search Input */}
                                        <div className="hidden md:flex relative mr-4">
                                            <button
                                                onClick={() => topicSearchRef.current?.focus()}
                                                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                                            >
                                                <Search size={14} />
                                            </button>
                                            <input
                                                ref={topicSearchRef}
                                                type="text"
                                                value={topicSearchQuery}
                                                onChange={(e) => setTopicSearchQuery(e.target.value)}
                                                placeholder="Search in topic..."
                                                className={`pl-8 pr-8 py-1.5 bg-white dark:bg-slate-800 border-2 text-xs font-medium outline-none transition-all w-48 rounded-lg ${topicSearchQuery ? 'border-blue-500' : 'border-slate-200 dark:border-slate-700 focus:border-blue-500'}`}
                                            />
                                            {topicSearchQuery && (
                                                <button
                                                    onClick={() => {
                                                        setTopicSearchQuery('');
                                                        topicSearchRef.current?.focus();
                                                    }}
                                                    className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors p-0.5"
                                                >
                                                    <X size={14} />
                                                </button>
                                            )}
                                        </div>
                                        <button
                                            onClick={() => setActiveModal('NONE')}
                                            className="w-10 h-10 flex items-center justify-center hover:bg-slate-200 dark:hover:bg-slate-700 rounded-none transition-colors border-l-2 border-slate-200 dark:border-slate-800"
                                        >
                                            <X size={20} className="text-slate-500 dark:text-slate-400" />
                                        </button>
                                    </div>
                                </div>

                                <div className="flex-1 overflow-y-auto p-8 space-y-8 CustomScrollbar">
                                    <div className="max-w-2xl mx-auto">
                                        <div className="flex items-center justify-between mb-6">
                                            <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">
                                                {selectedTopic.description}
                                            </p>
                                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter text-right">
                                                {selectedTopic.articles.length} Articles Available
                                            </p>
                                        </div>

                                        {selectedTopic.articles.length > 0 ? (
                                            <div className="space-y-4">
                                                {selectedTopic.articles
                                                    .map(a => ({
                                                        ...a,
                                                        score: getRelevancyScore(a.title, a.content, topicSearchQuery)
                                                    }))
                                                    .filter(a => topicSearchQuery ? a.score > 0 : true)
                                                    .sort((a, b) => b.score - a.score)
                                                    .map((article, i) => {
                                                        const isExpanded = expandedArticles.has(article.id);
                                                        const readingTime = Math.max(1, Math.ceil(article.content.split(' ').length / 200));
                                                        const isPopular = i === 0; // Mock logic for demonstration
                                                        const isNew = i === 1;

                                                        return (
                                                            <div key={article.id} className={`border-2 group transition-all duration-300 rounded-xl overflow-hidden ${isExpanded ? 'border-blue-500 bg-blue-50/10' : 'border-slate-100 dark:border-slate-800 hover:border-slate-200 dark:hover:border-slate-700'}`}>
                                                                <button
                                                                    onClick={() => toggleArticle(article.id)}
                                                                    className="w-full text-left p-5 flex items-center justify-between gap-4"
                                                                >
                                                                    <div className="flex-1">
                                                                        <div className="flex items-center gap-2 mb-1">
                                                                            <h4 className="font-bold text-slate-900 dark:text-white group-hover:text-blue-500 transition-colors">
                                                                                {article.title}
                                                                            </h4>
                                                                            {isPopular && <span className="px-1.5 py-0.5 bg-orange-100 text-orange-600 text-[8px] font-black uppercase rounded-sm">Popular</span>}
                                                                            {isNew && <span className="px-1.5 py-0.5 bg-blue-100 text-blue-600 text-[8px] font-black uppercase rounded-sm">New</span>}
                                                                        </div>
                                                                        <p className="text-xs text-slate-500 line-clamp-1">
                                                                            {article.content.substring(0, 100)}...
                                                                        </p>
                                                                    </div>
                                                                    <div className="flex items-center gap-4">
                                                                        <span className="hidden md:block text-[10px] text-slate-400 font-bold whitespace-nowrap">{readingTime} min</span>
                                                                        <div className={`transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}>
                                                                            <ChevronRight size={16} className="text-slate-300" />
                                                                        </div>
                                                                    </div>
                                                                </button>

                                                                {isExpanded && (
                                                                    <div className="px-5 pb-8 animate-in slide-in-from-top-2 duration-300">
                                                                        <div className="h-px bg-slate-100 dark:bg-slate-800 mb-6"></div>
                                                                        <div className="text-base text-slate-600 dark:text-slate-300 leading-relaxed mb-8 space-y-4">
                                                                            {article.content.split('\n\n').map((para, idx) => (
                                                                                <p key={idx}>{para}</p>
                                                                            ))}
                                                                        </div>

                                                                        <div className="pt-6 border-t-2 border-slate-50 dark:border-slate-800/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                                                            {articleFeedback[article.id] ? (
                                                                                <p className="text-xs font-bold text-green-600 flex items-center gap-2">
                                                                                    <ThumbsUp size={12} /> Thank you for your feedback!
                                                                                </p>
                                                                            ) : (
                                                                                <>
                                                                                    <p className="text-sm font-bold text-slate-900 dark:text-slate-400">Was this article helpful?</p>
                                                                                    <div className="flex items-center gap-2">
                                                                                        <button
                                                                                            onClick={() => setArticleFeedback(prev => ({ ...prev, [article.id]: 'up' }))}
                                                                                            className="flex items-center gap-2 px-4 py-1.5 border-2 border-slate-200 dark:border-slate-700 text-slate-500 hover:border-green-500 hover:text-green-500 transition-all text-xs font-bold"
                                                                                        >
                                                                                            <ThumbsUp size={12} /> Yes
                                                                                        </button>
                                                                                        <button
                                                                                            onClick={() => setArticleFeedback(prev => ({ ...prev, [article.id]: 'down' }))}
                                                                                            className="flex items-center gap-2 px-4 py-1.5 border-2 border-slate-200 dark:border-slate-700 text-slate-500 hover:border-red-500 hover:text-red-500 transition-all text-xs font-bold"
                                                                                        >
                                                                                            <ThumbsDown size={12} /> No
                                                                                        </button>
                                                                                    </div>
                                                                                </>
                                                                            )}
                                                                        </div>
                                                                    </div>
                                                                )}
                                                            </div>
                                                        );
                                                    })}

                                                {selectedTopic.articles.filter(a =>
                                                    a.title.toLowerCase().includes(topicSearchQuery.toLowerCase()) ||
                                                    a.content.toLowerCase().includes(topicSearchQuery.toLowerCase())
                                                ).length === 0 && (
                                                        <div className="text-center py-10 bg-slate-50 dark:bg-slate-800/50 border-2 border-dashed border-slate-200 dark:border-slate-700">
                                                            <Search size={32} className="text-slate-300 mx-auto mb-3" />
                                                            <p className="text-sm font-bold text-slate-600 dark:text-slate-300">No results for "{topicSearchQuery}"</p>
                                                            <p className="text-xs text-slate-500 mt-1">Try searching with broader terms or check other topics.</p>
                                                            <button
                                                                onClick={() => setTopicSearchQuery('')}
                                                                className="mt-4 text-xs font-bold text-blue-500 hover:underline"
                                                            >
                                                                Clear Search
                                                            </button>
                                                        </div>
                                                    )}
                                            </div>
                                        ) : (
                                            <div className="text-center py-20 animate-in zoom-in-95 duration-500">
                                                <div className="w-24 h-24 bg-slate-100 dark:bg-slate-800/50 rounded-none mx-auto mb-6 flex items-center justify-center border-2 border-dashed border-slate-200 dark:border-slate-700">
                                                    <HelpCircle size={40} className="text-slate-300" />
                                                </div>
                                                <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-2">No Articles Found</h4>
                                                <p className="text-slate-500 dark:text-slate-400 mb-8 max-w-xs mx-auto">We haven't added any specific articles for this topic yet, but we're working on it!</p>
                                                <div className="p-6 bg-[#1A3A86]/5 dark:bg-blue-900/10 border-2 border-[#1A3A86]/10 inline-block">
                                                    <p className="text-sm font-bold text-[#1A3A86] dark:text-blue-400 mb-4">Need immediate help?</p>
                                                    <button
                                                        onClick={() => setActiveModal('CHAT')}
                                                        className="px-6 py-2 bg-[#1A3A86] text-white font-bold text-xs hover:bg-[#152e6b] transition-all"
                                                    >
                                                        START LIVE CHAT
                                                    </button>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )
                }
            </div>
        </RiderLayout>
    );
}
