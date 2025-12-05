import React, { useState, useEffect, useRef } from 'react';
import { Phone, MessageSquare, Shield, Star, X, Send, AlertTriangle, Share2, PhoneCall } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface TripStatusProps {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    status: 'assigned' | 'arriving' | 'arrived' | 'in_progress' | 'completed';
    onCancel: () => void;
    onComplete: () => void;
}

const CANCEL_REASONS = [
    "Driver denied duty",
    "Driver is late",
    "Unable to contact driver",
    "Expected a shorter wait time",
    "Changed my mind",
    "Booked by mistake",
    "Other"
];

export const TripStatus: React.FC<TripStatusProps> = ({ status, onCancel, onComplete }) => {
    const [progress, setProgress] = useState(0);

    // Feature States
    const [showCancelModal, setShowCancelModal] = useState(false);
    const [showChat, setShowChat] = useState(false);
    const [showSecurityModal, setShowSecurityModal] = useState(false);
    const [showCallOptions, setShowCallOptions] = useState(false);

    // Data States
    const [cancelReason, setCancelReason] = useState<string | null>(null);
    const [chatMessages, setChatMessages] = useState<{ id: number, text: string, sender: 'user' | 'driver' }[]>([
        { id: 1, text: "I'm on my way!", sender: 'driver' }
    ]);
    const [chatInput, setChatInput] = useState("");
    const chatEndRef = useRef<HTMLDivElement>(null);

    // Simulate trip progress
    useEffect(() => {
        if (status === 'in_progress') {
            const interval = setInterval(() => {
                setProgress(p => {
                    if (p >= 100) {
                        clearInterval(interval);
                        onComplete();
                        return 100;
                    }
                    return p + 1; // 1% every tick
                });
            }, 100); // Fast simulation
            return () => clearInterval(interval);
        }
    }, [status, onComplete]);

    // Auto-scroll chat
    useEffect(() => {
        if (showChat) {
            chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
        }
    }, [chatMessages, showChat]);

    const getStatusText = () => {
        switch (status) {
            case 'assigned': return 'Driver is assigned';
            case 'arriving': return 'Driver is arriving (2 min)';
            case 'arrived': return 'Driver has arrived';
            case 'in_progress': return 'Heading to destination';
            case 'completed': return 'Trip completed';
            default: return '';
        }
    };

    const handleSendMessage = () => {
        if (!chatInput.trim()) return;
        setChatMessages([...chatMessages, { id: Date.now(), text: chatInput, sender: 'user' }]);
        setChatInput("");

        // Simulate driver reply
        setTimeout(() => {
            setChatMessages(prev => [...prev, { id: Date.now(), text: "Ok, see you soon.", sender: 'driver' }]);
        }, 2000);
    };

    const handleCall = () => {
        // Check if device is likely mobile (simple check)
        const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

        if (isMobile) {
            window.open('tel:+919876543210');
        } else {
            setShowCallOptions(true);
        }
    };

    const handleWhatsAppCall = () => {
        window.open('https://wa.me/919876543210', '_blank');
        setShowCallOptions(false);
    };

    const confirmCancel = () => {
        if (cancelReason) {
            console.log("Cancelled due to:", cancelReason);
            onCancel();
            setShowCancelModal(false);
        }
    };

    return (
        <div className="bg-white rounded-t-lg shadow-up-lg p-5 relative">
            {/* Handle */}
            <div className="w-full flex justify-center mb-4">
                <div className="w-12 h-1.5 bg-slate-200 rounded-full"></div>
            </div>

            {/* Status Header */}
            <div className="flex justify-between items-start mb-6">
                <div>
                    <h2 className="text-xl font-bold text-[#1A3A86]">{getStatusText()}</h2>
                    {status === 'in_progress' && (
                        <p className="text-slate-500 text-sm">Arrival at 2:45 PM</p>
                    )}
                </div>
                <div className="bg-[#E0F7FA] px-3 py-1 rounded-full text-xs font-bold text-[#20B59A]">
                    {status === 'in_progress' ? 'ON TRIP' : 'PICKUP'}
                </div>
            </div>

            {/* Driver Info */}
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-4">
                    <div className="relative">
                        <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center text-3xl border-2 border-white shadow-sm">
                            👨‍✈️
                        </div>
                        <div className="absolute -bottom-1 -right-1 bg-white px-1.5 py-0.5 rounded-full shadow-sm flex items-center gap-0.5 border border-slate-100">
                            <Star size={10} className="text-yellow-400 fill-yellow-400" />
                            <span className="text-xs font-bold">4.9</span>
                        </div>
                    </div>
                    <div>
                        <h3 className="font-bold text-lg text-slate-900">Michael</h3>
                        <p className="text-slate-500 text-sm">Toyota Camry • ABC 1234</p>
                    </div>
                </div>
                <div className="flex flex-col items-end">
                    <div className="text-3xl transform -scale-x-100">🚗</div>
                </div>
            </div>

            {/* Actions */}
            <div className="grid grid-cols-4 gap-4 mb-6">
                <button
                    onClick={handleCall}
                    className="flex flex-col items-center gap-2 text-slate-600 hover:text-[#1A3A86]"
                >
                    <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center hover:bg-slate-100 transition-colors">
                        <Phone size={20} />
                    </div>
                    <span className="text-xs font-medium">Call</span>
                </button>
                <button
                    onClick={() => setShowChat(true)}
                    className="flex flex-col items-center gap-2 text-slate-600 hover:text-[#1A3A86]"
                >
                    <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center hover:bg-slate-100 transition-colors">
                        <MessageSquare size={20} />
                    </div>
                    <span className="text-xs font-medium">Chat</span>
                </button>
                <button
                    onClick={() => setShowSecurityModal(true)}
                    className="flex flex-col items-center gap-2 text-slate-600 hover:text-[#1A3A86]"
                >
                    <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center hover:bg-slate-100 transition-colors">
                        <Shield size={20} />
                    </div>
                    <span className="text-xs font-medium">Safety</span>
                </button>
                <button
                    onClick={() => setShowCancelModal(true)}
                    className="flex flex-col items-center gap-2 text-red-500 hover:text-red-700"
                >
                    <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center hover:bg-red-100 transition-colors">
                        <X size={20} />
                    </div>
                    <span className="text-xs font-medium">Cancel</span>
                </button>
            </div>

            {/* Progress Bar (In Progress) */}
            {status === 'in_progress' && (
                <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                    <div
                        className="bg-[#20B59A] h-full transition-all duration-300"
                        style={{ width: `${progress}%` }}
                    ></div>
                </div>
            )}


            {/* --- MODALS & OVERLAYS --- */}

            {/* 1. Cancel Confirmation Modal */}
            {showCancelModal && (
                <div className="fixed inset-y-0 left-0 z-[60] w-full sm:w-[350px] bg-white p-6 pt-20 flex flex-col animate-in slide-in-from-bottom duration-300 shadow-2xl">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-xl font-bold text-slate-900">Cancel Ride?</h3>
                        <button onClick={() => setShowCancelModal(false)} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                            <X size={24} className="text-slate-500" />
                        </button>
                    </div>
                    <p className="text-slate-500 mb-6">We&apos;re sorry to see you go. Please tell us why you&apos;re cancelling:</p>

                    <div className="flex-1 overflow-y-auto space-y-3 mb-6 pr-2">
                        {CANCEL_REASONS.map((reason) => (
                            <button
                                key={reason}
                                onClick={() => setCancelReason(reason)}
                                className={`w-full text-left p-4 rounded-lg border font-medium transition-all ${cancelReason === reason
                                    ? 'border-red-500 bg-red-50 text-red-700 shadow-sm'
                                    : 'border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                                    }`}
                            >
                                {reason}
                            </button>
                        ))}
                    </div>

                    <Button
                        onClick={confirmCancel}
                        disabled={!cancelReason}
                        className="w-full bg-red-600 hover:bg-red-700 text-white py-4 text-lg shadow-lg shadow-red-200 rounded-lg"
                    >
                        Confirm Cancellation
                    </Button>
                </div>
            )}

            {/* 2. Chat Interface Overlay */}
            {showChat && (
                <div className="fixed inset-y-0 left-0 z-[60] w-full sm:w-[350px] bg-white flex flex-col animate-in slide-in-from-bottom duration-300 shadow-2xl">
                    {/* Chat Header */}
                    <div className="pt-20 pb-4 px-4 border-b border-slate-100 flex items-center justify-between bg-white z-10">
                        <div className="flex items-center gap-3">
                            <div className="relative">
                                <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center text-2xl border-2 border-white shadow-sm">
                                    👨‍✈️
                                </div>
                                <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                            </div>
                            <div>
                                <h3 className="font-bold text-slate-900 text-lg">Michael</h3>
                                <p className="text-xs text-slate-500 font-medium">Toyota Camry • ABC 1234</p>
                            </div>
                        </div>
                        <button onClick={() => setShowChat(false)} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                            <X size={24} className="text-slate-500" />
                        </button>
                    </div>

                    {/* Chat Messages */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
                        <div className="text-center text-xs text-slate-400 my-4">Today, 10:23 AM</div>
                        {chatMessages.map((msg) => (
                            <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`max-w-[85%] px-5 py-3 rounded-lg text-sm leading-relaxed shadow-sm ${msg.sender === 'user'
                                    ? 'bg-[#1A3A86] text-white rounded-br-none'
                                    : 'bg-white border border-slate-200 text-slate-800 rounded-bl-none'
                                    }`}>
                                    {msg.text}
                                </div>
                            </div>
                        ))}
                        <div ref={chatEndRef} />
                    </div>

                    {/* Chat Input */}
                    <div className="p-4 border-t border-slate-100 bg-white shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
                        <div className="flex gap-3 items-center">
                            <input
                                type="text"
                                value={chatInput}
                                onChange={(e) => setChatInput(e.target.value)}
                                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                                placeholder="Type a message..."
                                className="flex-1 px-5 py-3 bg-slate-100 border-none rounded-full text-slate-900 placeholder:text-slate-500 focus:ring-2 focus:ring-[#1A3A86] outline-none transition-all"
                                autoFocus
                            />
                            <button
                                onClick={handleSendMessage}
                                disabled={!chatInput.trim()}
                                className="w-12 h-12 bg-[#1A3A86] text-white rounded-full flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#153070] hover:scale-105 active:scale-95 transition-all shadow-lg shadow-blue-200"
                            >
                                <Send size={20} className={chatInput.trim() ? 'ml-1' : ''} />
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* 3. Security Options Modal */}
            {showSecurityModal && (
                <div className="fixed inset-y-0 left-0 z-[60] w-full sm:w-[350px] bg-white p-6 pt-20 flex flex-col animate-in slide-in-from-bottom duration-300 shadow-2xl">
                    <div className="flex justify-between items-center mb-8">
                        <h3 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
                            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-[#1A3A86]">
                                <Shield size={24} />
                            </div>
                            Safety Toolkit
                        </h3>
                        <button onClick={() => setShowSecurityModal(false)} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                            <X size={24} className="text-slate-500" />
                        </button>
                    </div>

                    <div className="space-y-4">
                        <button className="w-full flex items-center gap-5 p-5 rounded-lg border border-slate-200 hover:bg-slate-50 hover:border-blue-200 hover:shadow-md transition-all text-left group">
                            <div className="w-12 h-12 bg-blue-50 text-[#1A3A86] rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm">
                                <Share2 size={24} />
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-900 text-lg">Share Ride Details</h4>
                                <p className="text-sm text-slate-500 mt-1">Share your live location with friends or family</p>
                            </div>
                        </button>

                        <button className="w-full flex items-center gap-5 p-5 rounded-lg border border-red-100 bg-red-50/50 hover:bg-red-50 hover:border-red-200 hover:shadow-md transition-all text-left group">
                            <div className="w-12 h-12 bg-red-100 text-red-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm">
                                <AlertTriangle size={24} />
                            </div>
                            <div>
                                <h4 className="font-bold text-red-700 text-lg">Emergency Assistance</h4>
                                <p className="text-sm text-red-600/80 mt-1">Call police or emergency services immediately</p>
                            </div>
                        </button>

                        <button className="w-full flex items-center gap-5 p-5 rounded-lg border border-slate-200 hover:bg-slate-50 hover:border-blue-200 hover:shadow-md transition-all text-left group">
                            <div className="w-12 h-12 bg-slate-100 text-slate-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm">
                                <PhoneCall size={24} />
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-900 text-lg">Report an Issue</h4>
                                <p className="text-sm text-slate-500 mt-1">I was involved in an accident or have a safety concern</p>
                            </div>
                        </button>
                    </div>

                    <div className="mt-auto pt-6 border-t border-slate-100">
                        <p className="text-center text-xs text-slate-400">
                            D-Drive Safety Center • 24/7 Support
                        </p>
                    </div>
                </div>
            )}

            {/* 4. Call Options Modal (Desktop Fallback) */}
            {showCallOptions && (
                <div className="fixed inset-0 z-[70] bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
                    <div className="bg-white w-full max-w-sm rounded-lg p-6 shadow-2xl animate-in zoom-in-95 duration-200">
                        <div className="text-center mb-8">
                            <div className="w-16 h-16 bg-blue-100 text-[#1A3A86] rounded-full flex items-center justify-center mx-auto mb-4">
                                <Phone size={32} />
                            </div>
                            <h3 className="text-2xl font-bold text-slate-900">Contact Driver</h3>
                            <p className="text-slate-500 mt-2">Choose how you want to connect with Michael</p>
                        </div>

                        <div className="space-y-4">
                            <a
                                href="tel:+919876543210"
                                className="flex items-center justify-center gap-3 w-full py-4 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-900 rounded-lg font-bold text-lg transition-all hover:scale-[1.02]"
                            >
                                <Phone size={20} /> Call via Phone
                            </a>
                            <button
                                onClick={handleWhatsAppCall}
                                className="flex items-center justify-center gap-3 w-full py-4 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-lg font-bold text-lg shadow-lg shadow-green-200 transition-all hover:scale-[1.02]"
                            >
                                <MessageSquare size={20} /> WhatsApp Call
                            </button>
                            <button
                                onClick={() => setShowCallOptions(false)}
                                className="w-full py-4 text-slate-500 font-medium hover:text-slate-800 transition-colors"
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            )}

        </div>
    );
};

