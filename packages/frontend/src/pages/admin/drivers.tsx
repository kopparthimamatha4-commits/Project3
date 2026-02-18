import React, { useState, useEffect, useRef } from 'react';
import { AdminLayout } from '@/components/admin/layout/AdminLayout';
import { createPortal } from 'react-dom';
import {
    Search,
    Filter,
    MoreVertical,
    CheckCircle,
    XCircle,
    AlertCircle,
    Star,
    ShieldCheck,
    User,
    ChevronDown,
    Download,
    X,
    MapPin,
    Calendar,
    Phone,
    Edit,
    Trash2,
    Eye,
    IndianRupee,
    Activity,
    TrendingUp,
    MessageSquare,
    Mail,
    Send,
    Wallet,
    PieChart,
    CarFront
} from 'lucide-react';
import { useRouter } from 'next/router';
import { FaCar } from 'react-icons/fa';
import { adminService } from '../../services/admin.service';

const ITEMS_PER_PAGE = 10;

const DriverDetailModal = ({ driver, onClose, onMessage }: any) => {
    const router = useRouter();
    const [showHistory, setShowHistory] = useState(false);

    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        if (driver) {
            document.body.style.overflow = 'hidden';
            return () => {
                document.body.style.overflow = 'unset';
            };
        }
    }, [driver]);

    if (!driver || !mounted) return null;

    const handleViewProfile = () => {
        router.push(`/admin/driver/${driver._id}`);
    };

    // Mock History Data for Demo (Backend doesn't return history in list view yet)
    // TODO: Fetch real history using adminService.getDriver(id) which returns recentTrips
    const mockHistory = driver.recentTrips || [];

    return createPortal(
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/80 animate-in fade-in duration-300 p-4">
            <div className={`bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full transition-all duration-300 ${showHistory ? 'max-w-md' : 'max-w-3xl'} max-h-[85vh] overflow-y-auto animate-in zoom-in-95 scrollbar-hide border border-slate-200 dark:border-slate-800`}>

                {/* Close Button - Absolute */}
                <div className="absolute top-4 right-4 z-20">
                    <button onClick={onClose} className="p-2 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors border border-slate-100 dark:border-slate-700 shadow-sm">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {showHistory ? (
                    /* History View (Vertical) */
                    <div className="flex flex-col h-[600px] max-h-[80vh]">
                        <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between shrink-0 bg-slate-50 dark:bg-slate-800">
                            <button onClick={() => setShowHistory(false)} className="px-3 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg text-slate-600 dark:text-slate-300 text-xs font-medium transition-colors flex items-center gap-1 shadow-sm">
                                <ChevronDown className="w-3 h-3 rotate-90" /> Back to Profile
                            </button>
                            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Ride History</h3>
                            <div className="w-16"></div> {/* Spacer for center alignment */}
                        </div>
                        <div className="flex-1 overflow-y-auto p-4 space-y-3">
                            {mockHistory.length > 0 ? mockHistory.map((trip: any) => (
                                <div key={trip._id} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700 hover:border-slate-200 dark:hover:border-slate-600 transition-colors">
                                    <div>
                                        <div className="flex items-center gap-2 mb-1.5">
                                            <span className="text-xs font-bold text-slate-800 dark:text-slate-200">{new Date(trip.createdAt).toLocaleDateString()}</span>
                                            <span className={`w-24 h-6 flex items-center justify-center rounded-full text-[10px] font-bold border ${trip.status === 'completed' ? 'bg-emerald-50 dark:bg-emerald-900 text-emerald-700 dark:text-emerald-400 border-emerald-100 dark:border-emerald-800' :
                                                trip.status === 'cancelled' ? 'bg-red-50 dark:bg-red-900 text-red-700 dark:text-red-400 border-red-100 dark:border-red-800' :
                                                    'bg-amber-50 dark:bg-amber-900 text-amber-700 dark:text-amber-400 border-amber-100 dark:border-amber-800'
                                                }`}>
                                                {trip.status}
                                            </span>
                                        </div>
                                        <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5 font-medium">
                                            <MapPin className="w-3 h-3 text-slate-400 dark:text-slate-500" /> {trip.pickup?.address || 'Pickup'}
                                            <span className="text-slate-300 dark:text-slate-600">•</span>
                                            {trip.dropoff?.address || 'Dropoff'}
                                        </p>
                                    </div>
                                    <p className="text-sm font-bold text-slate-900 dark:text-white">₹{trip.fare}</p>
                                </div>
                            )) : (
                                <div className="text-center py-10 text-slate-500">No recent trips</div>
                            )}
                        </div>
                        <div className="p-4 border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900">
                            <button
                                onClick={handleViewProfile}
                                className="w-full py-2.5 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-xl text-xs font-bold transition-all border border-slate-200 dark:border-slate-700 mb-2"
                            >
                                View All Activity
                            </button>
                        </div>
                    </div>
                ) : (
                    /* Main Profile View (Horizontal Card) */
                    <div className="flex flex-col md:flex-row min-h-[400px]">
                        {/* Left Sidebar: Profile Info & Actions */}
                        <div className="md:w-2/5 bg-slate-50 dark:bg-slate-800 p-8 flex flex-col items-center justify-center text-center border-r border-slate-100 dark:border-slate-800 relative overflow-hidden">
                            {/* Decorative Background Circle */}
                            <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-blue-50 dark:from-blue-900 to-transparent opacity-50"></div>

                            <div className="relative mb-4 z-10">
                                <img
                                    src={driver.profile?.profileImage || `https://i.pravatar.cc/150?u=${driver._id}`}
                                    alt={driver.name}
                                    className="w-32 h-32 rounded-full object-cover shadow-xl ring-4 ring-white dark:ring-slate-700"
                                />
                                <div className={`absolute bottom-1 right-1 px-3 py-1 rounded-full text-[10px] font-bold border ${driver.onlineStatus === 'online' ? 'bg-emerald-50 dark:bg-emerald-900 text-emerald-600 dark:text-emerald-400 border-white dark:border-slate-800' : 'bg-slate-50 dark:bg-slate-700 text-slate-500 dark:text-slate-400 border-white dark:border-slate-800'}`}>
                                    {driver.onlineStatus}
                                </div>
                            </div>

                            <h2 className="text-2xl font-bold text-slate-900 dark:text-white relative z-10">{driver.name}</h2>
                            <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400 text-xs mt-2 relative z-10 font-medium">
                                <MapPin className="w-3.5 h-3.5" />
                                {driver.profile?.currentLocation ? 'Live Tracking' : 'Location Not Available'}
                            </div>

                            <div className="mt-8 w-full space-y-3 z-10">
                                <button
                                    onClick={() => setShowHistory(true)}
                                    className="w-full py-2.5 bg-slate-900 dark:bg-blue-600 hover:bg-slate-800 dark:hover:bg-blue-500 text-white rounded-xl text-sm font-bold transition-all shadow-md hover:shadow-xl hover:-translate-y-0.5"
                                >
                                    View Trips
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
                            <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-6 pb-2 border-b border-slate-100 dark:border-slate-800">Driver Overview</h3>

                            {/* Stats Grid */}
                            <div className="grid grid-cols-3 gap-3 mb-8">
                                <div className="p-3 bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow group text-center cursor-default">
                                    <div className="mx-auto p-1.5 bg-amber-100 dark:bg-amber-900 w-fit rounded-lg text-amber-500 dark:text-amber-400 mb-2 group-hover:scale-110 transition-transform">
                                        <Star className="w-4 h-4 fill-current" />
                                    </div>
                                    <p className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">{driver.profile?.rating?.toFixed(1) || 'N/A'}</p>
                                    <p className="text-[10px] font-semibold text-slate-400 dark:text-slate-500">Rating</p>
                                </div>
                                <div className="p-3 bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow group text-center cursor-default">
                                    <div className="mx-auto p-1.5 bg-emerald-100 dark:bg-emerald-900 w-fit rounded-lg text-emerald-600 dark:text-emerald-400 mb-2 group-hover:scale-110 transition-transform">
                                        <IndianRupee className="w-4 h-4" />
                                    </div>
                                    <p className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">₹{driver.stats?.earnings?.toLocaleString() || 0}</p>
                                    <p className="text-[10px] font-semibold text-slate-400 dark:text-slate-500">Earned</p>
                                </div>
                                <div className="p-3 bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow group text-center cursor-default">
                                    <div className="mx-auto p-1.5 bg-blue-100 dark:bg-blue-900 w-fit rounded-lg text-blue-600 dark:text-blue-400 mb-2 group-hover:scale-110 transition-transform">
                                        <TrendingUp className="w-4 h-4" />
                                    </div>
                                    <p className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">{driver.stats?.trips || 0}</p>
                                    <p className="text-[10px] font-semibold text-slate-400 dark:text-slate-500">Trips</p>
                                </div>
                            </div>

                            {/* Details List */}
                            <div className="space-y-4">
                                <div className="flex items-center gap-4 group">
                                    <div className="w-10 h-10 bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-full flex items-center justify-center border border-slate-100 dark:border-slate-700 group-hover:bg-slate-100 dark:group-hover:bg-slate-750 transition-colors">
                                        <Phone className="w-4 h-4" />
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 tracking-wide">Contact</p>
                                        <p className="text-sm font-semibold text-slate-900 dark:text-white">{driver.phone}</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4 group">
                                    <div className="w-10 h-10 bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-full flex items-center justify-center border border-slate-100 dark:border-slate-700 group-hover:bg-slate-100 dark:group-hover:bg-slate-750 transition-colors">
                                        <FaCar className="w-4 h-4" />
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 tracking-wide">Vehicle</p>
                                        <p className="text-sm font-semibold text-slate-900 dark:text-white">{driver.vehicle?.model || 'N/A'} <span className="text-slate-400 dark:text-slate-600 font-normal ml-1">• {driver.vehicle?.plateNumber || 'N/A'}</span></p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4 group">
                                    <div className="w-10 h-10 bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-full flex items-center justify-center border border-slate-100 dark:border-slate-700 group-hover:bg-slate-100 dark:group-hover:bg-slate-750 transition-colors">
                                        <Calendar className="w-4 h-4" />
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 tracking-wide">Joined</p>
                                        <p className="text-sm font-semibold text-slate-900 dark:text-white">{new Date(driver.createdAt || Date.now()).toLocaleDateString()}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>,
        document.body
    );
};

const ChatModal = ({ driver, onClose }: any) => {
    // Placeholder - Ideally fetch real chat history
    const [message, setMessage] = useState('');
    const [messages, setMessages] = useState([
        { id: 1, text: `Chat with ${driver.name}`, sender: 'system', time: 'Now' },
    ]);

    const [mounted, setMounted] = useState(false);
    useEffect(() => {
        setMounted(true);
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = 'unset';
        }
    }, []);

    if (!mounted) return null;

    const handleSend = () => {
        if (!message.trim()) return;
        setMessages([...messages, { id: Date.now(), text: message, sender: 'admin', time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }]);
        setMessage('');
    };

    return createPortal(
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/80 animate-fade-in p-4">
            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col h-[600px] max-h-[90vh] border border-slate-200 dark:border-slate-800">
                <div className="p-4 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between shrink-0">
                    <div className="flex items-center gap-3">
                        <div className="relative">
                            <img src={driver.profile?.profileImage || `https://i.pravatar.cc/150?u=${driver._id}`} alt={driver.name} className="w-10 h-10 rounded-full object-cover ring-2 ring-white dark:ring-slate-800" />
                            <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-white dark:border-slate-900 rounded-full"></div>
                        </div>
                        <div>
                            <h3 className="font-bold text-slate-900 dark:text-white">{driver.name}</h3>
                            <p className="text-xs text-slate-500 dark:text-slate-400">Online</p>
                        </div>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors">
                        <X className="w-5 h-5" />
                    </button>
                </div>
                <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50 dark:bg-slate-950">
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
                            placeholder="Type your message..."
                            className="flex-1 px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:focus:ring-blue-500/10 focus:border-blue-500 dark:focus:border-blue-500 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500"
                        />
                        <button onClick={handleSend} disabled={!message.trim()} className="p-2.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white rounded-xl"><Send className="w-5 h-5" /></button>
                    </div>
                </div>
            </div>
        </div>,
        document.body
    );
};

