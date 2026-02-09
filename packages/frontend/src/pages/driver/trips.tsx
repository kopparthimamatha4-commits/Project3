import React, { useState } from 'react';
import { DriverLayout } from '@/components/driver/layout/DriverLayout';
import { Search, Filter, Calendar, MapPin, IndianRupee, Clock, Star, Download, ChevronRight, User, Car, Info, X, Share2, Printer } from 'lucide-react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

const SimpleTripModal = ({ trip, onClose, onDownload }: { trip: Trip; onClose: () => void; onDownload: (trip: Trip) => void }) => (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
        <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-[32px] shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-800 animate-in fade-in zoom-in duration-300">
            {/* Modal Header */}
            <div className="px-8 py-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">Trip Details</h3>
                    <p className="text-xs text-slate-400 font-medium">Order #{trip.id}</p>
                </div>
                <button onClick={onClose} className="p-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-full transition-all active:scale-95">
                    <X size={20} className="text-slate-500" />
                </button>
            </div>

            {/* Modal Content */}
            <div className="p-8 space-y-8 overflow-y-auto max-h-[75vh]">
                {/* Rider Info */}
                <div className="flex items-center gap-5">
                    <div className="w-16 h-16 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center overflow-hidden border border-white dark:border-slate-800 shadow-sm">
                        {trip.riderAvatar ? (
                            <img src={trip.riderAvatar} alt={trip.riderName} className="w-full h-full object-cover" />
                        ) : (
                            <User size={32} className="text-slate-400" />
                        )}
                    </div>
                    <div>
                        <h4 className="text-lg font-bold text-slate-900 dark:text-white">{trip.riderName}</h4>
                        <div className="flex items-center gap-2 mt-1">
                            <div className="flex items-center gap-1 px-2 py-0.5 rounded-lg bg-yellow-400/10 text-yellow-600 dark:text-yellow-500">
                                <Star size={12} className="fill-current" />
                                <span className="text-xs font-bold">{trip.riderRating}</span>
                            </div>
                            <span className="text-slate-200 dark:text-slate-800">|</span>
                            <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md ${trip.status === 'completed'
                                ? 'text-emerald-500 bg-emerald-500/10'
                                : 'text-red-500 bg-red-500/10'
                                }`}>
                                {trip.status}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Route Info */}
                <div className="space-y-4">
                    <div className="flex gap-4">
                        <div className="flex flex-col items-center py-1">
                            <div className="w-2.5 h-2.5 rounded-full border-2 border-emerald-500 bg-white dark:bg-slate-900 shadow-[0_0_8px_rgba(16,185,129,0.3)]"></div>
                            <div className="w-0.5 h-full bg-slate-100 dark:bg-slate-800 my-1"></div>
                        </div>
                        <div className="flex-1">
                            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-0.5">Pickup Location</p>
                            <p className="text-sm font-bold text-slate-900 dark:text-white leading-relaxed">{trip.pickup}</p>
                        </div>
                    </div>
                    <div className="flex gap-4">
                        <div className="flex flex-col items-center">
                            <div className="w-2.5 h-2.5 rounded-full border-2 border-red-500 bg-white dark:bg-slate-900 shadow-[0_0_8px_rgba(239,68,68,0.3)]"></div>
                        </div>
                        <div className="flex-1">
                            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-0.5">Dropoff Location</p>
                            <p className="text-sm font-bold text-slate-900 dark:text-white leading-relaxed">{trip.dropoff}</p>
                        </div>
                    </div>
                </div>

                {/* Trip Stats Grid */}
                <div className="grid grid-cols-3 gap-3">
                    <div className="p-4 bg-slate-50 dark:bg-slate-800/30 rounded-2xl border border-slate-100 dark:border-slate-800/50 text-center">
                        <div className="w-8 h-8 mx-auto bg-blue-50 dark:bg-blue-900/20 rounded-lg flex items-center justify-center text-blue-500 mb-2">
                            <MapPin size={16} />
                        </div>
                        <p className="text-[10px] text-slate-400 font-bold uppercase mb-0.5">Distance</p>
                        <p className="text-xs font-bold text-slate-900 dark:text-white">{trip.distance}</p>
                    </div>
                    <div className="p-4 bg-slate-50 dark:bg-slate-800/30 rounded-2xl border border-slate-100 dark:border-slate-800/50 text-center">
                        <div className="w-8 h-8 mx-auto bg-emerald-50 dark:bg-emerald-900/20 rounded-lg flex items-center justify-center text-emerald-500 mb-2">
                            <Clock size={16} />
                        </div>
                        <p className="text-[10px] text-slate-400 font-bold uppercase mb-0.5">Duration</p>
                        <p className="text-xs font-bold text-slate-900 dark:text-white">{trip.duration}</p>
                    </div>
                    <div className="p-4 bg-slate-50 dark:bg-slate-800/30 rounded-2xl border border-slate-100 dark:border-slate-800/50 text-center">
                        <div className="w-8 h-8 mx-auto bg-orange-50 dark:bg-orange-900/20 rounded-lg flex items-center justify-center text-orange-500 mb-2">
                            <Car size={16} />
                        </div>
                        <p className="text-[10px] text-slate-400 font-bold uppercase mb-0.5">Category</p>
                        <p className="text-xs font-bold text-slate-900 dark:text-white">{trip.category}</p>
                    </div>
                </div>

                {/* Earnings Breakdown */}
                <div className="bg-slate-50 dark:bg-slate-800/20 rounded-3xl p-6 border border-slate-100 dark:border-slate-800/50">
                    <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">Earnings Breakdown</h5>
                    <div className="space-y-3">
                        <div className="flex justify-between items-center text-xs">
                            <span className="text-slate-500 font-medium font-bold">Base Fare</span>
                            <span className="text-slate-900 dark:text-white font-bold">₹{trip.fareBreakdown.base.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between items-center text-xs">
                            <span className="text-slate-500 font-medium font-bold">Distance Rate</span>
                            <span className="text-slate-900 dark:text-white font-bold">₹{trip.fareBreakdown.distance.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between items-center text-xs">
                            <span className="text-slate-500 font-medium font-bold">Platform Fee</span>
                            <span className="text-red-500 font-bold">-₹{trip.fareBreakdown.platformFee.toFixed(2)}</span>
                        </div>
                        {trip.fareBreakdown.tips > 0 && (
                            <div className="flex justify-between items-center text-xs">
                                <span className="text-emerald-500 font-bold">Driver Tip</span>
                                <span className="text-emerald-500 font-bold">+₹{trip.fareBreakdown.tips.toFixed(2)}</span>
                            </div>
                        )}
                        <div className="pt-3 mt-3 border-t border-slate-200 dark:border-slate-700 flex justify-between items-center">
                            <span className="text-sm font-bold text-slate-900 dark:text-white">Net Earnings</span>
                            <span className="text-lg font-bold text-emerald-600">₹{trip.fare.toFixed(2)}</span>
                        </div>
                    </div>
                </div>

                {/* Footer Meta */}
                <div className="flex flex-col gap-4 pb-2 border-t border-slate-100 dark:border-slate-800 pt-6">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-[10px] text-slate-400 font-bold uppercase">
                            <IndianRupee size={12} />
                            <span>Paid via {trip.paymentMethod}</span>
                        </div>
                        <div className="text-[10px] text-slate-400 font-bold uppercase">
                            {trip.date} • {trip.time}
                        </div>
                    </div>

                    <button
                        onClick={() => onDownload(trip)}
                        className="w-full flex items-center justify-center gap-2 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl text-xs font-bold transition-all active:scale-[0.98] shadow-lg shadow-emerald-500/20"
                    >
                        <Download size={14} />
                        Download PDF Invoice
                    </button>
                </div>
            </div>
        </div>
    </div>
);

interface Trip {
    id: string;
    riderId: string;
    riderName: string;
    riderAvatar?: string;
    pickup: string;
    dropoff: string;
    date: string;
    time: string;
    fare: number;
    fareBreakdown: {
        base: number;
        distance: number;
        platformFee: number;
        tips: number;
    };
    distance: string;
    duration: string;
    status: 'completed' | 'cancelled';
    category: 'Comfort' | 'Premier' | 'Mini' | 'Auto';
    rating?: number;
    riderRating?: number;
    paymentMethod: string;
}

const DUMMY_TRIPS: Trip[] = [
    {
        id: 'TRP001',
        riderId: 'R001',
        riderName: 'Rahul Sharma',
        pickup: 'Hitech City',
        dropoff: 'Jubilee Hills',
        date: '2025-12-18',
        time: '14:30',
        fare: 285,
        fareBreakdown: {
            base: 60,
            distance: 180,
            platformFee: 45,
            tips: 30
        },
        distance: '5.2 km',
        duration: '18 mins',
        status: 'completed',
        category: 'Comfort',
        rating: 5,
        riderRating: 4.8,
        paymentMethod: 'Cash'
    },
    {
        id: 'TRP002',
        riderId: 'R002',
        riderName: 'Priya Reddy',
        pickup: 'Gachibowli',
        dropoff: 'Banjara Hills',
        date: '2025-12-18',
        time: '12:15',
        fare: 320,
        fareBreakdown: {
            base: 80,
            distance: 200,
            platformFee: 50,
            tips: 50
        },
        distance: '6.8 km',
        duration: '22 mins',
        status: 'completed',
        category: 'Premier',
        rating: 4,
        riderRating: 4.9,
        paymentMethod: 'UPI'
    },
    {
        id: 'TRP003',
        riderId: 'R003',
        riderName: 'Amit Kumar',
        pickup: 'Secunderabad Station',
        dropoff: 'RGIA Airport',
        date: '2025-12-17',
        time: '18:45',
        fare: 850,
        fareBreakdown: {
            base: 200,
            distance: 600,
            platformFee: 150,
            tips: 100
        },
        distance: '28.5 km',
        duration: '45 mins',
        status: 'completed',
        category: 'Premier',
        rating: 5,
        riderRating: 4.7,
        paymentMethod: 'Card'
    },
    {
        id: 'TRP004',
        riderId: 'R004',
        riderName: 'Sneha Patel',
        pickup: 'Madhapur',
        dropoff: 'Kondapur',
        date: '2025-12-17',
        time: '10:20',
        fare: 180,
        fareBreakdown: {
            base: 40,
            distance: 120,
            platformFee: 30,
            tips: 0
        },
        distance: '3.5 km',
        duration: '12 mins',
        status: 'cancelled',
        category: 'Mini',
        paymentMethod: 'Cash'
    },
    {
        id: 'TRP005',
        riderId: 'R005',
        riderName: 'Vikram Singh',
        pickup: 'Miyapur',
        dropoff: 'Lingampally',
        date: '2025-12-16',
        time: '09:00',
        fare: 210,
        fareBreakdown: {
            base: 50,
            distance: 130,
            platformFee: 40,
            tips: 10
        },
        distance: '4.2 km',
        duration: '15 mins',
        status: 'completed',
        category: 'Mini',
        riderRating: 4.5,
        paymentMethod: 'UPI'
    },
    {
        id: 'TRP006',
        riderId: 'R006',
        riderName: 'Anjali Gupta',
        pickup: 'Begumpet',
        dropoff: 'Ameerpet',
        date: '2025-12-16',
        time: '11:30',
        fare: 150,
        fareBreakdown: {
            base: 40,
            distance: 90,
            platformFee: 30,
            tips: 5
        },
        distance: '2.8 km',
        duration: '10 mins',
        status: 'completed',
        category: 'Comfort',
        riderRating: 4.9,
        paymentMethod: 'Cash'
    }
];

const TripSkeleton = () => (
    <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-100 dark:border-slate-800 animate-pulse">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-center gap-5 flex-1">
                <div className="w-14 h-14 rounded-2xl bg-slate-100 dark:bg-slate-800"></div>
                <div className="space-y-2">
                    <div className="w-32 h-4 bg-slate-100 dark:bg-slate-800 rounded-lg"></div>
                    <div className="w-20 h-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg"></div>
                </div>
            </div>
            <div className="flex-1 lg:px-10 space-y-3">
                <div className="w-full h-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg"></div>
                <div className="w-2/3 h-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg"></div>
            </div>
            <div className="flex items-center gap-10">
                <div className="w-20 h-8 bg-slate-100 dark:bg-slate-800 rounded-xl"></div>
                <div className="w-10 h-10 rounded-full bg-slate-50 dark:bg-slate-800"></div>
            </div>
        </div>
    </div>
);

export default function DriverHistory() {
    const [trips, setTrips] = useState<Trip[]>(DUMMY_TRIPS);
    const [searchQuery, setSearchQuery] = useState('');
    const [filterStatus, setFilterStatus] = useState<'all' | 'completed' | 'cancelled'>('all');
    const [isLoading, setIsLoading] = useState(true);
    const [selectedTrip, setSelectedTrip] = useState<Trip | null>(null);

    React.useEffect(() => {
        const timer = setTimeout(() => setIsLoading(false), 1500);
        return () => clearTimeout(timer);
    }, []);

    const filteredTrips = trips.filter(trip => {
        const matchesSearch =
            trip.riderName.toLowerCase().includes(searchQuery.toLowerCase()) ||
            trip.pickup.toLowerCase().includes(searchQuery.toLowerCase()) ||
            trip.dropoff.toLowerCase().includes(searchQuery.toLowerCase()) ||
            trip.id.toLowerCase().includes(searchQuery.toLowerCase());

        const matchesFilter = filterStatus === 'all' || trip.status === filterStatus;

        return matchesSearch && matchesFilter;
    });

    const totalEarnings = trips
        .filter(t => t.status === 'completed')
        .reduce((sum, t) => sum + t.fare, 0);

    const completedTrips = trips.filter(t => t.status === 'completed').length;

    const handleDownloadInvoice = (trip: Trip) => {
        try {
            const doc = new jsPDF();

            // Premium Header
            doc.setFillColor(16, 185, 129); // Emerald-500
            doc.rect(0, 0, 210, 40, 'F');
            doc.setTextColor(255, 255, 255);
            doc.setFontSize(24);
            doc.setFont('helvetica', 'bold');
            doc.text('D-DRIVE INVOICE', 20, 25);

            doc.setFontSize(10);
            doc.setFont('helvetica', 'normal');
            doc.text('Quality Rides, Every Time', 20, 32);

            // Trip Info
            doc.setTextColor(51, 65, 85);
            doc.setFontSize(14);
            doc.setFont('helvetica', 'bold');
            doc.text('Trip Details', 20, 55);

            doc.setFontSize(10);
            doc.setFont('helvetica', 'normal');
            doc.text(`Invoice ID: ${trip.id}`, 20, 65);
            doc.text(`Date: ${trip.date}`, 20, 72);
            doc.text(`Time: ${trip.time}`, 20, 79);
            doc.text(`Rider: ${trip.riderName}`, 20, 86);

            // Route
            doc.setFont('helvetica', 'bold');
            doc.text('Pickup:', 20, 100);
            doc.setFont('helvetica', 'normal');
            doc.text(trip.pickup, 40, 100);

            doc.setFont('helvetica', 'bold');
            doc.text('Dropoff:', 20, 107);
            doc.setFont('helvetica', 'normal');
            doc.text(trip.dropoff, 40, 107);

            // Table
            autoTable(doc, {
                startY: 120,
                head: [['Description', 'Distance', 'Duration', 'Fare']],
                body: [
                    [
                        `Ride (${trip.category})`,
                        trip.distance,
                        trip.duration,
                        `₹${trip.fare.toFixed(2)}`
                    ]
                ],
                foot: [['', '', 'Total Paid', `₹${trip.fare.toFixed(2)}`]],
                theme: 'striped',
                headStyles: { fillColor: [16, 185, 129] },
                footStyles: { fillColor: [241, 245, 249], textColor: [16, 185, 129], fontStyle: 'bold' }
            });

            doc.save(`Invoice_${trip.id}.pdf`);
            alert('Invoice downloaded successfully!');
        } catch (error) {
            console.error('PDF Generation Error:', error);
            alert('Failed to generate PDF.');
        }
    };

    const handleDownloadFullHistory = () => {
        if (trips.length === 0) {
            alert('No trip records found to export.');
            return;
        }
        try {
            const doc = new jsPDF();
            doc.setFontSize(18);
            doc.text('D-DRIVE TRIP HISTORY', 105, 15, { align: 'center' });

            const tableData = trips.map(t => [
                t.id,
                t.date,
                t.riderName,
                t.pickup.substring(0, 20) + '...',
                t.fare.toFixed(2),
                t.status.toUpperCase()
            ]);

            autoTable(doc, {
                startY: 25,
                head: [['ID', 'Date', 'Rider', 'Pickup', 'Fare', 'Status']],
                body: tableData,
                headStyles: { fillColor: [15, 23, 42] }
            });

            doc.save('D-Drive_Full_Trip_History.pdf');
            alert('History report downloaded successfully!');
        } catch (error) {
            console.error('History Export Error:', error);
            alert('Failed to export history.');
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
            {/* Header with Stats */}
            <div className="bg-slate-900 dark:bg-slate-900 shadow-lg text-white px-6 py-5">
                <div className="max-w-6xl mx-auto">
                    <div className="flex items-center justify-between mb-5">
                        <h1 className="text-2xl font-bold tracking-tight">Trip History</h1>
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-2">
                        <div className="bg-white/5 backdrop-blur-md rounded-2xl p-4 border border-white/10">
                            <div className="flex items-center gap-3">
                                <div className="w-11 h-11 bg-emerald-500 rounded-lg flex items-center justify-center shadow-lg">
                                    <IndianRupee size={20} className="text-white" />
                                </div>
                                <div>
                                    <p className="text-[10px] text-white/50 font-bold uppercase mb-0.5">Total Earnings</p>
                                    <p className="text-xl font-bold">₹{totalEarnings.toLocaleString()}</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white/5 backdrop-blur-md rounded-2xl p-4 border border-white/10">
                            <div className="flex items-center gap-3">
                                <div className="w-11 h-11 bg-emerald-500 rounded-lg flex items-center justify-center shadow-lg">
                                    <MapPin size={20} className="text-white" />
                                </div>
                                <div>
                                    <p className="text-[10px] text-white/50 font-bold uppercase mb-0.5">Completed Rides</p>
                                    <p className="text-xl font-bold">{completedTrips}</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white/5 backdrop-blur-md rounded-2xl p-4 border border-white/10">
                            <div className="flex items-center gap-3">
                                <div className="w-11 h-11 bg-yellow-500 rounded-lg flex items-center justify-center shadow-lg">
                                    <Star size={20} className="fill-white text-white" />
                                </div>
                                <div>
                                    <p className="text-[10px] text-white/50 font-bold uppercase mb-0.5">Avg Rating</p>
                                    <p className="text-xl font-bold">4.95</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Search and Filters */}
            <div className="max-w-6xl mx-auto px-6 py-6">
                <div className="flex flex-col md:flex-row gap-4 mb-8">
                    {/* Search */}
                    <div className="flex-1 relative group">
                        <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-500 transition-colors" size={20} />
                        <input
                            type="text"
                            placeholder="Search riders, locations, or IDs..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-14 pr-6 py-4 bg-white dark:bg-slate-900 rounded-[24px] text-sm font-bold text-slate-900 dark:text-white placeholder:text-slate-400 outline-none border border-slate-100 dark:border-slate-800 focus:border-emerald-500/50 focus:ring-4 focus:ring-emerald-500/5 transition-all shadow-sm"
                        />
                    </div>

                    {/* Filter */}
                    <div className="flex bg-slate-100 dark:bg-slate-900 p-1.5 rounded-[24px] border border-slate-200 dark:border-slate-800">
                        {(['all', 'completed', 'cancelled'] as const).map((status) => (
                            <button
                                key={status}
                                onClick={() => setFilterStatus(status)}
                                className={`px-6 py-2.5 text-[10px] font-black uppercase tracking-widest rounded-[18px] transition-all ${filterStatus === status
                                    ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-md'
                                    : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                                    }`}
                            >
                                {status}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Trips List */}
                {isLoading ? (
                    <div className="space-y-4">
                        {[1, 2, 3, 4].map(i => <TripSkeleton key={i} />)}
                    </div>
                ) : filteredTrips.length === 0 ? (
                    <div className="text-center py-16">
                        <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
                            <MapPin size={32} className="text-slate-400" />
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white">No trips found</h3>
                        <p className="text-sm text-slate-400 mt-1 max-w-[280px] mx-auto">Try adjusting your search or filters to find specific rides.</p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {filteredTrips.map((trip) => (
                            <div
                                key={trip.id}
                                onClick={() => setSelectedTrip(trip)}
                                className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-100 dark:border-slate-800 hover:border-emerald-500/30 transition-all group relative overflow-hidden shadow-sm cursor-pointer"
                            >
                                {/* Decorative Blobs */}
                                <div className="absolute top-0 right-0 -mt-8 -mr-8 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none group-hover:bg-emerald-500/20 transition-colors"></div>
                                <div className="absolute bottom-0 left-0 -mb-8 -ml-8 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl pointer-events-none group-hover:bg-blue-500/20 transition-colors"></div>

                                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
                                    {/* 1. Trip Meta & Rider Profile */}
                                    <div className="flex items-center gap-5 flex-1">
                                        <div className="w-14 h-14 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center overflow-hidden border border-slate-100 dark:border-white/5">
                                            {trip.riderAvatar ? (
                                                <img src={trip.riderAvatar} alt={trip.riderName} className="w-full h-full object-cover" />
                                            ) : (
                                                <User size={24} className="text-slate-400" />
                                            )}
                                        </div>

                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-2 mb-1">
                                                <h4 className="text-lg font-bold text-slate-900 dark:text-white truncate">{trip.riderName}</h4>
                                                <div className="flex items-center gap-1 px-1.5 py-0.5 rounded-lg bg-yellow-500/10 text-yellow-600 dark:text-yellow-500 shrink-0">
                                                    <Star size={10} className="fill-current" />
                                                    <span className="text-[10px] font-bold">{trip.riderRating}</span>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md ${trip.status === 'completed'
                                                    ? 'text-emerald-500 bg-emerald-500/10'
                                                    : 'text-red-500 bg-red-500/10'
                                                    }`}>
                                                    {trip.status}
                                                </span>
                                                <span className="text-[10px] text-slate-400 font-medium uppercase truncate">ID: {trip.id}</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* 2. Route Details */}
                                    <div className="flex-[1.5] lg:px-10 lg:border-l border-slate-100 dark:border-slate-800/50">
                                        <div className="flex items-center gap-3 mb-3">
                                            <div className="flex flex-col items-center gap-1 self-stretch py-1 shrink-0">
                                                <div className="w-2 h-2 rounded-full border-2 border-emerald-500"></div>
                                                <div className="w-[1.5px] h-4 bg-slate-200 dark:bg-slate-700"></div>
                                                <div className="w-2 h-2 rounded-full border-2 border-red-500"></div>
                                            </div>
                                            <div className="space-y-2 min-w-0 flex-1">
                                                <p className="text-xs font-bold text-slate-900 dark:text-white truncate">{trip.pickup}</p>
                                                <p className="text-xs font-bold text-slate-900 dark:text-white truncate">{trip.dropoff}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-4 text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                                            <span className="flex items-center gap-1.5 shrink-0">
                                                <Calendar size={12} /> {trip.date}
                                            </span>
                                            <span className="flex items-center gap-1.5 shrink-0">
                                                <Clock size={12} /> {trip.time}
                                            </span>
                                            <span className="flex items-center gap-1.5 shrink-0">
                                                <MapPin size={12} /> {trip.distance}
                                            </span>
                                        </div>
                                    </div>

                                    {/* 3. Fare */}
                                    <div className="flex items-center gap-10 shrink-0">
                                        <div className="text-right">
                                            <p className="text-2xl font-bold text-slate-900 dark:text-white">₹{trip.fare}</p>
                                            <p className="text-[10px] text-slate-400 font-bold uppercase">{trip.paymentMethod}</p>
                                        </div>
                                        <div className="w-10 h-10 rounded-full bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-slate-300 group-hover:bg-emerald-500 group-hover:text-white transition-all transform group-hover:translate-x-1">
                                            <ChevronRight size={20} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {
                selectedTrip && (
                    <SimpleTripModal
                        trip={selectedTrip}
                        onClose={() => setSelectedTrip(null)}
                        onDownload={handleDownloadInvoice}
                    />
                )
            }
        </div >
    );
}

DriverHistory.getLayout = function getLayout(page: React.ReactElement) {
    return <DriverLayout>{page}</DriverLayout>;
};
