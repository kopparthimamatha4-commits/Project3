<<<<<<< HEAD

import React, { useState, useEffect } from 'react';
import { AdminLayout } from '@/components/admin/layout/AdminLayout';
import {
    Search,
    Filter,
    MoreVertical,
    User,
    Calendar,
    CreditCard,
    ChevronDown,
    Download,
    X,
    MapPin,
    Phone,
    Shield,
    Clock,
    UserPlus,
    ArrowUpRight,
    MessageSquare,
    Mail,
    Send
} from 'lucide-react';

// Mock Data (Enhanced)
const mockUsers = [
    {
        id: 'USR-001',
        name: 'Alice Johnson',
        email: 'alice.j@example.com',
        phone: '+91 98765 43210',
        status: 'active',
        rides: 42,
        spent: '₹12,450',
        lastActive: '2 hours ago',
        joined: 'Jan 2023',
        location: 'Bangalore, Indiranagar',
        avatar: 'https://ui-avatars.com/api/?name=Alice+Johnson&background=0D8ABC&color=fff',
        history: [
            { id: 'TR-102', date: 'Yesterday', from: 'Office', to: 'Home', amount: '₹120', status: 'Pending' },
            { id: 'TR-101', date: 'Dec 20, 2023', from: 'Airport', to: 'Hotel Grand', amount: '₹850', status: 'Completed' },
        ]
    },

    {
        id: 'USR-002',
        name: 'Bob Smith',
        email: 'bob.s@example.com',
        phone: '+91 98765 43211',
        status: 'active',
        rides: 15,
        spent: '₹4,500',
        lastActive: '1 day ago',
        joined: 'Feb 2023',
        location: 'Bangalore, Koramangala',
        avatar: 'https://ui-avatars.com/api/?name=Bob+Smith&background=ffcc00&color=fff',
        history: [
            { id: 'TR-205', date: 'Dec 21, 2023', from: 'Gym', to: 'Office', amount: '₹150', status: 'Completed' },
            { id: 'TR-201', date: 'Dec 10, 2023', from: 'Station', to: 'Home', amount: '₹300', status: 'Completed' },
        ]
    },
    {
        id: 'USR-003',
        name: 'Charlie Brown',
        email: 'charlie.b@example.com',
        phone: '+91 98765 43212',
        status: 'suspended',
        rides: 8,
        spent: '₹2,100',
        lastActive: '5 days ago',
        joined: 'Mar 2023',
        location: 'Bangalore, Whitefield',
        avatar: 'https://ui-avatars.com/api/?name=Charlie+Brown&background=ff0000&color=fff',
        history: []
    },
    {
        id: 'USR-004',
        name: 'Diana Prince',
        email: 'diana.p@example.com',
        phone: '+91 98765 43213',
        status: 'active',
        rides: 156,
        spent: '₹48,900',
        lastActive: 'Just now',
        joined: 'Dec 2022',
        location: 'Bangalore, Jayanagar',
        avatar: 'https://ui-avatars.com/api/?name=Diana+Prince&background=6366f1&color=fff',
        history: [
            { id: 'TR-356', date: 'Today', from: 'Home', to: 'Cafe', amount: '₹90', status: 'Completed' },
            { id: 'TR-355', date: 'Yesterday', from: 'Work', to: 'Home', amount: '₹210', status: 'Completed' },
            { id: 'TR-354', date: 'Dec 20, 2023', from: 'Market', to: 'Home', amount: '₹50', status: 'Completed' },
        ]
    },
    {
        id: 'USR-005',
        name: 'Evan Wright',
        email: 'evan.w@example.com',
        phone: '+91 98765 43214',
        status: 'inactive',
        rides: 3,
        spent: '₹450',
        lastActive: '1 week ago',
        joined: 'Apr 2023',
        location: 'Bangalore, HSR Layout',
        avatar: 'https://ui-avatars.com/api/?name=Evan+Wright&background=64748b&color=fff',
        history: [
            { id: 'TR-003', date: 'Apr 12, 2023', from: 'College', to: 'Hostel', amount: '₹100', status: 'Completed' },
        ]
    },
];

