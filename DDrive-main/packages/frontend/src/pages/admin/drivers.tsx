import React, { useState } from 'react';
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
    Phone
} from 'lucide-react';

// Mock Data (Enhanced)
const mockDrivers = [
    {
        id: 'DRV-001',
        name: 'James Wilson',
        email: 'james.w@example.com',
        phone: '+91 98765 43210',
        status: 'online',
        verification: 'verified',
        rating: 4.8,
        trips: 1450,
        earnings: '₹45,200',
        vehicle: 'Toyota Innova',
        plate: 'KA-01-AB-1234',
        avatar: 'https://ui-avatars.com/api/?name=James+Wilson&background=0D8ABC&color=fff',
        joined: 'Jan 2023',
        location: 'Bangalore, Indiranagar'
    },
    {
        id: 'DRV-002',
        name: 'Robert Chen',
        email: 'robert.c@example.com',
        phone: '+91 98765 43211',
        status: 'offline',
        verification: 'pending',
        rating: 4.5,
        trips: 890,
        earnings: '₹28,500',
        vehicle: 'Honda City',
        plate: 'KA-05-XY-9876',
        avatar: 'https://ui-avatars.com/api/?name=Robert+Chen&background=ffcc00&color=fff',
        joined: 'Mar 2023',
        location: 'Bangalore, Koramangala'
    },
    {
        id: 'DRV-003',
        name: 'Michael Ross',
        email: 'mike.r@example.com',
        phone: '+91 98765 43212',
        status: 'blocked',
        verification: 'rejected',
        rating: 3.2,
        trips: 45,
        earnings: '₹1,200',
        vehicle: 'Swift Dzire',
        plate: 'KA-53-MN-4567',
        avatar: 'https://ui-avatars.com/api/?name=Michael+Ross&background=ff0000&color=fff',
        joined: 'Nov 2023',
        location: 'Bangalore, Whitefield'
    },
    {
        id: 'DRV-004',
        name: 'Sarah Connor',
        email: 'sarah.c@example.com',
        phone: '+91 98765 43213',
        status: 'online',
        verification: 'verified',
        rating: 4.9,
        trips: 2100,
        earnings: '₹68,900',
        vehicle: 'Hyundai Creta',
        plate: 'KA-01-CD-5678',
        avatar: 'https://ui-avatars.com/api/?name=Sarah+Connor&background=000&color=fff',
        joined: 'Dec 2022',
        location: 'Bangalore, Jayanagar'
    },
    {
        id: 'DRV-005',
        name: 'John Wick',
        email: 'john.w@example.com',
        phone: '+91 98765 43214',
        status: 'online',
        verification: 'verified',
        rating: 5.0,
        trips: 500,
        earnings: '₹18,000',
        vehicle: 'Ford Mustang',
        plate: 'KA-03-ZZ-9999',
        avatar: 'https://ui-avatars.com/api/?name=John+Wick&background=666&color=fff',
        joined: 'Oct 2023',
        location: 'Bangalore, MG Road'
    },
];

const DriverDetailModal = ({ driver, onClose }: any) => {
    if (!driver) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm animate-fade-in">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-[380px] m-4 overflow-hidden transform transition-all scale-100">
                <div className="relative h-20 bg-gradient-to-r from-blue-600 to-indigo-600">
                    <button onClick={onClose} className="absolute top-3 right-3 p-1.5 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors">
                        <X className="w-4 h-4" />
                    </button>
                </div>
                <div className="px-5 pb-5">
                    <div className="relative -mt-10 mb-3 flex justify-between items-end">
                        <img
                            src={driver.avatar}
                            alt={driver.name}
                            className="w-20 h-20 rounded-full border-4 border-white shadow-md bg-white object-cover"
                        />
                        <div className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide border ${driver.status === 'online' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-slate-50 text-slate-500 border-slate-100'}`}>
                            {driver.status}
                        </div>
                    </div>

                    <div>
                        <h2 className="text-lg font-bold text-slate-900">{driver.name}</h2>
                        <div className="flex items-center gap-1.5 text-slate-500 text-xs mt-0.5">
                            <MapPin className="w-3.5 h-3.5" />
                            {driver.location}
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 mt-5">
                        <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                            <p className="text-slate-500 text-[10px] font-bold uppercase">Total Earnings</p>
                            <p className="text-lg font-bold text-slate-900 mt-0.5">{driver.earnings}</p>
                        </div>
                        <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                            <p className="text-slate-500 text-[10px] font-bold uppercase">Completed Trips</p>
                            <p className="text-lg font-bold text-slate-900 mt-0.5">{driver.trips}</p>
                        </div>
                    </div>

                    <div className="space-y-3 mt-5">
                        <div className="flex items-center gap-3">
                            <div className="p-1.5 bg-blue-50 text-blue-600 rounded-lg">
                                <Phone className="w-3.5 h-3.5" />
                            </div>
                            <div>
                                <p className="text-xs font-medium text-slate-900">Contact Number</p>
                                <p className="text-xs text-slate-500">{driver.phone}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="p-1.5 bg-blue-50 text-blue-600 rounded-lg">
                                <Car className="w-3.5 h-3.5" />
                            </div>
                            <div>
                                <p className="text-xs font-medium text-slate-900">Vehicle Details</p>
                                <p className="text-xs text-slate-500">{driver.vehicle} • {driver.plate}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="p-1.5 bg-blue-50 text-blue-600 rounded-lg">
                                <Calendar className="w-3.5 h-3.5" />
                            </div>
                            <div>
                                <p className="text-xs font-medium text-slate-900">Joined Date</p>
                                <p className="text-xs text-slate-500">{driver.joined}</p>
                            </div>
                        </div>
                    </div>

                    <div className="mt-6 flex gap-3">
                        <button className="flex-1 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-medium transition-colors">
                            View Profile
                        </button>
                        <button className="flex-1 py-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-lg text-xs font-medium transition-colors">
                            Contact
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default function AdminDriversPage() {
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [selectedDriver, setSelectedDriver] = useState<any>(null);

    const filteredDrivers = mockDrivers.filter(driver => {
        const matchesSearch = driver.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            driver.email.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = statusFilter === 'all' || driver.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    const handleExport = () => {
        alert("Exporting driver data to CSV...");
    };

    const handleApprove = () => {
        alert("Navigating to Pending Approval queue...");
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
            {selectedDriver && <DriverDetailModal driver={selectedDriver} onClose={() => setSelectedDriver(null)} />}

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
                            onClick={handleApprove}
                            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-sm shadow-blue-600/20 transition-all flex items-center gap-2"
                        >
                            <CheckCircle className="w-4 h-4" />
                            Approve New Drivers
                        </button>
                    </div>
                </div>

                {/* Filters */}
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
                                {filteredDrivers.map((driver) => (
                                    <tr
                                        key={driver.id}
                                        className="group bg-white hover:bg-white hover:-translate-y-1 hover:shadow-md transition-all duration-200 cursor-pointer rounded-lg"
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
                                        <td className="px-6 py-4 whitespace-nowrap text-right rounded-r-lg border-y border-r border-slate-100 group-hover:border-blue-100">
                                            <button
                                                onClick={(e) => { e.stopPropagation(); alert(`More options for ${driver.name}`) }}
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
                        <p className="text-xs text-slate-500">Showing <span className="font-bold text-slate-900">{filteredDrivers.length}</span> results</p>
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
