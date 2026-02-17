
import React, { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/router';
import { AdminLayout } from '@/components/admin/layout/AdminLayout';
import {
    Search,
    Calendar,
    FileText,
    CheckCircle,
    XCircle,
    Clock,
    Filter,
    ArrowLeft,
    MapPin,
    CreditCard,
    Phone,
    Car,
    AlertCircle,
    ChevronDown,
    Download,
    Eye,
    Navigation,
    MessageSquare,
    Activity,
    Zap,
    AlertTriangle,
    BarChart3,
    Map,
    List
} from 'lucide-react';
import { adminService } from '../../services/admin.service';

const ITEMS_PER_PAGE = 10;

// Mock Data for New Panels
const MOCK_LIVE_ACTIVITY = [
    { id: 'T-1024', driver: 'Vikram S.', rider: 'Rahul M.', status: 'en_route', location: 'Indiranagar' },
    { id: 'T-1025', driver: 'Amit K.', rider: 'Sneha P.', status: 'picking_up', location: 'Koramangala' },
    { id: 'T-1026', driver: 'Sarah J.', rider: 'David L.', status: 'en_route', location: 'HSR Layout' },
];

const MOCK_DEMAND_ZONES = [
    { zone: 'Indiranagar', status: 'High', drivers: 12, riders: 28 },
    { zone: 'Whitefield', status: 'Critical', drivers: 5, riders: 15 },
    { zone: 'MG Road', status: 'Moderate', drivers: 18, riders: 20 },
];

const MOCK_EXCEPTIONS = [
    { id: 'T-998', issue: 'Long Wait Time', time: '12m ago', zone: 'Bellandur' },
    { id: 'T-992', issue: 'Driver Cancellation', time: '25m ago', zone: 'JP Nagar' },
];

const MOCK_STATS = [
    { title: 'Total Trips', value: '1,245', change: '+12%', icon: FileText, color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-100' },
    { title: 'Active Trips', value: '42', change: '+5%', icon: Activity, color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-100' },
    { title: 'Completed', value: '1,105', change: '+15%', icon: CheckCircle, color: 'text-violet-600', bg: 'bg-violet-50', border: 'border-violet-100' },
    { title: 'Cancelled', value: '98', change: '-2%', icon: XCircle, color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-100' },
];

export default function AdminTripsPage() {
    const router = useRouter();
    const [bookings, setBookings] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [totalBookings, setTotalBookings] = useState(0);

    const [filters, setFilters] = useState({
        date: '',
        search: '',
        status: 'all',
        type: 'all',
    });
    const [currentPage, setCurrentPage] = useState(1);
    const [selectedBooking, setSelectedBooking] = useState<any | null>(null);
    const [isRefreshing, setIsRefreshing] = useState(false);
    const [showFilters, setShowFilters] = useState(false);
    const [showLiveMap, setShowLiveMap] = useState(false);

    useEffect(() => {
        if (router.query.type) {
            setFilters(prev => ({ ...prev, type: router.query.type as string }));
        }
    }, [router.query]);

    // Fetch Trips
    const fetchTrips = async () => {
        setLoading(true);
        try {
            const response = await adminService.getTrips({
                status: filters.status !== 'all' ? filters.status : undefined,
                search: filters.search || undefined,
                type: filters.type,
                page: currentPage,
                limit: ITEMS_PER_PAGE
            });
            if (response.success) {
                setBookings(response.data);
                setTotalBookings(response.total);
            } else {
                // Fallback Mock Data if API fails or is empty for dev
                setBookings([
                    {
                        _id: 'TRIP-2024-001',
                        createdAt: new Date().toISOString(),
                        rider: { _id: 'USR-001', name: 'Rahul Sharma', phone: '+91 98765 43210', rating: 4.8 },
                        driver: { _id: 'DRV-001', name: 'Vikram Singh', phone: '+91 99887 76655', rating: 4.9, vehicle: 'Toyota Etios' },
                        pickup: { address: 'Indiranagar, Bangalore' },
                        dropoff: { address: 'Koramangala, Bangalore' },
                        status: 'in_progress',
                        fare: 250,
                        paymentMethod: 'UPI',
                        duration: 45
                    },
                    {
                        _id: 'TRIP-2024-002',
                        createdAt: new Date(Date.now() - 3600000).toISOString(),
                        rider: { _id: 'USR-002', name: 'Priya Gupta', phone: '+91 88776 65544', rating: 4.9 },
                        driver: { _id: 'DRV-002', name: 'Raj Kumar', phone: '+91 77665 54433', rating: 4.7, vehicle: 'Maruti Dzire' },
                        pickup: { address: 'MG Road, Bangalore' },
                        dropoff: { address: 'Whitefield, Bangalore' },
                        status: 'completed',
                        fare: 450,
                        paymentMethod: 'Cash',
                        duration: 60
                    }
                ]);
                setTotalBookings(2);
            }
        } catch (error) {
            console.error("Failed to fetch trips", error);
        } finally {
            setLoading(false);
            setIsRefreshing(false);
        }
    };

    useEffect(() => {
        const debounce = setTimeout(fetchTrips, 300);
        return () => clearTimeout(debounce);
    }, [filters, currentPage]);

    const handleFilterChange = (key: string, value: string) => {
        setFilters(prev => ({ ...prev, [key]: value }));
        setCurrentPage(1);
    };

    const resetFilters = () => {
        setIsRefreshing(true);
        setFilters({ date: '', search: '', status: 'all', type: 'all' });
        setCurrentPage(1);
    };

    const getStatusBadge = (status: string) => {
        const styles: any = {
            completed: 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800',
            cancelled: 'bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-400 border-red-200 dark:border-red-800',
            in_progress: 'bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-800',
            searching: 'bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-800',
            scheduled: 'bg-violet-50 dark:bg-violet-900/30 text-violet-700 dark:text-violet-400 border-violet-200 dark:border-violet-800',
        };

        const icons: any = {
            completed: <CheckCircle className="w-3.5 h-3.5" />,
            cancelled: <XCircle className="w-3.5 h-3.5" />,
            in_progress: <Activity className="w-3.5 h-3.5 animate-pulse" />,
            searching: <Search className="w-3.5 h-3.5 animate-bounce" />,
            scheduled: <Calendar className="w-3.5 h-3.5" />,
        };

        const displayStatus = status || 'searching';

        return (
            <span className={`flex items-center justify-center gap-2 px-2 py-1 rounded-full text-[10px] font-semibold border capitalize w-24 shadow-sm ${styles[displayStatus] || styles.searching}`}>
                {icons[displayStatus]}
                <span className="capitalize">{displayStatus.replace('_', ' ')}</span>
            </span>
        );
    };

    const totalPages = Math.ceil(totalBookings / ITEMS_PER_PAGE);

    // Detailed View Component
    if (selectedBooking) {
        return (
            <AdminLayout>
                <div className="max-w-7xl mx-auto space-y-6 pb-12 animate-in slide-in-from-bottom-4 fade-in duration-500">
                    {/* Header Navigation */}
                    <div className="flex items-center justify-between">
                        <button
                            onClick={() => setSelectedBooking(null)}
                            className="flex items-center gap-2 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors group"
                        >
                            <ArrowLeft className="w-5 h-5 transition-transform group-hover:-translate-x-1" />
                            <span className="font-bold text-sm">Back to Trips List</span>
                        </button>
                        <div className="flex items-center gap-3">
                            {getStatusBadge(selectedBooking.status)}
                            <button className="p-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-500 hover:text-slate-900 dark:text-slate-400 hover:shadow-md transition-all">
                                <Download className="w-5 h-5" />
                            </button>
                            {selectedBooking.status !== 'cancelled' && (
                                <button className="px-5 py-2.5 bg-red-50 text-red-600 font-bold text-sm rounded-xl hover:bg-red-100 border border-red-100 transition-colors flex items-center gap-2">
                                    <XCircle className="w-4 h-4" /> Cancel Trip
                                </button>
                            )}
                        </div>
                    </div>

                    {/* Main Content Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                        {/* Left Column (2/3) */}
                        <div className="lg:col-span-2 space-y-6">

                            {/* Route Map Card */}
                            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
                                <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
                                    <h3 className="font-bold text-slate-900 dark:text-white text-lg flex items-center gap-2">
                                        <MapPin className="w-5 h-5 text-blue-500" /> Route Details
                                    </h3>
                                    <span className="text-sm font-medium text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full">
                                        {selectedBooking.duration || '0'} mins • {selectedBooking.distance || '12.5'} km
                                    </span>
                                </div>

                                {/* Mock Map Area */}
                                <div className="h-[400px] w-full bg-slate-100 dark:bg-slate-800 relative group overflow-hidden">
                                    <div className="absolute inset-0 bg-[url('/images/map-placeholder.png')] bg-cover bg-center transition-all duration-700"></div>
                                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                        <div className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-md px-6 py-4 rounded-2xl shadow-xl border border-white/20 dark:border-slate-700/50 flex flex-col items-center gap-4 max-w-sm w-full mx-4">
                                            <div className="w-full">
                                                <div className="flex items-start gap-4">
                                                    <div className="flex flex-col items-center mt-1">
                                                        <div className="w-3 h-3 rounded-full bg-emerald-500 ring-4 ring-emerald-100 dark:ring-emerald-900/30"></div>
                                                        <div className="w-0.5 h-12 bg-gradient-to-b from-emerald-500 to-red-500 my-1"></div>
                                                        <div className="w-3 h-3 rounded-full bg-red-500 ring-4 ring-red-100 dark:ring-red-900/30"></div>
                                                    </div>
                                                    <div className="flex-1 space-y-6">
                                                        <div>
                                                            <p className="text-[10px] font-bold text-slate-400">Pickup</p>
                                                            <p className="font-bold text-slate-800 dark:text-slate-200 text-sm">{selectedBooking.pickup?.address}</p>
                                                            <p className="text-xs text-slate-500 mt-1">{new Date(selectedBooking.createdAt).toLocaleTimeString()}</p>
                                                        </div>
                                                        <div>
                                                            <p className="text-[10px] font-bold text-slate-400">Dropoff</p>
                                                            <p className="font-bold text-slate-800 dark:text-slate-200 text-sm">{selectedBooking.dropoff?.address}</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <button className="absolute bottom-4 right-4 bg-white dark:bg-slate-900 p-2 rounded-lg shadow-md border border-slate-200 dark:border-slate-800 text-blue-600 font-bold text-xs flex items-center gap-2 hover:bg-slate-50 transition-colors">
                                        <Navigation className="w-4 h-4" /> Open in Maps
                                    </button>
                                </div>
                            </div>

                            {/* Trip Timeline & Events (Placeholder) */}
                            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 p-6">
                                <h3 className="font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
                                    <Clock className="w-5 h-5 text-violet-500" /> Trip Timeline
                                </h3>
                                <div className="space-y-6 relative before:absolute before:inset-y-0 before:left-2.5 before:w-0.5 before:bg-slate-100 dark:before:bg-slate-800 ml-1">
                                    {[
                                        { time: new Date(selectedBooking.createdAt).toLocaleTimeString(), title: 'Trip Requested', desc: 'Rider requested a ride', icon: CheckCircle, color: 'text-blue-500' },
                                        { time: selectedBooking.driver ? '5 mins later' : 'Searching', title: 'Driver Assigned', desc: selectedBooking.driver ? `${selectedBooking.driver.name} accepted the request` : 'Finding nearby drivers...', icon: Car, color: 'text-orange-500' },
                                        { time: selectedBooking.status === 'completed' ? '45 mins later' : 'Pending', title: 'Trip Completed', desc: 'Rider reached destination', icon: Flag, color: 'text-emerald-500' }
                                    ].map((event, idx) => {
                                        const Icon = event.icon;
                                        return (
                                            <div key={idx} className="relative pl-10">
                                                <div className="absolute left-0 top-1 w-5 h-5 rounded-full bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-700 flex items-center justify-center z-10">
                                                    <div className={`w-2 h-2 rounded-full ${event.color?.replace('text', 'bg')}`}></div>
                                                </div>
                                                <div>
                                                    <p className="text-xs font-bold text-slate-500 dark:text-slate-400 mb-0.5">{event.time}</p>
                                                    <h4 className="font-bold text-slate-900 dark:text-white text-sm">{event.title}</h4>
                                                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{event.desc}</p>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>

                        </div>

                        {/* Right Column (1/3) */}
                        <div className="space-y-6">

                            {/* Rider Card */}
                            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 p-6">
                                <h3 className="font-bold text-slate-900 dark:text-white text-xs mb-4">Rider Details</h3>
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="w-14 h-14 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold text-xl border-2 border-white dark:border-slate-800 shadow-sm">
                                        {selectedBooking.rider?.name?.charAt(0) || 'U'}
                                    </div>
                                    <div className="cursor-pointer hover:opacity-80 transition-opacity" onClick={() => selectedBooking.rider?._id && router.push(`/admin/user/${selectedBooking.rider._id}`)}>
                                        <h4 className="font-bold text-slate-900 dark:text-white text-lg hover:text-blue-600 transition-colors">{selectedBooking.rider?.name || 'Unknown User'}</h4>
                                        <div className="flex items-center gap-1 text-xs font-bold text-amber-500 bg-amber-50 dark:bg-amber-900/20 px-2 py-0.5 rounded-full w-fit mt-1">
                                            ★ {selectedBooking.rider?.rating || 'New'}
                                        </div>
                                    </div>
                                </div>
                                <div className="space-y-3">
                                    <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/50 p-3 rounded-xl">
                                        <Phone className="w-4 h-4 text-slate-400" /> {selectedBooking.rider?.phone || 'N/A'}
                                    </div>
                                    <button className="w-full py-2.5 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 font-bold rounded-xl text-sm hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors flex items-center justify-center gap-2">
                                        <MessageSquare className="w-4 h-4" /> Message Rider
                                    </button>
                                </div>
                            </div>

                            {/* Driver Card */}
                            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 p-6">
                                <h3 className="font-bold text-slate-900 dark:text-white text-xs mb-4">Driver Details</h3>
                                {selectedBooking.driver ? (
                                    <>
                                        <div className="flex items-center gap-4 mb-4">
                                            <div className="w-14 h-14 rounded-full bg-orange-50 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400 flex items-center justify-center font-bold text-xl border-2 border-white dark:border-slate-800 shadow-sm">
                                                {selectedBooking.driver.name.charAt(0)}
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-slate-900 dark:text-white text-lg">{selectedBooking.driver.name}</h4>
                                                <p className="text-sm text-slate-500">{selectedBooking.driver.vehicle || 'Vehicle Details N/A'}</p>
                                            </div>
                                        </div>
                                        <div className="space-y-3">
                                            <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/50 p-3 rounded-xl">
                                                <Phone className="w-4 h-4 text-slate-400" /> {selectedBooking.driver.phone}
                                            </div>
                                            <button
                                                onClick={() => selectedBooking.driver?._id && router.push(`/admin/driver/${selectedBooking.driver._id}`)}
                                                className="w-full py-2.5 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-bold rounded-xl text-sm border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                                            >
                                                View Profile
                                            </button>
                                        </div>
                                    </>
                                ) : (
                                    <div className="text-center py-8 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-dashed border-slate-200 dark:border-slate-700">
                                        <div className="w-12 h-12 bg-white dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-3 shadow-sm">
                                            <Search className="w-5 h-5 text-slate-400 animate-pulse" />
                                        </div>
                                        <p className="font-bold text-slate-900 dark:text-white text-sm">Searching for Driver</p>
                                        <p className="text-xs text-slate-500 mt-1">Requests sent to nearby drivers</p>
                                        <button className="mt-4 px-4 py-2 bg-blue-600 text-white text-xs font-bold rounded-lg hover:bg-blue-700 transition-colors">
                                            Assign Manually
                                        </button>
                                    </div>
                                )}
                            </div>

                            {/* Financial Info */}
                            <div className="bg-gradient-to-br from-slate-900 to-slate-800 dark:from-black dark:to-slate-900 rounded-2xl shadow-lg border border-slate-800 p-6 text-white relative overflow-hidden">
                                <div className="absolute top-0 right-0 -mr-10 -mt-10 w-32 h-32 bg-white/10 rounded-full blur-3xl"></div>
                                <h3 className="font-bold text-slate-400 text-xs mb-4 relative z-10">Payment Information</h3>
                                <div className="flex items-baseline gap-1 mb-6 relative z-10">
                                    <span className="text-4xl font-bold">₹{selectedBooking.fare}</span>
                                    <span className="text-sm text-emerald-400 font-bold">PAID</span>
                                </div>
                                <div className="space-y-3 relative z-10">
                                    <div className="flex justify-between text-sm text-slate-400">
                                        <span>Base Fare</span>
                                        <span className="text-white">₹{Math.round(selectedBooking.fare * 0.8)}</span>
                                    </div>
                                    <div className="flex justify-between text-sm text-slate-400">
                                        <span>Taxes & Fees</span>
                                        <span className="text-white">₹{Math.round(selectedBooking.fare * 0.2)}</span>
                                    </div>
                                    <div className="h-px bg-slate-700/50 my-2"></div>
                                    <div className="flex justify-between text-sm text-slate-300 font-bold">
                                        <span>Payment Method</span>
                                        <span className="uppercase flex items-center gap-2"><CreditCard className="w-4 h-4" /> {selectedBooking.paymentMethod}</span>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </AdminLayout>
        );
    }

    // Default List View
    return (
        <AdminLayout>
            <div className="max-w-7xl mx-auto flex flex-col gap-8 pb-10 animate-in fade-in duration-500">

                {/* 1. Header & Summary Section */}
                <div className="space-y-6">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">Trips Management</h1>
                        <p className="text-slate-500 dark:text-slate-400 font-medium mt-1">Monitor ride activity, analyze trends, and manage bookings.</p>
                    </div>

                    {/* Alerts Section - Conditional */}
                    <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-xl p-4 flex items-start gap-3 animate-in fade-in slide-in-from-top-2">
                        <AlertCircle className="w-5 h-5 text-amber-600 dark:text-amber-500 shrink-0 mt-0.5" />
                        <div className="flex-1">
                            <h4 className="font-bold text-amber-800 dark:text-amber-400 text-sm">High Demand Alert</h4>
                            <p className="text-xs text-amber-700 dark:text-amber-500 mt-1">3 trips in Indiranagar are waiting for drivers for more than 5 minutes.</p>
                        </div>
                        <button className="text-xs font-bold text-amber-800 dark:text-amber-400 hover:underline">View Properties</button>
                    </div>

                    {/* Summary Cards Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {MOCK_STATS.map((stat, idx) => (
                            <div key={idx} className={`bg-white dark:bg-slate-900 p-5 rounded-2xl border ${stat.border} dark:border-slate-800 shadow-sm flex items-center gap-4 transition-all duration-300`}>
                                <div className={`flex items-center justify-center shrink-0 ${stat.color} dark:bg-transparent`}>
                                    <stat.icon className="w-8 h-8" />
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-slate-500 dark:text-slate-400">{stat.title}</p>
                                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-0.5">{stat.value}</h3>
                                    <p className={`text-xs font-bold mt-1 ${stat.change.startsWith('+') ? 'text-emerald-600' : 'text-red-500'}`}>
                                        {stat.change} <span className="text-slate-400 font-normal">vs last week</span>
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* 2. Operational Control Panel */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                    {/* Live Trip Activity Panel */}
                    <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-2xl border border-blue-100 dark:border-slate-800 shadow-sm overflow-hidden flex flex-col h-[500px]">
                        <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-blue-50/30 dark:bg-slate-800/50 shrink-0">
                            <div>
                                <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                    <Activity className="w-4 h-4 text-blue-600" /> Live Trip Activity
                                </h3>
                                <p className="text-xs text-slate-500 mt-1">Real-time status of ongoing rides</p>
                            </div>
                            <button
                                onClick={() => setShowLiveMap(!showLiveMap)}
                                className="flex items-center gap-2 text-xs font-bold text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 px-3 py-1.5 rounded-lg transition-all border border-blue-100 dark:border-blue-900/30 active:scale-95"
                            >
                                {showLiveMap ? (
                                    <>
                                        <List className="w-3.5 h-3.5" /> View List
                                    </>
                                ) : (
                                    <>
                                        <Map className="w-3.5 h-3.5" /> View Map
                                    </>
                                )}
                            </button>
                        </div>

                        {showLiveMap ? (
                            <div className="flex-1 relative bg-slate-100 dark:bg-slate-800 group overflow-hidden">
                                <div className="absolute inset-0 bg-[url('/images/map-placeholder.png')] bg-cover bg-center transition-all duration-700"></div>
                                {/* Animated Pulse Markers for Live Trips */}
                                {MOCK_LIVE_ACTIVITY.map((trip, idx) => (
                                    <div
                                        key={trip.id}
                                        className="absolute p-1 rounded-full bg-blue-500/20 animate-pulse"
                                        style={{
                                            top: `${30 + (idx * 20)}%`,
                                            left: `${20 + (idx * 25)}%`,
                                            animationDelay: `${idx * 0.5}s`
                                        }}
                                    >
                                        <div className="w-3 h-3 bg-blue-600 rounded-full ring-2 ring-white dark:ring-slate-900 shadow-lg cursor-pointer hover:scale-125 transition-transform" title={`${trip.driver} • ${trip.status}`}></div>
                                    </div>
                                ))}
                                <div className="absolute bottom-4 left-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 shadow-sm text-xs font-bold text-slate-600 dark:text-slate-300">
                                    {MOCK_LIVE_ACTIVITY.length} Active Trips
                                </div>
                            </div>
                        ) : (
                            <div className="flex-1 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
                                {MOCK_LIVE_ACTIVITY.map((trip) => (
                                    <div key={trip.id} className="p-4 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer group">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold text-xs ring-4 ring-blue-50 dark:ring-blue-900/10">
                                                {trip.driver.charAt(0)}
                                            </div>
                                            <div>
                                                <p className="font-bold text-slate-900 dark:text-white text-sm group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{trip.driver} • {trip.rider}</p>
                                                <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-0.5">
                                                    <MapPin className="w-3 h-3" /> {trip.location}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${trip.status === 'picking_up'
                                                ? 'bg-amber-50 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400'
                                                : 'bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
                                                }`}>
                                                {trip.status.replace('_', ' ')}
                                            </span>
                                            <p className="text-[10px] text-slate-400 font-mono mt-1">{trip.id}</p>
                                        </div>
                                    </div>
                                ))}
                                <div className="p-3 text-center sticky bottom-0 bg-white dark:bg-slate-900 border-t border-slate-50 dark:border-slate-800">
                                    <button className="text-xs font-bold text-slate-500 hover:text-blue-600 transition-colors w-full">View All Active Trips</button>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Right Column: Alerts & Monitoring */}
                    <div className="space-y-6">

                        {/* Demand Alert Heat Zones */}
                        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-5">
                            <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-4">
                                <Zap className="w-4 h-4 text-amber-500" /> Demand Heat Zones
                            </h3>
                            <div className="space-y-3">
                                {MOCK_DEMAND_ZONES.map((zone, idx) => (
                                    <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700">
                                        <div>
                                            <p className="font-bold text-slate-900 dark:text-white text-sm">{zone.zone}</p>
                                            <p className="text-[10px] text-slate-500 mt-0.5">{zone.drivers} Drivers • {zone.riders} Riders</p>
                                        </div>
                                        <div className={`text-xs font-bold px-2 py-1 rounded-lg ${zone.status === 'Critical' ? 'bg-red-100 text-red-700' :
                                            zone.status === 'High' ? 'bg-orange-100 text-orange-700' :
                                                'bg-blue-100 text-blue-700'
                                            }`}>
                                            {zone.status}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Trip Exception Monitor */}
                        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-red-100 dark:border-red-900/30 shadow-sm p-5">
                            <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-4">
                                <AlertTriangle className="w-4 h-4 text-red-500" /> Exception Monitor
                            </h3>
                            <div className="space-y-3">
                                {MOCK_EXCEPTIONS.map((exc, idx) => (
                                    <div key={idx} className="flex items-start gap-3 pb-3 border-b border-slate-50 dark:border-slate-800 last:border-0 last:pb-0">
                                        <div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 shrink-0 animate-pulse"></div>
                                        <div>
                                            <p className="text-xs font-bold text-red-600 dark:text-red-400">{exc.issue}</p>
                                            <p className="text-[10px] text-slate-500 mt-0.5">ID: {exc.id} • {exc.zone}</p>
                                        </div>
                                        <span className="text-[10px] font-medium text-slate-400 ml-auto whitespace-nowrap">{exc.time}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                    </div>
                </div>

                {/* 3. Main Data Table */}
                <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col">

                    {/* Toolbar */}
                    <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 font-medium">
                            {['All', 'In Progress', 'Completed', 'Cancelled'].map((tab) => (
                                <button
                                    key={tab}
                                    onClick={() => handleFilterChange('status', tab.toLowerCase().replace(' ', '_'))}
                                    className={`px-4 py-2 rounded-xl text-sm whitespace-nowrap transition-colors ${(filters.status === tab.toLowerCase().replace(' ', '_') || (filters.status === 'all' && tab === 'All'))
                                        ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-md'
                                        : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800'
                                        }`}
                                >
                                    {tab}
                                </button>
                            ))}
                        </div>

                        <div className="flex items-center gap-2 w-full sm:w-auto">
                            <div className="relative flex-1 sm:w-64">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                <input
                                    type="text"
                                    placeholder="Search Trip ID..."
                                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                                    value={filters.search}
                                    onChange={(e) => handleFilterChange('search', e.target.value)}
                                />
                            </div>
                            <button
                                onClick={() => setShowFilters(!showFilters)}
                                className={`p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors ${showFilters ? 'bg-blue-50 text-blue-600 border-blue-200' : ''}`}
                            >
                                <Filter className="w-5 h-5" />
                            </button>
                        </div>
                    </div>

                    {showFilters && (
                        <div className="p-4 bg-slate-50 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-4 animate-in slide-in-from-top-2">
                            <div>
                                <label className="text-xs font-bold text-slate-500 mb-1 block">Date Range</label>
                                <input type="date" className="w-full p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-sm" />
                            </div>
                            <div>
                                <label className="text-xs font-bold text-slate-500 mb-1 block">Vehicle Type</label>
                                <select className="w-full p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-sm bg-white dark:bg-slate-800">
                                    <option>All Types</option>
                                    <option>Sedan</option>
                                    <option>SUV</option>
                                    <option>Hatchback</option>
                                </select>
                            </div>
                            <div className="flex items-end">
                                <button onClick={resetFilters} className="px-4 py-2 text-sm font-bold text-red-600 hover:bg-red-50 rounded-lg w-full">Clear Filters</button>
                            </div>
                        </div>
                    )}

                    {/* Table */}
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-slate-100 dark:border-slate-800 text-xs font-bold text-slate-500 dark:text-slate-400 bg-slate-50/50 dark:bg-slate-900/50">
                                    <th className="px-6 py-4">Trip Info</th>
                                    <th className="px-6 py-4">Route</th>
                                    <th className="px-6 py-4">Rider / Driver</th>
                                    <th className="px-6 py-4">Status</th>
                                    <th className="px-6 py-4 text-right">Fare</th>
                                    <th className="px-6 py-4 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                                {loading ? (
                                    Array.from({ length: 5 }).map((_, i) => (
                                        <tr key={i} className="animate-pulse">
                                            <td className="px-6 py-4 text-center text-slate-400" colSpan={6}>Loading...</td>
                                        </tr>
                                    ))
                                ) : bookings.length === 0 ? (
                                    <tr>
                                        <td colSpan={6} className="px-6 py-12 text-center text-slate-500">
                                            <div className="w-16 h-16 bg-slate-50 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
                                                <Search className="w-8 h-8 text-slate-300" />
                                            </div>
                                            <h3 className="font-bold text-slate-900 dark:text-white">No trips found</h3>
                                            <p className="text-sm">Try adjusting your filters or search criteria.</p>
                                        </td>
                                    </tr>
                                ) : (
                                    bookings.map((booking) => (
                                        <tr key={booking._id} onClick={() => setSelectedBooking(booking)} className="group hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer transition-colors">
                                            <td className="px-6 py-4">
                                                <div className="font-bold text-slate-900 dark:text-white text-sm">#{booking._id}</div>
                                                <div className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                                                    <Clock className="w-3 h-3" /> {new Date(booking.createdAt).toLocaleString()}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="max-w-[200px]">
                                                    <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300 truncate">
                                                        <div className="w-2 h-2 rounded-full bg-emerald-500 shrink-0"></div>
                                                        <span className="truncate" title={booking.pickup?.address}>{booking.pickup?.address}</span>
                                                    </div>
                                                    <div className="ml-1 w-0.5 h-3 bg-slate-200 dark:bg-slate-700 my-0.5"></div>
                                                    <div className="flex items-center gap-2 text-sm text-slate-900 dark:text-white font-medium truncate">
                                                        <div className="w-2 h-2 rounded-full bg-red-500 shrink-0"></div>
                                                        <span className="truncate" title={booking.dropoff?.address}>{booking.dropoff?.address}</span>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="flex -space-x-2">
                                                        <div className="w-8 h-8 rounded-full bg-blue-100 border-2 border-white dark:border-slate-900 flex items-center justify-center text-xs font-bold text-blue-600" title={booking.rider?.name}>
                                                            {booking.rider?.name?.charAt(0) || 'U'}
                                                        </div>
                                                        <div className="w-8 h-8 rounded-full bg-orange-100 border-2 border-white dark:border-slate-900 flex items-center justify-center text-xs font-bold text-orange-600" title={booking.driver?.name || 'Searching'}>
                                                            {booking.driver?.name?.charAt(0) || <Search className="w-3 h-3" />}
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                {getStatusBadge(booking.status)}
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <span className="font-bold text-slate-900 dark:text-white">₹{booking.fare}</span>
                                                <div className="text-[10px] text-slate-400 font-bold">{booking.paymentMethod}</div>
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <button className="p-2 hover:bg-white dark:hover:bg-slate-700 rounded-full text-slate-400 hover:text-blue-600 transition-colors shadow-none hover:shadow-sm border border-transparent hover:border-slate-200">
                                                    <ChevronDown className="w-4 h-4" />
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                    {/* Pagination */}
                    <div className="p-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-900/50">
                        <span className="text-xs font-bold text-slate-500">
                            Page {currentPage} of {totalPages || 1}
                        </span>
                        <div className="flex gap-2">
                            <button
                                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                                disabled={currentPage === 1}
                                className="px-4 py-2 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 text-xs font-bold hover:bg-slate-50 disabled:opacity-50 transition-colors"
                            >
                                Prev
                            </button>
                            <button
                                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                                disabled={currentPage === totalPages || totalPages === 0}
                                className="px-4 py-2 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 text-xs font-bold hover:bg-slate-50 disabled:opacity-50 transition-colors"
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

// Helper Icon for Flag
function Flag(props: any) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
            <line x1="4" x2="4" y1="22" y2="15" />
        </svg>
    )
}