const RiderDetailModal = ({ user, onClose, onMessage }: any) => {
    const [showHistory, setShowHistory] = useState(false);

    useEffect(() => {
        if (user) {
            document.body.style.overflow = 'hidden';
            return () => {
                document.body.style.overflow = 'unset';
            };
        }
    }, [user]);

    if (!user) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-300 p-4">
            <div className={`bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full transition-all duration-300 ${showHistory ? 'max-w-md' : 'max-w-3xl'} max-h-[85vh] overflow-y-auto animate-in zoom-in-95 scrollbar-hide border border-slate-200 dark:border-slate-800`}>

                {/* Close Button Header - Absolute to save space */}
                <div className="absolute top-4 right-4 z-10">
                    <button onClick={onClose} className="p-2 bg-white/80 dark:bg-slate-900/80 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors backdrop-blur-sm border border-slate-100 dark:border-slate-700 shadow-sm">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {showHistory ? (
                    /* History View (Vertical) */
                    <div className="flex flex-col h-[600px] max-h-[80vh]">
                        <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between shrink-0 bg-slate-50 dark:bg-slate-800/50">
                            <button onClick={() => setShowHistory(false)} className="px-3 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg text-slate-600 dark:text-slate-300 text-xs font-medium transition-colors flex items-center gap-1 shadow-sm">
                                <ChevronDown className="w-3 h-3 rotate-90" /> Back to Profile
                            </button>
                            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Ride History</h3>
                            <div className="w-16"></div> {/* Spacer for center alignment */}
                        </div>
                        <div className="flex-1 overflow-y-auto p-4 space-y-3">
                            {user.history && user.history.length > 0 ? (
                                user.history.map((ride: any) => (
                                    <div key={ride.id} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-700 hover:border-slate-200 dark:hover:border-slate-600 transition-colors">
                                        <div>
                                            <div className="flex items-center gap-2 mb-1.5">
                                                <span className="text-xs font-bold text-slate-800 dark:text-slate-200">{ride.date}</span>
                                                <span className={`w-24 h-6 flex items-center justify-center rounded-full text-[10px] font-bold uppercase tracking-wide border ${ride.status === 'Completed' ? 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 border-emerald-100 dark:border-emerald-800' :
                                                    ride.status === 'Cancelled' ? 'bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-400 border-red-100 dark:border-red-800' :
                                                        'bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 border-amber-100 dark:border-amber-800'
                                                    }`}>
                                                    {ride.status}
                                                </span>
                                            </div>
                                            <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5 font-medium">
                                                {ride.from} <ArrowUpRight className="w-3 h-3 text-slate-400 dark:text-slate-500" /> {ride.to}
                                            </p>
                                        </div>
                                        <p className="text-sm font-bold text-slate-900 dark:text-white">{ride.amount}</p>
                                    </div>
                                ))
                            ) : (
                                <div className="text-center py-12 text-slate-400 dark:text-slate-500 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-700 border-dashed">
                                    <p className="text-xs">No ride history available</p>
                                </div>
                            )}
                        </div>
                    </div>
                ) : (
                    /* Main Profile View (Horizontal Card) */
                    <div className="flex flex-col md:flex-row">
                        {/* Left Sidebar: Profile Info */}
                        <div className="md:w-2/5 bg-slate-50 dark:bg-slate-800/50 p-8 flex flex-col items-center justify-center text-center border-r border-slate-100 dark:border-slate-800 relative overflow-hidden">
                            {/* Decorative Background Circle */}
                            <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-blue-50 dark:from-blue-900/20 to-transparent opacity-50"></div>

                            <div className="relative mb-4 z-10">
                                <img
                                    src={user.avatar}
                                    alt={user.name}
                                    className="w-32 h-32 rounded-full object-cover shadow-xl ring-4 ring-white dark:ring-slate-700"
                                />
                                <div className={`absolute bottom-1 right-1 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide border shadow-sm ${user.status === 'active' ? 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 border-white dark:border-slate-800' : 'bg-slate-50 dark:bg-slate-700 text-slate-500 dark:text-slate-400 border-white dark:border-slate-800'}`}>
                                    {user.status}
                                </div>
                            </div>

                            <h2 className="text-2xl font-bold text-slate-900 dark:text-white relative z-10">{user.name}</h2>
                            <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400 text-xs mt-2 relative z-10 font-medium">
                                <MapPin className="w-3.5 h-3.5" />
                                {user.location}
                            </div>

                            <div className="mt-8 w-full space-y-3 z-10">
                                <button
                                    onClick={() => setShowHistory(true)}
                                    className="w-full py-2.5 bg-slate-900 dark:bg-violet-600 hover:bg-slate-800 dark:hover:bg-violet-500 text-white rounded-xl text-sm font-bold transition-all shadow-md hover:shadow-xl hover:-translate-y-0.5"
                                >
                                    View History
                                </button>
                                <button
                                    onClick={onMessage}
                                    className="w-full py-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-white dark:hover:bg-slate-750 hover:border-blue-300 dark:hover:border-blue-500 text-slate-700 dark:text-slate-200 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2 shadow-sm"
                                >
                                    <MessageSquare className="w-4 h-4" />
                                    Message
                                </button>
                            </div>
                        </div>

                        {/* Right Content: Stats & Details */}
                        <div className="md:w-3/5 p-8 flex flex-col justify-center">
                            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-6 pb-2 border-b border-slate-100 dark:border-slate-800">Rider Overview</h3>

                            {/* Stats */}
                            <div className="grid grid-cols-2 gap-4 mb-8">
                                <div className="p-4 bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow group">
                                    <div className="p-2 bg-blue-50 dark:bg-blue-900/30 w-fit rounded-lg text-blue-600 dark:text-blue-400 mb-3 group-hover:scale-110 transition-transform">
                                        <CreditCard className="w-5 h-5" />
                                    </div>
                                    <p className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">{user.spent}</p>
                                    <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase mt-1">Total Spent</p>
                                </div>
                                <div className="p-4 bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow group">
                                    <div className="p-2 bg-violet-50 dark:bg-violet-900/30 w-fit rounded-lg text-violet-600 dark:text-violet-400 mb-3 group-hover:scale-110 transition-transform">
                                        <User className="w-5 h-5" />
                                    </div>
                                    <p className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">{user.rides}</p>
                                    <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase mt-1">Total Rides</p>
                                </div>
                            </div>

                            {/* Details List */}
                            <div className="space-y-4">
                                <div className="flex items-center gap-4 group">
                                    <div className="w-10 h-10 bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-full flex items-center justify-center border border-slate-100 dark:border-slate-700 group-hover:bg-slate-100 dark:group-hover:bg-slate-750 transition-colors">
                                        <Phone className="w-4 h-4" />
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wide">Contact</p>
                                        <p className="text-sm font-semibold text-slate-900 dark:text-white">{user.phone}</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4 group">
                                    <div className="w-10 h-10 bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-full flex items-center justify-center border border-slate-100 dark:border-slate-700 group-hover:bg-slate-100 dark:group-hover:bg-slate-750 transition-colors">
                                        <Clock className="w-4 h-4" />
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wide">Last Active</p>
                                        <p className="text-sm font-semibold text-slate-900 dark:text-white">{user.lastActive}</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4 group">
                                    <div className="w-10 h-10 bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-full flex items-center justify-center border border-slate-100 dark:border-slate-700 group-hover:bg-slate-100 dark:group-hover:bg-slate-750 transition-colors">
                                        <Calendar className="w-4 h-4" />
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wide">Joined</p>
                                        <p className="text-sm font-semibold text-slate-900 dark:text-white">{user.joined}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

const ChatModal = ({ user, onClose }: any) => {
    const [message, setMessage] = useState('');
    const [messages, setMessages] = useState([
        { id: 1, text: 'Hi, I need help with my last ride.', sender: 'user', time: '10:30 AM' },
        { id: 2, text: 'Hello! Sure, please tell me what went wrong.', sender: 'admin', time: '10:32 AM' },
    ]);

    useEffect(() => {
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = 'unset';
        }
    }, []);

    const handleSend = () => {
        if (!message.trim()) return;
        setMessages([...messages, { id: Date.now(), text: message, sender: 'admin', time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }]);
        setMessage('');
    };

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/50 backdrop-blur-sm animate-fade-in p-4">
            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col h-[600px] max-h-[90vh] border border-slate-200 dark:border-slate-800">
                {/* Chat Header */}
                <div className="p-4 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between shrink-0">
                    <div className="flex items-center gap-3">
                        <div className="relative">
                            <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full object-cover ring-2 ring-white dark:ring-slate-800" />
                            <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-white dark:border-slate-900 rounded-full"></div>
                        </div>
                        <div>
                            <h3 className="font-bold text-slate-900 dark:text-white">{user.name}</h3>
                            <p className="text-xs text-slate-500 dark:text-slate-400">Online</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <a href={`mailto:${user.email}`} className="p-2 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-full text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors" title="Send Email">
                            <Mail className="w-5 h-5" />
                        </a>
                        <button onClick={onClose} className="p-2 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors">
                            <X className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                {/* Chat Messages */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/50 dark:bg-slate-950/50">
                    {messages.map((msg) => (
                        <div key={msg.id} className={`flex ${msg.sender === 'admin' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm ${msg.sender === 'admin'
                                ? 'bg-violet-600 text-white rounded-br-none'
                                : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 rounded-bl-none shadow-sm'
                                }`}>
                                <p>{msg.text}</p>
                                <p className={`text-[10px] mt-1 text-right ${msg.sender === 'admin' ? 'text-violet-200' : 'text-slate-400 dark:text-slate-500'}`}>{msg.time}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Chat Input */}
                <div className="p-4 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 shrink-0">
                    <div className="flex items-center gap-2">
                        <input
                            type="text"
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                            placeholder="Type your message..."
                            className="flex-1 px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500/20 dark:focus:ring-violet-500/10 focus:border-violet-500 dark:focus:border-violet-500 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500"
                        />
                        <button
                            onClick={handleSend}
                            disabled={!message.trim()}
                            className="p-2.5 bg-violet-600 hover:bg-violet-700 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-xl transition-colors shadow-sm"
                        >
                            <Send className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

const AddUserModal = ({ onClose, onAdd }: { onClose: () => void, onAdd: (user: any) => void }) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        location: '',
        status: 'active'
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onAdd({
            id: `USR-${Math.floor(Math.random() * 10000)}`,
            ...formData,
            rides: 0,
            spent: '₹0',
            lastActive: 'Just now',
            joined: new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
            avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(formData.name)}&background=random&color=fff`,
            history: []
        });
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm animate-fade-in">
            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-md m-4 overflow-hidden animate-in zoom-in-95 duration-200 border border-slate-200 dark:border-slate-800">
                <div className="flex items-center justify-between p-6 border-b border-slate-100 dark:border-slate-800">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">Add New Rider</h3>
                    <button onClick={onClose} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full text-slate-500 dark:text-slate-400 transition-colors">
                        <X className="w-5 h-5" />
                    </button>
                </div>
                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    <div className="space-y-2">
                        <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase">Full Name</label>
                        <input
                            required
                            type="text"
                            className="w-full px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 text-sm placeholder-slate-400 dark:placeholder-slate-500"
                            placeholder="e.g. John Doe"
                            value={formData.name}
                            onChange={e => setFormData({ ...formData, name: e.target.value })}
                        />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase">Email Address</label>
                            <input
                                required
                                type="email"
                                className="w-full px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 text-sm placeholder-slate-400 dark:placeholder-slate-500"
                                placeholder="john@example.com"
                                value={formData.email}
                                onChange={e => setFormData({ ...formData, email: e.target.value })}
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase">Phone Number</label>
                            <input
                                required
                                type="tel"
                                className="w-full px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 text-sm placeholder-slate-400 dark:placeholder-slate-500"
                                placeholder="+91 98765 00000"
                                value={formData.phone}
                                onChange={e => setFormData({ ...formData, phone: e.target.value })}
                            />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase">Location</label>
                        <div className="relative">
                            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 dark:text-slate-500" />
                            <input
                                required
                                type="text"
                                className="w-full pl-9 pr-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 text-sm placeholder-slate-400 dark:placeholder-slate-500"
                                placeholder="e.g. Bangalore, Indiranagar"
                                value={formData.location}
                                onChange={e => setFormData({ ...formData, location: e.target.value })}
                            />
                        </div>
                    </div>
                    <div className="pt-4 flex gap-3">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 py-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 rounded-xl text-sm font-medium transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="flex-1 py-2.5 bg-violet-600 hover:bg-violet-700 text-white rounded-xl text-sm font-medium shadow-sm transition-colors"
                        >
                            Create User
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default function AdminUsersPage() {
    const [users, setUsers] = useState(mockUsers);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [selectedUser, setSelectedUser] = useState<any>(null);
    const [chatUser, setChatUser] = useState<any>(null);
    const [isAddUserModalOpen, setIsAddUserModalOpen] = useState(false);

    const filteredUsers = users.filter(user => {
        const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            user.email.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = statusFilter === 'all' || user.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    const handleExport = () => {
        const headers = ['ID', 'Name', 'Email', 'Phone', 'Status', 'Rides', 'Spent', 'Joined'];
        const csvContent = [
            headers.join(','),
            ...filteredUsers.map(user => [
                user.id,
                `"${user.name}"`,
                user.email,
                user.phone,
                user.status,
                user.rides,
                `"${user.spent}"`,
                user.joined
            ].join(','))
        ].join('\n');

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        if (link.download !== undefined) {
            const url = URL.createObjectURL(blob);
            link.setAttribute('href', url);
            link.setAttribute('download', `riders_export_${new Date().toISOString().split('T')[0]}.csv`);
            link.style.visibility = 'hidden';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }
    };

    const handleAddUser = (newUser: any) => {
        setUsers([newUser, ...users]);
    };

    const getStatusBadge = (status: string) => {
        const styles: any = {
            active: 'bg-emerald-100/60 text-emerald-700 ring-1 ring-emerald-600/20',
            inactive: 'bg-slate-100 text-slate-700 ring-1 ring-slate-600/20',
            suspended: 'bg-red-100/60 text-red-700 ring-1 ring-red-600/20',
        };
        const dotStyles: any = {
            active: 'bg-emerald-500',
            inactive: 'bg-slate-500',
            suspended: 'bg-red-500',
        };

        return (
            <span className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold capitalize ${styles[status]}`}>
                <span className={`w-1.5 h-1.5 rounded-full ${dotStyles[status]}`} />
                {status}
            </span>
        );
    };

    return (
        <AdminLayout>
            {selectedUser && <RiderDetailModal user={selectedUser} onClose={() => setSelectedUser(null)} onMessage={() => setChatUser(selectedUser)} />}
            {chatUser && <ChatModal user={chatUser} onClose={() => setChatUser(null)} />}
            {isAddUserModalOpen && <AddUserModal onClose={() => setIsAddUserModalOpen(false)} onAdd={handleAddUser} />}

            <div className="space-y-6">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Riders</h1>
                        <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Monitor user activity and manage rider accounts.</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <button
                            onClick={handleExport}
                            className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-750 px-4 py-2 rounded-lg text-sm font-medium shadow-sm transition-colors flex items-center gap-2"
                        >
                            <Download className="w-4 h-4" />
                            Export
                        </button>
                        <button
                            onClick={() => setIsAddUserModalOpen(true)}
                            className="bg-violet-600 hover:bg-violet-700 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-sm shadow-violet-600/20 transition-all flex items-center gap-2"
                        >
                            <UserPlus className="w-4 h-4" />
                            Add User
                        </button>
                    </div>
                </div>

                {/* Filters */}
                <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col md:flex-row md:items-center gap-4 justify-between">
                    <div className="relative flex-1 max-w-md">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 dark:text-slate-500" />
                        <input
                            type="text"
                            placeholder="Search riders..."
                            className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-violet-500/20 dark:focus:ring-violet-500/10 focus:border-violet-500 dark:focus:border-violet-500 transition-all placeholder-slate-400 dark:placeholder-slate-500"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="relative group">
                            <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none text-slate-500 dark:text-slate-400">
                                <ChevronDown className="w-4 h-4" />
                            </div>
                            <select
                                className="pl-4 pr-10 py-2.5 rounded-lg border border-slate-300 dark:border-slate-600 text-sm font-medium text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500/20 dark:focus:ring-violet-500/10 focus:border-violet-500 dark:focus:border-violet-500 bg-white dark:bg-slate-900 appearance-none cursor-pointer hover:border-slate-400 dark:hover:border-slate-500 transition-colors"
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                            >
                                <option value="all">All Status</option>
                                <option value="active">Active</option>
                                <option value="inactive">Inactive</option>
                                <option value="suspended">Suspended</option>
                            </select>
                        </div>
                        <button className="p-2.5 rounded-lg border border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-750 bg-white dark:bg-slate-900 transition-colors">
                            <Filter className="w-4 h-4" />
                        </button>
                    </div>
                </div>

                {/* Table */}
                <div className="bg-white/50 dark:bg-slate-900/50 rounded-xl border border-slate-200/60 dark:border-slate-800/60 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="min-w-full border-separate border-spacing-0 md:border-spacing-y-3">
                            <thead className="bg-slate-50/50 dark:bg-slate-800/50">
                                <tr>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">User Profile</th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Status</th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Activity</th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Financials</th>
                                    <th className="px-6 py-4 text-right text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Last Active</th>
                                    <th className="px-6 py-4 text-right text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="bg-transparent">
                                {filteredUsers.map((user) => (
                                    <tr
                                        key={user.id}
                                        className="group bg-white dark:bg-slate-900 hover:bg-white dark:hover:bg-slate-900 hover:-translate-y-1 hover:shadow-md transition-all duration-200 cursor-pointer rounded-lg relative"
                                        onClick={() => setSelectedUser(user)}
                                    >
                                        <td className="px-6 py-4 whitespace-nowrap rounded-l-lg border-y border-l border-slate-100 dark:border-slate-800 group-hover:border-violet-100 dark:group-hover:border-violet-900/30">
                                            <div className="flex items-center gap-4">
                                                <img
                                                    src={user.avatar}
                                                    alt={user.name}
                                                    className="w-10 h-10 rounded-full object-cover ring-2 ring-white dark:ring-slate-700 shadow-sm"
                                                />
                                                <div>
                                                    <div className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-violet-700 dark:group-hover:text-violet-400 transition-colors">{user.name}</div>
                                                    <div className="text-xs text-slate-500 dark:text-slate-400">{user.email}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap border-y border-slate-100 dark:border-slate-800 group-hover:border-violet-100 dark:group-hover:border-violet-900/30">
                                            {getStatusBadge(user.status)}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap border-y border-slate-100 dark:border-slate-800 group-hover:border-violet-100 dark:group-hover:border-violet-900/30">
                                            <div className="flex items-center gap-2">
                                                <div className="p-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg text-slate-500 dark:text-slate-400 group-hover:bg-violet-50 dark:group-hover:bg-violet-900/20 group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors">
                                                    <CreditCard className="w-4 h-4" />
                                                </div>
                                                <div className="flex flex-col">
                                                    <span className="text-sm text-slate-900 dark:text-white font-medium">{user.rides} Rides</span>
                                                    <span className="text-[11px] text-slate-500 dark:text-slate-400">Total Bookings</span>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap border-y border-slate-100 dark:border-slate-800 group-hover:border-violet-100 dark:group-hover:border-violet-900/30">
                                            <div className="text-sm font-bold text-slate-900 dark:text-white">{user.spent}</div>
                                            <div className="text-xs text-slate-500 dark:text-slate-400">Total Spent</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right border-y border-slate-100 dark:border-slate-800 group-hover:border-violet-100 dark:group-hover:border-violet-900/30">
                                            <div className="flex items-center justify-end gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                                                <Clock className="w-3.5 h-3.5" />
                                                {user.lastActive}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right rounded-r-lg border-y border-r border-slate-100 dark:border-slate-800 group-hover:border-violet-100 dark:group-hover:border-violet-900/30 relative">
                                            <button
                                                onClick={(e) => { e.stopPropagation(); alert(`More settings for ${user.name}`) }}
                                                className="p-2 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg transition-all"
                                            >
                                                <MoreVertical className="w-4 h-4" />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    {/* Pagination Placeholder */}
                    <div className="border-t border-slate-200/60 dark:border-slate-700/60 bg-white dark:bg-slate-800 px-6 py-4 flex items-center justify-between rounded-b-xl">
                        <p className="text-xs text-slate-500 dark:text-slate-400">Showing <span className="font-bold text-slate-900 dark:text-white">{filteredUsers.length}</span> results</p>
                        <div className="flex items-center gap-2">
                            <button className="px-3 py-1 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 rounded-md border border-slate-200 dark:border-slate-700 disabled:opacity-50">Previous</button>
                            <button className="px-3 py-1 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 rounded-md border border-slate-200 dark:border-slate-700">Next</button>
                        </div>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
=======
import React from 'react';

export default function AdminUsers() {
    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold">Manage Users</h1>
        </div>
    );
>>>>>>> origin/feature/all-ui-updates
}
