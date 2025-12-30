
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
            { id: 'TR-102', date: 'Yesterday', from: 'Office', to: 'Home', amount: '₹120', status: 'Completed' },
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
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-[450px] animate-in slide-in-from-top-12 fade-in duration-500 flex flex-col max-h-[90vh]">

                {/* Header (Close Button & optional Back button) */}
                <div className="flex items-center justify-between p-4 pb-0 shrink-0">
                    {showHistory ? (
                        <button onClick={() => setShowHistory(false)} className="px-3 py-1.5 bg-slate-50 hover:bg-slate-100 rounded-lg text-slate-600 text-xs font-medium transition-colors flex items-center gap-1">
                            <ChevronDown className="w-3 h-3 rotate-90" /> Back
                        </button>
                    ) : <div></div>}

                    <button onClick={onClose} className="p-2 bg-slate-50 hover:bg-slate-100 rounded-full text-slate-400 hover:text-slate-600 transition-colors">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Scrollable Content */}
                <div className="px-8 pb-4 pt-0 flex-1 overflow-y-auto">
                    {/* Profile Header */}
                    <div className="flex flex-col items-center text-center mb-8 mt-2">
                        <div className="relative mb-4">
                            <img
                                src={user.avatar}
                                alt={user.name}
                                className="w-24 h-24 rounded-full object-cover shadow-lg ring-4 ring-slate-50"
                            />
                            <div className={`absolute bottom-0 right-0 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide border shadow-sm ${user.status === 'active' ? 'bg-emerald-50 text-emerald-600 border-white' : 'bg-slate-50 text-slate-500 border-white'}`}>
                                {user.status}
                            </div>
                        </div>
                        <h2 className="text-2xl font-bold text-slate-900">{user.name}</h2>
                        <div className="flex items-center gap-1.5 text-slate-500 text-sm mt-1">
                            <MapPin className="w-3.5 h-3.5" />
                            {user.location}
                        </div>
                    </div>

                    {!showHistory ? (
                        <>
                            {/* Stats Grid */}
                            <div className="grid grid-cols-2 gap-3 mb-8">
                                <div className="p-4 bg-slate-50 rounded-xl border border-slate-100/60 text-center transition-colors">
                                    <p className="text-slate-500 text-[10px] font-bold uppercase tracking-wide">Total Spent</p>
                                    <p className="text-xl font-bold text-slate-900 mt-1">{user.spent}</p>
                                </div>
                                <div className="p-4 bg-slate-50 rounded-xl border border-slate-100/60 text-center transition-colors">
                                    <p className="text-slate-500 text-[10px] font-bold uppercase tracking-wide">Total Rides</p>
                                    <p className="text-xl font-bold text-slate-900 mt-1">{user.rides}</p>
                                </div>
                            </div>

                            {/* Info Section */}
                            <div className="space-y-4 pt-4 border-t border-slate-100">
                                <div className="flex items-center gap-4">
                                    <div className="p-2 bg-slate-50 text-slate-600 rounded-xl border border-slate-100">
                                        <Phone className="w-4 h-4" />
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Contact Number</p>
                                        <p className="text-sm font-semibold text-slate-900">{user.phone}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="p-2 bg-slate-50 text-slate-600 rounded-xl border border-slate-100">
                                        <Clock className="w-4 h-4" />
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Last Active</p>
                                        <p className="text-sm font-semibold text-slate-900">{user.lastActive}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="p-2 bg-slate-50 text-slate-600 rounded-xl border border-slate-100">
                                        <Calendar className="w-4 h-4" />
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Joined Date</p>
                                        <p className="text-sm font-semibold text-slate-900">{user.joined}</p>
                                    </div>
                                </div>
                            </div>
                        </>
                    ) : (
                        <div className="mt-2 space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
                            <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3">Ride History</h3>
                            <div className="space-y-3 pb-2">
                                {user.history && user.history.length > 0 ? (
                                    user.history.map((ride: any) => (
                                        <div key={ride.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100 hover:border-slate-200 transition-colors">
                                            <div>
                                                <div className="flex items-center gap-2 mb-1.5">
                                                    <span className="text-xs font-bold text-slate-800">{ride.date}</span>
                                                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${ride.status === 'Completed' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>{ride.status}</span>
                                                </div>
                                                <p className="text-xs text-slate-500 flex items-center gap-1.5 font-medium">
                                                    {ride.from} <ArrowUpRight className="w-3 h-3 text-slate-400" /> {ride.to}
                                                </p>
                                            </div>
                                            <p className="text-sm font-bold text-slate-900">{ride.amount}</p>
                                        </div>
                                    ))
                                ) : (
                                    <div className="text-center py-12 text-slate-400 bg-slate-50 rounded-xl border border-slate-100 border-dashed">
                                        <p className="text-xs">No ride history available</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>

                {/* Footer Actions - Pinned to bottom (Only visible when NOT viewing history) */}
                {!showHistory && (
                    <div className="p-6 border-t border-slate-100 bg-white shrink-0 z-10">
                        <div className="flex gap-3">
                            <button
                                onClick={() => setShowHistory(true)}
                                className="flex-1 py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-sm font-bold transition-all shadow-md hover:shadow-lg"
                            >
                                View History
                            </button>
                            <button
                                onClick={onMessage}
                                className="flex-1 py-3 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-xl text-sm font-bold transition-all hover:border-slate-300 flex items-center justify-center gap-2"
                            >
                                <MessageSquare className="w-4 h-4" />
                                Message
                            </button>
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
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col h-[600px] max-h-[90vh]">
                {/* Chat Header */}
                <div className="p-4 bg-white border-b border-slate-100 flex items-center justify-between shrink-0">
                    <div className="flex items-center gap-3">
                        <div className="relative">
                            <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full object-cover" />
                            <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-white rounded-full"></div>
                        </div>
                        <div>
                            <h3 className="font-bold text-slate-900">{user.name}</h3>
                            <p className="text-xs text-slate-500">Online</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <a href={`mailto:${user.email}`} className="p-2 hover:bg-slate-50 rounded-full text-slate-400 hover:text-blue-600 transition-colors" title="Send Email">
                            <Mail className="w-5 h-5" />
                        </a>
                        <button onClick={onClose} className="p-2 hover:bg-slate-50 rounded-full text-slate-400 hover:text-slate-600 transition-colors">
                            <X className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                {/* Chat Messages */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/50">
                    {messages.map((msg) => (
                        <div key={msg.id} className={`flex ${msg.sender === 'admin' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm ${msg.sender === 'admin'
                                ? 'bg-violet-600 text-white rounded-br-none'
                                : 'bg-white border border-slate-200 text-slate-700 rounded-bl-none shadow-sm'
                                }`}>
                                <p>{msg.text}</p>
                                <p className={`text-[10px] mt-1 text-right ${msg.sender === 'admin' ? 'text-violet-200' : 'text-slate-400'}`}>{msg.time}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Chat Input */}
                <div className="p-4 bg-white border-t border-slate-100 shrink-0">
                    <div className="flex items-center gap-2">
                        <input
                            type="text"
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                            placeholder="Type your message..."
                            className="flex-1 px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 text-sm"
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
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md m-4 overflow-hidden animate-in zoom-in-95 duration-200">
                <div className="flex items-center justify-between p-6 border-b border-slate-100">
                    <h3 className="text-lg font-bold text-slate-900">Add New Rider</h3>
                    <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full text-slate-500 transition-colors">
                        <X className="w-5 h-5" />
                    </button>
                </div>
                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    <div className="space-y-2">
                        <label className="text-xs font-semibold text-slate-500 uppercase">Full Name</label>
                        <input
                            required
                            type="text"
                            className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 text-sm"
                            placeholder="e.g. John Doe"
                            value={formData.name}
                            onChange={e => setFormData({ ...formData, name: e.target.value })}
                        />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-xs font-semibold text-slate-500 uppercase">Email Address</label>
                            <input
                                required
                                type="email"
                                className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 text-sm"
                                placeholder="john@example.com"
                                value={formData.email}
                                onChange={e => setFormData({ ...formData, email: e.target.value })}
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-semibold text-slate-500 uppercase">Phone Number</label>
                            <input
                                required
                                type="tel"
                                className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 text-sm"
                                placeholder="+91 98765 00000"
                                value={formData.phone}
                                onChange={e => setFormData({ ...formData, phone: e.target.value })}
                            />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-semibold text-slate-500 uppercase">Location</label>
                        <div className="relative">
                            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                            <input
                                required
                                type="text"
                                className="w-full pl-9 pr-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 text-sm"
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
                            className="flex-1 py-2.5 bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 rounded-xl text-sm font-medium transition-colors"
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
                        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Riders</h1>
                        <p className="text-slate-500 text-sm mt-1">Monitor user activity and manage rider accounts.</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <button
                            onClick={handleExport}
                            className="bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 px-4 py-2 rounded-lg text-sm font-medium shadow-sm transition-colors flex items-center gap-2"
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
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center gap-4 justify-between">
                    <div className="relative flex-1 max-w-md">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Search riders..."
                            className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 transition-all"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="relative group">
                            <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none text-slate-500">
                                <ChevronDown className="w-4 h-4" />
                            </div>
                            <select
                                className="pl-4 pr-10 py-2.5 rounded-lg border border-slate-300 text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 bg-white appearance-none cursor-pointer hover:border-slate-400 transition-colors"
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                            >
                                <option value="all">All Status</option>
                                <option value="active">Active</option>
                                <option value="inactive">Inactive</option>
                                <option value="suspended">Suspended</option>
                            </select>
                        </div>
                        <button className="p-2.5 rounded-lg border border-slate-300 text-slate-600 hover:bg-slate-50 transition-colors">
                            <Filter className="w-4 h-4" />
                        </button>
                    </div>
                </div>

                {/* Table */}
                <div className="bg-white/50 rounded-xl border border-slate-200/60 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="min-w-full border-separate border-spacing-0 md:border-spacing-y-3">
                            <thead className="bg-slate-50/50">
                                <tr>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">User Profile</th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Activity</th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Financials</th>
                                    <th className="px-6 py-4 text-right text-xs font-semibold text-slate-500 uppercase tracking-wider">Last Active</th>
                                    <th className="px-6 py-4 text-right text-xs font-semibold text-slate-500 uppercase tracking-wider">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="bg-transparent">
                                {filteredUsers.map((user) => (
                                    <tr
                                        key={user.id}
                                        className="group bg-white hover:bg-white hover:-translate-y-1 hover:shadow-md transition-all duration-200 cursor-pointer rounded-lg"
                                        onClick={() => setSelectedUser(user)}
                                    >
                                        <td className="px-6 py-4 whitespace-nowrap rounded-l-lg border-y border-l border-slate-100 group-hover:border-violet-100">
                                            <div className="flex items-center gap-4">
                                                <img
                                                    src={user.avatar}
                                                    alt={user.name}
                                                    className="w-10 h-10 rounded-full object-cover ring-2 ring-white shadow-sm"
                                                />
                                                <div>
                                                    <div className="text-sm font-bold text-slate-900 group-hover:text-violet-700 transition-colors">{user.name}</div>
                                                    <div className="text-xs text-slate-500">{user.email}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap border-y border-slate-100 group-hover:border-violet-100">
                                            {getStatusBadge(user.status)}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap border-y border-slate-100 group-hover:border-violet-100">
                                            <div className="flex items-center gap-2">
                                                <div className="p-1.5 bg-slate-100 rounded-lg text-slate-500 group-hover:bg-violet-50 group-hover:text-violet-600 transition-colors">
                                                    <CreditCard className="w-4 h-4" />
                                                </div>
                                                <div className="flex flex-col">
                                                    <span className="text-sm text-slate-900 font-medium">{user.rides} Rides</span>
                                                    <span className="text-[11px] text-slate-500">Total Bookings</span>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap border-y border-slate-100 group-hover:border-violet-100">
                                            <div className="text-sm font-bold text-slate-900">{user.spent}</div>
                                            <div className="text-xs text-slate-500">Total Spent</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right border-y border-slate-100 group-hover:border-violet-100">
                                            <div className="flex items-center justify-end gap-2 text-xs font-medium text-slate-500">
                                                <Clock className="w-3.5 h-3.5" />
                                                {user.lastActive}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right rounded-r-lg border-y border-r border-slate-100 group-hover:border-violet-100">
                                            <button
                                                onClick={(e) => { e.stopPropagation(); alert(`More settings for ${user.name}`) }}
                                                className="p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600 rounded-lg transition-all"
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
                    <div className="border-t border-slate-200/60 bg-white px-6 py-4 flex items-center justify-between rounded-b-xl">
                        <p className="text-xs text-slate-500">Showing <span className="font-bold text-slate-900">{filteredUsers.length}</span> results</p>
                        <div className="flex items-center gap-2">
                            <button className="px-3 py-1 text-xs font-medium text-slate-600 hover:bg-slate-50 rounded-md border border-slate-200 disabled:opacity-50">Previous</button>
                            <button className="px-3 py-1 text-xs font-medium text-slate-600 hover:bg-slate-50 rounded-md border border-slate-200">Next</button>
                        </div>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
