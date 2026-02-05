<<<<<<< HEAD
import React, { useState, useMemo } from 'react';
import { AdminLayout } from '@/components/admin/layout/AdminLayout';
import {
    RotateCcw,
    Search,
    Calendar,
    MoreVertical,
    FileText,
    CheckCircle,
    XCircle,
    Clock,
    Filter,
    ArrowLeft,
    MapPin,
    CreditCard,
    Phone,
    Mail
} from 'lucide-react';
import { FaUser, FaCar } from 'react-icons/fa';

type BookingStatus = 'completed' | 'cancelled' | 'ongoing';

interface Booking {
    id: string;
    user: string;
    driver: string;
    pickup: string;
    drop: string;
    date: string;
    status: BookingStatus;
    amount: string;
    // Extra details for detailed view
    userPhone?: string;
    userEmail?: string;
    driverPhone?: string;
    driverRating?: number;
    paymentMethod?: string;
    duration?: string;
    distance?: string;
    userId?: string;
    driverId?: string;
}

const mockBookings: Booking[] = [
    { id: 'BK-1001', user: 'Alice Johnson', userId: 'USR-001', driver: 'Bob Smith', driverId: 'DRV-001', pickup: 'Central Station', drop: 'Tech Park', date: 'Oct 25, 2023 • 09:30 AM', status: 'completed', amount: '₹245.00', userPhone: '+91 98765 43210', driverPhone: '+91 98765 12345', duration: '45 mins', distance: '12 km', paymentMethod: 'UPI' },
    { id: 'BK-1002', user: 'Michael Brown', userId: 'USR-002', driver: 'Sarah Lee', driverId: 'DRV-002', pickup: 'Airport T2', drop: 'Grand Hotel', date: 'Oct 25, 2023 • 10:15 AM', status: 'ongoing', amount: '₹450.00', userPhone: '+91 98765 43211', driverPhone: '+91 98765 12346', duration: 'Pending', distance: '25 km', paymentMethod: 'Cash' },
    { id: 'BK-1003', user: 'Chris Evans', userId: 'USR-003', driver: 'Mike Ross', driverId: 'DRV-003', pickup: 'City Mall', drop: 'Suburbia', date: 'Oct 24, 2023 • 06:45 PM', status: 'cancelled', amount: '₹120.00', userPhone: '+91 98765 43212', driverPhone: '+91 98765 12347', duration: '0 mins', distance: '5 km', paymentMethod: 'Card' },
    { id: 'BK-1004', user: 'Emma Watson', userId: 'USR-004', driver: 'John Doe', driverId: 'DRV-004', pickup: 'University', drop: 'Library', date: 'Oct 26, 2023 • 08:00 AM', status: 'completed', amount: '₹157.00', userPhone: '+91 98765 43213', driverPhone: '+91 98765 12348', duration: '20 mins', distance: '8 km', paymentMethod: 'UPI' },
    { id: 'BK-1005', user: 'David Beckham', userId: 'USR-005', driver: 'Jane Doe', driverId: 'DRV-005', pickup: 'Stadium', drop: 'Gym', date: 'Oct 26, 2023 • 05:30 PM', status: 'ongoing', amount: '₹182.00', userPhone: '+91 98765 43214', driverPhone: '+91 98765 12349', duration: 'Pending', distance: '10 km', paymentMethod: 'Wallet' },
    { id: 'BK-1006', user: 'Tom Cruise', userId: 'USR-001', driver: 'Bob Smith', driverId: 'DRV-001', pickup: 'Movie Set', drop: 'Mansion', date: 'Oct 23, 2023 • 11:00 PM', status: 'completed', amount: '₹1,200.00', userPhone: '+91 98765 43215', driverPhone: '+91 98765 12350', duration: '90 mins', distance: '45 km', paymentMethod: 'Card' },
    { id: 'BK-1007', user: 'Jerry Seinfeld', userId: 'USR-002', driver: 'Sarah Lee', driverId: 'DRV-002', pickup: 'Comedy Club', drop: 'Diner', date: 'Oct 22, 2023 • 09:00 PM', status: 'completed', amount: '₹225.00', userPhone: '+91 98765 43216', driverPhone: '+91 98765 12351', duration: '30 mins', distance: '15 km', paymentMethod: 'Cash' },
    { id: 'BK-1008', user: 'Elaine Benes', userId: 'USR-003', driver: 'Mike Ross', driverId: 'DRV-003', pickup: 'Office', drop: 'Apartment', date: 'Oct 22, 2023 • 06:00 PM', status: 'cancelled', amount: '₹0.00', userPhone: '+91 98765 43217', driverPhone: '+91 98765 12352', duration: '0 mins', distance: '3 km', paymentMethod: 'UPI' },
    { id: 'BK-1009', user: 'George Costanza', userId: 'USR-004', driver: 'John Doe', driverId: 'DRV-004', pickup: 'Yankee Stadium', drop: 'Parents Home', date: 'Oct 21, 2023 • 04:00 PM', status: 'completed', amount: '₹350.00', userPhone: '+91 98765 43218', driverPhone: '+91 98765 12353', duration: '50 mins', distance: '20 km', paymentMethod: 'Cash' },
    { id: 'BK-1010', user: 'Kramer', userId: 'USR-005', driver: 'Jane Doe', driverId: 'DRV-005', pickup: 'Apartment', drop: 'Newman\'s', date: 'Oct 21, 2023 • 02:00 PM', status: 'completed', amount: '₹85.00', userPhone: '+91 98765 43219', driverPhone: '+91 98765 12354', duration: '15 mins', distance: '4 km', paymentMethod: 'Wallet' },
    { id: 'BK-1011', user: 'Newman', userId: 'USR-001', driver: 'Bob Smith', driverId: 'DRV-001', pickup: 'Post Office', drop: 'Court', date: 'Oct 20, 2023 • 10:00 AM', status: 'cancelled', amount: '₹0.00', userPhone: '+91 98765 43220', driverPhone: '+91 98765 12355', duration: '0 mins', distance: '2 km', paymentMethod: 'UPI' },
    { id: 'BK-1012', user: 'Frank Costanza', userId: 'USR-002', driver: 'Sarah Lee', driverId: 'DRV-002', pickup: 'Queens', drop: 'Manhattan', date: 'Oct 19, 2023 • 12:00 PM', status: 'completed', amount: '₹550.00', userPhone: '+91 98765 43221', driverPhone: '+91 98765 12356', duration: '60 mins', distance: '30 km', paymentMethod: 'Card' },
];

