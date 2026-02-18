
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
    ShieldCheck,
    Activity,
    X,
    ArrowUpRight,
    MessageSquare,
    ArrowRight,
    User,
    Star,
    DollarSign,
    TrendingUp,
    AlertCircle,
    CheckCircle,
    Send,
    ChevronDown,
    PieChart,
    Wallet,
    FileText,
    AlertTriangle,
    MoreHorizontal,
    CarFront as Car,
    FileCheck,
    LifeBuoy,
    ExternalLink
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
        { id: 1, text: 'Hi, I have a question about my recent payout.', sender: 'user', time: '10:30 AM' },
        { id: 2, text: 'Hello! Sure, please let me know which payout you are referring to.', sender: 'admin', time: '10:32 AM' },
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
                            <img src={user.profileImage || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=random&color=fff`} alt={user.name} className="w-10 h-10 rounded-full object-cover ring-2 ring-white dark:ring-slate-800" />
                            <div className={`absolute bottom-0 right-0 w-2.5 h-2.5 border-2 border-white dark:border-slate-900 rounded-full ${user.isOnline ? 'bg-emerald-500' : 'bg-slate-400'}`}></div>
                        </div>
                        <div>
                            <h3 className="font-bold text-slate-900 dark:text-white">{user.name}</h3>
                            <p className="text-xs text-slate-500 dark:text-slate-400">{user.isOnline ? 'Online' : 'Offline'}</p>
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
                                ? 'bg-blue-600 text-white rounded-br-none'
                                : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 rounded-bl-none shadow-sm'
                                }`}>
                                <p>{msg.text}</p>
                                <p className={`text-[10px] mt-1 text-right ${msg.sender === 'admin' ? 'text-blue-200' : 'text-slate-400 dark:text-slate-500'}`}>{msg.time}</p>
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
                            className="flex-1 px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:focus:ring-blue-500/10 focus:border-blue-500 dark:focus:border-blue-500 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500"
                        />
                        <button onClick={handleSend} disabled={!message.trim()} className="p-2.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white rounded-xl shadow-lg shadow-blue-500/20 transition-all"><Send className="w-5 h-5" /></button>
                    </div>
                </div>
            </div>
        </div>,
        document.body
    );
};

