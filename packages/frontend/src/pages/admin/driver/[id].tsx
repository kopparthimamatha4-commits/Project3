import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { useRouter } from 'next/router';
import { AdminLayout } from '@/components/admin/layout/AdminLayout';
import { ArrowLeft, Phone, Mail, MapPin, Calendar, Clock, CreditCard, ShieldCheck, Activity, X, ArrowUpRight, MessageSquare, ArrowRight, User, Star, DollarSign, TrendingUp, AlertCircle, CheckCircle, Send, ChevronDown, PieChart, Wallet, FileText, AlertTriangle, MoreHorizontal, Car, FileCheck, LifeBuoy } from 'lucide-react';
import { adminService } from '../../../services/admin.service';
import { FaCar } from 'react-icons/fa';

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

// --- Color Themes ---
const THEME: any = {
    verification: { bg: 'bg-emerald-50 dark:bg-emerald-900/10', text: 'text-emerald-700 dark:text-emerald-400', border: 'border-emerald-200 dark:border-emerald-800', icon: ShieldCheck },
    trips: { bg: 'bg-blue-50 dark:bg-blue-900/10', text: 'text-blue-700 dark:text-blue-400', border: 'border-blue-200 dark:border-blue-800', icon: MapPin },
    financial: { bg: 'bg-green-50 dark:bg-green-900/10', text: 'text-green-700 dark:text-green-400', border: 'border-green-200 dark:border-green-800', icon: Wallet },
    analytics: { bg: 'bg-purple-50 dark:bg-purple-900/10', text: 'text-purple-700 dark:text-purple-400', border: 'border-purple-200 dark:border-purple-800', icon: PieChart },
};

