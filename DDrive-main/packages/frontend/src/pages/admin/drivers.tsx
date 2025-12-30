import React, { useState, useEffect, useRef } from 'react';
import { AdminLayout } from '@/components/admin/layout/AdminLayout';
import {
    Search,
    Filter,
    MoreVertical,
    CheckCircle,
    XCircle,
    AlertCircle,
    Star,
    ShieldCheck,
    Car,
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
    Send
} from 'lucide-react';
import { useRouter } from 'next/router';

// --- Mock Data ---

const ITEMS_PER_PAGE = 7;

const mockDrivers = [
    {
        id: 'DRV-001',
        name: 'James Wilson',
        email: 'james.wilson@example.com',
        phone: '+91 98765 43210',
        avatar: 'https://i.pravatar.cc/150?u=james',
        status: 'online',
        verification: 'verified',
        rating: 4.8,
        trips: 1240,
        earnings: '₹45,200',
        vehicle: 'Toyota Etios',
        plate: 'MH 02 AB 1234',
        joined: 'Jan 2023',
        location: 'Mumbai, India'
    },
    {
        id: 'DRV-002',
        name: 'Rahul Sharma',
        email: 'rahul.sharma@example.com',
        phone: '+91 98765 43211',
        avatar: 'https://i.pravatar.cc/150?u=rahul',
        status: 'offline',
        verification: 'verified',
        rating: 4.5,
        trips: 850,
        earnings: '₹32,100',
        vehicle: 'Maruti Dzire',
        plate: 'MH 01 CD 5678',
        joined: 'Feb 2023',
        location: 'Pune, India'
    },
    {
        id: 'DRV-003',
        name: 'Amit Patel',
        email: 'amit.patel@example.com',
        phone: '+91 98765 43212',
        avatar: 'https://i.pravatar.cc/150?u=amit',
        status: 'online',
        verification: 'pending',
        rating: 4.9,
        trips: 50,
        earnings: '₹2,500',
        vehicle: 'Hyundai Aura',
        plate: 'GJ 01 EF 9012',
        joined: 'Oct 2023',
        location: 'Ahmedabad, India'
    },
    {
        id: 'DRV-004',
        name: 'Priya Singh',
        email: 'priya.singh@example.com',
        phone: '+91 98765 43213',
        avatar: 'https://i.pravatar.cc/150?u=priya',
        status: 'blocked',
        verification: 'rejected',
        rating: 2.1,
        trips: 15,
        earnings: '₹800',
        vehicle: 'Honda Amaze',
        plate: 'DL 03 GH 3456',
        joined: 'Sep 2023',
        location: 'Delhi, India'
    },
    {
        id: 'DRV-005',
        name: 'Suresh Kumar',
        email: 'suresh.kumar@example.com',
        phone: '+91 98765 43214',
        avatar: 'https://i.pravatar.cc/150?u=suresh',
        status: 'online',
        verification: 'verified',
        rating: 4.7,
        trips: 2100,
        earnings: '₹85,400',
        vehicle: 'Toyota Innova',
        plate: 'KA 01 JK 7890',
        joined: 'Dec 2022',
        location: 'Bangalore, India'
    },
    {
        id: 'DRV-006',
        name: 'Anita Desai',
        email: 'anita.desai@example.com',
        phone: '+91 98765 43215',
        avatar: 'https://i.pravatar.cc/150?u=anita',
        status: 'offline',
        verification: 'verified',
        rating: 4.6,
        trips: 980,
        earnings: '₹38,900',
        vehicle: 'Tata Tigor',
        plate: 'TN 02 LM 1234',
        joined: 'Mar 2023',
        location: 'Chennai, India'
    },
    {
        id: 'DRV-007',
        name: 'Vikram Malhotra',
        email: 'vikram.m@example.com',
        phone: '+91 98765 43216',
        avatar: 'https://i.pravatar.cc/150?u=vikram',
        status: 'online',
        verification: 'pending',
        rating: 0,
        trips: 0,
        earnings: '₹0',
        vehicle: 'Maruti Ertiga',
        plate: 'HR 26 NO 5678',
        joined: 'Nov 2023',
        location: 'Gurgaon, India'
    },
    {
        id: 'DRV-008',
        name: 'Rohan Gupta',
        email: 'rohan.gupta@example.com',
        phone: '+91 98765 43217',
        avatar: 'https://i.pravatar.cc/150?u=rohan',
        status: 'online',
        verification: 'verified',
        rating: 4.9,
        trips: 450,
        earnings: '₹18,500',
        vehicle: 'Hyundai Xcent',
        plate: 'UP 16 PQ 9012',
        joined: 'Jun 2023',
        location: 'Noida, India'
    }
];

