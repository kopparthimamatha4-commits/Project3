import React, { useState } from 'react';
import { RiderLayout } from '@/components/rider/layout/RiderLayout';
import { MessageSquare, Phone, FileText, ChevronRight, HelpCircle, Send, Search, Mail, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export default function RiderSupport() {
    const [showChat, setShowChat] = useState(false);
    const [messages, setMessages] = useState<{ id: number, text: string, sender: 'user' | 'agent' }[]>([
        { id: 1, text: 'Hi there! How can I help you today?', sender: 'agent' }
    ]);
    const [inputText, setInputText] = useState('');

    const handleSendMessage = () => {
        if (!inputText.trim()) return;

        const newMessage = { id: Date.now(), text: inputText, sender: 'user' as const };
        setMessages([...messages, newMessage]);
        setInputText('');

        // Simulate agent response
        setTimeout(() => {
            const responses = [
                "I understand. Let me check that for you.",
                "Could you please provide more details?",
                "I'm sorry to hear that. I'll do my best to resolve this.",
                "Thank you for reaching out. One moment please."
            ];
            const randomResponse = responses[Math.floor(Math.random() * responses.length)];
            setMessages(prev => [...prev, { id: Date.now(), text: randomResponse, sender: 'agent' }]);
        }, 1500);
    };

    return (
        <RiderLayout>
            <div className="min-h-full p-4 lg:p-8 lg:pt-12 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
                <div className="max-w-7xl mx-auto space-y-8">

                    {/* Header */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 shrink-0 invisible"></div>
                            <div>
                                <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Help Center</h1>
                                <p className="text-slate-500 dark:text-slate-400">Get support and answers to your questions</p>
                            </div>
                        </div>
                        <div className="relative w-full md:w-96 pl-[3.5rem] md:pl-0">
                            <Search className="absolute left-4 md:left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                            <input
                                type="text"
                                placeholder="Search for help topics..."
                                className="w-full pl-12 pr-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 shadow-sm transition-all text-slate-900 dark:text-white dark:placeholder:text-slate-500"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                        {/* Left Column: Quick Actions & Recent Trips */}
                        <div className="space-y-8">

                            {/* Contact Options */}
                            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm transition-colors">
                                <h3 className="font-bold text-slate-900 dark:text-white mb-4">Contact Support</h3>
                                <div className="space-y-3">
                                    <button
                                        onClick={() => setShowChat(true)}
                                        className="w-full flex items-center gap-4 p-4 rounded-xl bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors text-left group"
                                    >
                                        <div className="w-10 h-10 bg-white dark:bg-blue-800/50 rounded-full flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                                            <MessageSquare size={20} />
                                        </div>
                                        <div>
                                            <p className="font-bold">Live Chat</p>
                                            <p className="text-xs opacity-80">Wait time: ~2 mins</p>
                                        </div>
                                    </button>
                                    <button className="w-full flex items-center gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors text-left group">
                                        <div className="w-10 h-10 bg-white dark:bg-slate-700 rounded-full flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform text-slate-700 dark:text-slate-300">
                                            <Phone size={20} />
                                        </div>
                                        <div>
                                            <p className="font-bold">Call Us</p>
                                            <p className="text-xs opacity-80">Available 24/7</p>
                                        </div>
                                    </button>
                                    <button className="w-full flex items-center gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors text-left group">
                                        <div className="w-10 h-10 bg-white dark:bg-slate-700 rounded-full flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform text-slate-700 dark:text-slate-300">
                                            <Mail size={20} />
                                        </div>
                                        <div>
                                            <p className="font-bold">Email Support</p>
                                            <p className="text-xs opacity-80">Response in 24 hrs</p>
                                        </div>
                                    </button>
                                </div>
                            </div>

                            {/* Recent Trips */}
                            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm transition-colors">
                                <h3 className="font-bold text-slate-900 dark:text-white mb-4">Help with Recent Trips</h3>
                                <div className="space-y-2">
                                    <div className="p-3 rounded-xl border border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer transition-colors flex justify-between items-center group">
                                        <div>
                                            <p className="font-bold text-slate-900 dark:text-white text-sm">Today, 10:30 AM</p>
                                            <p className="text-xs text-slate-500 dark:text-slate-400">Hitech City • ₹250</p>
                                        </div>
                                        <ChevronRight size={16} className="text-slate-300 group-hover:text-slate-600 dark:group-hover:text-slate-400" />
                                    </div>
                                    <div className="p-3 rounded-xl border border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer transition-colors flex justify-between items-center group">
                                        <div>
                                            <p className="font-bold text-slate-900 dark:text-white text-sm">Yesterday, 6:15 PM</p>
                                            <p className="text-xs text-slate-500 dark:text-slate-400">Gachibowli • ₹180</p>
                                        </div>
                                        <ChevronRight size={16} className="text-slate-300 group-hover:text-slate-600 dark:group-hover:text-slate-400" />
                                    </div>
                                    <button className="w-full text-center text-blue-600 dark:text-blue-400 text-sm font-bold pt-2 hover:underline">View All Trips</button>
                                </div>
                            </div>

                        </div>

                        {/* Right Column: FAQ Categories */}
                        <div className="lg:col-span-2 space-y-8">

                            {/* Safety First */}
                            <div className="bg-red-50 dark:bg-red-900/20 rounded-2xl border border-red-100 dark:border-red-900/30 p-6 flex items-start gap-4 transition-colors">
                                <div className="w-12 h-12 bg-red-100 dark:bg-red-900/50 text-red-600 dark:text-red-400 rounded-full flex items-center justify-center shrink-0">
                                    <AlertTriangle size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-red-700 dark:text-red-400 text-lg">Safety Concerns?</h3>
                                    <p className="text-red-600/80 dark:text-red-400/80 text-sm mb-4">If you are in an emergency, please use the SOS button in the ride screen or call emergency services immediately.</p>
                                    <Button className="bg-red-600 hover:bg-red-700 text-white border-none">Report Safety Issue</Button>
                                </div>
                            </div>

                            {/* FAQ Grid */}
                            <div>
                                <h3 className="font-bold text-slate-900 dark:text-white mb-4 text-lg">Browse by Topic</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {[
                                        { title: 'Rides & Booking', icon: AlertTriangle, count: 12 },
                                        { title: 'Payments & Pricing', icon: AlertTriangle, count: 8 },
                                        { title: 'Account & Profile', icon: AlertTriangle, count: 5 },
                                        { title: 'D-Drive Rewards', icon: AlertTriangle, count: 3 },
                                    ].map((topic, idx) => (
                                        <div key={idx} className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 hover:shadow-md transition-all cursor-pointer group">
                                            <h4 className="font-bold text-slate-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{topic.title}</h4>
                                            <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">Common questions about {topic.title.toLowerCase()}.</p>
                                            <span className="text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 px-2 py-1 rounded-md">{topic.count} Articles</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Top Questions */}
                            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm transition-colors">
                                <h3 className="font-bold text-slate-900 dark:text-white mb-4">Frequently Asked Questions</h3>
                                <div className="divide-y divide-slate-100 dark:divide-slate-800">
                                    {[
                                        "How do I cancel a ride?",
                                        "My payment failed. What should I do?",
                                        "How do I change my payment method?",
                                        "I left an item in the car. How can I get it back?",
                                        "How are fares calculated?"
                                    ].map((q, idx) => (
                                        <div key={idx} className="py-4 flex justify-between items-center cursor-pointer group">
                                            <p className="text-slate-700 dark:text-slate-300 font-medium group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{q}</p>
                                            <ChevronRight size={18} className="text-slate-300 dark:text-slate-600 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors" />
                                        </div>
                                    ))}
                                </div>
                            </div>

                        </div>

                    </div>

                </div>

                {/* Chat Modal */}
                {showChat && (
                    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 bg-slate-900/50 backdrop-blur-sm">
                        <div className="bg-white dark:bg-slate-900 w-full sm:max-w-md h-[80vh] sm:h-[600px] sm:rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-bottom duration-300 transition-colors border border-slate-200 dark:border-slate-800">
                            {/* Chat Header */}
                            <div className="p-4 bg-blue-600 text-white flex justify-between items-center">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                                        <MessageSquare size={20} />
                                    </div>
                                    <div>
                                        <h3 className="font-bold">D-Drive Support</h3>
                                        <p className="text-xs text-blue-100 flex items-center gap-1">
                                            <span className="w-2 h-2 bg-green-400 rounded-full"></span> Online
                                        </p>
                                    </div>
                                </div>
                                <button onClick={() => setShowChat(false)} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                                    <ChevronRight size={24} className="rotate-90" />
                                </button>
                            </div>

                            {/* Chat Messages */}
                            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50 dark:bg-slate-950 transition-colors">
                                {messages.map((msg) => (
                                    <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                                        <div className={`max-w-[80%] p-3 rounded-xl text-sm ${msg.sender === 'user'
                                            ? 'bg-blue-600 text-white rounded-tr-none'
                                            : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 rounded-tl-none shadow-sm'
                                            }`}>
                                            {msg.text}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Chat Input */}
                            <div className="p-4 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 transition-colors">
                                <div className="flex gap-2">
                                    <input
                                        type="text"
                                        value={inputText}
                                        onChange={(e) => setInputText(e.target.value)}
                                        onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                                        placeholder="Type your message..."
                                        className="flex-1 px-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg outline-none focus:border-blue-500 transition-colors text-slate-900 dark:text-white dark:placeholder:text-slate-500"
                                    />
                                    <Button onClick={handleSendMessage} className="px-4">
                                        <Send size={18} />
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </RiderLayout>
    );
}
