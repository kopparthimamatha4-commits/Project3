
import React, { useState } from 'react';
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
    ArrowUpRight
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

const RiderDetailModal = ({ user, onClose }: any) => {
    const [showHistory, setShowHistory] = useState(false);

    if (!user) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm animate-fade-in">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-[380px] m-4 overflow-hidden transform transition-all scale-100 flex flex-col max-h-[90vh]">
                <div className="relative h-24 bg-gradient-to-r from-violet-600 to-purple-600 shrink-0">
                    <button onClick={onClose} className="absolute top-3 right-3 p-1.5 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors z-10">
                        <X className="w-4 h-4" />
                    </button>
                    {showHistory && (
                        <button onClick={() => setShowHistory(false)} className="absolute top-3 left-3 px-3 py-1.5 bg-white/10 hover:bg-white/20 rounded-lg text-white text-xs font-medium transition-colors flex items-center gap-1 z-10">
                            <ChevronDown className="w-3 h-3 rotate-90" /> Back
                        </button>
                    )}
                    {/* Centered Avatar Overlapping Bottom Edge */}
                    <div className="absolute -bottom-12 left-1/2 transform -translate-x-1/2 z-20">
                        <div className="relative">
                            <img
                                src={user.avatar}
                                alt={user.name}
                                className="w-24 h-24 rounded-full border-4 border-white shadow-md bg-white object-cover"
                            />
                            <div className={`absolute bottom-0 right-0 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide border shadow-sm ${user.status === 'active' ? 'bg-emerald-500 text-white border-white' : 'bg-slate-500 text-white border-white'}`}>
                                {user.status}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="px-5 pb-5 pt-16 overflow-y-auto">
                    <div className="flex flex-col items-center mb-4">
                        <div className="text-center">
                            <h2 className="text-xl font-bold text-slate-900">{user.name}</h2>
                            <div className="flex items-center justify-center gap-1.5 text-slate-500 text-xs mt-0.5">
                                <MapPin className="w-3.5 h-3.5" />
                                {user.location}
                            </div>
                        </div>
                    </div>

                    {!showHistory ? (
                        <>
                            <div className="grid grid-cols-2 gap-3 mt-2">
                                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-center">
                                    <p className="text-slate-500 text-[10px] font-bold uppercase">Total Spent</p>
                                    <p className="text-lg font-bold text-slate-900 mt-0.5">{user.spent}</p>
                                </div>
                                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-center">
                                    <p className="text-slate-500 text-[10px] font-bold uppercase">Total Rides</p>
                                    <p className="text-lg font-bold text-slate-900 mt-0.5">{user.rides}</p>
                                </div>
                            </div>

                            <div className="space-y-3 mt-5 bg-slate-50/50 p-4 rounded-xl border border-slate-100">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-white text-violet-600 rounded-lg shadow-sm">
                                        <Phone className="w-4 h-4" />
                                    </div>
                                    <div>
                                        <p className="text-xs font-medium text-slate-500">Contact Number</p>
                                        <p className="text-sm font-semibold text-slate-900">{user.phone}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-white text-violet-600 rounded-lg shadow-sm">
                                        <Clock className="w-4 h-4" />
                                    </div>
                                    <div>
                                        <p className="text-xs font-medium text-slate-500">Last Active</p>
                                        <p className="text-sm font-semibold text-slate-900">{user.lastActive}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-white text-violet-600 rounded-lg shadow-sm">
                                        <Calendar className="w-4 h-4" />
                                    </div>
                                    <div>
                                        <p className="text-xs font-medium text-slate-500">Joined Date</p>
                                        <p className="text-sm font-semibold text-slate-900">{user.joined}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-6 flex gap-3">
                                <button
                                    onClick={() => setShowHistory(true)}
                                    className="flex-1 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-medium transition-colors"
                                >
                                    View History
                                </button>
                                <button
                                    onClick={() => window.location.href = `mailto:${user.email}`}
                                    className="flex-1 py-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-lg text-xs font-medium transition-colors"
                                >
                                    Message
                                </button>
                            </div>
                        </>
                    ) : (
                        <div className="mt-5 space-y-4">
                            <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2">Ride History</h3>
                            <div className="space-y-3">
                                {user.history && user.history.length > 0 ? (
                                    user.history.map((ride: any) => (
                                        <div key={ride.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100">
                                            <div>
                                                <div className="flex items-center gap-2 mb-1">
                                                    <span className="text-xs font-bold text-slate-800">{ride.date}</span>
                                                    <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${ride.status === 'Completed' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>{ride.status}</span>
                                                </div>
                                                <p className="text-xs text-slate-500 flex items-center gap-1">
                                                    {ride.from} <ArrowUpRight className="w-3 h-3" /> {ride.to}
                                                </p>
                                            </div>
                                            <p className="text-sm font-bold text-slate-900">{ride.amount}</p>
                                        </div>
                                    ))
                                ) : (
                                    <div className="text-center py-8 text-slate-400 text-xs">No ride history available</div>
                                )}
                            </div>
                        </div>
                    )}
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
            {selectedUser && <RiderDetailModal user={selectedUser} onClose={() => setSelectedUser(null)} />}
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
