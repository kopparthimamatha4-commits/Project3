
import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { useRouter } from 'next/router';
import { AdminLayout } from '@/components/admin/layout/AdminLayout';
import {
    ArrowLeft,
    Phone,
    Mail,
    MapPin,
    Calendar,
    Clock,
    CreditCard,
    Shield,
    Activity,
    X,
    ArrowUpRight,
    MessageSquare,
    ArrowRight,
    User,
    Send,
    ChevronDown,
    PieChart,
    Wallet,
    FileText,
    AlertTriangle,
    MoreHorizontal,
    CheckCircle,
    Smartphone,
    LifeBuoy,
    Star,
    CarFront as Car,
    ExternalLink,
    TrendingUp
} from 'lucide-react';
import { adminService } from '../../../services/admin.service';
import { motion, AnimatePresence } from 'framer-motion';

// --- Shared Components ---

const DetailCard = ({ title, children, icon: Icon, colorClass = "text-slate-500", headerAction }: any) => (
    <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden h-full">
        <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
                {Icon && <div className={`p-2 rounded-lg bg-slate-50 dark:bg-slate-800 ${colorClass}`}><Icon size={18} /></div>}
                <h3 className="font-bold text-slate-900 dark:text-white text-sm">{title}</h3>
            </div>
            {headerAction}
        </div>
        <div className="p-6">
            {children}
        </div>
    </div>
);

