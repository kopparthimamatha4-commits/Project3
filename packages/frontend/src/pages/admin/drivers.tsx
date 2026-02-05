<<<<<<< HEAD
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
import { FaCar } from 'react-icons/fa';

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
    const [showHistory, setShowHistory] = useState(false);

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

    // Mock History Data for Demo
    const mockHistory = [
        { id: 1, date: 'Today, 10:23 AM', from: 'Airport Terminal 2', to: 'Grand Hyatt Mumbai', amount: '₹850', status: 'Completed' },
        { id: 2, date: 'Yesterday, 6:45 PM', from: 'Bandra West', to: 'Andheri East', amount: '₹420', status: 'Pending' },
        { id: 3, date: 'Jan 12, 2:30 PM', from: 'Lower Parel', to: 'Colaba Causeway', amount: '₹350', status: 'Completed' },
        { id: 4, date: 'Jan 10, 9:15 AM', from: 'Juhu Beach', to: 'Powai Lake', amount: '₹290', status: 'Cancelled' },
        { id: 5, date: 'Jan 08, 11:00 PM', from: 'Marine Drive', to: 'Worli Sea Face', amount: '₹180', status: 'Completed' },
    ];

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-300 p-4">
            <div className={`bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full transition-all duration-300 ${showHistory ? 'max-w-md' : 'max-w-3xl'} max-h-[85vh] overflow-y-auto animate-in zoom-in-95 scrollbar-hide border border-slate-200 dark:border-slate-800`}>

                {/* Close Button - Absolute */}
                <div className="absolute top-4 right-4 z-20">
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
                            {mockHistory.map((trip) => (
                                <div key={trip.id} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-700 hover:border-slate-200 dark:hover:border-slate-600 transition-colors">
                                    <div>
                                        <div className="flex items-center gap-2 mb-1.5">
                                            <span className="text-xs font-bold text-slate-800 dark:text-slate-200">{trip.date}</span>
                                            <span className={`w-24 h-6 flex items-center justify-center rounded-full text-[10px] font-bold uppercase tracking-wide border ${trip.status === 'Completed' ? 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 border-emerald-100 dark:border-emerald-800' :
                                                trip.status === 'Cancelled' ? 'bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-400 border-red-100 dark:border-red-800' :
                                                    'bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 border-amber-100 dark:border-amber-800'
                                                }`}>
                                                {trip.status}
                                            </span>
                                        </div>
                                        <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5 font-medium">
                                            <MapPin className="w-3 h-3 text-slate-400 dark:text-slate-500" /> {trip.from}
                                            <span className="text-slate-300 dark:text-slate-600">•</span>
                                            {trip.to}
                                        </p>
                                    </div>
                                    <p className="text-sm font-bold text-slate-900 dark:text-white">{trip.amount}</p>
                                </div>
                            ))}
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
                        <div className="md:w-2/5 bg-slate-50 dark:bg-slate-800/50 p-8 flex flex-col items-center justify-center text-center border-r border-slate-100 dark:border-slate-800 relative overflow-hidden">
                            {/* Decorative Background Circle */}
                            <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-blue-50 dark:from-blue-900/20 to-transparent opacity-50"></div>

                            <div className="relative mb-4 z-10">
                                <img
                                    src={driver.avatar}
                                    alt={driver.name}
                                    className="w-32 h-32 rounded-full object-cover shadow-xl ring-4 ring-white dark:ring-slate-700"
                                />
                                <div className={`absolute bottom-1 right-1 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide border shadow-sm ${driver.status === 'online' ? 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 border-white dark:border-slate-800' : 'bg-slate-50 dark:bg-slate-700 text-slate-500 dark:text-slate-400 border-white dark:border-slate-800'}`}>
                                    {driver.status}
                                </div>
                            </div>

                            <h2 className="text-2xl font-bold text-slate-900 dark:text-white relative z-10">{driver.name}</h2>
                            <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400 text-xs mt-2 relative z-10 font-medium">
                                <MapPin className="w-3.5 h-3.5" />
                                {driver.location}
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
                            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-6 pb-2 border-b border-slate-100 dark:border-slate-800">Driver Overview</h3>

                            {/* Stats Grid */}
                            <div className="grid grid-cols-3 gap-3 mb-8">
                                <div className="p-3 bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow group text-center cursor-default">
                                    <div className="mx-auto p-1.5 bg-amber-50 dark:bg-amber-900/30 w-fit rounded-lg text-amber-500 dark:text-amber-400 mb-2 group-hover:scale-110 transition-transform">
                                        <Star className="w-4 h-4 fill-current" />
                                    </div>
                                    <p className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">{driver.rating}</p>
                                    <p className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 uppercase">Rating</p>
                                </div>
                                <div className="p-3 bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow group text-center cursor-default">
                                    <div className="mx-auto p-1.5 bg-emerald-50 dark:bg-emerald-900/30 w-fit rounded-lg text-emerald-600 dark:text-emerald-400 mb-2 group-hover:scale-110 transition-transform">
                                        <IndianRupee className="w-4 h-4" />
                                    </div>
                                    <p className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">{driver.earnings}</p>
                                    <p className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 uppercase">Earned</p>
                                </div>
                                <div className="p-3 bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow group text-center cursor-default">
                                    <div className="mx-auto p-1.5 bg-blue-50 dark:bg-blue-900/30 w-fit rounded-lg text-blue-600 dark:text-blue-400 mb-2 group-hover:scale-110 transition-transform">
                                        <TrendingUp className="w-4 h-4" />
                                    </div>
                                    <p className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">{driver.trips}</p>
                                    <p className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 uppercase">Trips</p>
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
                                        <p className="text-sm font-semibold text-slate-900 dark:text-white">{driver.phone}</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4 group">
                                    <div className="w-10 h-10 bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-full flex items-center justify-center border border-slate-100 dark:border-slate-700 group-hover:bg-slate-100 dark:group-hover:bg-slate-750 transition-colors">
                                        <FaCar className="w-4 h-4" />
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wide">Vehicle</p>
                                        <p className="text-sm font-semibold text-slate-900 dark:text-white">{driver.vehicle} <span className="text-slate-400 dark:text-slate-600 font-normal ml-1">• {driver.plate}</span></p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4 group">
                                    <div className="w-10 h-10 bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-full flex items-center justify-center border border-slate-100 dark:border-slate-700 group-hover:bg-slate-100 dark:group-hover:bg-slate-750 transition-colors">
                                        <Calendar className="w-4 h-4" />
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wide">Joined</p>
                                        <p className="text-sm font-semibold text-slate-900 dark:text-white">{driver.joined}</p>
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
            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col h-[600px] max-h-[90vh] border border-slate-200 dark:border-slate-800">
                {/* Chat Header */}
                <div className="p-4 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between shrink-0">
                    <div className="flex items-center gap-3">
                        <div className="relative">
                            <img src={driver.avatar} alt={driver.name} className="w-10 h-10 rounded-full object-cover ring-2 ring-white dark:ring-slate-800" />
                            <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-white dark:border-slate-900 rounded-full"></div>
                        </div>
                        <div>
                            <h3 className="font-bold text-slate-900 dark:text-white">{driver.name}</h3>
                            <p className="text-xs text-slate-500 dark:text-slate-400">Online</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <a href={`mailto:${driver.email}`} className="p-2 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-full text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors" title="Send Email">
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
                                ? 'bg-blue-600 text-white rounded-br-none'
                                : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 rounded-bl-none shadow-sm'
                                }`}>
                                <p>{msg.text}</p>
                                <p className={`text-[10px] mt-1 text-right ${msg.sender === 'admin' ? 'text-blue-200' : 'text-slate-400 dark:text-slate-500'}`}>{msg.time}</p>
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
                            className="flex-1 px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:focus:ring-blue-500/10 focus:border-blue-500 dark:focus:border-blue-500 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500"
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
                        <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Drivers</h1>
                        <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Manage driver accounts, verification status, and performance.</p>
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
                                    <option value="blocked">Blocked</option>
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
                                        className="text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white font-medium"
                                    >
                                        Clear all filters
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Table */}
                <div className="bg-white/50 dark:bg-slate-900/50 rounded-xl border border-slate-200/60 dark:border-slate-800/60 overflow-hidden">
                    <div className="overflow-x-auto min-h-[400px]">
                        <table className="min-w-full border-separate border-spacing-0 md:border-spacing-y-3">
                            <thead className="bg-slate-50/50 dark:bg-slate-800/50">
                                <tr>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Driver Profile</th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Status</th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Compliance</th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Vehicle Info</th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Rating</th>
                                    <th className="px-6 py-4 text-right text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Total Earnings</th>
                                    <th className="px-6 py-4 text-right text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="bg-transparent">
                                {paginatedDrivers.length > 0 ? paginatedDrivers.map((driver) => (
                                    <tr
                                        key={driver.id}
                                        className="group bg-white dark:bg-slate-900 hover:bg-white dark:hover:bg-slate-900 hover:-translate-y-1 hover:shadow-md transition-all duration-200 cursor-pointer rounded-lg relative"
                                        onClick={() => setSelectedDriver(driver)}
                                    >
                                        <td className="px-6 py-4 whitespace-nowrap rounded-l-lg border-y border-l border-slate-100 dark:border-slate-800 group-hover:border-blue-100 dark:group-hover:border-blue-900/30">
                                            <div className="flex items-center gap-4">
                                                <div className="relative">
                                                    <img
                                                        src={driver.avatar}
                                                        alt={driver.name}
                                                        className="w-10 h-10 rounded-full object-cover ring-2 ring-white dark:ring-slate-800 shadow-sm"
                                                    />
                                                    <div className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-white dark:border-slate-800 ${driver.status === 'online' ? 'bg-emerald-500' : 'bg-slate-300 dark:bg-slate-600'}`}></div>
                                                </div>
                                                <div>
                                                    <div className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors">{driver.name}</div>
                                                    <div className="text-xs text-slate-500 dark:text-slate-400">{driver.email}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap border-y border-slate-100 dark:border-slate-800 group-hover:border-blue-100 dark:group-hover:border-blue-900/30">
                                            {getStatusBadge(driver.status)}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap border-y border-slate-100 dark:border-slate-800 group-hover:border-blue-100 dark:group-hover:border-blue-900/30">
                                            {getVerificationBadge(driver.verification)}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap border-y border-slate-100 dark:border-slate-800 group-hover:border-blue-100 dark:group-hover:border-blue-900/30">
                                            <div className="flex items-center gap-2">
                                                <div className="p-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg text-slate-500 dark:text-slate-400 group-hover:bg-blue-50 dark:group-hover:bg-blue-900/30 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                                    <FaCar className="w-4 h-4" />
                                                </div>
                                                <div className="flex flex-col">
                                                    <span className="text-sm text-slate-900 dark:text-white font-medium">{driver.vehicle}</span>
                                                    <span className="text-[11px] text-slate-500 dark:text-slate-400 uppercase tracking-wide bg-slate-100 dark:bg-slate-800 px-1.5 rounded w-fit mt-0.5">{driver.plate}</span>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap border-y border-slate-100 dark:border-slate-800 group-hover:border-blue-100 dark:group-hover:border-blue-900/30">
                                            <div className="flex items-center gap-2">
                                                <div className="flex items-center gap-1 bg-amber-50 dark:bg-amber-900/30 border border-amber-100 dark:border-amber-900/50 px-2 py-0.5 rounded-full text-amber-700 dark:text-amber-500 font-bold text-sm">
                                                    <Star className="w-3 h-3 fill-current" />
                                                    {driver.rating}
                                                </div>
                                                <span className="text-xs text-slate-400 dark:text-slate-500">({driver.trips} trips)</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right border-y border-slate-100 dark:border-slate-800 group-hover:border-blue-100 dark:group-hover:border-blue-900/30">
                                            <div className="text-sm font-bold text-slate-900 dark:text-white">{driver.earnings}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right rounded-r-lg border-y border-r border-slate-100 dark:border-slate-800 group-hover:border-blue-100 dark:group-hover:border-blue-900/30 relative">
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    setActiveActionMenu(activeActionMenu === driver.id ? null : driver.id);
                                                }}
                                                className="p-2 text-slate-400 dark:text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg transition-all"
                                            >
                                                <MoreVertical className="w-4 h-4" />
                                            </button>

                                            {/* Action Menu Dropdown */}
                                            {activeActionMenu === driver.id && (
                                                <div className="absolute right-0 top-12 z-50 w-48 bg-white dark:bg-slate-900 rounded-lg shadow-xl border border-slate-100 dark:border-slate-800 py-1 text-left animate-in fade-in zoom-in-95">
                                                    <button
                                                        onClick={(e) => { e.stopPropagation(); router.push(`/admin/driver/${driver.id}`); }}
                                                        className="w-full px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-blue-600 dark:hover:text-blue-400 flex items-center gap-2"
                                                    >
                                                        <Eye className="w-4 h-4" /> View Profile
                                                    </button>
                                                    <button
                                                        onClick={(e) => { e.stopPropagation(); alert('Edit Driver'); }}
                                                        className="w-full px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-blue-600 dark:hover:text-blue-400 flex items-center gap-2"
                                                    >
                                                        <Edit className="w-4 h-4" /> Edit Details
                                                    </button>
                                                    <button
                                                        onClick={(e) => { e.stopPropagation(); alert('Delete Driver'); }}
                                                        className="w-full px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 flex items-center gap-2"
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
                    <div className="border-t border-slate-200/60 dark:border-slate-800/60 bg-white dark:bg-slate-900 px-6 py-4 flex items-center justify-between rounded-b-xl">
                        <p className="text-xs text-slate-500 dark:text-slate-400">Showing <span className="font-bold text-slate-900 dark:text-white">{Math.min((currentPage - 1) * ITEMS_PER_PAGE + 1, filteredDrivers.length)}</span> to <span className="font-bold text-slate-900 dark:text-white">{Math.min(currentPage * ITEMS_PER_PAGE, filteredDrivers.length)}</span> of <span className="font-bold text-slate-900 dark:text-white">{filteredDrivers.length}</span> results</p>
                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => handlePageChange(currentPage - 1)}
                                disabled={currentPage === 1}
                                className="px-3 py-1 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-md border border-slate-200 dark:border-slate-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                            >
                                Previous
                            </button>
                            <div className="flex items-center gap-1">
                                {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                                    <button
                                        key={page}
                                        onClick={() => handlePageChange(page)}
                                        className={`w-7 h-7 flex items-center justify-center text-xs font-medium rounded-md transition-colors ${currentPage === page ? 'bg-blue-600 text-white shadow-sm shadow-blue-600/20' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'}`}
                                    >
                                        {page}
                                    </button>
                                ))}
                            </div>
                            <button
                                onClick={() => handlePageChange(currentPage + 1)}
                                disabled={currentPage === totalPages}
                                className="px-3 py-1 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-md border border-slate-200 dark:border-slate-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                            >
                                Next
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
=======
import React from 'react';

export default function AdminDrivers() {
    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold">Manage Drivers</h1>
        </div>
    );
>>>>>>> origin/feature/all-ui-updates
}
