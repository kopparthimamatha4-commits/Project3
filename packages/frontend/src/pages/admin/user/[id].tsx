import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { useRouter } from 'next/router';
import { AdminLayout } from '@/components/admin/layout/AdminLayout';
import { ArrowLeft, Phone, Mail, MapPin, Calendar, Clock, CreditCard, Shield, Activity, X, ArrowUpRight, MessageSquare, ArrowRight, User, Send, ChevronDown, PieChart, Wallet, FileText, AlertTriangle, MoreHorizontal, CheckCircle, Smartphone, LifeBuoy, Star, Car } from 'lucide-react';
import { adminService } from '../../../services/admin.service';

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
                                ? 'bg-cyan-600 text-white rounded-br-none'
                                : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 rounded-bl-none shadow-sm'
                                }`}>
                                <p>{msg.text}</p>
                                <p className={`text-[10px] mt-1 text-right ${msg.sender === 'admin' ? 'text-cyan-200' : 'text-slate-400 dark:text-slate-500'}`}>{msg.time}</p>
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
                            className="flex-1 px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500/20 dark:focus:ring-cyan-500/10 focus:border-cyan-500 dark:focus:border-cyan-500 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500"
                        />
                        <button onClick={handleSend} disabled={!message.trim()} className="p-2.5 bg-cyan-600 hover:bg-cyan-700 disabled:opacity-50 text-white rounded-xl shadow-lg shadow-cyan-500/20 transition-all"><Send className="w-5 h-5" /></button>
                    </div>
                </div>
            </div>
        </div>,
        document.body
    );
};

const UserProfile = () => {
    const router = useRouter();
    const { id } = router.query;
    const [currentView, setCurrentView] = useState<'verification' | 'trips' | 'financial' | 'analytics' | 'support'>('trips');
    const [user, setUser] = useState<any>(null);
    const [loading, setLoading] = useState(true);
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
        activityTrend: [12, 15, 8, 18, 20] // mock trend data
    };

    const MOCK_USER_ANANYA = { ...MOCK_USER_DATA, name: 'Ananya Gupta', _id: 'mock-user-004', status: 'pending', isVerified: false };

    useEffect(() => {
        if (id) {
            const fetchUser = async () => {
                setLoading(true);
                if (id.includes('mock')) {
                    setTimeout(() => {
                        setUser(id === 'mock-user-004' ? MOCK_USER_ANANYA : MOCK_USER_DATA);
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
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-600"></div>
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
                    <button onClick={() => router.back()} className="mt-4 text-cyan-600 hover:underline">Go back</button>
                </div>
            </AdminLayout>
        );
    }

    const rideHistory = user.history || [];

    return (
        <AdminLayout>
            {isChatOpen && <ChatModal user={user} onClose={() => setIsChatOpen(false)} />}
            <div className="max-w-5xl mx-auto space-y-6 animate-in fade-in duration-500">
                {/* Header Back Button */}
                <button
                    onClick={() => router.back()}
                    className="flex items-center gap-2 text-slate-500 hover:text-slate-800 transition-colors"
                >
                    <ArrowLeft className="w-4 h-4" />
                    <span className="text-sm font-medium">Back to Users</span>
                </button>

                {/* Main Card */}
                <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col min-h-[80vh]">

                    {/* Card Header with Dropdown */}
                    <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-start justify-between bg-white dark:bg-slate-900 z-10 sticky top-0">
                        <div className="flex items-center gap-4">
                            <div className="relative">
                                <img
                                    src={`https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=random&color=fff`}
                                    alt={user.name}
                                    className="w-16 h-16 rounded-full object-cover ring-4 ring-slate-50 dark:ring-slate-800"
                                />
                                <div className={`absolute bottom-0 right-0 w-4 h-4 border-2 border-white dark:border-slate-900 rounded-full ${user.status === 'active' ? 'bg-emerald-500' : 'bg-slate-400'}`}></div>
                            </div>
                            <div>
                                <h2 className="text-xl font-bold text-slate-900 dark:text-white">{user.name}</h2>
                                <div className="flex items-center gap-2 mt-2">
                                    <div ref={dropdownRef} className="relative inline-block text-left">
                                        <button
                                            onClick={() => setDropdownOpen(!dropdownOpen)}
                                            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-bold capitalize transition-all border ${dropdownOpen ? 'ring-2 ring-cyan-500/20 border-cyan-500' : 'border-slate-200 hover:border-slate-300'}`}
                                        >
                                            {currentView} <ChevronDown className={`w-4 h-4 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
                                        </button>

                                        {dropdownOpen && (
                                            <div className="origin-top-left absolute left-0 mt-2 w-56 rounded-xl shadow-2xl bg-white dark:bg-slate-900 ring-1 ring-black ring-opacity-5 focus:outline-none z-50 animate-in fade-in zoom-in-95 duration-100 overflow-hidden border border-slate-100 dark:border-slate-800">
                                                <div className="py-1">
                                                    {[
                                                        { id: 'verification', label: 'Verification', icon: Shield, desc: 'Identity & Profile' },
                                                        { id: 'trips', label: 'Trips', icon: MapPin, desc: 'Rides & Activity' },
                                                        { id: 'financial', label: 'Financial', icon: Wallet, desc: 'Payments & Refunds' },
                                                        { id: 'analytics', label: 'Analytics', icon: PieChart, desc: 'Usage Insights' },
                                                        { id: 'support', label: 'Support', icon: LifeBuoy, desc: 'Help & Flags' }
                                                    ].map((item) => (
                                                        <button
                                                            key={item.id}
                                                            onClick={() => {
                                                                setCurrentView(item.id as any);
                                                                setDropdownOpen(false);
                                                            }}
                                                            className={`group flex items-start w-full px-4 py-3 text-sm hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors ${currentView === item.id ? 'bg-slate-50 dark:bg-slate-800' : ''}`}
                                                        >
                                                            <item.icon className={`mr-3 h-5 w-5 mt-0.5 ${currentView === item.id ? 'text-cyan-600' : 'text-slate-400 group-hover:text-slate-600'}`} />
                                                            <div className="text-left">
                                                                <p className={`font-bold ${currentView === item.id ? 'text-cyan-600' : 'text-slate-900 dark:text-white'}`}>{item.label}</p>
                                                                <p className="text-xs text-slate-500">{item.desc}</p>
                                                            </div>
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                    <div className="h-4 w-px bg-slate-200"></div>
                                    <span className="flex items-center gap-1 text-sm text-slate-500"><Phone className="w-3 h-3" /> {user.phone}</span>
                                </div>
                                <div className="flex flex-wrap items-center gap-4 mt-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                                    <div className="flex items-center gap-1.5">
                                        <div className="p-1 bg-blue-50 text-blue-600 rounded">
                                            <MapPin className="w-3.5 h-3.5" />
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-bold text-slate-500 leading-none">Rides</p>
                                            <p className="text-xs font-bold text-slate-900 dark:text-white leading-none mt-0.5">{user.rides || '0'}</p>
                                        </div>
                                    </div>
                                    <div className="w-px h-6 bg-slate-200 dark:bg-slate-700"></div>
                                    <div className="flex items-center gap-1.5">
                                        <div className="p-1 bg-emerald-50 text-emerald-600 rounded">
                                            <Wallet className="w-3.5 h-3.5" />
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-bold text-slate-500 leading-none">Spent</p>
                                            <p className="text-xs font-bold text-slate-900 dark:text-white leading-none mt-0.5">₹{user.spent?.toLocaleString() || '0'}</p>
                                        </div>
                                    </div>
                                    <div className="w-px h-6 bg-slate-200 dark:bg-slate-700"></div>
                                    <div className="flex items-center gap-1.5">
                                        <div className="p-1 bg-amber-50 text-amber-600 rounded">
                                            <Star className="w-3.5 h-3.5" />
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-bold text-slate-500 leading-none">Rating</p>
                                            <p className="text-xs font-bold text-slate-900 dark:text-white leading-none mt-0.5">4.8</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <button onClick={() => setIsChatOpen(true)} className="p-2.5 hover:bg-slate-100 rounded-xl text-slate-600 transition-colors border border-transparent hover:border-slate-200"><MessageSquare className="w-5 h-5" /></button>
                        </div>
                    </div>

                    {/* Dynamic Content Area */}
                    <div className="flex-1 p-6 bg-slate-50 dark:bg-slate-950/30">
                        {/* 1. Verification Section */}
                        {currentView === 'verification' && (
                            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                                    <h3 className="font-bold text-slate-900 mb-4 border-b border-slate-100 pb-2">Profile Status</h3>
                                    <div className="flex justify-between items-center mb-6">
                                        <div className="flex items-center gap-3">
                                            <div className={`w-12 h-12 rounded-full flex items-center justify-center ${user.isVerified ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'}`}>
                                                <Shield className="w-6 h-6" />
                                            </div>
                                            <div>
                                                <p className="font-bold text-slate-900">{user.isVerified ? 'Identity Verified' : 'Verification Needed'}</p>
                                                <p className="text-xs text-slate-500">{user.isVerified ? 'User has completed KYC' : 'Pending email/phone verification'}</p>
                                            </div>
                                        </div>
                                        {!user.isVerified && <button className="px-4 py-2 bg-blue-600 text-white text-sm font-bold rounded-xl hover:bg-blue-700">Send Reminder</button>}
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 flex justify-between items-center">
                                            <span className="text-sm font-medium text-slate-600">Email Verification</span>
                                            <CheckCircle className="w-5 h-5 text-emerald-500" />
                                        </div>
                                        <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 flex justify-between items-center">
                                            <span className="text-sm font-medium text-slate-600">Phone Verification</span>
                                            <CheckCircle className="w-5 h-5 text-emerald-500" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* 2. Trips Section */}
                        {currentView === 'trips' && (
                            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3">
                                        <div className="p-3 bg-cyan-50 text-cyan-600 rounded-lg"><Car className="w-6 h-6" /></div>
                                        <div>
                                            <p className="text-xs text-slate-500 font-bold">Total Rides</p>
                                            <p className="text-xl font-bold text-slate-900">{user.rides || 0}</p>
                                        </div>
                                    </div>
                                    <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3">
                                        <div className="p-3 bg-emerald-50 text-emerald-600 rounded-lg"><CreditCard className="w-6 h-6" /></div>
                                        <div>
                                            <p className="text-xs text-slate-500 font-bold">Total Spent</p>
                                            <p className="text-xl font-bold text-slate-900">₹{user.spent || 0}</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                                    <div className="p-4 border-b border-slate-100 bg-slate-50 flex justify-between items-center">
                                        <h3 className="font-bold text-slate-900">Ride History</h3>
                                    </div>
                                    {rideHistory.length > 0 ? (
                                        <div className="divide-y divide-slate-100">
                                            {rideHistory.map((ride: any) => (
                                                <div key={ride._id} className="p-4 hover:bg-slate-50 transition-colors flex items-center justify-between">
                                                    <div>
                                                        <div className="flex items-center gap-2 mb-1">
                                                            <span className="text-xs font-bold text-slate-500">{new Date(ride.createdAt).toLocaleString()}</span>
                                                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${ride.status === 'completed' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' : 'bg-red-50 text-red-700 border-red-100'}`}>{ride.status}</span>
                                                        </div>
                                                        <div className="flex items-center gap-2 text-sm font-medium text-slate-900">
                                                            <span>{ride.pickup?.address || 'Pickup'}</span>
                                                            <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                                                            <span>{ride.dropoff?.address || 'Dropoff'}</span>
                                                        </div>
                                                    </div>
                                                    <div className="text-right">
                                                        <p className="text-lg font-bold text-slate-900">₹{ride.fare}</p>
                                                        <button className="text-xs font-medium text-cyan-600 hover:text-cyan-700 mt-1">Receipt</button>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="p-8 text-center text-slate-500">No rides found.</div>
                                    )}
                                </div>
                            </div>
                        )}

                        {/* 3. Financial Section */}
                        {currentView === 'financial' && (
                            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                                <div className="p-6 bg-gradient-to-br from-cyan-600 to-teal-700 rounded-2xl text-white shadow-lg flex justify-between items-center">
                                    <div>
                                        <p className="text-cyan-200 text-sm font-medium">Wallet Balance</p>
                                        <h2 className="text-4xl font-bold mt-1">₹{user.walletBalance || 0}</h2>
                                    </div>
                                    <div className="p-4 bg-white/10 rounded-full"><Wallet className="w-8 h-8 text-white" /></div>
                                </div>

                                <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
                                    <div className="p-4 border-b border-slate-100 bg-slate-50"><h3 className="font-bold text-slate-900">Payment History</h3></div>
                                    <table className="w-full text-sm text-left">
                                        <thead className="bg-slate-50 text-slate-500 font-medium">
                                            <tr>
                                                <th className="px-4 py-3">Date</th>
                                                <th className="px-4 py-3">Method</th>
                                                <th className="px-4 py-3 text-right">Amount</th>
                                                <th className="px-4 py-3 text-center">Status</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-slate-100">
                                            {MOCK_FINANCIALS.payments.map((pay, idx) => (
                                                <tr key={idx} className="hover:bg-slate-50">
                                                    <td className="px-4 py-3 text-slate-500">{pay.date}</td>
                                                    <td className="px-4 py-3 font-medium text-slate-900">{pay.method}</td>
                                                    <td className="px-4 py-3 text-right font-bold text-slate-900">₹{pay.amount}</td>
                                                    <td className="px-4 py-3 text-center"><span className={`px-2 py-0.5 rounded text-[10px] font-bold ${pay.status === 'success' ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'}`}>{pay.status}</span></td>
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
                                        <div className="mx-auto w-12 h-12 rounded-full bg-cyan-50 flex items-center justify-center mb-2 text-cyan-600"><Activity className="w-5 h-5" /></div>
                                        <p className="text-xs text-slate-500 font-bold">Ride Frequency</p>
                                        <p className="text-sm font-bold text-slate-900 mt-1">{MOCK_ANALYTICS.rideFrequency}</p>
                                    </div>
                                    <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm text-center">
                                        <div className="mx-auto w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center mb-2 text-blue-600"><Star className="w-5 h-5" /></div>
                                        <p className="text-xs text-slate-500 font-bold">Avg Rating Given</p>
                                        <p className="text-sm font-bold text-slate-900 mt-1">{MOCK_ANALYTICS.avgRatingGiven}</p>
                                    </div>
                                    <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm text-center">
                                        <div className="mx-auto w-12 h-12 rounded-full bg-emerald-50 flex items-center justify-center mb-2 text-emerald-600"><Smartphone className="w-5 h-5" /></div>
                                        <p className="text-xs text-slate-500 font-bold">Preferred Payment</p>
                                        <p className="text-sm font-bold text-slate-900 mt-1">{MOCK_ANALYTICS.preferredPayment}</p>
                                    </div>
                                </div>

                                <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
                                    <h3 className="font-bold text-slate-900 mb-4">Top Destinations</h3>
                                    <div className="flex flex-wrap gap-2">
                                        {MOCK_ANALYTICS.topDestinations.map((dest, idx) => (
                                            <span key={idx} className="px-3 py-1.5 bg-slate-50 rounded-lg text-sm font-bold text-slate-700 border border-slate-100 flex items-center gap-2">
                                                <MapPin className="w-3.5 h-3.5 text-slate-400" /> {dest}
                                            </span>
                                        ))}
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
                                            { id: 'TCK-105', issue: 'Refund Request', status: 'open', date: '5h ago', priority: 'medium' },
                                            { id: 'TCK-098', issue: 'Driver Complaint', status: 'resolved', date: '3d ago', priority: 'high' }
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
                                        <h3 className="font-bold text-slate-900 dark:text-white">Account Flags & Logs</h3>
                                        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-4">
                                            <div className="flex items-center gap-3 p-3 bg-amber-50 dark:bg-amber-900/20 border border-amber-100 dark:border-amber-800/50 rounded-lg mb-4">
                                                <AlertTriangle className="w-5 h-5 text-amber-600" />
                                                <div>
                                                    <p className="text-sm font-bold text-amber-900 dark:text-amber-400">Suspicious Activity Flag</p>
                                                    <p className="text-xs text-amber-700 dark:text-amber-500">Multiple cancellations recorded on Oct 20.</p>
                                                </div>
                                            </div>
                                            <div className="space-y-4 relative before:absolute before:inset-y-0 before:left-2 before:w-0.5 before:bg-slate-100 dark:before:bg-slate-800">
                                                {[
                                                    { action: 'Refund Processed', date: 'Oct 21, 2023', user: 'Admin System' },
                                                    { action: 'Ticket Created', date: 'Oct 20, 2023', user: 'Priya Sharma' }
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

export default UserProfile;