const DriverDetailModal = ({ driver, onClose, onMessage }: any) => {
    const router = useRouter();

    useEffect(() => {
        if (driver) {
            document.body.style.overflow = 'hidden';
            return () => {
                document.body.style.overflow = 'unset';
            };
        }
    }, [driver]);

    if (!driver) return null;

    const handleViewProfile = () => {
        router.push(`/admin/driver/${driver.id}`);
    };

    const handleContact = () => {
        if (driver.phone) {
            window.location.href = `tel:${driver.phone}`;
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-300 p-4">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-[450px] animate-in slide-in-from-top-12 fade-in duration-500 flex flex-col max-h-[90vh]">

                {/* Close Button Header */}
                <div className="flex justify-end p-4 pb-0 shrink-0">
                    <button onClick={onClose} className="p-2 bg-slate-50 hover:bg-slate-100 rounded-full text-slate-400 hover:text-slate-600 transition-colors">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Scrollable Content */}
                <div className="px-8 pb-4 pt-0 flex-1 overflow-y-auto">
                    <div className="flex flex-col items-center text-center mb-6 mt-1">
                        <div className="relative mb-3">
                            <img
                                src={driver.avatar}
                                alt={driver.name}
                                className="w-20 h-20 rounded-full object-cover shadow-lg ring-4 ring-slate-50"
                            />
                            <div className={`absolute bottom-0 right-0 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide border shadow-sm ${driver.status === 'online' ? 'bg-emerald-50 text-emerald-600 border-white' : 'bg-slate-50 text-slate-500 border-white'}`}>
                                {driver.status}
                            </div>
                        </div>
                        <h2 className="text-xl font-bold text-slate-900">{driver.name}</h2>
                        <div className="flex items-center gap-1.5 text-slate-500 text-xs mt-1">
                            <MapPin className="w-3.5 h-3.5" />
                            {driver.location}
                        </div>
                    </div>

                    {/* Performance Section */}
                    <div className="mb-6">
                        <div className="grid grid-cols-3 gap-2">
                            {/* Rating Card */}
                            <div className="flex flex-col items-center justify-center p-2 rounded-xl bg-slate-50 border border-slate-100/60 transition-colors">
                                <div className="p-1.5 bg-amber-100 text-amber-600 rounded-lg shadow-sm mb-1.5">
                                    <Star className="w-3.5 h-3.5 fill-current" />
                                </div>
                                <div className="text-center">
                                    <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wide">Rating</p>
                                    <p className="text-base font-bold text-slate-900 leading-tight mt-0.5">{driver.rating}</p>
                                </div>
                            </div>

                            {/* Earnings Card */}
                            <div className="flex flex-col items-center justify-center p-2 rounded-xl bg-slate-50 border border-slate-100/60 transition-colors">
                                <div className="p-1.5 bg-emerald-100 text-emerald-600 rounded-lg shadow-sm mb-1.5">
                                    <IndianRupee className="w-3.5 h-3.5" />
                                </div>
                                <div className="text-center">
                                    <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wide">Earnings</p>
                                    <p className="text-base font-bold text-slate-900 leading-tight mt-0.5">{driver.earnings}</p>
                                </div>
                            </div>

                            {/* Trips Card */}
                            <div className="flex flex-col items-center justify-center p-2 rounded-xl bg-slate-50 border border-slate-100/60 transition-colors">
                                <div className="p-1.5 bg-blue-100 text-blue-600 rounded-lg shadow-sm mb-1.5">
                                    <TrendingUp className="w-3.5 h-3.5" />
                                </div>
                                <div className="text-center">
                                    <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wide">Trips</p>
                                    <p className="text-base font-bold text-slate-900 leading-tight mt-0.5">{driver.trips}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Additional Info Section */}
                    <div className="space-y-3 pt-3 border-t border-slate-100">
                        <div className="flex items-center gap-3">
                            <div className="p-1.5 bg-slate-50 text-slate-600 rounded-lg border border-slate-100">
                                <Phone className="w-3.5 h-3.5" />
                            </div>
                            <div>
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Contact Number</p>
                                <p className="text-xs font-semibold text-slate-900">{driver.phone}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="p-1.5 bg-slate-50 text-slate-600 rounded-lg border border-slate-100">
                                <Car className="w-3.5 h-3.5" />
                            </div>
                            <div>
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Vehicle Details</p>
                                <p className="text-xs font-semibold text-slate-900">{driver.vehicle} • {driver.plate}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="p-1.5 bg-slate-50 text-slate-600 rounded-lg border border-slate-100">
                                <Calendar className="w-3.5 h-3.5" />
                            </div>
                            <div>
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Joined Date</p>
                                <p className="text-xs font-semibold text-slate-900">{driver.joined}</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer Actions - Pinned to bottom */}
                <div className="p-5 border-t border-slate-100 bg-white shrink-0 z-10">
                    <div className="flex gap-3">
                        <button
                            onClick={handleViewProfile}
                            className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-bold transition-all shadow-md hover:shadow-lg hover:shadow-blue-600/20 disabled:opacity-50"
                        >
                            View Profile
                        </button>
                        <button
                            onClick={onMessage}
                            className="flex-1 py-2.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-xl text-sm font-bold transition-all hover:border-slate-300 flex items-center justify-center gap-2"
                        >
                            <MessageSquare className="w-4 h-4" />
                            Message
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