const DriverProfile = () => {
    const router = useRouter();
    const { id, view } = router.query;
    const [currentView, setCurrentView] = useState<'verification' | 'trips' | 'financial' | 'analytics' | 'support'>('verification');
    const [driverData, setDriverData] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [selectedDocument, setSelectedDocument] = useState<any>(null);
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

    const MOCK_DRIVER_DATA = {
        user: {
            _id: 'mock-user-001',
            name: 'Rajesh Kumar',
            email: 'rajesh.kumar@example.com',
            phone: '+91 98765 43210',
            isVerified: false,
            createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 30).toISOString(),
        },
        profile: {
            isOnline: true,
            profileImage: 'https://ui-avatars.com/api/?name=Rajesh+Kumar&background=random&color=fff',
            documents: [
                {
                    _id: 'mock-doc-123',
                    type: 'Driving License',
                    status: 'pending',
                    url: 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=1000&auto=format&fit=crop',
                    createdAt: new Date().toISOString()
                },
                {
                    _id: 'mock-doc-124',
                    type: 'Vehicle Registration',
                    status: 'verified',
                    url: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=1000&auto=format&fit=crop',
                    createdAt: new Date().toISOString()
                }
            ]
        },
        vehicle: {
            model: 'Toyota Etios',
            plateNumber: 'KA-01-AB-1234',
            type: 'sedan',
            color: 'White'
        },
        stats: {
            totalEarnings: 12500,
            totalTrips: 42,
            rating: 4.8
        },
        recentTrips: [
            {
                _id: 'trip-101',
                status: 'completed',
                fare: 450,
                pickup: { address: 'Indiranagar, Bangalore' },
                dropoff: { address: 'Koramangala, Bangalore' },
                createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString()
            }
        ]
    };

    const MOCK_FINANCIALS = {
        transactions: [
            { id: 'TXN-001', date: '2023-10-25', description: 'Weekly Payout', amount: -4500, status: 'processed' },
            { id: 'TXN-002', date: '2023-10-24', description: 'Trip Commission - #TR-8821', amount: -65, status: 'deducted' },
            { id: 'TXN-003', date: '2023-10-24', description: 'Trip Fare - #TR-8821', amount: 320, status: 'credited' },
        ],
        availablePayout: 1250,
        nextPayoutDate: 'Fri, Oct 27'
    };

    const MOCK_ANALYTICS = {
        acceptanceRate: 88,
        cancellationRate: 4,
        topZones: ['Indiranagar', 'Koramangala', 'HSR Layout'],
        ratingTrend: [4.5, 4.6, 4.8, 4.7, 4.8],
        peakHours: '6 PM - 9 PM'
    };

    const fetchDriver = async () => {
        if (!id) return;
        setLoading(true);

        if (id.includes('mock')) {
            setTimeout(() => {
                setDriverData(MOCK_DRIVER_DATA);
                setLoading(false);
            }, 600);
            return;
        }

        try {
            const response = await adminService.getDriver(id as string);
            if (response.success) {
                setDriverData(response.data);
            }
        } catch (error) {
            console.error("Failed to fetch driver details", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDriver();
    }, [id]);

    const handleVerifyDocument = async (status: 'verified' | 'rejected') => {
        if (!selectedDocument || !driverData) return;
        try {
            const updatedDocs = driverData.profile.documents.map((d: any) =>
                d._id === selectedDocument._id ? { ...d, status } : d
            );

            setDriverData({
                ...driverData,
                profile: { ...driverData.profile, documents: updatedDocs }
            });

            await adminService.verifyDocument(selectedDocument._id, status);
            setSelectedDocument(null);
        } catch (error) {
            console.error("Failed to verify document", error);
            fetchDriver();
        }
    };

    if (loading) {
        return (
            <AdminLayout>
                <div className="flex items-center justify-center min-h-[60vh]">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                </div>
            </AdminLayout>
        );
    }

    if (!driverData) {
        return (
            <AdminLayout>
                <div className="flex flex-col items-center justify-center min-h-[60vh] text-slate-500">
                    <User className="w-16 h-16 mb-4 opacity-20" />
                    <p>Driver not found</p>
                    <button onClick={() => router.back()} className="mt-4 text-blue-600 hover:underline">Go back</button>
                </div>
            </AdminLayout>
        );
    }

    const { user, profile, stats, recentTrips, vehicle } = driverData;

    // Document Modal Logic
    const DocumentModal = () => {
        if (!selectedDocument) return null;
        return (
            <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/60 animate-in fade-in duration-200 p-4">
                <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden animate-in zoom-in-95 duration-200 border border-slate-200 dark:border-slate-800 flex flex-col max-h-[90vh]">
                    <div className="flex items-center justify-between p-4 border-b border-slate-100 dark:border-slate-800 shrink-0">
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white capitalize">{selectedDocument.type}</h3>
                        <button onClick={() => setSelectedDocument(null)} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full text-slate-400"><X className="w-5 h-5" /></button>
                    </div>
                    <div className="p-6 bg-slate-50 dark:bg-slate-950 flex items-center justify-center flex-1 overflow-y-auto">
                        <img src={selectedDocument.url} alt={selectedDocument.type} className="max-w-full rounded-lg shadow-sm border border-slate-200 dark:border-slate-700 object-contain" />
                    </div>
                    <div className="p-4 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center shrink-0">
                        <div className="flex gap-3 w-full justify-end">
                            {selectedDocument.status === 'pending' && (
                                <>
                                    <button onClick={() => handleVerifyDocument('rejected')} className="px-4 py-2 bg-white border border-red-200 text-red-600 rounded-xl hover:bg-red-50 font-bold">Reject</button>
                                    <button onClick={() => handleVerifyDocument('verified')} className="px-4 py-2 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 font-bold shadow-lg shadow-emerald-500/20">Verify Document</button>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    const views = [
        { id: 'verification', label: 'Verification', icon: ShieldCheck, desc: 'Documents & Status', color: 'text-orange-600', bg: 'bg-orange-50' },
        { id: 'trips', label: 'Trips', icon: MapPin, desc: 'History & Activity', color: 'text-blue-600', bg: 'bg-blue-50' },
        { id: 'financial', label: 'Financial', icon: Wallet, desc: 'Earnings & Payouts', color: 'text-emerald-600', bg: 'bg-emerald-50' },
        { id: 'analytics', label: 'Analytics', icon: PieChart, desc: 'Performance Insights', color: 'text-purple-600', bg: 'bg-purple-50' },
        { id: 'support', label: 'Support', icon: LifeBuoy, desc: 'Tickets & Issues', color: 'text-slate-600', bg: 'bg-slate-50' }
    ];

    return (
        <AdminLayout>
            <DocumentModal />
            {isChatOpen && <ChatModal user={{ ...user, ...profile }} onClose={() => setIsChatOpen(false)} />}
            <div className="max-w-6xl mx-auto space-y-6 animate-in fade-in duration-500 pb-10">

                {/* Breadcrumb Header */}
                <div className="flex items-center justify-between">
                    <button onClick={() => router.back()} className="flex items-center gap-2 text-slate-500 hover:text-slate-800 transition-colors">
                        <ArrowLeft className="w-4 h-4" /> <span className="text-sm font-medium">Back to Drivers</span>
                    </button>
                    <div className="flex items-center gap-2">
                        {/* View Options as Breadcrumb/Pills for Desktop */}
                        <div className="hidden md:flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-xl border border-slate-200 dark:border-slate-700">
                            {views.map(v => (
                                <button
                                    key={v.id}
                                    onClick={() => setCurrentView(v.id as any)}
                                    className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${currentView === v.id ? 'bg-white dark:bg-slate-900 text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
                                >
                                    {v.label}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Main Card */}
                <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col min-h-[80vh]">

                    {/* Card Header with Dropdown Workflow */}
                    <div className="p-8 border-b border-slate-100 dark:border-slate-800 flex flex-col md:flex-row items-center md:items-start justify-between bg-white dark:bg-slate-900 z-10 sticky top-0 gap-8">
                        <div className="flex flex-col md:flex-row items-center gap-8 text-center md:text-left">
                            <div className="relative">
                                <img src={profile?.profileImage || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=random&color=fff`} alt={user.name} className="w-24 h-24 rounded-3xl object-cover ring-4 ring-slate-50 dark:ring-slate-800 shadow-lg" />
                                <div className={`absolute -bottom-1 -right-1 p-1 rounded-full border-4 border-white dark:border-slate-900 shadow-sm ${profile?.isOnline ? 'bg-emerald-500' : 'bg-slate-400'}`}>
                                    <div className="w-3 h-3"></div>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <div className="flex items-center justify-center md:justify-start gap-3">
                                    <h2 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
                                        {user.name}
                                    </h2>
                                    {user.isVerified && <div className="p-1 bg-blue-50 text-blue-600 rounded-lg"><ShieldCheck className="w-5 h-5" fill="currentColor" /></div>}
                                </div>
                                <div className="flex items-center gap-3 justify-center md:justify-start">
                                    {/* STRUCTURED DROPDOWN WORKFLOW */}
                                    <div ref={dropdownRef} className="relative inline-block text-left">
                                        <button
                                            onClick={() => setDropdownOpen(!dropdownOpen)}
                                            className="flex items-center gap-3 px-4 py-2 bg-slate-50 dark:bg-slate-800 rounded-xl text-sm font-bold text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:border-blue-500 transition-all shadow-sm"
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
                                                            className={`group flex items-start w-full px-3 py-3 rounded-xl text-sm transition-all ${currentView === item.id ? 'bg-blue-50 dark:bg-blue-900/20' : 'hover:bg-slate-50 dark:hover:bg-slate-800'}`}
                                                        >
                                                            <div className={`p-2 rounded-lg mr-3 transition-colors ${currentView === item.id ? item.bg + ' ' + item.color : 'bg-slate-100 dark:bg-slate-800 text-slate-400 group-hover:text-slate-600'}`}>
                                                                <item.icon size={18} />
                                                            </div>
                                                            <div className="text-left flex-1">
                                                                <p className={`font-bold ${currentView === item.id ? 'text-blue-600' : 'text-slate-900 dark:text-white'}`}>{item.label}</p>
                                                                <p className="text-[11px] text-slate-500 font-medium">{item.desc}</p>
                                                            </div>
                                                            {currentView === item.id && <div className="w-1.5 h-1.5 rounded-full bg-blue-600 self-center"></div>}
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
                            <a href={`tel:${user.phone}`} className="p-4 bg-blue-50 dark:bg-blue-900/20 text-blue-600 rounded-2xl hover:bg-blue-100 transition-colors shadow-sm"><Phone className="w-5 h-5" /></a>
                            <button onClick={() => setIsChatOpen(true)} className="p-4 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-2xl hover:bg-slate-100 transition-colors shadow-sm"><MessageSquare className="w-5 h-5" /></button>
                            <button className="p-4 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-2xl hover:bg-slate-100 transition-colors shadow-sm"><MoreHorizontal className="w-5 h-5" /></button>
                        </div>
                    </div>

                    {/* View Content Area */}
                    <div className="flex-1 p-8 bg-slate-50/50 dark:bg-slate-950/30">

                        {/* 1. Verification Section - ORANGE TONE */}
                        {currentView === 'verification' && (
                            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
                                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                                    <div className="lg:col-span-2 space-y-8">
                                        <DetailCard title="Document Verification" icon={ShieldCheck} colorClass="text-orange-600">
                                            <div className="p-5 rounded-2xl bg-orange-50 dark:bg-orange-900/10 border border-orange-100 dark:border-orange-800/50 flex items-start gap-4 mb-6">
                                                <AlertCircle className="w-6 h-6 text-orange-600 shrink-0" />
                                                <div>
                                                    <h4 className="font-bold text-orange-900 dark:text-orange-400 text-sm">Action Required</h4>
                                                    <p className="text-sm text-orange-700/80 dark:text-orange-500/80 mt-1 leading-relaxed font-medium">Please review the uploaded documents to finalize driver onboarding. Verified drivers can accept ride requests immediately.</p>
                                                </div>
                                            </div>

                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                                {profile?.documents.map((doc: any) => (
                                                    <div key={doc._id} className="bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden group hover:shadow-lg hover:border-blue-500/30 transition-all">
                                                        <div className="h-44 bg-slate-200 dark:bg-slate-900 relative flex items-center justify-center overflow-hidden">
                                                            {doc.url ? (
                                                                <img src={doc.url} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                                                            ) : (
                                                                <FileText className="w-12 h-12 text-slate-400" />
                                                            )}
                                                            <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]">
                                                                <button onClick={() => setSelectedDocument(doc)} className="px-5 py-2.5 bg-white text-slate-900 rounded-xl text-sm font-black shadow-xl transform translate-y-2 group-hover:translate-y-0 transition-transform">Preview Doc</button>
                                                            </div>
                                                            <div className={`absolute top-4 right-4 px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-wider border shadow-md ${doc.status === 'verified' ? 'bg-emerald-500 text-white border-white' : doc.status === 'rejected' ? 'bg-red-500 text-white border-white' : 'bg-orange-500 text-white border-white'}`}>
                                                                {doc.status}
                                                            </div>
                                                        </div>
                                                        <div className="p-5 flex items-center justify-between">
                                                            <div>
                                                                <h4 className="font-bold text-slate-900 dark:text-white capitalize">{doc.type}</h4>
                                                                <p className="text-xs text-slate-500 font-medium mt-1">Uploaded Oct 23, 2023</p>
                                                            </div>
                                                            <div className="text-blue-600 hover:text-blue-700 cursor-pointer"><ExternalLink size={16} /></div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </DetailCard>
                                    </div>

                                    <div className="space-y-8">
                                        <DetailCard title="Vehicle Identity" icon={Car} colorClass="text-blue-600">
                                            <div className="flex flex-col items-center text-center p-4">
                                                <div className="w-20 h-20 bg-slate-100 dark:bg-slate-800 rounded-3xl flex items-center justify-center mb-4 text-slate-400 group hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-blue-600 transition-colors">
                                                    <Car size={36} />
                                                </div>
                                                <h4 className="text-xl font-black text-slate-900 dark:text-white">{vehicle.model}</h4>
                                                <p className="text-sm font-bold text-blue-600 uppercase tracking-widest mt-1">{vehicle.plateNumber}</p>

                                                <div className="w-full mt-6 space-y-3">
                                                    <div className="flex justify-between p-3 bg-slate-50 dark:bg-slate-800 rounded-xl text-sm">
                                                        <span className="text-slate-500 font-bold">Category</span>
                                                        <span className="text-slate-900 dark:text-white font-black capitalize">{vehicle.type}</span>
                                                    </div>
                                                    <div className="flex justify-between p-3 bg-slate-50 dark:bg-slate-800 rounded-xl text-sm">
                                                        <span className="text-slate-500 font-bold">Vehicle Color</span>
                                                        <span className="text-slate-900 dark:text-white font-black">{vehicle.color}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </DetailCard>

                                        <DetailCard title="Profile Integrity" icon={User} colorClass="text-emerald-600">
                                            <div className="space-y-5">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-12 h-12 bg-slate-50 dark:bg-slate-800 rounded-xl flex items-center justify-center text-emerald-600 border border-emerald-100 dark:border-emerald-900/30"><CheckCircle size={24} /></div>
                                                    <div>
                                                        <p className="text-sm font-black text-slate-900 dark:text-white">Email Verified</p>
                                                        <p className="text-xs text-slate-500 font-bold">{user.email}</p>
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-4">
                                                    <div className="w-12 h-12 bg-slate-50 dark:bg-slate-800 rounded-xl flex items-center justify-center text-blue-600 border border-blue-100 dark:border-blue-900/30"><Phone size={24} /></div>
                                                    <div>
                                                        <p className="text-sm font-black text-slate-900 dark:text-white">Phone Confirmed</p>
                                                        <p className="text-xs text-slate-500 font-bold">{user.phone}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </DetailCard>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* 2. Trips Section - BLUE TONE */}
                        {currentView === 'trips' && (
                            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
                                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                                    {[
                                        { label: 'Lifetime Trips', val: stats.totalTrips, icon: Car, color: 'text-blue-600', bg: 'bg-blue-100' },
                                        { label: 'Success Rate', val: '96%', icon: TrendingUp, color: 'text-emerald-600', bg: 'bg-emerald-100' },
                                        { label: 'Avg Payout/Trip', val: '₹310', icon: DollarSign, color: 'text-purple-600', bg: 'bg-purple-100' },
                                        { label: 'Customer Rating', val: stats.rating, icon: Star, color: 'text-amber-600', bg: 'bg-amber-100' }
                                    ].map((s, i) => (
                                        <div key={i} className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
                                            <div className={`w-10 h-10 ${s.bg} ${s.color} rounded-xl flex items-center justify-center mb-4`}>
                                                <s.icon size={24} />
                                            </div>
                                            <p className="text-xs font-black text-slate-400 uppercase tracking-widest">{s.label}</p>
                                            <p className="text-2xl font-black text-slate-900 dark:text-white mt-1">{s.val}</p>
                                        </div>
                                    ))}
                                </div>

                                <DetailCard title="Recent Trip Records" icon={Clock} headerAction={<button className="text-xs font-black text-blue-600 hover:underline">Advanced Filter</button>}>
                                    <div className="space-y-1">
                                        <div className="grid grid-cols-12 px-4 py-3 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 dark:border-slate-800">
                                            <div className="col-span-4">Route Information</div>
                                            <div className="col-span-3">Timestamp</div>
                                            <div className="col-span-2">Fare</div>
                                            <div className="col-span-3 text-right">Status</div>
                                        </div>
                                        {recentTrips.map((trip: any) => (
                                            <div key={trip._id} className="grid grid-cols-12 p-4 items-center hover:bg-slate-50 dark:hover:bg-slate-800/50 rounded-2xl transition-all border border-transparent hover:border-slate-200 dark:hover:border-slate-700">
                                                <div className="col-span-4 flex items-center gap-4">
                                                    <div className="p-2.5 bg-blue-50 dark:bg-blue-900/30 text-blue-600 rounded-xl"><Car size={20} /></div>
                                                    <div>
                                                        <div className="flex items-center gap-1.5 font-bold text-slate-900 dark:text-white text-sm">
                                                            {trip.pickup.address.split(',')[0]} <ArrowRight size={12} className="text-slate-400" /> {trip.dropoff.address.split(',')[0]}
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="col-span-3 text-sm font-medium text-slate-500">
                                                    {new Date(trip.createdAt).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}
                                                </div>
                                                <div className="col-span-2 font-black text-slate-900 dark:text-white">₹{trip.fare}</div>
                                                <div className="col-span-3 text-right">
                                                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${trip.status === 'completed' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600'}`}>
                                                        {trip.status}
                                                    </span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </DetailCard>
                            </div>
                        )}

                        {/* 3. Financial Section - GREEN TONE */}
                        {currentView === 'financial' && (
                            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
                                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                                    <div className="lg:col-span-2">
                                        <div className="p-8 bg-gradient-to-br from-emerald-600 to-teal-700 rounded-3xl text-white shadow-2xl relative overflow-hidden flex flex-col justify-between h-64">
                                            <div className="relative z-10 flex justify-between items-start">
                                                <div>
                                                    <p className="text-emerald-100 text-xs font-black uppercase tracking-[0.2em] mb-2">Float Balance</p>
                                                    <h2 className="text-6xl font-black">₹{MOCK_FINANCIALS.availablePayout.toLocaleString()}</h2>
                                                    <p className="text-emerald-100/80 text-xs mt-4 flex items-center gap-2 font-bold"><Clock size={14} /> Scheduled Payout: {MOCK_FINANCIALS.nextPayoutDate}</p>
                                                </div>
                                                <div className="p-5 bg-white/10 rounded-3xl backdrop-blur-xl border border-white/20 shadow-xl">
                                                    <Wallet size={48} className="text-white" />
                                                </div>
                                            </div>
                                            <div className="relative z-10 grid grid-cols-2 gap-8 pt-8 border-t border-white/10">
                                                <div>
                                                    <p className="text-emerald-200/60 text-[10px] font-black uppercase tracking-widest">Gross Revenue</p>
                                                    <p className="text-2xl font-black mt-1">₹{stats.totalEarnings.toLocaleString()}</p>
                                                </div>
                                                <div>
                                                    <p className="text-emerald-200/60 text-[10px] font-black uppercase tracking-widest">Network Commission (15%)</p>
                                                    <p className="text-2xl font-black mt-1">₹{(stats.totalEarnings * 0.15).toLocaleString()}</p>
                                                </div>
                                            </div>
                                            <div className="absolute top-0 right-0 -mr-24 -mt-24 w-80 h-80 bg-white/10 rounded-full blur-3xl scale-150"></div>
                                        </div>
                                    </div>

                                    <DetailCard title="Payout Bank" icon={CreditCard} colorClass="text-emerald-600">
                                        <div className="space-y-6">
                                            <div className="p-5 bg-slate-50 dark:bg-slate-800 border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-3xl">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-14 h-14 bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center font-black text-slate-400">HDFC</div>
                                                    <div>
                                                        <p className="text-sm font-black text-slate-900 dark:text-white">Rajesh Kumar</p>
                                                        <p className="text-xs text-slate-500 font-bold">**** **** 9201</p>
                                                    </div>
                                                </div>
                                            </div>
                                            <button className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl font-black shadow-lg shadow-emerald-500/20 transition-all">Instant Settlement</button>
                                        </div>
                                    </DetailCard>
                                </div>

                                <DetailCard title="Ledger Reconciliation" icon={FileText} colorClass="text-emerald-600">
                                    <div className="overflow-x-auto">
                                        <table className="w-full text-left">
                                            <thead>
                                                <tr className="border-b border-slate-100 dark:border-slate-800">
                                                    <th className="px-4 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Entry Date</th>
                                                    <th className="px-4 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Classification</th>
                                                    <th className="px-4 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Credit/Debit</th>
                                                    <th className="px-4 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Status</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
                                                {MOCK_FINANCIALS.transactions.map((txn, idx) => (
                                                    <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                                                        <td className="px-4 py-5 text-sm font-medium text-slate-500">{txn.date}</td>
                                                        <td className="px-4 py-5 font-bold text-slate-900 dark:text-white text-sm">{txn.description}</td>
                                                        <td className={`px-4 py-5 text-right font-black text-base ${txn.amount > 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                                                            {txn.amount > 0 ? '+' : ''}₹{Math.abs(txn.amount).toLocaleString()}
                                                        </td>
                                                        <td className="px-4 py-5 text-center">
                                                            <span className={`px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-wider ${txn.status === 'processed' ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-600'}`}>
                                                                {txn.status}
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
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                                    {[
                                        { label: 'Conversion', val: MOCK_ANALYTICS.acceptanceRate + '%', desc: 'Acceptance' },
                                        { label: 'Quality Score', val: stats.rating, desc: 'Avg Rating' },
                                        { label: 'Engagement', val: MOCK_ANALYTICS.peakHours, desc: 'Peak Hours' },
                                        { label: 'Churn Risk', val: '4%', desc: 'Cancellation' }
                                    ].map((a, i) => (
                                        <div key={i} className="bg-white dark:bg-slate-900 p-8 rounded-[2rem] border border-slate-200 dark:border-slate-800 text-center flex flex-col items-center">
                                            <div className="w-16 h-16 rounded-full border-4 border-purple-50 dark:border-purple-900/20 flex items-center justify-center mb-4 font-black text-purple-600 text-xl shadow-inner">{a.val}</div>
                                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">{a.label}</p>
                                            <p className="text-xs font-bold text-slate-900 dark:text-white uppercase">{a.desc}</p>
                                        </div>
                                    ))}
                                </div>

                                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                                    <div className="lg:col-span-2">
                                        <DetailCard title="Heatmap Density" icon={TrendingUp} colorClass="text-purple-600">
                                            <div className="h-48 bg-slate-50 dark:bg-slate-800 rounded-3xl flex items-end justify-between p-6 gap-3">
                                                {MOCK_ANALYTICS.ratingTrend.map((v, i) => (
                                                    <div key={i} className="flex-1 space-y-3 flex flex-col items-center">
                                                        <div className="w-full bg-purple-200 dark:bg-purple-900/30 rounded-t-xl relative group" style={{ height: (v / 5 * 100) + '%' }}>
                                                            <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity font-black">Score {v}</div>
                                                            <div className="absolute inset-0 bg-purple-500 opacity-40 rounded-t-xl group-hover:opacity-80 transition-opacity"></div>
                                                        </div>
                                                        <span className="text-[10px] font-black text-slate-400">WE {i + 1}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </DetailCard>
                                    </div>
                                    <DetailCard title="Demand Hotspots" icon={MapPin} colorClass="text-rose-600">
                                        <div className="space-y-3">
                                            {MOCK_ANALYTICS.topZones.map((zone, i) => (
                                                <div key={i} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl hover:translate-x-1 transition-transform cursor-default">
                                                    <div className="flex items-center gap-3">
                                                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-black ${i === 0 ? 'bg-rose-100 text-rose-600' : 'bg-slate-200 text-slate-500'}`}>{i + 1}</div>
                                                        <span className="text-sm font-black text-slate-900 dark:text-white">{zone}</span>
                                                    </div>
                                                    <TrendingUp size={16} className="text-emerald-500" />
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
                                    <DetailCard title="Active Incident Tickets" icon={LifeBuoy} colorClass="text-rose-600">
                                        <div className="space-y-4">
                                            {[
                                                { id: 'TCK-992', issue: 'Payout Dispute', status: 'open', date: '2h ago', priority: 'high' },
                                                { id: 'TCK-881', issue: 'App Crashing', status: 'resolved', date: '2d ago', priority: 'medium' },
                                                { id: 'TCK-774', issue: 'Document Rejection Inquiry', status: 'closed', date: '1w ago', priority: 'low' }
                                            ].map(ticket => (
                                                <div key={ticket.id} className="p-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow">
                                                    <div className="flex justify-between items-start mb-3">
                                                        <div>
                                                            <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{ticket.id}</span>
                                                            <h4 className="font-bold text-slate-900 dark:text-white text-base mt-0.5">{ticket.issue}</h4>
                                                        </div>
                                                        <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${ticket.status === 'open' ? 'bg-rose-50 text-rose-600 border border-rose-100' : ticket.status === 'resolved' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-500'}`}>
                                                            {ticket.status}
                                                        </span>
                                                    </div>
                                                    <div className="flex justify-between items-center text-xs text-slate-500 mt-4 border-t border-slate-50 dark:border-slate-800 pt-3">
                                                        <span className="font-medium">{ticket.date}</span>
                                                        <span className={`font-black uppercase tracking-tighter ${ticket.priority === 'high' ? 'text-rose-500' : 'text-slate-400'}`}>{ticket.priority} Priority</span>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </DetailCard>

                                    <DetailCard title="System Event Logs" icon={Activity} colorClass="text-slate-600">
                                        <div className="space-y-8 relative before:absolute before:inset-y-0 before:left-3 before:w-1 before:bg-slate-100 dark:before:bg-slate-800 ml-2">
                                            {[
                                                { action: 'Account Activated', date: 'Oct 24, 2023', user: 'Admin System', icon: CheckCircle, color: 'text-emerald-500' },
                                                { action: 'Documents Uploaded', date: 'Oct 23, 2023', user: 'Rajesh Kumar', icon: FileText, color: 'text-blue-500' },
                                                { action: 'Signup Completed', date: 'Oct 23, 2023', user: 'Rajesh Kumar', icon: User, color: 'text-slate-400' }
                                            ].map((log, idx) => (
                                                <div key={idx} className="relative pl-10">
                                                    <div className="absolute left-0 top-1.5 w-7 h-7 rounded-xl bg-white dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800 flex items-center justify-center shadow-sm">
                                                        <log.icon size={14} className={log.color} />
                                                    </div>
                                                    <p className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-tight">{log.action}</p>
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

export default DriverProfile;
