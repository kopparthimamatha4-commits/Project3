
import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useRouter } from 'next/router';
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
    ArrowRight,
    MessageSquare,
    Mail,
    Send,
    Wallet,
    PieChart
} from 'lucide-react';
import { adminService } from '../../services/admin.service';

const ITEMS_PER_PAGE = 10;

const RiderDetailModal = ({ user: initialUser, onClose, onMessage }: any) => {
    const [activeTab, setActiveTab] = useState('overview');
    const [user, setUser] = useState(initialUser);
    const [loading, setLoading] = useState(false);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        if (initialUser) {
            document.body.style.overflow = 'hidden';
            const fetchFullDetails = async () => {
                setLoading(true);
                try {
                    const res = await adminService.getRider(initialUser._id);
                    if (res.success) {
                        setUser(res.data);
                    }
                } catch (err) {
                    console.error("Failed to fetch rider details", err);
                } finally {
                    setLoading(false);
                }
            };
            fetchFullDetails();
            return () => {
                document.body.style.overflow = 'unset';
            };
        }
    }, [initialUser]);

    if (!user || !mounted) return null;

    const rideHistory = user.history || [];

    // Mock Activity Data (since backend might not provide it yet)
    const activities = [
        { id: 1, type: 'login', text: 'Logged in from new device', date: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString() },
        { id: 2, type: 'update', text: 'Updated profile picture', date: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString() },
        { id: 3, type: 'ride', text: 'Completed a ride to Downtown', date: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString() },
    ];

    return createPortal(
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/80 p-4">
            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col border border-slate-200 dark:border-slate-800">

                {/* Modal Header */}
                <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-start justify-between bg-white dark:bg-slate-900 z-10">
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
                            <div className="flex items-center gap-3 text-sm text-slate-500 dark:text-slate-400 mt-1">
                                <span className="flex items-center gap-1"><Mail className="w-3.5 h-3.5" /> {user.email}</span>
                                <span className="w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-600"></span>
                                <span className="flex items-center gap-1"><Phone className="w-3.5 h-3.5" /> {user.phone}</span>
                            </div>
                            <div className="flex items-center gap-2 mt-2">
                                <span className={`px-2 py-0.5 text-xs font-bold rounded-full border ${user.status === 'active' ? 'bg-emerald-50 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-400 border-emerald-100 dark:border-emerald-800' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700'}`}>
                                    {user.status || 'Active'}
                                </span>
                                {user.isVerified && (
                                    <span className="px-2 py-0.5 text-xs font-bold rounded-full uppercase tracking-wide bg-blue-50 dark:bg-blue-900/50 text-blue-700 dark:text-blue-400 border border-blue-100 dark:border-blue-800 flex items-center gap-1">
                                        <Shield className="w-3 h-3" /> Verified
                                    </span>
                                )}
                            </div>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <button onClick={onMessage} className="p-2.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl text-slate-600 dark:text-slate-300 transition-colors border border-transparent hover:border-slate-200 dark:hover:border-slate-700">
                            <MessageSquare className="w-5 h-5" />
                        </button>
                        <button onClick={onClose} className="p-2.5 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl text-slate-400 hover:text-red-500 transition-colors border border-transparent hover:border-red-100 dark:hover:border-red-900/30">
                            <X className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                {/* Tabs */}
                <div className="px-6 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 flex items-center gap-6">
                    {['overview', 'rides', 'activity'].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`py-3 text-sm font-bold capitalize border-b-2 transition-all ${activeTab === tab
                                ? 'border-cyan-600 text-cyan-600 dark:text-cyan-400'
                                : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {/* Content Area */}
                <div className="flex-1 overflow-y-auto p-6 bg-slate-50 dark:bg-slate-950/50">
                    {activeTab === 'overview' && (
                        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                            {/* Stats Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm flex items-center gap-4">
                                    <div className="p-3 bg-cyan-50 dark:bg-cyan-900/30 rounded-lg text-cyan-600 dark:text-cyan-400">
                                        <CreditCard className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-slate-500 dark:text-slate-400 font-bold">Total Spent</p>
                                        <p className="text-xl font-bold text-slate-900 dark:text-white">₹{user.spent?.toLocaleString() || 0}</p>
                                    </div>
                                </div>
                                <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm flex items-center gap-4">
                                    <div className="p-3 bg-blue-50 dark:bg-blue-900/30 rounded-lg text-blue-600 dark:text-blue-400">
                                        <User className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-slate-500 dark:text-slate-400 font-bold">Total Rides</p>
                                        <p className="text-xl font-bold text-slate-900 dark:text-white">{user.rides || 0}</p>
                                    </div>
                                </div>
                                <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm flex items-center gap-4">
                                    <div className="p-3 bg-emerald-50 dark:bg-emerald-900/30 rounded-lg text-emerald-600 dark:text-emerald-400">
                                        <Clock className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-slate-500 dark:text-slate-400 font-bold">Last Active</p>
                                        <p className="text-sm font-bold text-slate-900 dark:text-white">{new Date(user.lastActive || Date.now()).toLocaleDateString()}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* Personal Details */}
                                <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm p-6">
                                    <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-4 border-b border-slate-100 dark:border-slate-800 pb-2">Personal Information</h3>
                                    <div className="space-y-4">
                                        <div className="flex justify-between items-center text-sm">
                                            <span className="text-slate-500 dark:text-slate-400">Full Name</span>
                                            <span className="font-medium text-slate-900 dark:text-white">{user.name}</span>
                                        </div>
                                        <div className="flex justify-between items-center text-sm">
                                            <span className="text-slate-500 dark:text-slate-400">Email Address</span>
                                            <span className="font-medium text-slate-900 dark:text-white">{user.email}</span>
                                        </div>
                                        <div className="flex justify-between items-center text-sm">
                                            <span className="text-slate-500 dark:text-slate-400">Phone Number</span>
                                            <span className="font-medium text-slate-900 dark:text-white">{user.phone}</span>
                                        </div>
                                        <div className="flex justify-between items-center text-sm">
                                            <span className="text-slate-500 dark:text-slate-400">Location</span>
                                            <span className="font-medium text-slate-900 dark:text-white flex items-center gap-1">
                                                <MapPin className="w-3.5 h-3.5 text-slate-400" /> {user.location || 'Not provided'}
                                            </span>
                                        </div>
                                        <div className="flex justify-between items-center text-sm">
                                            <span className="text-slate-500 dark:text-slate-400">Joined On</span>
                                            <span className="font-medium text-slate-900 dark:text-white">{new Date(user.createdAt || Date.now()).toLocaleDateString()}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Account Status & Wallet */}
                                <div className="space-y-6">
                                    <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm p-6">
                                        <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-4 border-b border-slate-100 dark:border-slate-800 pb-2">Verification & Security</h3>
                                        <div className="flex items-center justify-between mb-4">
                                            <span className="text-sm text-slate-500 dark:text-slate-400">Identity Verification</span>
                                            <span className={`text-xs font-bold px-2 py-1 rounded-md uppercase ${user.isVerified ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>
                                                {user.isVerified ? 'Verified' : 'Pending'}
                                            </span>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <span className="text-sm text-slate-500 dark:text-slate-400">Account Status</span>
                                            <span className="flex items-center gap-1.5 text-sm font-medium text-slate-900 dark:text-white capitalize">
                                                <span className={`w-2 h-2 rounded-full ${user.status === 'active' ? 'bg-emerald-500' : 'bg-red-500'}`}></span>
                                                {user.status}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="bg-gradient-to-br from-slate-900 to-slate-800 dark:from-black dark:to-slate-900 rounded-xl border border-slate-800 shadow-lg p-6 text-white relative overflow-hidden">
                                        {/* Decorative circle */}
                                        <div className="absolute top-0 right-0 -mr-8 -mt-8 w-24 h-24 bg-white/10 rounded-full blur-2xl"></div>
                                        <h3 className="text-xs font-bold text-slate-400 mb-1">Wallet Balance</h3>
                                        <div className="text-3xl font-bold mb-4">₹{user.walletBalance || 0}</div>
                                        <div className="flex items-center justify-between text-xs text-slate-400">
                                            <span>Credits: 0</span>
                                            <span>Coupons: 0</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'rides' && (
                        <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
                            {rideHistory.length > 0 ? (
                                rideHistory.map((ride: any) => (
                                    <div key={ride._id} className="flex items-center justify-between p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-cyan-200 dark:hover:border-cyan-800 transition-colors">
                                        <div>
                                            <div className="flex items-center gap-2 mb-1.5">
                                                <span className="text-xs font-bold text-slate-500 dark:text-slate-400">{new Date(ride.createdAt).toLocaleString()}</span>
                                                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide border ${ride.status === 'completed' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
                                                    ride.status === 'cancelled' ? 'bg-red-50 text-red-700 border-red-100' :
                                                        'bg-amber-50 text-amber-700 border-amber-100'
                                                    }`}>
                                                    {ride.status}
                                                </span>
                                            </div>
                                            <div className="flex items-center gap-2 text-sm font-medium text-slate-900 dark:text-white">
                                                <span>{ride.pickup?.address || 'Pickup Point'}</span>
                                                <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                                                <span>{ride.dropoff?.address || 'Dropoff Point'}</span>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-lg font-bold text-slate-900 dark:text-white">₹{ride.fare}</p>
                                            <button className="text-xs font-medium text-cyan-600 hover:text-cyan-700 dark:text-cyan-400 flex items-center gap-1 justify-end mt-1">
                                                View Receipt <ArrowUpRight className="w-3 h-3" />
                                            </button>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="text-center py-12 bg-white dark:bg-slate-900 rounded-xl border border-dashed border-slate-200 dark:border-slate-800">
                                    <div className="p-3 bg-slate-50 dark:bg-slate-800 w-fit rounded-full mx-auto mb-3">
                                        <Calendar className="w-6 h-6 text-slate-400" />
                                    </div>
                                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">No Rides Yet</h3>
                                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">This user hasn't taken any trips.</p>
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === 'activity' && (
                        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                            <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6">
                                <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-6">Recent Activity Timeline</h3>
                                <div className="space-y-6 relative before:absolute before:inset-y-0 before:left-2 before:w-0.5 before:bg-slate-100 dark:before:bg-slate-800 ml-2">
                                    {activities.map((activity, idx) => (
                                        <div key={activity.id} className="relative pl-8">
                                            <div className="absolute left-0 top-1 w-4 h-4 rounded-full bg-slate-100 dark:bg-slate-800 border-2 border-white dark:border-slate-900 ring-2 ring-cyan-50 dark:ring-cyan-900/20"></div>
                                            <div>
                                                <p className="text-sm font-medium text-slate-900 dark:text-white">{activity.text}</p>
                                                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{new Date(activity.date).toLocaleString()}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>,
        document.body
    );
};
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
        { id: 1, text: 'Hi, I need help with my last ride.', sender: 'user', time: '10:30 AM' },
        { id: 2, text: 'Hello! Sure, please tell me what went wrong.', sender: 'admin', time: '10:32 AM' },
    ]);

    const handleSend = () => {
        if (!message.trim()) return;
        setMessages([...messages, { id: Date.now(), text: message, sender: 'admin', time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }]);
        setMessage('');
    };

    if (!mounted) return null;

    return createPortal(
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/80 animate-fade-in p-4">
            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col h-[600px] max-h-[90vh] border border-slate-200 dark:border-slate-800">
                <div className="p-4 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between shrink-0">
                    <div className="flex items-center gap-3">
                        <div className="relative">
                            <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=random&color=fff`} alt={user.name} className="w-10 h-10 rounded-full object-cover ring-2 ring-white dark:ring-slate-800" />
                            <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-white dark:border-slate-900 rounded-full"></div>
                        </div>
                        <div>
                            <h3 className="font-bold text-slate-900 dark:text-white">{user.name}</h3>
                            <p className="text-xs text-slate-500 dark:text-slate-400">Online</p>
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
                            placeholder="Type your message..."
                            className="flex-1 px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500/20 dark:focus:ring-cyan-500/10 focus:border-cyan-500 dark:focus:border-cyan-500 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500"
                        />
                        <button onClick={handleSend} disabled={!message.trim()} className="p-2.5 bg-cyan-600 hover:bg-cyan-700 disabled:opacity-50 text-white rounded-xl"><Send className="w-5 h-5" /></button>
                    </div>
                </div>
            </div>
        </div>,
        document.body
    );
};

const AddUserModal = ({ onClose, onAdd }: { onClose: () => void, onAdd: (user: any) => void }) => {
    const [mounted, setMounted] = useState(false);
    useEffect(() => {
        setMounted(true);
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = 'unset';
        }
    }, []);

    if (!mounted) return null;

    // Placeholder since we don't have a backend endpoint for creating users from admin yet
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
            _id: `USR-${Math.floor(Math.random() * 10000)}`,
            ...formData,
            rides: 0,
            spent: 0,
            lastActive: new Date().toISOString(),
            createdAt: new Date().toISOString()
        });
        onClose();
    };

    return createPortal(
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/80 p-4 animate-fade-in">
            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-md m-4 overflow-hidden animate-in zoom-in-95 duration-200 border border-slate-200 dark:border-slate-800">
                <div className="flex items-center justify-between p-6 border-b border-slate-100 dark:border-slate-800">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">Add New Rider</h3>
                    <button onClick={onClose} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full text-slate-500 dark:text-slate-400 transition-colors">
                        <X className="w-5 h-5" />
                    </button>
                </div>
                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    {/* Form Fields - Simplified for Demo */}
                    <div className="space-y-2">
                        <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase">Full Name</label>
                        <input required type="text" className="w-full px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />
                    </div>
                    {/* ... Other fields */}
                    <div className="pt-4 flex gap-3">
                        <button type="button" onClick={onClose} className="flex-1 py-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 rounded-xl">Cancel</button>
                        <button type="submit" className="flex-1 py-2.5 bg-cyan-600 text-white rounded-xl">Create User</button>
                    </div>
                </form>
            </div>
        </div>,
        document.body
    );
};

export default function AdminUsersPage() {
    const router = useRouter();
    const [users, setUsers] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [totalUsers, setTotalUsers] = useState(0);

    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [selectedUser, setSelectedUser] = useState<any>(null);
    const [chatUser, setChatUser] = useState<any>(null);
    const [isAddUserModalOpen, setIsAddUserModalOpen] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);

    useEffect(() => {
        const fetchRiders = async () => {
            setLoading(true);
            try {
                const response = await adminService.getRiders({
                    search: searchTerm,
                    page: currentPage,
                    limit: ITEMS_PER_PAGE
                });
                if (response.success) {
                    setUsers(response.data);
                    setTotalUsers(response.total);
                }
            } catch (error) {
                console.error("Failed to fetch riders", error);
            } finally {
                setLoading(false);
            }
        };
        const debounce = setTimeout(fetchRiders, 300);
        return () => clearTimeout(debounce);
    }, [searchTerm, currentPage]);

    // Client-side status filtering for now as API might not support it yet
    const filteredUsers = statusFilter === 'all'
        ? users
        : users.filter(user => user.status === statusFilter);

    const handleExport = () => {
        const headers = ['ID', 'Name', 'Email', 'Phone', 'Status', 'Rides', 'Spent', 'Joined'];
        const csvContent = [
            headers.join(','),
            ...filteredUsers.map(user => [
                user._id,
                `"${user.name}"`,
                user.email,
                user.phone,
                user.status,
                user.rides,
                `"${user.spent}"`,
                new Date(user.createdAt).toLocaleDateString()
            ].join(','))
        ].join('\n');
        // ... Export logic
    };

    const handleAddUser = (newUser: any) => {
        // Optimistic update
        setUsers([newUser, ...users]);
    };

    const getStatusBadge = (status: string) => {
        const displayStatus = status || 'active';
        const styles: any = {
            active: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-400',
            inactive: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400',
            suspended: 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-400',
        };
        const dotStyles: any = {
            active: 'bg-emerald-500',
            inactive: 'bg-slate-500',
            suspended: 'bg-red-500',
        };

        return (
            <span className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold capitalize ${styles[displayStatus] || styles.inactive}`}>
                <span className={`w-1.5 h-1.5 rounded-full ${dotStyles[displayStatus] || dotStyles.inactive}`} />
                {displayStatus}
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
                        <h1 className="text-2xl font-semibold text-slate-900 dark:text-white tracking-tight">Riders</h1>
                        <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Monitor user activity and manage rider accounts.</p>
                    </div>
                    {/* ... Buttons */}
                </div>

                {/* Filters */}
                <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col md:flex-row md:items-center gap-4 justify-between">
                    <div className="relative flex-1 max-w-md">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 dark:text-slate-500" />
                        <input
                            type="text"
                            placeholder="Search riders..."
                            className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/20 dark:focus:ring-cyan-500/10 focus:border-cyan-500 dark:focus:border-cyan-500 transition-all placeholder-slate-400 dark:placeholder-slate-500"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    {/* ... Status Filter */}
                </div>

                {/* Table */}
                <div className="bg-white dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="min-w-full border-separate border-spacing-0 md:border-spacing-y-3">
                            <thead className="bg-slate-50 dark:bg-slate-800">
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
                                {loading ? (
                                    Array.from({ length: 5 }).map((_, i) => (
                                        <tr key={i} className="animate-pulse">
                                            <td className="px-6 py-4"><div className="flex gap-4 items-center"><div className="w-10 h-10 bg-slate-200 dark:bg-slate-800 rounded-full" /><div className="space-y-2"><div className="h-4 w-24 bg-slate-200 dark:bg-slate-800 rounded" /><div className="h-3 w-32 bg-slate-200 dark:bg-slate-800 rounded" /></div></div></td>
                                            <td className="px-6 py-4"><div className="h-6 w-20 bg-slate-200 dark:bg-slate-800 rounded-full" /></td>
                                            <td className="px-6 py-4"><div className="flex gap-2 items-center"><div className="w-8 h-8 bg-slate-200 dark:bg-slate-800 rounded-lg" /><div className="h-4 w-16 bg-slate-200 dark:bg-slate-800 rounded" /></div></td>
                                            <td className="px-6 py-4"><div className="flex gap-2 items-center"><div className="w-8 h-8 bg-slate-200 dark:bg-slate-800 rounded-lg" /><div className="h-4 w-16 bg-slate-200 dark:bg-slate-800 rounded" /></div></td>
                                            <td className="px-6 py-4 text-right"><div className="h-4 w-20 bg-slate-200 dark:bg-slate-800 rounded ml-auto" /></td>
                                            <td className="px-6 py-4 text-right"><div className="h-8 w-8 bg-slate-200 dark:bg-slate-800 rounded-full ml-auto" /></td>
                                        </tr>
                                    ))
                                ) : filteredUsers.length > 0 ? (
                                    filteredUsers.map((user) => (
                                        <tr
                                            key={user._id}
                                            className="group bg-white dark:bg-slate-950 hover:bg-slate-50 dark:hover:bg-slate-900 hover:-translate-y-1 hover:shadow-md transition-all duration-200 cursor-pointer rounded-lg relative"
                                            onClick={() => router.push(`/admin/user/${user._id}`)}
                                        >
                                            <td className="px-6 py-4 whitespace-nowrap rounded-l-lg border-y border-l border-slate-100 dark:border-slate-800 group-hover:border-cyan-100 dark:group-hover:border-cyan-900">
                                                <div className="flex items-center gap-4">
                                                    <img
                                                        src={`https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=random&color=fff`}
                                                        alt={user.name}
                                                        className="w-10 h-10 rounded-full object-cover ring-2 ring-white dark:ring-slate-700 shadow-sm"
                                                    />
                                                    <div>
                                                        <div className="flex items-center gap-2 group/name">
                                                            <div className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors uppercase tracking-tight">{user.name}</div>
                                                            <div className="relative group/dropdown">
                                                                <button
                                                                    onClick={(e) => e.stopPropagation()}
                                                                    className="p-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-400 hover:text-cyan-600 opacity-0 group-hover/name:opacity-100 transition-all shadow-sm"
                                                                >
                                                                    <ChevronDown size={12} />
                                                                </button>
                                                                <div className="absolute left-0 top-full mt-1 w-48 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-100 dark:border-slate-800 z-50 py-2 invisible group-hover/dropdown:visible opacity-0 group-hover/dropdown:opacity-100 transition-all -translate-y-2 group-hover/dropdown:translate-y-0 p-1">
                                                                    {[
                                                                        { label: 'Verification', view: 'verification', icon: Shield, color: 'text-orange-500' },
                                                                        { label: 'Trip History', view: 'trips', icon: MapPin, color: 'text-cyan-500' },
                                                                        { label: 'Financials', view: 'financial', icon: Wallet, color: 'text-emerald-500' },
                                                                        { label: 'Analytics', view: 'analytics', icon: PieChart, color: 'text-purple-500' }
                                                                    ].map(opt => (
                                                                        <button
                                                                            key={opt.view}
                                                                            onClick={(e) => {
                                                                                e.stopPropagation();
                                                                                router.push(`/admin/user/${user._id}?view=${opt.view}`);
                                                                            }}
                                                                            className="flex items-center gap-3 w-full px-4 py-2 text-xs font-black text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-colors"
                                                                        >
                                                                            <opt.icon size={14} className={opt.color} />
                                                                            {opt.label}
                                                                        </button>
                                                                    ))}
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">{user.email}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap border-y border-slate-100 dark:border-slate-800 group-hover:border-cyan-100 dark:group-hover:border-cyan-900/30">
                                                {getStatusBadge(user.status)}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap border-y border-slate-100 dark:border-slate-800 group-hover:border-cyan-100 dark:group-hover:border-cyan-800">
                                                <div className="flex items-center gap-2">
                                                    <div className="p-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg text-slate-500 dark:text-slate-400 group-hover:bg-cyan-100 dark:group-hover:bg-cyan-900 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                                                        <CreditCard className="w-4 h-4" />
                                                    </div>
                                                    <div className="flex flex-col">
                                                        <span className="text-sm text-slate-900 dark:text-white font-medium">{user.rides} Rides</span>
                                                        <span className="text-[11px] text-slate-500 dark:text-slate-400">Total Bookings</span>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap border-y border-slate-100 dark:border-slate-800 group-hover:border-cyan-100 dark:group-hover:border-cyan-900/30">
                                                <div className="text-sm font-bold text-slate-900 dark:text-white">₹{user.spent?.toLocaleString() || 0}</div>
                                                <div className="text-xs text-slate-500 dark:text-slate-400">Total Spent</div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-right border-y border-slate-100 dark:border-slate-800 group-hover:border-cyan-100 dark:group-hover:border-cyan-900/30">
                                                <div className="flex items-center justify-end gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                                                    <Clock className="w-3.5 h-3.5" />
                                                    {new Date(user.lastActive || user.updatedAt).toLocaleDateString()}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-right rounded-r-lg border-y border-r border-slate-100 dark:border-slate-800 group-hover:border-cyan-100 dark:group-hover:border-cyan-900/30 relative">
                                                <div className="relative group">
                                                    <button
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            router.push(`/admin/user/${user._id}`);
                                                        }}
                                                        className="p-2 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg transition-all"
                                                    >
                                                        <MoreVertical className="w-4 h-4" />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))) : (
                                    <tr>
                                        <td colSpan={6} className="px-6 py-20 text-center text-slate-500">
                                            No riders found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                    {/* Pagination Placeholder - Add Logic if needed */}
                </div>

                {/* Modals */}
                {selectedUser && (
                    <RiderDetailModal
                        user={selectedUser}
                        onClose={() => setSelectedUser(null)}
                        onMessage={() => {
                            setChatUser(selectedUser);
                            setSelectedUser(null);
                        }}
                    />
                )}

                {chatUser && (
                    <ChatModal
                        user={chatUser}
                        onClose={() => setChatUser(null)}
                    />
                )}

                {isAddUserModalOpen && (
                    <AddUserModal
                        onClose={() => setIsAddUserModalOpen(false)}
                        onAdd={(newUser) => {
                            setUsers([newUser, ...users]);
                            setIsAddUserModalOpen(false);
                        }}
                    />
                )}
            </div>
        </AdminLayout>
    );
}