const ChatModal = ({ driver, onClose }: any) => {
    const [message, setMessage] = useState('');
    const [messages, setMessages] = useState([
        { id: 1, text: 'Hi, are you available for a long trip tomorrow?', sender: 'admin', time: '10:30 AM' },
        { id: 2, text: 'Yes, I am available. Where is the pickup?', sender: 'driver', time: '10:32 AM' },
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
                            <img src={driver.avatar} alt={driver.name} className="w-10 h-10 rounded-full object-cover" />
                            <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-white rounded-full"></div>
                        </div>
                        <div>
                            <h3 className="font-bold text-slate-900">{driver.name}</h3>
                            <p className="text-xs text-slate-500">Online</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <a href={`mailto:${driver.email}`} className="p-2 hover:bg-slate-50 rounded-full text-slate-400 hover:text-blue-600 transition-colors" title="Send Email">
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
                                ? 'bg-blue-600 text-white rounded-br-none'
                                : 'bg-white border border-slate-200 text-slate-700 rounded-bl-none shadow-sm'
                                }`}>
                                <p>{msg.text}</p>
                                <p className={`text-[10px] mt-1 text-right ${msg.sender === 'admin' ? 'text-blue-200' : 'text-slate-400'}`}>{msg.time}</p>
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
                            className="flex-1 px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-sm"
                        />
                        <button
                            onClick={handleSend}
                            disabled={!message.trim()}
                            className="p-2.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-xl transition-colors shadow-sm"
                        >
                            <Send className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default function AdminDriversPage() {
    const router = useRouter();
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [verificationFilter, setVerificationFilter] = useState('all');
    const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
    const [selectedDriver, setSelectedDriver] = useState<any>(null);
    const [chatDriver, setChatDriver] = useState<any>(null);
    const [currentPage, setCurrentPage] = useState(1);
    const [activeActionMenu, setActiveActionMenu] = useState<string | null>(null);

    // Close action menu when clicking outside
    useEffect(() => {
        const handleClickOutside = () => setActiveActionMenu(null);
        window.addEventListener('click', handleClickOutside);
        return () => window.removeEventListener('click', handleClickOutside);
    }, []);

    const filteredDrivers = mockDrivers.filter(driver => {
        const matchesSearch = driver.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            driver.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
            driver.plate.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = statusFilter === 'all' || driver.status === statusFilter;
        const matchesVerification = verificationFilter === 'all' || driver.verification === verificationFilter;

        return matchesSearch && matchesStatus && matchesVerification;
    });

    const totalPages = Math.ceil(filteredDrivers.length / ITEMS_PER_PAGE);
    const paginatedDrivers = filteredDrivers.slice(
        (currentPage - 1) * ITEMS_PER_PAGE,
        currentPage * ITEMS_PER_PAGE
    );

    const handleExport = () => {
        // Generate CSV Content
        const headers = ['ID', 'Name', 'Email', 'Phone', 'Status', 'Verification', 'Rating', 'Trips', 'Earnings', 'Vehicle', 'Plate'];
        const rows = filteredDrivers.map(d => [
            d.id, d.name, d.email, d.phone, d.status, d.verification, d.rating, d.trips, d.earnings, d.vehicle, d.plate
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
        setShowAdvancedFilters(true); // Open the panel so user sees the filter is active
    };

    const handlePageChange = (newPage: number) => {
        if (newPage >= 1 && newPage <= totalPages) {
            setCurrentPage(newPage);
        }
    };

    const getStatusBadge = (status: string) => {
        const styles: any = {
            online: 'bg-emerald-100/60 text-emerald-700 ring-1 ring-emerald-600/20',
            offline: 'bg-slate-100 text-slate-700 ring-1 ring-slate-600/20',
            blocked: 'bg-red-100/60 text-red-700 ring-1 ring-red-600/20',
        };
        const dotStyles: any = {
            online: 'bg-emerald-500',
            offline: 'bg-slate-500',
            blocked: 'bg-red-500',
        };

        return (
            <span className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold capitalize ${styles[status] || styles.offline}`}>
                <span className={`w-1.5 h-1.5 rounded-full ${dotStyles[status] || dotStyles.offline}`} />
                {status}
            </span>
        );
    };

    const getVerificationBadge = (status: string) => {
        const icons: any = {
            verified: <ShieldCheck className="w-3.5 h-3.5" />,
            pending: <AlertCircle className="w-3.5 h-3.5" />,
            rejected: <XCircle className="w-3.5 h-3.5" />,
        };
        const styles: any = {
            verified: 'text-blue-700 bg-blue-50 border-blue-100',
            pending: 'text-amber-700 bg-amber-50 border-amber-100',
            rejected: 'text-red-700 bg-red-50 border-red-100',
        };

        return (
            <div className={`flex items-center gap-1.5 px-3 py-1 rounded-md border text-xs font-medium w-fit ${styles[status]}`}>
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
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Drivers</h1>
                        <p className="text-slate-500 text-sm mt-1">Manage driver accounts, verification status, and performance.</p>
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
                            onClick={handleApproveNewDrivers}
                            className={`bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-sm shadow-blue-600/20 transition-all flex items-center gap-2 ${verificationFilter === 'pending' ? 'ring-4 ring-blue-100' : ''}`}
                        >
                            <CheckCircle className="w-4 h-4" />
                            Approve New Drivers
                        </button>
                    </div>
                </div>

                {/* Filters */}
                <div className="flex flex-col gap-4">
                    <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center gap-4 justify-between">
                        <div className="relative flex-1 max-w-md">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                            <input
                                type="text"
                                placeholder="Search drivers..."
                                className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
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
                                    className="pl-4 pr-10 py-2.5 rounded-lg border border-slate-300 text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white appearance-none cursor-pointer hover:border-slate-400 transition-colors"
                                    value={statusFilter}
                                    onChange={(e) => setStatusFilter(e.target.value)}
                                >
                                    <option value="all">All Status</option>
                                    <option value="online">Online</option>
                                    <option value="offline">Offline</option>
                                    <option value="blocked">Blocked</option>
                                </select>
                            </div>
                            <button
                                onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
                                className={`p-2.5 rounded-lg border transition-colors ${showAdvancedFilters ? 'bg-blue-50 border-blue-200 text-blue-600' : 'border-slate-300 text-slate-600 hover:bg-slate-50'}`}
                            >
                                <Filter className="w-4 h-4" />
                            </button>
                        </div>
                    </div>

                    {showAdvancedFilters && (
                        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm animate-in fade-in slide-in-from-top-2">
                            <div className="flex items-center gap-6 text-sm">
                                <span className="font-semibold text-slate-900">Advanced Filters:</span>

                                <label className="flex items-center gap-2 cursor-pointer">
                                    <span className="text-slate-600">Verification:</span>
                                    <select
                                        className="pl-2 pr-8 py-1.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white"
                                        value={verificationFilter}
                                        onChange={(e) => setVerificationFilter(e.target.value)}
                                    >
                                        <option value="all">Any</option>
                                        <option value="verified">Verified</option>
                                        <option value="pending">Pending</option>
                                        <option value="rejected">Rejected</option>
                                    </select>
                                </label>

                                <div className="ml-auto">
                                    <button
                                        onClick={() => {
                                            setVerificationFilter('all');
                                            setStatusFilter('all');
                                            setSearchTerm('');
                                        }}
                                        className="text-slate-500 hover:text-slate-900 font-medium"
                                    >
                                        Clear all filters
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Table */}
                <div className="bg-white/50 rounded-xl border border-slate-200/60 overflow-hidden">
                    <div className="overflow-x-auto min-h-[400px]">
                        <table className="min-w-full border-separate border-spacing-0 md:border-spacing-y-3">
                            <thead className="bg-slate-50/50">
                                <tr>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Driver Profile</th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Compliance</th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Vehicle Info</th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Rating</th>
                                    <th className="px-6 py-4 text-right text-xs font-semibold text-slate-500 uppercase tracking-wider">Total Earnings</th>
                                    <th className="px-6 py-4 text-right text-xs font-semibold text-slate-500 uppercase tracking-wider">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="bg-transparent">
                                {paginatedDrivers.length > 0 ? paginatedDrivers.map((driver) => (
                                    <tr
                                        key={driver.id}
                                        className="group bg-white hover:bg-white hover:-translate-y-1 hover:shadow-md transition-all duration-200 cursor-pointer rounded-lg relative"
                                        onClick={() => setSelectedDriver(driver)}
                                    >
                                        <td className="px-6 py-4 whitespace-nowrap rounded-l-lg border-y border-l border-slate-100 group-hover:border-blue-100">
                                            <div className="flex items-center gap-4">
                                                <div className="relative">
                                                    <img
                                                        src={driver.avatar}
                                                        alt={driver.name}
                                                        className="w-10 h-10 rounded-full object-cover ring-2 ring-white shadow-sm"
                                                    />
                                                    <div className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-white ${driver.status === 'online' ? 'bg-emerald-500' : 'bg-slate-300'}`}></div>
                                                </div>
                                                <div>
                                                    <div className="text-sm font-bold text-slate-900 group-hover:text-blue-700 transition-colors">{driver.name}</div>
                                                    <div className="text-xs text-slate-500">{driver.email}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap border-y border-slate-100 group-hover:border-blue-100">
                                            {getStatusBadge(driver.status)}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap border-y border-slate-100 group-hover:border-blue-100">
                                            {getVerificationBadge(driver.verification)}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap border-y border-slate-100 group-hover:border-blue-100">
                                            <div className="flex items-center gap-2">
                                                <div className="p-1.5 bg-slate-100 rounded-lg text-slate-500 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                                                    <Car className="w-4 h-4" />
                                                </div>
                                                <div className="flex flex-col">
                                                    <span className="text-sm text-slate-900 font-medium">{driver.vehicle}</span>
                                                    <span className="text-[11px] text-slate-500 uppercase tracking-wide bg-slate-100 px-1.5 rounded w-fit mt-0.5">{driver.plate}</span>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap border-y border-slate-100 group-hover:border-blue-100">
                                            <div className="flex items-center gap-2">
                                                <div className="flex items-center gap-1 bg-amber-50 border border-amber-100 px-2 py-0.5 rounded-full text-amber-700 font-bold text-sm">
                                                    <Star className="w-3 h-3 fill-current" />
                                                    {driver.rating}
                                                </div>
                                                <span className="text-xs text-slate-400">({driver.trips} trips)</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right border-y border-slate-100 group-hover:border-blue-100">
                                            <div className="text-sm font-bold text-slate-900">{driver.earnings}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right rounded-r-lg border-y border-r border-slate-100 group-hover:border-blue-100 relative">
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    setActiveActionMenu(activeActionMenu === driver.id ? null : driver.id);
                                                }}
                                                className="p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600 rounded-lg transition-all"
                                            >
                                                <MoreVertical className="w-4 h-4" />
                                            </button>

                                            {/* Action Menu Dropdown */}
                                            {activeActionMenu === driver.id && (
                                                <div className="absolute right-0 top-12 z-50 w-48 bg-white rounded-lg shadow-xl border border-slate-100 py-1 text-left animate-in fade-in zoom-in-95">
                                                    <button
                                                        onClick={(e) => { e.stopPropagation(); router.push(`/admin/driver/${driver.id}`); }}
                                                        className="w-full px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-blue-600 flex items-center gap-2"
                                                    >
                                                        <Eye className="w-4 h-4" /> View Profile
                                                    </button>
                                                    <button
                                                        onClick={(e) => { e.stopPropagation(); alert('Edit Driver'); }}
                                                        className="w-full px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-blue-600 flex items-center gap-2"
                                                    >
                                                        <Edit className="w-4 h-4" /> Edit Details
                                                    </button>
                                                    <button
                                                        onClick={(e) => { e.stopPropagation(); alert('Delete Driver'); }}
                                                        className="w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                                                    >
                                                        <Trash2 className="w-4 h-4" /> Delete Account
                                                    </button>
                                                </div>
                                            )}
                                        </td>
                                    </tr>
                                )) : (
                                    <tr>
                                        <td colSpan={7} className="px-6 py-12 text-center text-slate-500">
                                            <p>No drivers found matching your criteria.</p>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                    {/* Pagination */}
                    <div className="border-t border-slate-200/60 bg-white px-6 py-4 flex items-center justify-between rounded-b-xl">
                        <p className="text-xs text-slate-500">Showing <span className="font-bold text-slate-900">{Math.min((currentPage - 1) * ITEMS_PER_PAGE + 1, filteredDrivers.length)}</span> to <span className="font-bold text-slate-900">{Math.min(currentPage * ITEMS_PER_PAGE, filteredDrivers.length)}</span> of <span className="font-bold text-slate-900">{filteredDrivers.length}</span> results</p>
                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => handlePageChange(currentPage - 1)}
                                disabled={currentPage === 1}
                                className="px-3 py-1 text-xs font-medium text-slate-600 hover:bg-slate-50 rounded-md border border-slate-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                            >
                                Previous
                            </button>
                            <div className="flex items-center gap-1">
                                {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                                    <button
                                        key={page}
                                        onClick={() => handlePageChange(page)}
                                        className={`w-7 h-7 flex items-center justify-center text-xs font-medium rounded-md transition-colors ${currentPage === page ? 'bg-blue-600 text-white shadow-sm shadow-blue-600/20' : 'text-slate-600 hover:bg-slate-50'}`}
                                    >
                                        {page}
                                    </button>
                                ))}
                            </div>
                            <button
                                onClick={() => handlePageChange(currentPage + 1)}
                                disabled={currentPage === totalPages}
                                className="px-3 py-1 text-xs font-medium text-slate-600 hover:bg-slate-50 rounded-md border border-slate-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                            >
                                Next
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