const DriverProfile = () => {
    const router = useRouter();
    const { id } = router.query;
    const [currentView, setCurrentView] = useState<'verification' | 'trips' | 'financial' | 'analytics' | 'support'>('verification');
    const [driverData, setDriverData] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [selectedDocument, setSelectedDocument] = useState<any>(null);
    const [isChatOpen, setIsChatOpen] = useState(false);
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const dropdownRef = useRef<any>(null);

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

    const MOCK_DRIVER_VIKRAM = { ...MOCK_DRIVER_DATA, user: { ...MOCK_DRIVER_DATA.user, name: 'Vikram Singh', _id: 'mock-user-003' } };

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

    return (
        <AdminLayout>
            <DocumentModal />
            {isChatOpen && <ChatModal user={{ ...user, ...profile }} onClose={() => setIsChatOpen(false)} />}
            <div className="max-w-6xl mx-auto space-y-6 animate-in fade-in duration-500 pb-10">

                {/* Header Back Button */}
                <button onClick={() => router.back()} className="flex items-center gap-2 text-slate-500 hover:text-slate-800 transition-colors">
                    <ArrowLeft className="w-4 h-4" /> <span className="text-sm font-medium">Back to Drivers</span>
                </button>

                {/* Main Card */}
                <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col min-h-[80vh]">

                    {/* Card Header with Dropdown */}
                    <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex flex-col md:flex-row items-center md:items-start justify-between bg-white dark:bg-slate-900 z-10 sticky top-0 gap-6">
                        <div className="flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
                            <div className="relative">
                                <img src={profile?.profileImage || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=random&color=fff`} alt={user.name} className="w-20 h-20 rounded-full object-cover ring-4 ring-slate-50 dark:ring-slate-800 shadow-md" />
                                <div className={`absolute bottom-1 right-1 px-2 py-0.5 rounded-full text-[10px] font-bold border shadow-sm ${profile?.isOnline ? 'bg-emerald-500 text-white' : 'bg-slate-400 text-white'}`}>
                                    {profile?.isOnline ? 'On' : 'Off'}
                                </div>
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center justify-center md:justify-start gap-2">
                                    {user.name}
                                    {user.isVerified && <ShieldCheck className="w-5 h-5 text-blue-500" fill="currentColor" />}
                                </h2>
                                <div className="flex items-center gap-2 mt-2 justify-center md:justify-start">
                                    <div ref={dropdownRef} className="relative inline-block text-left">
                                        <button
                                            onClick={() => setDropdownOpen(!dropdownOpen)}
                                            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-bold capitalize transition-all border ${dropdownOpen ? 'ring-2 ring-blue-500/20 border-blue-500' : 'border-slate-200 hover:border-slate-300'}`}
                                        >
                                            {currentView} <ChevronDown className={`w-4 h-4 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
                                        </button>

                                        {dropdownOpen && (
                                            <div className="origin-top-left absolute left-0 mt-2 w-56 rounded-xl shadow-2xl bg-white dark:bg-slate-900 ring-1 ring-black ring-opacity-5 focus:outline-none z-50 animate-in fade-in zoom-in-95 duration-100 overflow-hidden border border-slate-100 dark:border-slate-800">
                                                <div className="py-1">
                                                    {[
                                                        { id: 'verification', label: 'Verification', icon: ShieldCheck, desc: 'Documents & Status' },
                                                        { id: 'trips', label: 'Trips', icon: MapPin, desc: 'History & Activity' },
                                                        { id: 'financial', label: 'Financial', icon: Wallet, desc: 'Earnings & Payouts' },
                                                        { id: 'analytics', label: 'Analytics', icon: PieChart, desc: 'Performance Insights' },
                                                        { id: 'support', label: 'Support', icon: LifeBuoy, desc: 'Tickets & Issues' }
                                                    ].map((item) => (
                                                        <button
                                                            key={item.id}
                                                            onClick={() => {
                                                                setCurrentView(item.id as any);
                                                                setDropdownOpen(false);
                                                            }}
                                                            className={`group flex items-start w-full px-4 py-3 text-sm hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors ${currentView === item.id ? 'bg-slate-50 dark:bg-slate-800' : ''}`}
                                                        >
                                                            <item.icon className={`mr-3 h-5 w-5 mt-0.5 ${currentView === item.id ? 'text-blue-600' : 'text-slate-400 group-hover:text-slate-600'}`} />
                                                            <div className="text-left">
                                                                <p className={`font-bold ${currentView === item.id ? 'text-blue-600' : 'text-slate-900 dark:text-white'}`}>{item.label}</p>
                                                                <p className="text-xs text-slate-500">{item.desc}</p>
                                                            </div>
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                    <span className="text-slate-300">|</span>
                                    <p className="text-sm text-slate-500">{user.phone}</p>
                                </div>
                                <div className="flex flex-wrap items-center gap-4 mt-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                                    <div className="flex items-center gap-1.5">
                                        <div className="p-1 bg-yellow-50 text-yellow-600 rounded">
                                            <Star className="w-3.5 h-3.5 fill-current" />
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-bold text-slate-500 leading-none">Rating</p>
                                            <p className="text-xs font-bold text-slate-900 dark:text-white leading-none mt-0.5">{stats?.rating || '0.0'}</p>
                                        </div>
                                    </div>
                                    <div className="w-px h-6 bg-slate-200 dark:bg-slate-700"></div>
                                    <div className="flex items-center gap-1.5">
                                        <div className="p-1 bg-blue-50 text-blue-600 rounded">
                                            <Car className="w-3.5 h-3.5" />
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-bold text-slate-500 leading-none">Trips</p>
                                            <p className="text-xs font-bold text-slate-900 dark:text-white leading-none mt-0.5">{stats?.totalTrips || '0'}</p>
                                        </div>
                                    </div>
                                    <div className="w-px h-6 bg-slate-200 dark:bg-slate-700"></div>
                                    <div className="flex items-center gap-1.5">
                                        <div className="p-1 bg-emerald-50 text-emerald-600 rounded">
                                            <Wallet className="w-3.5 h-3.5" />
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-bold text-slate-500 leading-none">Earnings</p>
                                            <p className="text-xs font-bold text-slate-900 dark:text-white leading-none mt-0.5">₹{stats?.totalEarnings?.toLocaleString() || '0'}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <a href={`tel:${user.phone}`} className="p-3 bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-100 transition-colors"><Phone className="w-5 h-5" /></a>
                            <button onClick={() => setIsChatOpen(true)} className="p-3 bg-slate-50 text-slate-600 rounded-xl hover:bg-slate-100 transition-colors"><MessageSquare className="w-5 h-5" /></button>
                        </div>
                    </div>

                    {/* View Content */}
                    <div className="flex-1 p-6 bg-slate-50 dark:bg-slate-950/30">

                        {/* 1. Verification Section */}
                        {currentView === 'verification' && (
                            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                                {/* Alert Section */}
                                <div className="p-4 rounded-xl bg-orange-50 border border-orange-100 flex items-start gap-3">
                                    <AlertCircle className="w-5 h-5 text-orange-600 mt-0.5" />
                                    <div>
                                        <h4 className="text-sm font-bold text-orange-900">Verification Pending</h4>
                                        <p className="text-sm text-orange-700 mt-1">Please review the uploaded documents. Driver cannot accept trips until verified.</p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {profile?.documents.map((doc: any) => (
                                        <div key={doc._id} className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 shadow-sm overflow-hidden group hover:shadow-md transition-all">
                                            <div className="h-40 bg-slate-100 relative flex items-center justify-center overflow-hidden">
                                                {doc.url && <img src={doc.url} className="w-full h-full object-cover transition-transform duration-500" />}
                                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                                    <button onClick={() => setSelectedDocument(doc)} className="px-4 py-2 bg-white text-slate-900 rounded-lg text-sm font-bold transform translate-y-2 group-hover:translate-y-0 transition-transform">Review</button>
                                                </div>
                                                <div className={`absolute top-3 right-3 px-2 py-1 rounded-lg text-[10px] font-bold border shadow-sm ${doc.status === 'verified' ? 'bg-emerald-500 text-white border-white' : doc.status === 'rejected' ? 'bg-red-500 text-white border-white' : 'bg-amber-500 text-white border-white'}`}>
                                                    {doc.status}
                                                </div>
                                            </div>
                                            <div className="p-4">
                                                <h4 className="font-bold text-slate-900 capitalize mb-1">{doc.type}</h4>
                                                <p className="text-xs text-slate-500">Uploaded on {new Date().toLocaleDateString()}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Vehicle Info Block */}
                                <div className="mt-8 bg-white p-6 rounded-xl border border-slate-200">
                                    <h3 className="font-bold text-slate-900 mb-4 border-b border-slate-100 pb-2">Vehicle Details</h3>
                                    <div className="flex items-center gap-4">
                                        <div className="p-4 bg-slate-50 rounded-full"><Car className="w-6 h-6 text-slate-500" /></div>
                                        <div>
                                            <p className="text-lg font-bold text-slate-900">{vehicle.model}</p>
                                            <p className="text-sm text-slate-500">{vehicle.plateNumber} • {vehicle.color}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* 2. Trips Section */}
                        {currentView === 'trips' && (
                            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                                        <div className="flex items-center gap-3 mb-2">
                                            <div className="p-2 text-blue-600 rounded-lg"><Car className="w-5 h-5" /></div>
                                            <p className="text-xs text-slate-500 font-bold">Total Trips</p>
                                        </div>
                                        <p className="text-2xl font-bold text-slate-900">{stats.totalTrips}</p>
                                    </div>
                                    <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                                        <div className="flex items-center gap-3 mb-2">
                                            <div className="p-2 text-emerald-600 rounded-lg"><CheckCircle className="w-5 h-5" /></div>
                                            <p className="text-xs text-slate-500 font-bold">Completed</p>
                                        </div>
                                        <p className="text-2xl font-bold text-emerald-600">{Math.max(0, stats.totalTrips - 2)}</p>
                                    </div>
                                    <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                                        <div className="flex items-center gap-3 mb-2">
                                            <div className="p-2 text-red-600 rounded-lg"><X className="w-5 h-5" /></div>
                                            <p className="text-xs text-slate-500 font-bold">Cancelled</p>
                                        </div>
                                        <p className="text-2xl font-bold text-red-600">2</p>
                                    </div>
                                </div>

                                <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                                    <div className="p-4 border-b border-slate-100 bg-slate-50 flex justify-between items-center">
                                        <h3 className="font-bold text-slate-900">Trip History</h3>
                                        <button className="text-xs font-bold text-blue-600 hover:text-blue-700">View All</button>
                                    </div>
                                    <div className="divide-y divide-slate-100">
                                        {recentTrips.map((trip: any) => (
                                            <div key={trip._id} className="p-4 hover:bg-slate-50 transition-colors flex items-center justify-between">
                                                <div className="flex items-center gap-4">
                                                    <div className="p-2.5 bg-blue-50 text-blue-600 rounded-full"><Car className="w-5 h-5" /></div>
                                                    <div>
                                                        <div className="flex items-center gap-2 mb-1">
                                                            <span className="text-sm font-bold text-slate-900">{trip.pickup.address.split(',')[0]}</span>
                                                            <ArrowRight className="w-3 h-3 text-slate-400" />
                                                            <span className="text-sm font-bold text-slate-900">{trip.dropoff.address.split(',')[0]}</span>
                                                        </div>
                                                        <p className="text-xs text-slate-500">{new Date(trip.createdAt).toLocaleString()}</p>
                                                    </div>
                                                </div>
                                                <div className="text-right">
                                                    <p className="font-bold text-slate-900">₹{trip.fare}</p>
                                                    <span className={`text-[10px] font-bold ${trip.status === 'completed' ? 'text-emerald-600' : 'text-slate-500'}`}>{trip.status}</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* 3. Financial Section */}
                        {currentView === 'financial' && (
                            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                                <div className="p-6 bg-gradient-to-br from-emerald-600 to-teal-700 rounded-2xl text-white shadow-lg relative overflow-hidden">
                                    <div className="relative z-10 flex justify-between items-start">
                                        <div>
                                            <p className="text-emerald-100 text-sm font-medium mb-1">Available for Payout</p>
                                            <h2 className="text-4xl font-bold">₹{MOCK_FINANCIALS.availablePayout.toLocaleString()}</h2>
                                            <p className="text-emerald-100 text-xs mt-2 flex items-center gap-1"><Clock className="w-3 h-3" /> Next Payout: {MOCK_FINANCIALS.nextPayoutDate}</p>
                                        </div>
                                        <div className="p-3 bg-white/10 rounded-xl backdrop-blur-sm border border-white/20">
                                            <Wallet className="w-8 h-8 text-white" />
                                        </div>
                                    </div>
                                    <div className="relative z-10 mt-6 pt-6 border-t border-white/10 grid grid-cols-2 gap-4">
                                        <div>
                                            <p className="text-emerald-200 text-xs font-bold">Total Earnings</p>
                                            <p className="text-lg font-bold">₹{stats.totalEarnings.toLocaleString()}</p>
                                        </div>
                                        <div>
                                            <p className="text-emerald-200 text-xs font-bold">Commission Paid</p>
                                            <p className="text-lg font-bold">₹{(stats.totalEarnings * 0.15).toLocaleString()}</p>
                                        </div>
                                    </div>
                                    {/* Decorative Circles */}
                                    <div className="absolute top-0 right-0 -mr-16 -mt-16 w-48 h-48 bg-white/10 rounded-full blur-3xl"></div>
                                    <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-32 h-32 bg-black/10 rounded-full blur-2xl"></div>
                                </div>

                                <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
                                    <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50 rounded-t-xl">
                                        <h3 className="font-bold text-slate-900">Transaction History</h3>
                                        <button className="p-2 hover:bg-slate-200 rounded-lg"><MoreHorizontal className="w-4 h-4 text-slate-500" /></button>
                                    </div>
                                    <table className="w-full text-sm text-left">
                                        <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-200">
                                            <tr>
                                                <th className="px-4 py-3">Date</th>
                                                <th className="px-4 py-3">Description</th>
                                                <th className="px-4 py-3 text-right">Amount</th>
                                                <th className="px-4 py-3 text-center">Status</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-slate-100">
                                            {MOCK_FINANCIALS.transactions.map((txn, idx) => (
                                                <tr key={idx} className="hover:bg-slate-50 transition-colors">
                                                    <td className="px-4 py-3 text-slate-500">{txn.date}</td>
                                                    <td className="px-4 py-3 font-medium text-slate-900">{txn.description}</td>
                                                    <td className={`px-4 py-3 text-right font-bold ${txn.amount > 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                                                        {txn.amount > 0 ? '+' : ''}{txn.amount}
                                                    </td>
                                                    <td className="px-4 py-3 text-center">
                                                        <span className={`inline-flex items-center justify-center gap-2 px-2 py-1 rounded-full text-[10px] font-semibold capitalize w-24 ${txn.status === 'processed' ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-600'}`}>
                                                            {txn.status}
                                                        </span>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        )}

                        {/* 4. Analytics Section */}
                        {currentView === 'analytics' && (
                            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                    <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm text-center">
                                        <div className="mx-auto w-12 h-12 rounded-full flex items-center justify-center mb-2 text-blue-600 font-bold text-sm">{MOCK_ANALYTICS.acceptanceRate}%</div>
                                        <p className="text-xs text-slate-500 font-bold">Acceptance Rate</p>
                                    </div>
                                    <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm text-center">
                                        <div className="mx-auto w-12 h-12 rounded-full flex items-center justify-center mb-2 text-emerald-600 font-bold text-sm">{stats.rating}</div>
                                        <p className="text-xs text-slate-500 font-bold">Avg Rating</p>
                                    </div>
                                    <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm text-center">
                                        <div className="mx-auto w-12 h-12 rounded-full flex items-center justify-center mb-2 text-purple-600"><Clock className="w-5 h-5" /></div>
                                        <p className="text-xs text-slate-500 font-bold mb-1">Peak Hours</p>
                                        <p className="text-xs font-bold text-slate-900">{MOCK_ANALYTICS.peakHours}</p>
                                    </div>
                                    <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm text-center">
                                        <div className="mx-auto w-12 h-12 rounded-full flex items-center justify-center mb-2 text-orange-600 font-bold text-sm">4%</div>
                                        <p className="text-xs text-slate-500 font-bold">Cancellation</p>
                                    </div>
                                </div>

                                <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
                                    <h3 className="font-bold text-slate-900 mb-4">Performance Insights</h3>
                                    <div className="space-y-4">
                                        <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 flex gap-4">
                                            <div className="p-2 bg-white rounded-lg shadow-sm h-fit"><CheckCircle className="w-5 h-5 text-emerald-500" /></div>
                                            <div>
                                                <h4 className="font-bold text-slate-900 text-sm">Consistent High Ratings</h4>
                                                <p className="text-xs text-slate-500 mt-1">Driver has maintained a rating above 4.8 for the last 3 months.</p>
                                            </div>
                                        </div>
                                        <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 flex gap-4">
                                            <div className="p-2 bg-white rounded-lg shadow-sm h-fit"><AlertTriangle className="w-5 h-5 text-amber-500" /></div>
                                            <div>
                                                <h4 className="font-bold text-slate-900 text-sm">High Cancellation in Indiranagar</h4>
                                                <p className="text-xs text-slate-500 mt-1">Cancellation rate is 20% higher than average in this zone during peak hours.</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* 5. Support Section */}
                        {currentView === 'support' && (
                            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-4">
                                        <h3 className="font-bold text-slate-900 dark:text-white">Recent Tickets</h3>
                                        {[
                                            { id: 'TCK-992', issue: 'Payout Dispute', status: 'open', date: '2h ago', priority: 'high' },
                                            { id: 'TCK-881', issue: 'App Crashing', status: 'resolved', date: '2d ago', priority: 'medium' },
                                            { id: 'TCK-774', issue: 'Document Rejection Inquiry', status: 'closed', date: '1w ago', priority: 'low' }
                                        ].map(ticket => (
                                            <div key={ticket.id} className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
                                                <div className="flex justify-between items-start mb-2">
                                                    <div>
                                                        <span className="text-[10px] font-bold text-slate-400">{ticket.id}</span>
                                                        <h4 className="font-bold text-slate-900 dark:text-white text-sm">{ticket.issue}</h4>
                                                    </div>
                                                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${ticket.status === 'open' ? 'bg-blue-50 text-blue-600' : ticket.status === 'resolved' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-500'}`}>
                                                        {ticket.status}
                                                    </span>
                                                </div>
                                                <div className="flex justify-between items-center text-xs text-slate-500">
                                                    <span>{ticket.date}</span>
                                                    <span className={`font-bold capitalize ${ticket.priority === 'high' ? 'text-red-500' : 'text-slate-500'}`}>{ticket.priority} Priority</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="space-y-4">
                                        <h3 className="font-bold text-slate-900 dark:text-white">Account Status Logs</h3>
                                        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-4">
                                            <div className="space-y-4 relative before:absolute before:inset-y-0 before:left-2 before:w-0.5 before:bg-slate-100 dark:before:bg-slate-800">
                                                {[
                                                    { action: 'Account Activated', date: 'Oct 24, 2023', user: 'Admin System' },
                                                    { action: 'Documents Uploaded', date: 'Oct 23, 2023', user: 'Rajesh Kumar' },
                                                    { action: 'Signup Completed', date: 'Oct 23, 2023', user: 'Rajesh Kumar' }
                                                ].map((log, idx) => (
                                                    <div key={idx} className="relative pl-6">
                                                        <div className="absolute left-0 top-1.5 w-4 h-4 rounded-full bg-slate-50 border-2 border-slate-200 flex items-center justify-center">
                                                            <div className="w-1.5 h-1.5 rounded-full bg-slate-400"></div>
                                                        </div>
                                                        <p className="text-sm font-bold text-slate-900 dark:text-white">{log.action}</p>
                                                        <p className="text-xs text-slate-500">{log.date} • {log.user}</p>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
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