const ITEMS_PER_PAGE = 6;

export default function AdminBookingsPage() {
    // ... (rest of the component state/logic stays same until detail view)
    const [filters, setFilters] = useState({
        date: '',
        search: '',
        status: 'all' as BookingStatus | 'all',
    });
    const [currentPage, setCurrentPage] = useState(1);
    const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);

    // Calculate Stats
    const stats = useMemo(() => {
        return {
            total: mockBookings.length,
            completed: mockBookings.filter(b => b.status === 'completed').length,
            ongoing: mockBookings.filter(b => b.status === 'ongoing').length,
            cancelled: mockBookings.filter(b => b.status === 'cancelled').length,
        };
    }, []);

    const filteredBookings = useMemo(() => {
        return mockBookings.filter(booking => {
            const matchDate = filters.date ? booking.date.includes(filters.date) : true;
            const searchTerm = filters.search.toLowerCase();
            const matchSearch =
                booking.user.toLowerCase().includes(searchTerm) ||
                booking.driver.toLowerCase().includes(searchTerm) ||
                booking.id.toLowerCase().includes(searchTerm);
            const matchStatus = filters.status === 'all' ? true : booking.status === filters.status;

            return matchDate && matchSearch && matchStatus;
        });
    }, [filters]);

    const totalPages = Math.ceil(filteredBookings.length / ITEMS_PER_PAGE);
    const paginatedBookings = filteredBookings.slice(
        (currentPage - 1) * ITEMS_PER_PAGE,
        currentPage * ITEMS_PER_PAGE
    );

    const handleFilterChange = (key: keyof typeof filters, value: string) => {
        setFilters(prev => ({ ...prev, [key]: value }));
        setCurrentPage(1);
    };

    const [isRefreshing, setIsRefreshing] = useState(false);

    const resetFilters = () => {
        setIsRefreshing(true);
        setTimeout(() => {
            setFilters({ date: '', search: '', status: 'all' });
            setCurrentPage(1);
            setIsRefreshing(false);
        }, 600);
    };

    const getStatusBadge = (status: BookingStatus) => {
        const styles = {
            completed: 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800',
            cancelled: 'bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-400 border-red-200 dark:border-red-800',
            ongoing: 'bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-800',
        };

        const icons = {
            completed: <CheckCircle className="w-3 h-3" />,
            cancelled: <XCircle className="w-3 h-3" />,
            ongoing: <Clock className="w-3 h-3" />,
        };

        return (
            <span className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${styles[status]}`}>
                {icons[status]}
                <span className="capitalize">{status}</span>
            </span>
        );
    };



    // Detailed View Component
    if (selectedBooking) {
        return (
            <AdminLayout>
                <div className="flex items-center justify-center min-h-full py-10">
                    <div className="max-w-2xl w-full bg-white dark:bg-slate-900 rounded-2xl shadow-lg overflow-hidden border border-slate-200 dark:border-slate-800 animate-in slide-in-from-bottom-4 fade-in duration-500">
                        {/* Header */}
                        <div className="bg-slate-50 dark:bg-slate-800/50 p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <button
                                    onClick={() => setSelectedBooking(null)}
                                    className="p-2 hover:bg-white dark:hover:bg-slate-700 rounded-full border border-transparent hover:border-slate-200 dark:hover:border-slate-600 transition-all text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                                >
                                    <ArrowLeft className="w-5 h-5" />
                                </button>
                                <div>
                                    <h2 className="text-xl font-bold text-slate-900 dark:text-white">Booking Details</h2>
                                    <p className="text-sm text-slate-500 dark:text-slate-400">ID: {selectedBooking.id}</p>
                                </div>
                            </div>
                            {getStatusBadge(selectedBooking.status)}
                        </div>

                        {/* Content - same as before */}
                        <div className="p-6 flex flex-col gap-6">

                            {/* Route Info */}
                            <div className="flex flex-col gap-4 p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-700">
                                <div className="flex items-start gap-4">
                                    <div className="mt-1 flex flex-col items-center">
                                        {/* Pickup - Green MapPin (No Background) */}
                                        <div className="flex items-center justify-center text-emerald-600 dark:text-emerald-400 z-10 bg-slate-50 dark:bg-slate-800/50 h-6">
                                            <MapPin className="w-5 h-5" />
                                        </div>
                                        {/* Connecting Line - Increased Length */}
                                        <div className="w-0.5 h-16 bg-slate-200 dark:bg-slate-700 -my-1"></div>
                                        {/* Drop - Red MapPin (No Background) */}
                                        <div className="flex items-center justify-center text-red-600 dark:text-red-400 z-10 bg-slate-50 dark:bg-slate-800/50 h-6">
                                            <MapPin className="w-5 h-5" />
                                        </div>
                                    </div>
                                    <div className="flex-1 flex flex-col gap-10">
                                        <div>
                                            <p className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider">Pickup Location</p>
                                            <p className="text-base font-bold text-slate-900 dark:text-white mt-0.5">{selectedBooking.pickup}</p>
                                            <p className="text-xs text-slate-400 dark:text-slate-500 mt-1 font-medium">{selectedBooking.date.split('•')[0]}</p>
                                        </div>
                                        <div>
                                            <p className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider">Drop Location</p>
                                            <p className="text-base font-bold text-slate-900 dark:text-white mt-0.5">{selectedBooking.drop}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Participants Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                                {/* User Card */}
                                <div className="p-4 border border-slate-100 dark:border-slate-700 rounded-xl hover:shadow-sm transition-shadow flex flex-col justify-between">
                                    <div>
                                        <div className="flex items-center gap-3 mb-3">
                                            <div className="w-10 h-10 rounded-2xl bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400">
                                                <FaUser className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold text-slate-900 dark:text-white">{selectedBooking.user}</p>
                                                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium uppercase tracking-wide">Rider</p>
                                            </div>
                                        </div>
                                        <div className="space-y-2 mb-4">
                                            <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                                                <Phone className="w-4 h-4 text-slate-400 dark:text-slate-500" />
                                                <span>{selectedBooking.userPhone || 'N/A'}</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                                                <Mail className="w-4 h-4 text-slate-400 dark:text-slate-500" />
                                                <span>user@example.com</span>
                                            </div>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => window.location.href = `/admin/user/${selectedBooking.userId || 'USR-000'}`}
                                        className="w-full py-2.5 text-sm font-semibold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 hover:bg-blue-100 dark:hover:bg-blue-900/40 rounded-xl transition-colors flex items-center justify-center gap-2"
                                    >
                                        <FaUser className="w-4 h-4" /> View Profile
                                    </button>
                                </div>

                                {/* Driver Card */}
                                <div className="p-4 border border-slate-100 dark:border-slate-700 rounded-xl hover:shadow-sm transition-shadow flex flex-col justify-between">
                                    <div>
                                        <div className="flex items-center gap-3 mb-3">
                                            <div className="w-10 h-10 rounded-2xl bg-orange-50 dark:bg-orange-900/30 flex items-center justify-center text-orange-600 dark:text-orange-400">
                                                <FaCar className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold text-slate-900 dark:text-white">{selectedBooking.driver}</p>
                                                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium uppercase tracking-wide">Driver</p>
                                            </div>
                                        </div>
                                        <div className="space-y-2 mb-4">
                                            <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                                                <Phone className="w-4 h-4 text-slate-400 dark:text-slate-500" />
                                                <span>{selectedBooking.driverPhone || 'N/A'}</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                                                <FaCar className="w-4 h-4 text-slate-400 dark:text-slate-500" />
                                                <span>Toyota Prius (White)</span>
                                            </div>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => window.location.href = `/admin/driver/${selectedBooking.driverId || 'DRV-000'}`}
                                        className="w-full py-2.5 text-sm font-semibold text-orange-600 dark:text-orange-400 bg-orange-50 dark:bg-orange-900/20 hover:bg-orange-100 dark:hover:bg-orange-900/40 rounded-xl transition-colors flex items-center justify-center gap-2"
                                    >
                                        <FaCar className="w-4 h-4" /> View Profile
                                    </button>
                                </div>
                            </div>

                            {/* Payment Info */}
                            <div className="grid grid-cols-3 gap-4 border-t border-slate-100 dark:border-slate-700 pt-6">
                                <div>
                                    <p className="text-xs text-slate-500 dark:text-slate-400 uppercase font-medium mb-1">Total Amount</p>
                                    <p className="text-lg font-bold text-slate-900 dark:text-white">{selectedBooking.amount}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-slate-500 dark:text-slate-400 uppercase font-medium mb-1">Payment Method</p>
                                    <div className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                                        <CreditCard className="w-4 h-4 text-slate-400 dark:text-slate-500" />
                                        {selectedBooking.paymentMethod || 'Cash'}
                                    </div>
                                </div>
                                <div>
                                    <p className="text-xs text-slate-500 dark:text-slate-400 uppercase font-medium mb-1">Trip Duration</p>
                                    <div className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                                        <Clock className="w-4 h-4 text-slate-400 dark:text-slate-500" />
                                        {selectedBooking.duration || 'N/A'}
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </AdminLayout>
        );
    }

    return (
        <AdminLayout>
            <div className="max-w-7xl mx-auto flex flex-col gap-6">

                {/* Header & Stats */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Bookings Management</h1>
                        <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Monitor and manage all ride bookings in one place.</p>
                    </div>
                    <div className="flex gap-3">
                        <div className="bg-white dark:bg-slate-800 px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 shadow-sm flex items-center gap-3">
                            <div className="p-1.5 bg-blue-50 dark:bg-blue-900/30 rounded-md text-blue-600 dark:text-blue-400"><FileText className="w-4 h-4" /></div>
                            <div>
                                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium uppercase">Total</p>
                                <p className="text-lg font-bold text-slate-900 dark:text-white leading-none">{stats.total}</p>
                            </div>
                        </div>
                        <div className="bg-white dark:bg-slate-800 px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 shadow-sm flex items-center gap-3">
                            <div className="p-1.5 bg-emerald-50 dark:bg-emerald-900/30 rounded-md text-emerald-600 dark:text-emerald-400"><CheckCircle className="w-4 h-4" /></div>
                            <div>
                                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium uppercase">Done</p>
                                <p className="text-lg font-bold text-slate-900 dark:text-white leading-none">{stats.completed}</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Main Content Card */}
                <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col">

                    {/* Filters Bar */}
                    <div className="p-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 flex flex-wrap items-center gap-3">
                        <div className="relative flex-1 min-w-[240px]">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 dark:text-slate-500" />
                            <input
                                type="text"
                                placeholder="Search by ID, User, or Driver..."
                                className="w-full pl-9 pr-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-500/50 focus:border-transparent transition-all placeholder-slate-400 dark:placeholder-slate-500"
                                value={filters.search}
                                onChange={(e) => handleFilterChange('search', e.target.value)}
                            />
                        </div>

                        <div className="flex items-center gap-3">
                            <div className="relative">
                                <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 dark:text-slate-500" />
                                <select
                                    className="pl-9 pr-8 py-2 rounded-lg border border-slate-300 dark:border-slate-600 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-500/50 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 appearance-none cursor-pointer"
                                    value={filters.status}
                                    onChange={(e) => handleFilterChange('status', e.target.value)}
                                >
                                    <option value="all">All Status</option>
                                    <option value="completed">Completed</option>
                                    <option value="ongoing">Ongoing</option>
                                    <option value="cancelled">Cancelled</option>
                                </select>
                            </div>

                            <div className="relative">
                                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 dark:text-slate-500" />
                                <input
                                    type="date"
                                    className="pl-9 pr-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-500/50 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200"
                                    value={filters.date}
                                    onChange={(e) => handleFilterChange('date', e.target.value)}
                                />
                            </div>

                            <div className="h-8 w-px bg-slate-200 dark:bg-slate-700 mx-1"></div>

                            <button
                                onClick={resetFilters}
                                disabled={isRefreshing}
                                className={`p-2 text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors ${isRefreshing ? 'animate-spin text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20' : ''}`}
                                title="Refresh Data"
                            >
                                <RotateCcw className="w-4 h-4" />
                            </button>
                        </div>
                    </div>

                    {/* Table */}
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-slate-100 dark:divide-slate-800">
                            <thead className="bg-slate-50 dark:bg-slate-800/50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Booking Info</th>
                                    <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Participants</th>
                                    <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Route</th>
                                    <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Status</th>
                                    <th className="px-6 py-3 text-right text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Amount</th>
                                    <th className="px-6 py-3 text-right text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 bg-white dark:bg-slate-900">
                                {paginatedBookings.length > 0 ? (
                                    paginatedBookings.map((booking) => (
                                        <tr
                                            key={booking.id}
                                            onClick={() => setSelectedBooking(booking)}
                                            className="hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition-colors group cursor-pointer"
                                        >
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="flex flex-col">
                                                    <span className="text-sm font-medium text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{booking.id}</span>
                                                    <span className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-0.5">
                                                        <Calendar className="w-3 h-3" /> {booking.date}
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="flex flex-col gap-3">
                                                    <div className="flex items-center gap-3">
                                                        {/* Rectangular Icon for User */}
                                                        <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0 transition-transform group-hover:scale-105 shadow-sm">
                                                            <FaUser className="w-4 h-4" />
                                                        </div>
                                                        <div className="flex flex-col">
                                                            <span className="text-sm font-bold text-slate-900 dark:text-white leading-tight">{booking.user}</span>
                                                            <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase font-bold tracking-wider leading-tight mt-0.5">Rider</span>
                                                        </div>
                                                    </div>
                                                    <div className="flex items-center gap-3">
                                                        {/* Rectangular Icon for Driver */}
                                                        <div className="w-9 h-9 rounded-xl bg-orange-50 dark:bg-orange-900/20 border border-orange-100 dark:border-orange-800 text-orange-600 dark:text-orange-400 flex items-center justify-center shrink-0 transition-transform group-hover:scale-105 shadow-sm">
                                                            <FaCar className="w-4 h-4" />
                                                        </div>
                                                        <div className="flex flex-col">
                                                            <span className="text-sm font-bold text-slate-900 dark:text-white leading-tight">{booking.driver}</span>
                                                            <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase font-bold tracking-wider leading-tight mt-0.5">Driver</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex flex-col gap-3 relative">
                                                    {/* Connecting Line */}
                                                    <div className="absolute left-[11px] top-3 bottom-3 w-[2px] bg-slate-100 dark:bg-slate-700"></div>

                                                    <div className="flex items-center gap-3 relative">
                                                        <div className="w-6 h-6 rounded-full bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 flex items-center justify-center z-10 shrink-0">
                                                            <MapPin className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                                                        </div>
                                                        <span className="text-xs font-semibold text-slate-600 dark:text-slate-300 truncate max-w-[160px]" title={booking.pickup}>
                                                            {booking.pickup}
                                                        </span>
                                                    </div>

                                                    <div className="flex items-center gap-3 relative">
                                                        <div className="w-6 h-6 rounded-full bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 flex items-center justify-center z-10 shrink-0">
                                                            <MapPin className="w-3 h-3 text-red-600 dark:text-red-400" />
                                                        </div>
                                                        <span className="text-xs font-bold text-slate-900 dark:text-white truncate max-w-[160px]" title={booking.drop}>
                                                            {booking.drop}
                                                        </span>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                {getStatusBadge(booking.status)}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium text-slate-900 dark:text-white">
                                                {booking.amount}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-right">
                                                <button className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors">
                                                    <MoreVertical className="w-4 h-4" />
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={6} className="px-6 py-12 text-center">
                                            <div className="flex flex-col items-center justify-center gap-2">
                                                <div className="w-12 h-12 bg-slate-50 dark:bg-slate-800 rounded-full flex items-center justify-center mb-2">
                                                    <Search className="w-6 h-6 text-slate-300 dark:text-slate-600" />
                                                </div>
                                                <p className="text-slate-900 dark:text-white font-medium">No bookings found</p>
                                                <p className="text-sm text-slate-500 dark:text-slate-400">Try adjusting your search or filters to find what you're looking for.</p>
                                                <button
                                                    onClick={resetFilters}
                                                    className="mt-2 text-sm text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium"
                                                >
                                                    Clear all filters
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Footer / Pagination */}
                    <div className="p-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 flex items-center justify-between">
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                            Showing <span className="font-medium text-slate-900 dark:text-white">{filteredBookings.length > 0 ? (currentPage - 1) * ITEMS_PER_PAGE + 1 : 0}</span> to <span className="font-medium text-slate-900 dark:text-white">{Math.min(currentPage * ITEMS_PER_PAGE, filteredBookings.length)}</span> of <span className="font-medium text-slate-900 dark:text-white">{filteredBookings.length}</span> results
                        </p>

                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                                disabled={currentPage === 1}
                                className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                            >
                                Previous
                            </button>
                            <button
                                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                                disabled={currentPage === totalPages || totalPages === 0}
                                className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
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

=======
import React from 'react';

export default function AdminBookings() {
    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold">Manage Bookings</h1>
        </div>
    );
}
>>>>>>> origin/feature/all-ui-updates