export default function AdminDriversPage() {
    const router = useRouter();
    const [drivers, setDrivers] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [totalDrivers, setTotalDrivers] = useState(0);

    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [verificationFilter, setVerificationFilter] = useState('all');
    const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
    const [selectedDriver, setSelectedDriver] = useState<any>(null);
    const [chatDriver, setChatDriver] = useState<any>(null);
    const [currentPage, setCurrentPage] = useState(1);
    const [activeActionMenu, setActiveActionMenu] = useState<string | null>(null);

    // Fetch Drivers
    useEffect(() => {
        const fetchDrivers = async () => {
            setLoading(true);
            try {
                const response = await adminService.getDrivers({
                    status: statusFilter !== 'all' ? statusFilter as any : undefined,
                    verification: verificationFilter !== 'all' ? verificationFilter as any : undefined,
                    search: searchTerm,
                    page: currentPage,
                    limit: ITEMS_PER_PAGE
                });
                if (response.success) {
                    setDrivers(response.data);
                    setTotalDrivers(response.total);
                }
            } catch (error) {
                console.error('Failed to fetch drivers:', error);
            } finally {
                setLoading(false);
            }
        };

        const debounceTimer = setTimeout(() => {
            fetchDrivers();
        }, 300);

        return () => clearTimeout(debounceTimer);
    }, [searchTerm, statusFilter, verificationFilter, currentPage]);

    // Close action menu when clicking outside
    useEffect(() => {
        const handleClickOutside = () => setActiveActionMenu(null);
        window.addEventListener('click', handleClickOutside);
        return () => window.removeEventListener('click', handleClickOutside);
    }, []);

    const totalPages = Math.ceil(totalDrivers / ITEMS_PER_PAGE);

    const handleExport = () => {
        const headers = ['ID', 'Name', 'Email', 'Phone', 'Status', 'Verification'];
        const rows = drivers.map(d => [
            d._id, d.name, d.email, d.phone, d.onlineStatus, d.isVerified ? 'Verified' : 'Pending'
        ].join(','));
        const csvContent = "data:text/csv;charset=utf-8," + [headers.join(','), ...rows].join('\n');
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", "drivers_list.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const handleApproveNewDrivers = () => {
        setVerificationFilter('pending');
        setStatusFilter('all');
        setSearchTerm('');
        setCurrentPage(1);
        setShowAdvancedFilters(true);
    };

    const handlePageChange = (newPage: number) => {
        if (newPage >= 1 && newPage <= totalPages) {
            setCurrentPage(newPage);
        }
    };

    const getStatusBadge = (status: string) => {
        const styles: any = {
            online: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/20 dark:bg-emerald-500/20 dark:text-emerald-400 dark:ring-emerald-500/30',
            offline: 'bg-slate-50 text-slate-600 ring-1 ring-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:ring-slate-700',
            blocked: 'bg-red-50 text-red-700 ring-1 ring-red-600/20 dark:bg-red-500/20 dark:text-red-400 dark:ring-red-500/30',
        };
        const dotStyles: any = {
            online: 'bg-emerald-500',
            offline: 'bg-slate-400',
            blocked: 'bg-red-500',
        };

        const displayStatus = status || 'offline';

        return (
            <span className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold capitalize w-fit ${styles[displayStatus] || styles.offline}`}>
                <span className={`w-1.5 h-1.5 rounded-full ${dotStyles[displayStatus] || dotStyles.offline}`} />
                {displayStatus}
            </span>
        );
    };

    const getVerificationBadge = (isVerified: boolean) => {
        const status = isVerified ? 'verified' : 'pending';
        const icons: any = {
            verified: <ShieldCheck className="w-3.5 h-3.5" />,
            pending: <AlertCircle className="w-3.5 h-3.5" />,
            rejected: <XCircle className="w-3.5 h-3.5" />,
        };
        const styles: any = {
            verified: 'text-blue-700 bg-blue-50 border-blue-200 dark:bg-blue-500/10 dark:text-blue-400 dark:border-blue-500/20',
            pending: 'text-amber-700 bg-amber-50 border-amber-200 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/20',
            rejected: 'text-red-700 bg-red-50 border-red-200 dark:bg-red-500/10 dark:text-red-400 dark:border-red-500/20',
        };

        return (
            <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs font-bold w-fit ${styles[status]}`}>
                {icons[status]}
                <span className="capitalize">{status}</span>
            </div>
        );
    };

    return (
        <AdminLayout>
            {selectedDriver && <DriverDetailModal driver={selectedDriver} onClose={() => setSelectedDriver(null)} onMessage={() => setChatDriver(selectedDriver)} />}
            {chatDriver && <ChatModal driver={chatDriver} onClose={() => setChatDriver(null)} />}

            <div className="space-y-6">
                {/* Header & Stats Overview */}
                <div className="flex flex-col gap-6">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div>
                            <h1 className="text-2xl font-semibold text-slate-900 dark:text-white tracking-tight">Driver Management</h1>
                            <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Monitor driver performance, verification status, and earnings in real-time.</p>
                        </div>
                        <div className="flex items-center gap-3">
                            <button onClick={handleExport} className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 px-4 py-2.5 rounded-xl text-sm font-semibold shadow-sm transition-all flex items-center gap-2">
                                <Download className="w-4 h-4" /> Export CSV
                            </button>
                            <button onClick={handleApproveNewDrivers} className={`bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl text-sm font-semibold shadow-lg shadow-blue-600/20 hover:shadow-blue-600/30 transition-all flex items-center gap-2 ${verificationFilter === 'pending' ? 'ring-4 ring-blue-100 dark:ring-blue-900/30' : ''}`}>
                                <CheckCircle className="w-4 h-4 -ml-1" /> Verify New Drivers
                            </button>
                        </div>
                    </div>
                    {/* Stats Grid - Using real data count (basic) */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div className="p-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 flex items-center gap-5 transition-all duration-300 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)]">
                            <div className="w-14 h-14 rounded-2xl bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center shrink-0">
                                <User className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                            </div>
                            <div>
                                <p className="text-slate-500 dark:text-slate-400 text-xs font-bold">Total Drivers</p>
                                <h3 className="text-3xl font-bold text-slate-900 dark:text-white mt-0.5">{totalDrivers}</h3>
                            </div>
                        </div>

                        <div className="p-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 flex items-center gap-5 transition-all duration-300 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)]">
                            <div className="w-14 h-14 rounded-2xl bg-emerald-50 dark:bg-emerald-900/20 flex items-center justify-center shrink-0">
                                <Activity className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
                            </div>
                            <div>
                                <p className="text-slate-500 dark:text-slate-400 text-xs font-bold">Active Online</p>
                                <h3 className="text-3xl font-bold text-slate-900 dark:text-white mt-0.5">{drivers.filter(d => d.onlineStatus === 'online').length}</h3>
                            </div>
                        </div>

                        <div className="p-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 flex items-center gap-5 transition-all duration-300 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)]">
                            <div className="w-14 h-14 rounded-2xl bg-amber-50 dark:bg-amber-900/20 flex items-center justify-center shrink-0">
                                <IndianRupee className="w-8 h-8 text-amber-600 dark:text-amber-400" />
                            </div>
                            <div>
                                <p className="text-slate-500 dark:text-slate-400 text-xs font-bold">Total Earnings</p>
                                <h3 className="text-3xl font-bold text-slate-900 dark:text-white mt-0.5">₹{drivers.reduce((acc, curr) => acc + (curr.stats?.earnings || 0), 0).toLocaleString()}</h3>
                            </div>
                        </div>

                        <div className="p-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 flex items-center gap-5 transition-all duration-300 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)]">
                            <div className="w-14 h-14 rounded-2xl bg-purple-50 dark:bg-purple-900/20 flex items-center justify-center shrink-0">
                                <AlertCircle className="w-8 h-8 text-purple-600 dark:text-purple-400" />
                            </div>
                            <div>
                                <p className="text-slate-500 dark:text-slate-400 text-xs font-bold">Pending Approval</p>
                                <h3 className="text-3xl font-bold text-slate-900 dark:text-white mt-0.5">{drivers.filter(d => !d.isVerified).length}</h3>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Filters */}
                <div className="flex flex-col gap-4 mt-2">
                    <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col md:flex-row md:items-center gap-4 justify-between">
                        <div className="relative flex-1 max-w-md">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 dark:text-slate-500" />
                            <input
                                type="text"
                                placeholder="Search drivers..."
                                className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all placeholder-slate-400 dark:placeholder-slate-500"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        {/* Filters ... */}
                        <div className="flex items-center gap-3">
                            <div className="relative group">
                                <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none text-slate-500">
                                    <ChevronDown className="w-4 h-4" />
                                </div>
                                <select
                                    className="pl-4 pr-10 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-slate-800 appearance-none cursor-pointer hover:border-slate-400 dark:hover:border-slate-600 transition-colors"
                                    value={statusFilter}
                                    onChange={(e) => setStatusFilter(e.target.value)}
                                >
                                    <option value="all">All Status</option>
                                    <option value="online">Online</option>
                                    <option value="offline">Offline</option>
                                </select>
                            </div>
                            <button
                                onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
                                className={`p-2.5 rounded-lg border transition-colors ${showAdvancedFilters ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800 text-blue-600 dark:text-blue-400' : 'border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'}`}
                            >
                                <Filter className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                    {showAdvancedFilters && (
                        <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm animate-in fade-in slide-in-from-top-2">
                            <div className="flex items-center gap-6 text-sm">
                                <span className="font-semibold text-slate-900 dark:text-white">Advanced Filters:</span>
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <span className="text-slate-600 dark:text-slate-400">Verification:</span>
                                    <select
                                        className="pl-2 pr-8 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200"
                                        value={verificationFilter}
                                        onChange={(e) => setVerificationFilter(e.target.value)}
                                    >
                                        <option value="all">Any</option>
                                        <option value="verified">Verified</option>
                                        <option value="pending">Pending</option>
                                    </select>
                                </label>
                                <div className="ml-auto">
                                    <button onClick={() => { setVerificationFilter('all'); setStatusFilter('all'); setSearchTerm(''); }} className="text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white font-medium">Clear all filters</button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Table */}
                <div className="bg-white dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="min-w-full border-separate border-spacing-0 md:border-spacing-y-3">
                            <thead className="bg-slate-50 dark:bg-slate-800">
                                <tr>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 dark:text-slate-400">Driver Profile</th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 dark:text-slate-400">Status</th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 dark:text-slate-400">Activity</th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 dark:text-slate-400">Vehicle</th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 dark:text-slate-400">Financials</th>
                                    <th className="px-6 py-4 text-right text-xs font-semibold text-slate-500 dark:text-slate-400">Last Active</th>
                                    <th className="px-6 py-4 text-right text-xs font-semibold text-slate-500 dark:text-slate-400">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="bg-transparent">
                                {loading ? (
                                    Array.from({ length: 5 }).map((_, i) => (
                                        <tr key={i} className="animate-pulse">
                                            <td className="px-6 py-4"><div className="flex gap-4 items-center"><div className="w-10 h-10 bg-slate-200 dark:bg-slate-800 rounded-full" /><div className="space-y-2"><div className="h-4 w-24 bg-slate-200 dark:bg-slate-800 rounded" /><div className="h-3 w-32 bg-slate-200 dark:bg-slate-800 rounded" /></div></div></td>
                                            <td className="px-6 py-4"><div className="h-6 w-20 bg-slate-200 dark:bg-slate-800 rounded-full" /></td>
                                            <td className="px-6 py-4"><div className="flex gap-2 items-center"><div className="w-8 h-8 bg-slate-200 dark:bg-slate-800 rounded-lg" /><div className="h-4 w-16 bg-slate-200 dark:bg-slate-800 rounded" /></div></td>
                                            <td className="px-6 py-4"><div className="h-4 w-24 bg-slate-200 dark:bg-slate-800 rounded" /></td>
                                            <td className="px-6 py-4"><div className="h-4 w-20 bg-slate-200 dark:bg-slate-800 rounded" /></td>
                                            <td className="px-6 py-4 text-right"><div className="h-4 w-20 bg-slate-200 dark:bg-slate-800 rounded ml-auto" /></td>
                                            <td className="px-6 py-4 text-right"><div className="h-8 w-8 bg-slate-200 dark:bg-slate-800 rounded-full ml-auto" /></td>
                                        </tr>
                                    ))
                                ) : drivers.length > 0 ? drivers.map((driver) => (
                                    <tr
                                        key={driver._id}
                                        className="group bg-white dark:bg-slate-950 hover:bg-slate-50 dark:hover:bg-slate-900 hover:-translate-y-1 hover:shadow-md transition-all duration-200 cursor-pointer rounded-lg relative"
                                        onClick={() => router.push(`/admin/driver/${driver._id}`)}
                                    >
                                        <td className="px-6 py-4 whitespace-nowrap rounded-l-lg border-y border-l border-slate-100 dark:border-slate-800 group-hover:border-blue-100 dark:group-hover:border-blue-900/30">
                                            <div className="flex items-center gap-4">
                                                <div className="relative">
                                                    <img
                                                        src={driver.profile?.profileImage || `https://ui-avatars.com/api/?name=${encodeURIComponent(driver.name)}&background=random&color=fff`}
                                                        alt={driver.name}
                                                        className="w-10 h-10 rounded-full object-cover ring-2 ring-white dark:ring-slate-700 shadow-sm"
                                                    />
                                                    {driver.isVerified && (
                                                        <div className="absolute -bottom-1 -right-1 bg-blue-500 text-white p-0.5 rounded-full ring-2 ring-white dark:ring-slate-900">
                                                            <ShieldCheck className="w-2.5 h-2.5" />
                                                        </div>
                                                    )}
                                                </div>
                                                <div>
                                                    <div className="flex items-center gap-2 group/name">
                                                        <div className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{driver.name}</div>
                                                        <div className="relative group/dropdown">
                                                            <button
                                                                onClick={(e) => e.stopPropagation()}
                                                                className="p-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-400 hover:text-blue-600 opacity-0 group-hover/name:opacity-100 transition-all"
                                                            >
                                                                <ChevronDown size={12} />
                                                            </button>
                                                            <div className="absolute left-0 top-full mt-1 w-48 bg-white dark:bg-slate-900 rounded-xl shadow-2xl border border-slate-100 dark:border-slate-800 z-50 py-2 invisible group-hover/dropdown:visible opacity-0 group-hover/dropdown:opacity-100 transition-all -translate-y-2 group-hover/dropdown:translate-y-0">
                                                                {[
                                                                    { label: 'Verification', view: 'verification', icon: ShieldCheck, color: 'text-orange-500' },
                                                                    { label: 'Trip History', view: 'trips', icon: MapPin, color: 'text-blue-500' },
                                                                    { label: 'Financials', view: 'financial', icon: Wallet, color: 'text-emerald-500' },
                                                                    { label: 'Analytics', view: 'analytics', icon: PieChart, color: 'text-purple-500' }
                                                                ].map(opt => (
                                                                    <button
                                                                        key={opt.view}
                                                                        onClick={(e) => {
                                                                            e.stopPropagation();
                                                                            router.push(`/admin/driver/${driver._id}?view=${opt.view}`);
                                                                        }}
                                                                        className="flex items-center gap-3 w-full px-4 py-2.5 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                                                                    >
                                                                        <opt.icon size={14} className={opt.color} />
                                                                        {opt.label}
                                                                    </button>
                                                                ))}
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">{driver.email}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap border-y border-slate-100 dark:border-slate-800 group-hover:border-blue-100 dark:group-hover:border-blue-900/30">
                                            {getStatusBadge(driver.onlineStatus)}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap border-y border-slate-100 dark:border-slate-800 group-hover:border-blue-100 dark:group-hover:border-blue-900/30">
                                            <div className="flex items-center gap-3">
                                                <div className="p-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg text-slate-500 dark:text-slate-400 group-hover:bg-blue-100 dark:group-hover:bg-blue-900 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                                    <Activity className="w-4 h-4" />
                                                </div>
                                                <div className="flex flex-col">
                                                    <span className="text-sm text-slate-900 dark:text-white font-medium">{driver.stats?.trips || 0} Trips</span>
                                                    <span className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1">
                                                        <Star className="w-3 h-3 text-amber-500 fill-current" />
                                                        {driver.profile?.rating?.toFixed(1) || 'N/A'}
                                                    </span>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap border-y border-slate-100 dark:border-slate-800 group-hover:border-blue-100 dark:group-hover:border-blue-900/30">
                                            <div className="flex items-center gap-3">
                                                <div className="p-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg text-slate-500 dark:text-slate-400 group-hover:bg-blue-100 dark:group-hover:bg-blue-900 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                                    <CarFront className="w-4 h-4" />
                                                </div>
                                                <div className="flex flex-col">
                                                    <span className="text-sm text-slate-900 dark:text-white font-medium">{driver.vehicle?.model || 'N/A'}</span>
                                                    <span className="text-[11px] text-slate-500 dark:text-slate-400 tracking-tight">{driver.vehicle?.plateNumber || 'N/A'}</span>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap border-y border-slate-100 dark:border-slate-800 group-hover:border-blue-100 dark:group-hover:border-blue-900/30">
                                            <div className="text-sm font-bold text-slate-900 dark:text-white">₹{driver.stats?.earnings?.toLocaleString() || 0}</div>
                                            <div className="text-xs text-slate-500 dark:text-slate-400">Total Earned</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right border-y border-slate-100 dark:border-slate-800 group-hover:border-blue-100 dark:group-hover:border-blue-900/30">
                                            <div className="flex items-center justify-end gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                                                <Calendar className="w-3.5 h-3.5" />
                                                {new Date(driver.updatedAt || driver.createdAt).toLocaleDateString()}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right rounded-r-lg border-y border-r border-slate-100 dark:border-slate-800 group-hover:border-blue-100 dark:group-hover:border-blue-900/30 relative">
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    setActiveActionMenu(activeActionMenu === driver._id ? null : driver._id);
                                                }}
                                                className="p-2 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg transition-all"
                                            >
                                                <MoreVertical className="w-4 h-4" />
                                            </button>

                                            {activeActionMenu === driver._id && (
                                                <div className="absolute right-8 top-8 z-50 w-48 bg-white dark:bg-slate-900 rounded-xl shadow-xl border border-slate-100 dark:border-slate-800 p-1 text-left animate-in fade-in zoom-in-95 origin-top-right">
                                                    <button
                                                        onClick={(e) => { e.stopPropagation(); router.push(`/admin/driver/${driver._id}`); }}
                                                        className="w-full px-3 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-blue-600 dark:hover:text-blue-400 flex items-center gap-2 rounded-lg font-medium transition-colors"
                                                    >
                                                        <Eye className="w-4 h-4" /> View Profile
                                                    </button>
                                                    <button
                                                        onClick={(e) => { e.stopPropagation(); alert('Edit Driver'); }}
                                                        className="w-full px-3 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-blue-600 dark:hover:text-blue-400 flex items-center gap-2 rounded-lg font-medium transition-colors"
                                                    >
                                                        <Edit className="w-4 h-4" /> Edit Details
                                                    </button>
                                                    <div className="h-px bg-slate-100 dark:bg-slate-800 my-1"></div>
                                                    <button
                                                        onClick={(e) => { e.stopPropagation(); alert('Delete Driver'); }}
                                                        className="w-full px-3 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 flex items-center gap-2 rounded-lg font-medium transition-colors"
                                                    >
                                                        <Trash2 className="w-4 h-4" /> Delete Account
                                                    </button>
                                                </div>
                                            )}
                                        </td>
                                    </tr>
                                )) : (
                                    <tr>
                                        <td colSpan={7} className="px-6 py-20 text-center text-slate-500">
                                            <div className="flex flex-col items-center justify-center">
                                                <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
                                                    <User className="w-8 h-8 text-slate-300" />
                                                </div>
                                                <p className="text-lg font-medium text-slate-900">No drivers found</p>
                                                <p className="text-sm text-slate-500 mt-1">Try adjusting your filters or search terms.</p>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                    {/* Pagination */}
                    <div className="border-t border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 px-6 py-4 flex items-center justify-between">
                        <p className="text-xs text-slate-500 dark:text-slate-400">Showing <span className="font-bold text-slate-900 dark:text-white">{Math.min((currentPage - 1) * ITEMS_PER_PAGE + 1, totalDrivers)}</span> to <span className="font-bold text-slate-900 dark:text-white">{Math.min(currentPage * ITEMS_PER_PAGE, totalDrivers)}</span> of <span className="font-bold text-slate-900 dark:text-white">{totalDrivers}</span> results</p>
                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => handlePageChange(currentPage - 1)}
                                disabled={currentPage === 1}
                                className="px-3 py-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800 hover:shadow-sm rounded-lg border border-slate-200 dark:border-slate-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                            >
                                Previous
                            </button>
                            <div className="flex items-center gap-1">
                                {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                                    <button
                                        key={page}
                                        onClick={() => handlePageChange(page)}
                                        className={`w-8 h-8 flex items-center justify-center text-xs font-bold rounded-lg transition-all ${currentPage === page ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20' : 'text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800 hover:shadow-sm'}`}
                                    >
                                        {page}
                                    </button>
                                ))}
                            </div>
                            <button
                                onClick={() => handlePageChange(currentPage + 1)}
                                disabled={currentPage === totalPages}
                                className="px-3 py-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800 hover:shadow-sm rounded-lg border border-slate-200 dark:border-slate-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                            >
                                Next
                            </button>
                        </div>
                    </div>
                </div>

                {/* Modals */}
                {selectedDriver && (
                    <DriverDetailModal
                        driver={selectedDriver}
                        onClose={() => setSelectedDriver(null)}
                        onMessage={() => {
                            setChatDriver(selectedDriver);
                            setSelectedDriver(null);
                        }}
                    />
                )}

                {chatDriver && (
                    <ChatModal
                        driver={chatDriver}
                        onClose={() => setChatDriver(null)}
                    />
                )}
            </div>
        </AdminLayout>
    );
}