const ChatModal = ({ user, onClose }: any) => {
    const [mounted, setMounted] = useState(false);
    useEffect(() => {
        setMounted(true);
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = 'unset';
        }
    }, []);

    const [message, setMessage] = useState('');
    const [messages, setMessages] = useState([
        { id: 1, text: 'Hi, I have a query regarding my last ride fare.', sender: 'user', time: '11:30 AM' },
        { id: 2, text: 'Hello! I can help you with that. Please share the ride ID.', sender: 'admin', time: '11:32 AM' },
    ]);

    const handleSend = () => {
        if (!message.trim()) return;
        setMessages([...messages, { id: Date.now(), text: message, sender: 'admin', time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }]);
        setMessage('');
    };

    if (!mounted) return null;

    return createPortal(
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-900/80 animate-in fade-in zoom-in-95 duration-200 p-4">
            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col h-[600px] max-h-[90vh] border border-slate-200 dark:border-slate-800">
                <div className="p-4 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between shrink-0">
                    <div className="flex items-center gap-3">
                        <div className="relative">
                            <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=random&color=fff`} alt={user.name} className="w-10 h-10 rounded-full object-cover ring-2 ring-white dark:ring-slate-800" />
                            <div className={`absolute bottom-0 right-0 w-2.5 h-2.5 border-2 border-white dark:border-slate-900 rounded-full ${user.status === 'active' ? 'bg-emerald-500' : 'bg-slate-400'}`}></div>
                        </div>
                        <div>
                            <h3 className="font-bold text-slate-900 dark:text-white">{user.name}</h3>
                            <p className="text-xs text-slate-500 dark:text-slate-400">{user.status === 'active' ? 'Online' : 'Offline'}</p>
                        </div>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors">
                        <X className="w-5 h-5" />
                    </button>
                </div>
                <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-100 dark:bg-slate-950">
                    {messages.map((msg) => (
                        <div key={msg.id} className={`flex ${msg.sender === 'admin' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm ${msg.sender === 'admin'
                                ? 'bg-teal-600 text-white rounded-br-none'
                                : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 rounded-bl-none shadow-sm'
                                }`}>
                                <p>{msg.text}</p>
                                <p className={`text-[10px] mt-1 text-right ${msg.sender === 'admin' ? 'text-teal-200' : 'text-slate-400 dark:text-slate-500'}`}>{msg.time}</p>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="p-4 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 shrink-0">
                    <div className="flex items-center gap-2">
                        <input
                            type="text"
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                            placeholder="Type a message..."
                            className="flex-1 px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/20 dark:focus:ring-teal-500/10 focus:border-teal-500 dark:focus:border-teal-500 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500"
                        />
                        <button onClick={handleSend} disabled={!message.trim()} className="p-2.5 bg-teal-600 hover:bg-teal-700 disabled:opacity-50 text-white rounded-xl shadow-lg shadow-teal-500/20 transition-all"><Send className="w-5 h-5" /></button>
                    </div>
                </div>
            </div>
        </div>,
        document.body
    );
};

const UserProfile = () => {
    const router = useRouter();
    const { id, view } = router.query;
    const [currentView, setCurrentView] = useState<'verification' | 'trips' | 'financial' | 'analytics' | 'support'>('trips');
    const [user, setUser] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [isChatOpen, setIsChatOpen] = useState(false);
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const dropdownRef = useRef<any>(null);

    // Sync with URL query
    useEffect(() => {
        if (view) {
            setCurrentView(view as any);
        }
    }, [view]);

    // Close dropdown on click outside
    useEffect(() => {
        const handleClickOutside = (event: any) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setDropdownOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const MOCK_USER_DATA = {
        _id: 'mock-user-002',
        name: 'Priya Sharma',
        email: 'priya.sharma@example.com',
        phone: '+91 98765 00002',
        status: 'active',
        isVerified: true,
        spent: 4500,
        rides: 18,
        lastActive: new Date().toISOString(),
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 60).toISOString(),
        walletBalance: 250,
        history: [
            {
                _id: 'ride-101',
                pickup: { address: 'Koramangala, Bangalore' },
                dropoff: { address: 'MG Road, Bangalore' },
                fare: 250,
                status: 'completed',
                createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString()
            }
        ]
    };

    const MOCK_FINANCIALS = {
        payments: [
            { id: 'PAY-101', date: '2023-10-24', method: 'UPI', amount: 250, status: 'success' },
            { id: 'PAY-100', date: '2023-10-20', method: 'Card', amount: 450, status: 'success' },
            { id: 'PAY-099', date: '2023-10-18', method: 'Wallet', amount: 150, status: 'failed' },
        ],
        refunds: [
            { id: 'REF-001', date: '2023-09-15', amount: 120, reason: 'Driver Cancelled' }
        ]
    };

    const MOCK_ANALYTICS = {
        rideFrequency: '2.5 rides/week',
        avgRatingGiven: 4.8,
        preferredPayment: 'UPI',
        topDestinations: ['Koramangala', 'Indiranagar', 'Airport'],
        activityTrend: [12, 15, 8, 18, 20]
    };

    useEffect(() => {
        if (id) {
            const fetchUser = async () => {
                setLoading(true);
                if (id.includes('mock')) {
                    setTimeout(() => {
                        setUser(MOCK_USER_DATA);
                        setLoading(false);
                    }, 600);
                    return;
                }
                try {
                    const res = await adminService.getRider(id as string);
                    setUser(res?.data || res);
                } catch (error) {
                    console.error("Error fetching user", error);
                } finally {
                    setLoading(false);
                }
            };
            fetchUser();
        }
    }, [id]);

    if (loading) {
        return (
            <AdminLayout>
                <div className="flex items-center justify-center min-h-[60vh]">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600"></div>
                </div>
            </AdminLayout>
        );
    }

    if (!user) {
        return (
            <AdminLayout>
                <div className="flex flex-col items-center justify-center min-h-[60vh] text-slate-500">
                    <User className="w-16 h-16 mb-4 opacity-20" />
                    <p>User not found</p>
                    <button onClick={() => router.back()} className="mt-4 text-teal-600 hover:underline">Go back</button>
                </div>
            </AdminLayout>
        );
    }

    const views = [
        { id: 'verification', label: 'Verification', icon: Shield, desc: 'Identity & Profile', color: 'text-orange-600', bg: 'bg-orange-50' },
        { id: 'trips', label: 'Trips', icon: MapPin, desc: 'Rides & Activity', color: 'text-teal-600', bg: 'bg-teal-50' },
        { id: 'financial', label: 'Financial', icon: Wallet, desc: 'Payments & Refunds', color: 'text-emerald-600', bg: 'bg-emerald-50' },
        { id: 'analytics', label: 'Analytics', icon: PieChart, desc: 'Usage Insights', color: 'text-purple-600', bg: 'bg-purple-50' },
        { id: 'support', label: 'Support', icon: LifeBuoy, desc: 'Help & Flags', color: 'text-slate-600', bg: 'bg-slate-50' }
    ];

    const rideHistory = user.history || [];

    return (
        <AdminLayout>
            {isChatOpen && <ChatModal user={user} onClose={() => setIsChatOpen(false)} />}
            <div className="max-w-6xl mx-auto space-y-6 animate-in fade-in duration-500 pb-10">

                {/* Breadcrumb Header */}
                <div className="flex items-center justify-between">
                    <button onClick={() => router.back()} className="flex items-center gap-2 text-slate-500 hover:text-slate-800 transition-colors">
                        <ArrowLeft className="w-4 h-4" /> <span className="text-sm font-medium">Back to Riders</span>
                    </button>
                    <div className="hidden md:flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-xl border border-slate-200 dark:border-slate-700">
                        {views.map(v => (
                            <button
                                key={v.id}
                                onClick={() => setCurrentView(v.id as any)}
                                className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${currentView === v.id ? 'bg-white dark:bg-slate-900 text-teal-600 shadow-sm' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
                            >
                                {v.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Main Card */}
                <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col min-h-[80vh]">

                    {/* Card Header with Dropdown Workflow */}
                    <div className="p-8 border-b border-slate-100 dark:border-slate-800 flex flex-col md:flex-row items-center md:items-start justify-between bg-white dark:bg-slate-900 z-20 sticky top-0 gap-8">
                        <div className="flex flex-col md:flex-row items-center gap-8 text-center md:text-left">
                            <div className="relative">
                                <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=random&color=fff`} alt={user.name} className="w-24 h-24 rounded-[2rem] object-cover ring-4 ring-slate-50 dark:ring-slate-800 shadow-lg" />
                                <div className={`absolute bottom-0 right-0 w-5 h-5 border-4 border-white dark:border-slate-900 rounded-full ${user.status === 'active' ? 'bg-emerald-500' : 'bg-slate-400'}`}></div>
                            </div>
                            <div className="space-y-2">
                                <div className="flex items-center justify-center md:justify-start gap-3">
                                    <h2 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">{user.name}</h2>
                                    {user.isVerified && <div className="p-1 bg-teal-50 text-teal-600 rounded-lg"><CheckCircle className="w-5 h-5" fill="currentColor" /></div>}
                                </div>
                                <div className="flex items-center gap-3 justify-center md:justify-start">
                                    {/* STRUCTURED DROPDOWN WORKFLOW */}
                                    <div ref={dropdownRef} className="relative inline-block text-left">
                                        <button
                                            onClick={() => setDropdownOpen(!dropdownOpen)}
                                            className="flex items-center gap-3 px-4 py-2 bg-slate-50 dark:bg-slate-800 rounded-xl text-sm font-bold text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:border-teal-500 transition-all shadow-sm"
                                        >
                                            {views.find(v => v.id === currentView)?.icon && React.createElement(views.find(v => v.id === currentView)!.icon, { size: 16, className: views.find(v => v.id === currentView)?.color })}
                                            <span className="capitalize">{currentView}</span>
                                            <ChevronDown className={`w-4 h-4 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
                                        </button>

                                        <AnimatePresence>
                                            {dropdownOpen && (
                                                <motion.div
                                                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                                    className="origin-top-left absolute left-0 mt-3 w-72 rounded-2xl shadow-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 z-[60] overflow-hidden p-2"
                                                >
                                                    <div className="px-3 py-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">Navigation</div>
                                                    {views.map((item) => (
                                                        <button
                                                            key={item.id}
                                                            onClick={() => {
                                                                setCurrentView(item.id as any);
                                                                setDropdownOpen(false);
                                                            }}
                                                            className={`group flex items-start w-full px-3 py-3 rounded-xl text-sm transition-all ${currentView === item.id ? 'bg-teal-50 dark:bg-teal-900/20' : 'hover:bg-slate-50 dark:hover:bg-slate-800'}`}
                                                        >
                                                            <div className={`p-2 rounded-lg mr-3 transition-colors ${currentView === item.id ? item.bg + ' ' + item.color : 'bg-slate-100 dark:bg-slate-800 text-slate-400 group-hover:text-slate-600'}`}>
                                                                <item.icon size={18} />
                                                            </div>
                                                            <div className="text-left flex-1">
                                                                <p className={`font-bold ${currentView === item.id ? 'text-teal-600' : 'text-slate-900 dark:text-white'}`}>{item.label}</p>
                                                                <p className="text-[11px] text-slate-500 font-medium">{item.desc}</p>
                                                            </div>
                                                            {currentView === item.id && <div className="w-1.5 h-1.5 rounded-full bg-teal-600 self-center"></div>}
                                                        </button>
                                                    ))}
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                    <span className="text-slate-300 dark:text-slate-700">|</span>
                                    <p className="text-sm text-slate-500 font-medium flex items-center gap-1.5"><Phone size={14} className="text-slate-400" /> {user.phone}</p>
                                </div>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <button onClick={() => setIsChatOpen(true)} className="p-4 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-2xl hover:bg-slate-100 transition-all shadow-sm border border-transparent hover:border-slate-200"><MessageSquare className="w-5 h-5" /></button>
                            <button className="p-4 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-2xl hover:bg-slate-100 transition-all shadow-sm border border-transparent hover:border-slate-200"><MoreHorizontal className="w-5 h-5" /></button>
                        </div>
                    </div>

                    {/* Dynamic Content Area */}
                    <div className="flex-1 p-8 bg-slate-50/30 dark:bg-slate-950/20">

                        {/* 1. Verification Section - ORANGE TONE */}
                        {currentView === 'verification' && (
                            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                    <div className="md:col-span-2">
                                        <DetailCard title="Account Security" icon={Shield} colorClass="text-orange-600">
                                            <div className="flex items-center justify-between p-6 bg-slate-50 dark:bg-slate-800/50 rounded-3xl border border-slate-100 dark:border-slate-700 mb-8">
                                                <div className="flex items-center gap-5">
                                                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-inner ${user.isVerified ? 'bg-emerald-50 text-emerald-600' : 'bg-orange-50 text-orange-600'}`}>
                                                        <Shield size={28} />
                                                    </div>
                                                    <div>
                                                        <p className="text-lg font-black text-slate-900 dark:text-white">{user.isVerified ? 'Identity Confirmed' : 'Incomplete KYC'}</p>
                                                        <p className="text-xs text-slate-500 font-bold mt-1">{user.isVerified ? 'Rider has passed all security checks' : 'Action required: Complete remaining steps'}</p>
                                                    </div>
                                                </div>
                                                {!user.isVerified && <button className="px-6 py-2.5 bg-orange-600 text-white text-xs font-black rounded-xl hover:bg-orange-700 shadow-lg shadow-orange-500/20 transition-all">Verify Now</button>}
                                            </div>

                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                                <div className="p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col gap-4">
                                                    <div className="flex justify-between items-start">
                                                        <div className="p-2.5 bg-slate-50 dark:bg-slate-800 rounded-xl text-slate-400"><Mail size={20} /></div>
                                                        <CheckCircle className="text-emerald-500" size={18} />
                                                    </div>
                                                    <div>
                                                        <h4 className="font-bold text-slate-900 dark:text-white text-sm">Email Address</h4>
                                                        <p className="text-xs text-slate-500 font-medium mt-1">{user.email}</p>
                                                    </div>
                                                </div>
                                                <div className="p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col gap-4">
                                                    <div className="flex justify-between items-start">
                                                        <div className="p-2.5 bg-slate-50 dark:bg-slate-800 rounded-xl text-slate-400"><Smartphone size={20} /></div>
                                                        <CheckCircle className="text-emerald-500" size={18} />
                                                    </div>
                                                    <div>
                                                        <h4 className="font-bold text-slate-900 dark:text-white text-sm">Mobile Contact</h4>
                                                        <p className="text-xs text-slate-500 font-medium mt-1">{user.phone}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </DetailCard>
                                    </div>
                                    <div className="space-y-8">
                                        <DetailCard title="Profile Preferences" icon={User} colorClass="text-teal-600">
                                            <div className="space-y-4">
                                                <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl">
                                                    <p className="text-[10px] font-black text-slate-400 uppercase mb-1">Joined Date</p>
                                                    <p className="text-sm font-bold text-slate-900 dark:text-white">{new Date(user.createdAt).toLocaleDateString([], { month: 'long', year: 'numeric', day: 'numeric' })}</p>
                                                </div>
                                                <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl">
                                                    <p className="text-[10px] font-black text-slate-400 uppercase mb-1">Status Type</p>
                                                    <span className="inline-flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white capitalize">
                                                        <div className="w-2 h-2 rounded-full bg-emerald-500"></div> {user.status}
                                                    </span>
                                                </div>
                                            </div>
                                        </DetailCard>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* 2. Trips Section - TEAL TONE */}
                        {currentView === 'trips' && (
                            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    {[
                                        { label: 'Total Rides', val: user.rides, icon: Car, color: 'text-teal-600', bg: 'bg-teal-100' },
                                        { label: 'Total Invested', val: '₹' + user.spent, icon: CreditCard, color: 'text-blue-600', bg: 'bg-blue-100' },
                                        { label: 'Platform Rating', val: '4.8', icon: Star, color: 'text-amber-600', bg: 'bg-amber-100' }
                                    ].map((s, i) => (
                                        <div key={i} className="bg-white dark:bg-slate-900 p-8 rounded-[2rem] border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-6">
                                            <div className={`w-14 h-14 ${s.bg} ${s.color} rounded-2xl flex items-center justify-center shadow-inner`}>
                                                <s.icon size={28} />
                                            </div>
                                            <div>
                                                <p className="text-xs font-black text-slate-400 uppercase tracking-widest">{s.label}</p>
                                                <p className="text-3xl font-black text-slate-900 dark:text-white mt-1">{s.val}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <DetailCard title="Ride History Journal" icon={MapPin} colorClass="text-teal-600">
                                    {rideHistory.length > 0 ? (
                                        <div className="space-y-2">
                                            <div className="grid grid-cols-12 px-5 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 dark:border-slate-800">
                                                <div className="col-span-5">Route & Context</div>
                                                <div className="col-span-3">Timestamp</div>
                                                <div className="col-span-2">Fare Billed</div>
                                                <div className="col-span-2 text-right">Status</div>
                                            </div>
                                            {rideHistory.map((ride: any) => (
                                                <div key={ride._id} className="grid grid-cols-12 p-5 items-center hover:bg-slate-50 dark:hover:bg-slate-800/50 rounded-3xl transition-all border border-transparent hover:border-slate-200 dark:hover:border-slate-700">
                                                    <div className="col-span-5">
                                                        <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white text-base">
                                                            <span>{ride.pickup?.address.split(',')[0] || 'Pickup'}</span>
                                                            <ArrowRight size={14} className="text-slate-400" />
                                                            <span>{ride.dropoff?.address.split(',')[0] || 'Dropoff'}</span>
                                                        </div>
                                                        <div className="flex gap-2 mt-1">
                                                            <span className="text-[10px] font-black px-1.5 py-0.5 bg-slate-100 dark:bg-slate-800 rounded text-slate-500 uppercase">Premium</span>
                                                        </div>
                                                    </div>
                                                    <div className="col-span-3 text-sm font-medium text-slate-500">
                                                        {new Date(ride.createdAt).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}
                                                    </div>
                                                    <div className="col-span-2 font-black text-slate-900 dark:text-white text-lg">₹{ride.fare}</div>
                                                    <div className="col-span-2 text-right">
                                                        <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${ride.status === 'completed' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>
                                                            {ride.status}
                                                        </span>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="p-12 text-center text-slate-400 font-bold italic">No ride logs available for this account.</div>
                                    )}
                                </DetailCard>
                            </div>
                        )}

                        {/* 3. Financial Section - EMERALD TONE */}
                        {currentView === 'financial' && (
                            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
                                <div className="p-10 bg-gradient-to-br from-teal-600 to-cyan-700 rounded-[2.5rem] text-white shadow-2xl flex justify-between items-center relative overflow-hidden h-64">
                                    <div className="relative z-10">
                                        <p className="text-teal-100 text-xs font-black uppercase tracking-[0.3em] mb-3">Wallet Credit Balance</p>
                                        <h2 className="text-7xl font-black">₹{user.walletBalance || 0}</h2>
                                        <div className="mt-8 flex gap-4">
                                            <button className="px-6 py-2.5 bg-white text-teal-700 rounded-xl text-xs font-black shadow-lg">Load Credits</button>
                                            <button className="px-6 py-2.5 bg-teal-500/30 text-white rounded-xl text-xs font-black border border-white/20">Transfer Logs</button>
                                        </div>
                                    </div>
                                    <div className="relative z-10 p-8 bg-white/10 rounded-[2rem] backdrop-blur-xl border border-white/20 shadow-2xl">
                                        <Wallet size={64} className="text-white" />
                                    </div>
                                    <div className="absolute top-0 right-0 -mr-32 -mt-32 w-96 h-96 bg-white/10 rounded-full blur-3xl scale-150"></div>
                                </div>

                                <DetailCard title="Transaction Audit Trail" icon={CreditCard} colorClass="text-emerald-600">
                                    <div className="overflow-x-auto">
                                        <table className="w-full text-left">
                                            <thead>
                                                <tr className="border-b border-slate-100 dark:border-slate-800">
                                                    <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Post Date</th>
                                                    <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Gateway / Method</th>
                                                    <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Debit Amount</th>
                                                    <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Outcome</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
                                                {MOCK_FINANCIALS.payments.map((pay, idx) => (
                                                    <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                                                        <td className="px-6 py-6 text-sm font-medium text-slate-500">{pay.date}</td>
                                                        <td className="px-6 py-6 font-black text-slate-900 dark:text-white">{pay.method} Net</td>
                                                        <td className="px-6 py-6 text-right font-black text-lg text-slate-900 dark:text-white">₹{pay.amount}</td>
                                                        <td className="px-6 py-6 text-center">
                                                            <span className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-wider ${pay.status === 'success' ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'}`}>
                                                                {pay.status}
                                                            </span>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </DetailCard>
                            </div>
                        )}

                        {/* 4. Analytics Section - PURPLE TONE */}
                        {currentView === 'analytics' && (
                            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
                                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                                    {[
                                        { label: 'Intensity', val: MOCK_ANALYTICS.rideFrequency.split(' ')[0], desc: 'Rides / Week' },
                                        { label: 'Karma', val: MOCK_ANALYTICS.avgRatingGiven, desc: 'Ratings Given' },
                                        { label: 'Loyalty', val: 'UPI', desc: 'Preferred Pay' },
                                        { label: 'Growth', val: '+12%', desc: 'vs Last Month' }
                                    ].map((a, i) => (
                                        <div key={i} className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 text-center flex flex-col items-center shadow-sm">
                                            <div className="w-16 h-16 rounded-full border-4 border-purple-50 dark:border-purple-900/30 flex items-center justify-center mb-4 font-black text-purple-600 text-xl shadow-inner">{a.val}</div>
                                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{a.label}</p>
                                            <p className="text-xs font-bold text-slate-900 dark:text-white uppercase">{a.desc}</p>
                                        </div>
                                    ))}
                                </div>

                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                    <DetailCard title="Favorite Travel Corridors" icon={MapPin} colorClass="text-rose-600">
                                        <div className="flex flex-wrap gap-4">
                                            {MOCK_ANALYTICS.topDestinations.map((dest, idx) => (
                                                <div key={idx} className="px-6 py-4 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 flex items-center gap-3 group hover:border-blue-500/50 transition-colors">
                                                    <div className="w-8 h-8 rounded-lg bg-white dark:bg-slate-900 flex items-center justify-center text-rose-500 shadow-sm"><MapPin size={16} /></div>
                                                    <span className="text-sm font-black text-slate-900 dark:text-white">{dest}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </DetailCard>

                                    <DetailCard title="Usage Dynamics" icon={TrendingUp} colorClass="text-purple-600">
                                        <div className="h-40 flex items-end justify-between gap-3 px-4">
                                            {MOCK_ANALYTICS.activityTrend.map((val, i) => (
                                                <div key={i} className="flex-1 bg-purple-100 dark:bg-purple-900/20 rounded-t-xl relative group" style={{ height: (val / 20 * 100) + '%' }}>
                                                    <div className="absolute inset-0 bg-purple-500 opacity-20 group-hover:opacity-60 transition-opacity rounded-t-xl"></div>
                                                </div>
                                            ))}
                                        </div>
                                    </DetailCard>
                                </div>
                            </div>
                        )}

                        {/* 5. Support Section */}
                        {currentView === 'support' && (
                            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                    <DetailCard title="Inquiry Resolver" icon={LifeBuoy} colorClass="text-blue-600">
                                        <div className="space-y-4">
                                            {[
                                                { id: 'TCK-105', issue: 'Refund Request', status: 'open', date: '5h ago', priority: 'medium' },
                                                { id: 'TCK-098', issue: 'Driver Complaint', status: 'resolved', date: '3d ago', priority: 'high' }
                                            ].map(ticket => (
                                                <div key={ticket.id} className="p-6 bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all">
                                                    <div className="flex justify-between items-start mb-4">
                                                        <div>
                                                            <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{ticket.id}</span>
                                                            <h4 className="font-bold text-slate-900 dark:text-white text-lg mt-0.5">{ticket.issue}</h4>
                                                        </div>
                                                        <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider ${ticket.status === 'open' ? 'bg-blue-50 text-blue-600' : 'bg-emerald-50 text-emerald-600'}`}>
                                                            {ticket.status}
                                                        </span>
                                                    </div>
                                                    <div className="flex justify-between items-center text-xs text-slate-500 mt-6 pt-4 border-t border-slate-50 dark:border-slate-800">
                                                        <span className="font-bold">{ticket.date}</span>
                                                        <span className={`font-black uppercase tracking-tighter ${ticket.priority === 'high' ? 'text-rose-600' : 'text-slate-400'}`}>{ticket.priority} Impact</span>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </DetailCard>

                                    <DetailCard title="Behavioral Integrity Logs" icon={AlertTriangle} colorClass="text-rose-600">
                                        <div className="p-6 bg-rose-50 dark:bg-rose-900/10 border border-rose-100 dark:border-rose-800 rounded-3xl mb-8 flex gap-4">
                                            <AlertTriangle className="text-rose-600 shrink-0" size={24} />
                                            <div>
                                                <p className="text-sm font-black text-rose-900 dark:text-rose-400">Suspicious Frequency Flag</p>
                                                <p className="text-xs text-rose-700 dark:text-rose-500/70 mt-1 font-bold">Unusual number of short-distance bookings detected in the last 48 hours.</p>
                                            </div>
                                        </div>

                                        <div className="space-y-8 relative before:absolute before:inset-y-0 before:left-3 before:w-1 before:bg-slate-100 dark:before:bg-slate-800 ml-2">
                                            {[
                                                { action: 'Refund Processed', date: 'Oct 21, 2023', user: 'Admin System', icon: CreditCard, color: 'text-emerald-500' },
                                                { action: 'Ticket Created', date: 'Oct 20, 2023', user: 'Priya Sharma', icon: MessageSquare, color: 'text-blue-500' }
                                            ].map((log, idx) => (
                                                <div key={idx} className="relative pl-10">
                                                    <div className="absolute left-0 top-1.5 w-7 h-7 rounded-xl bg-white dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800 flex items-center justify-center shadow-sm">
                                                        <log.icon size={14} className={log.color} />
                                                    </div>
                                                    <p className="text-sm font-black text-slate-900 dark:text-white uppercase">{log.action}</p>
                                                    <p className="text-xs text-slate-500 mt-1 font-bold">{log.date} • {log.user}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </DetailCard>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
};

export default UserProfile;
