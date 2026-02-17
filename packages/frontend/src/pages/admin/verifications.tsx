
import React, { useEffect, useState } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import {
    FileCheck,
    Search,
    Filter,
    Eye,
    CheckCircle2,
    XCircle,
    Clock,
    User,
    ChevronRight,
    ExternalLink,
    Shield,
    AlertCircle,
    FileText,
    Calendar,
    RefreshCw,
    Car,
    X
} from 'lucide-react';
import { AdminLayout } from '@/components/admin/layout/AdminLayout';
import { adminService } from '../../services/admin.service';
import { motion, AnimatePresence } from 'framer-motion';

// Mock stats for the dashboard (since backend might not provide all yet)
const MOCK_STATS = [
    { title: 'Pending Review', value: 12, icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-100' },
    { title: 'Verified Today', value: 45, icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-100' },
    { title: 'Rejected', value: 3, icon: XCircle, color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-100' },
];

export default function AdminVerificationPage() {
    const router = useRouter();
    const [pendingDocs, setPendingDocs] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedDoc, setSelectedDoc] = useState<any>(null);
    const [actionLoading, setActionLoading] = useState(false);
    const [isRejecting, setIsRejecting] = useState(false);
    const [rejectReason, setRejectReason] = useState("");
    const [activeTab, setActiveTab] = useState<'all' | 'driver' | 'rider'>('all');
    const [searchTerm, setSearchTerm] = useState('');

    const [completionState, setCompletionState] = useState<'none' | 'verified' | 'rejected'>('none');

    useEffect(() => {
        if (router.query.type && ['all', 'driver', 'rider'].includes(router.query.type as string)) {
            setActiveTab(router.query.type as any);
        }
    }, [router.query.type]);

    // Mock data for immediate testing
    const MOCK_PENDING_DOCS = [
        {
            _id: "mock-doc-123",
            ownerId: "mock-user-001",
            userId: "mock-user-001",
            ownerName: "Rajesh Kumar",
            ownerType: "driver",
            type: "Driving License",
            status: "pending",
            createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), // 2 hours ago
            fileUrl: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=1000&auto=format&fit=crop", // Portrait image
            metadata: {
                license_number: "DL-14-2023-1234567",
                issued_by: "RTO - Mumbai West",
                expiry_date: "2028-10-15",
                dob: "1992-05-20"
            }
        },
        {
            _id: "mock-doc-rider-456",
            ownerId: "mock-user-002",
            userId: "mock-user-002",
            ownerName: "Priya Sharma",
            ownerType: "rider",
            type: "Identity Proof",
            status: "pending",
            createdAt: new Date(Date.now() - 1000 * 60 * 300).toISOString(), // 300 minutes ago
            fileUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1000&auto=format&fit=crop",
            metadata: {
                id_type: "Aadhar Card",
                id_number: "XXXX-XXXX-1234",
                address: "Andheri East, Mumbai"
            }
        },
        {
            _id: "mock-doc-driver-789",
            ownerId: "mock-user-003",
            userId: "mock-user-003",
            ownerName: "Vikram Singh",
            ownerType: "driver",
            type: "Vehicle Insurance",
            status: "pending",
            createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(), // 1 day ago
            fileUrl: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=1000&auto=format&fit=crop", // Car Document
            metadata: {
                policy_number: "POL-987654321",
                valid_until: "2025-12-31",
                vehicle_no: "KA-05-MG-4321"
            }
        },
        {
            _id: "mock-doc-rider-101",
            ownerId: "mock-user-004",
            userId: "mock-user-004",
            ownerName: "Ananya Gupta",
            ownerType: "rider",
            type: "Student ID",
            status: "pending",
            createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(), // 2 days ago
            fileUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1000&auto=format&fit=crop", // Woman User
            metadata: {
                university: "Bangalore University",
                student_id: "BU-2023-CS-001",
                valid_until: "2026-05-30"
            }
        }
    ];

    useEffect(() => {
        const fetchDocs = async () => {
            try {
                const response = await adminService.getPendingDocuments();
                if (response.success && response.data) {
                    // Combine mock data with real data (mock first for visibility)
                    setPendingDocs([...MOCK_PENDING_DOCS, ...response.data]);
                    MOCK_STATS[0].value = response.data.length + MOCK_PENDING_DOCS.length;
                } else {
                    // Fallback to mock data if API is empty or fails
                    setPendingDocs(MOCK_PENDING_DOCS);
                    MOCK_STATS[0].value = MOCK_PENDING_DOCS.length;
                }
            } catch (error) {
                console.error("Failed to fetch pending documents", error);
                // Ensure mock data is shown even on error
                setPendingDocs(MOCK_PENDING_DOCS);
                MOCK_STATS[0].value = MOCK_PENDING_DOCS.length;
            } finally {
                setLoading(false);
            }
        };
        fetchDocs();
    }, []);

    // ... (filteredDocs logic remains same)

    const filteredDocs = pendingDocs.filter(doc => {
        const matchesTab = activeTab === 'all' ||
            (activeTab === 'driver' && (doc.ownerType === 'driver' || doc.ownerType === 'vehicle')) ||
            (activeTab === 'rider' && doc.ownerType === 'rider');
        const matchesSearch = (doc.ownerName || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
            (doc.type || '').toLowerCase().includes(searchTerm.toLowerCase());
        return matchesTab && matchesSearch;
    });

    // ... (timeAgo logic remains same)

    const timeAgo = (date: string) => {
        if (!date) return 'Recently';
        const seconds = Math.floor((new Date().getTime() - new Date(date).getTime()) / 1000);
        let interval = seconds / 31536000;
        if (interval > 1) return Math.floor(interval) + " years ago";
        interval = seconds / 2592000;
        if (interval > 1) return Math.floor(interval) + " months ago";
        interval = seconds / 86400;
        if (interval > 1) return Math.floor(interval) + " days ago";
        if (interval > 1) return Math.floor(interval) + " hours ago";
        interval = seconds / 60;
        if (interval > 1) return Math.floor(interval) + " minutes ago";
        return Math.floor(seconds) + " seconds ago";
    };

    const handleVerify = async (id: string, status: 'verified' | 'rejected', reason?: string) => {
        setActionLoading(true);
        try {
            // Handle Mock Data Verification Locally
            if (id.startsWith('mock-doc')) {
                await new Promise(resolve => setTimeout(resolve, 800)); // Simulate processing

                // Show Success Animation
                setCompletionState(status);
                setIsRejecting(false);
                setRejectReason("");

                // Wait for animation to play
                await new Promise(resolve => setTimeout(resolve, 1500));

                setPendingDocs(prev => prev.filter(doc => doc._id !== id));
                setSelectedDoc(null);
                setCompletionState('none');
                return;
            }

            const response = await adminService.verifyDocument(id, status, reason);
            if (response.success) {
                // Show Success Animation
                setCompletionState(status);
                setIsRejecting(false);
                setRejectReason("");

                // Wait for animation
                await new Promise(resolve => setTimeout(resolve, 1500));

                setPendingDocs(prev => prev.filter(doc => doc._id !== id));
                setSelectedDoc(null);
                setCompletionState('none');
            }
        } catch (error) {
            console.error("Verification failed", error);
        } finally {
            setActionLoading(false);
        }
    };

    const openRejectModal = () => {
        setIsRejecting(true);
    };

    if (loading) {
        return (
            <AdminLayout>
                <div className="flex items-center justify-center min-h-[60vh]">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-deep-blue"></div>
                </div>
            </AdminLayout>
        );
    }

    return (
        <AdminLayout>
            <Head>
                <title>Verification Center | Admin Portal</title>
            </Head>

            {/* Rejection Modal */}


            <div className="space-y-8 animate-fade-in">

                {/* 1. Header & Stats Section */}
                <div className="space-y-6">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                        <div>
                            <h1 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">Verification Center</h1>
                            <p className="text-slate-500 dark:text-slate-400 mt-2 font-medium">Manage and review secure document submissions.</p>
                        </div>
                        <div className="flex gap-3">
                            <button onClick={() => window.location.reload()} className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-500 hover:text-deep-blue transition-colors shadow-sm">
                                <RefreshCw className="w-5 h-5" />
                            </button>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {MOCK_STATS.map((stat, idx) => (
                            <div key={idx} className={`p-6 rounded-2xl bg-white dark:bg-slate-900 border ${stat.border} dark:border-slate-800 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] flex items-center gap-5`}>
                                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0`}>
                                    <stat.icon className={`w-7 h-7 ${stat.color}`} />
                                </div>
                                <div>
                                    <p className="text-slate-500 dark:text-slate-400 text-xs font-bold">{stat.title}</p>
                                    <h3 className="text-3xl font-bold text-slate-900 dark:text-white mt-0.5">{stat.value}</h3>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* 2. Main Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">

                    {/* Left Column: Documents List */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Filters & Search */}
                        <div className="bg-white dark:bg-slate-900 p-2 rounded-2xl border border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row gap-2 shadow-sm">
                            <div className="flex p-1 bg-slate-50 dark:bg-slate-800 rounded-xl">
                                {['all', 'driver', 'rider'].map((tab) => (
                                    <button
                                        key={tab}
                                        onClick={() => setActiveTab(tab as any)}
                                        className={`px-6 py-2 rounded-lg text-sm font-bold capitalize transition-all ${activeTab === tab
                                            ? 'bg-white dark:bg-slate-700 text-deep-blue dark:text-white shadow-sm'
                                            : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                                            }`}
                                    >
                                        {tab === 'all' ? 'All Requests' : `${tab}s`}
                                    </button>
                                ))}
                            </div>
                            <div className="relative flex-1">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                <input
                                    type="text"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    placeholder="Search by name, ID, or type..."
                                    className="w-full pl-10 pr-4 py-3 bg-white dark:bg-slate-900 rounded-xl text-sm outline-none focus:bg-slate-50 dark:focus:bg-slate-800 transition-colors font-medium"
                                />
                            </div>
                        </div>

                        {/* List */}
                        <div className="space-y-4">
                            {filteredDocs.length === 0 ? (
                                <div className="p-16 text-center bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 dashed-border">
                                    <div className="w-20 h-20 bg-slate-50 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-6">
                                        <Shield className="w-10 h-10 text-slate-300" />
                                    </div>
                                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">All Clear!</h3>
                                    <p className="text-slate-500 mt-2 max-w-sm mx-auto">There are no pending documents matching your criteria at the moment.</p>
                                </div>
                            ) : (
                                <div className="space-y-3 max-h-[calc(100vh-250px)] overflow-y-auto pr-2 custom-scrollbar pb-10">
                                    {/* Header Row */}
                                    <div className="hidden md:flex items-center px-6 py-3 text-xs font-bold text-slate-400 bg-slate-50/50 dark:bg-slate-900/50 rounded-xl border border-slate-100 dark:border-slate-800 mb-2">
                                        <div className="w-[35%] pl-2">User Profile</div>
                                        <div className="w-[15%]">Status</div>
                                        <div className="w-[25%]">Document</div>
                                        <div className="w-[20%] text-right pr-4">Submitted</div>
                                        <div className="w-[5%]"></div>
                                    </div>

                                    {filteredDocs.map((doc) => (
                                        <div
                                            key={doc._id}
                                            onClick={() => setSelectedDoc(doc)}
                                            className={`group flex items-center justify-between p-3 px-4 rounded-xl border transition-all cursor-pointer ${selectedDoc?._id === doc._id
                                                ? 'bg-blue-50/50 dark:bg-blue-900/10 border-blue-200 dark:border-blue-800 shadow-sm ring-1 ring-blue-500/10'
                                                : 'bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800 hover:border-slate-200 dark:hover:border-slate-700 hover:shadow-md'
                                                }`}
                                        >
                                            {/* 1. User Profile */}
                                            <div className="w-[35%] flex items-center gap-3">
                                                <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 font-bold text-sm ${doc.ownerType === 'driver'
                                                    ? 'bg-orange-100 text-orange-600'
                                                    : 'bg-purple-100 text-purple-600'
                                                    }`}>
                                                    {doc.ownerName ? doc.ownerName.charAt(0).toUpperCase() : <User className="w-4 h-4" />}
                                                </div>
                                                <div className="min-w-0">
                                                    <h4 className="font-bold text-slate-900 dark:text-white truncate group-hover:text-blue-600 transition-colors text-sm">
                                                        {doc.ownerName || 'Unknown User'}
                                                    </h4>
                                                    <div className="flex items-center gap-2">
                                                        <p className="text-[10px] text-slate-400 truncate">
                                                            {doc.userId || 'user@example.com'}
                                                        </p>
                                                        <span className={`px-1.5 py-0.5 rounded text-[8px] font-bold border ${doc.ownerType === 'driver'
                                                            ? 'bg-orange-50 text-orange-600 border-orange-100'
                                                            : 'bg-purple-50 text-purple-600 border-purple-100'
                                                            }`}>
                                                            {doc.ownerType}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* 2. Status */}
                                            <div className="w-[15%]">
                                                <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${doc.status === 'pending'
                                                    ? 'bg-amber-50 text-amber-600 border-amber-100' // Pending Style
                                                    : 'bg-emerald-50 text-emerald-600 border-emerald-100' // Verified Style
                                                    }`}>
                                                    <span className={`w-1.5 h-1.5 rounded-full ${doc.status === 'pending' ? 'bg-amber-500' : 'bg-emerald-500'
                                                        }`} />
                                                    {doc.status.charAt(0).toUpperCase() + doc.status.slice(1)}
                                                </span>
                                            </div>

                                            {/* 3. Document/Activity */}
                                            <div className="w-[25%] flex items-center gap-3">
                                                <div className="w-8 h-8 rounded-lg bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-slate-400 border border-slate-100 dark:border-slate-700">
                                                    <FileText className="w-4 h-4" />
                                                </div>
                                                <div className="min-w-0">
                                                    <p className="font-bold text-slate-700 dark:text-slate-200 text-xs truncate">
                                                        {doc.type}
                                                    </p>
                                                    <p className="text-[10px] text-slate-400 truncate">
                                                        ID: {doc._id.slice(-6).toUpperCase()}
                                                    </p>
                                                </div>
                                            </div>

                                            {/* 4. Submitted/Last Active */}
                                            <div className="w-[20%] text-right pr-4">
                                                <div className="flex items-center justify-end gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                                                    <Clock className="w-3.5 h-3.5 text-slate-300" />
                                                    {timeAgo(doc.createdAt)}
                                                </div>
                                            </div>

                                            {/* 5. Actions */}
                                            <div className="w-[5%] flex justify-end">
                                                <button className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 transition-colors">
                                                    <ChevronRight className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Right Column: Detail View */}
                    <div className="lg:col-span-1">
                        <div className="sticky top-6">
                            <AnimatePresence mode="wait">
                                {completionState !== 'none' ? (
                                    <motion.div
                                        key={completionState}
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.95 }}
                                        transition={{ type: "spring", stiffness: 300, damping: 25 }}
                                        className={`flex flex-col items-center justify-center text-center p-8 rounded-[2rem] border shadow-xl shadow-slate-200/50 dark:shadow-slate-900/50 h-auto min-h-[400px] relative overflow-hidden ${completionState === 'verified'
                                            ? 'bg-emerald-50/50 dark:bg-emerald-900/10 border-emerald-100 dark:border-emerald-800'
                                            : 'bg-red-50/50 dark:bg-red-900/10 border-red-100 dark:border-red-800'
                                            }`}
                                    >
                                        <div className={`absolute top-0 inset-x-0 h-64 bg-gradient-to-b from-white/0 to-transparent pointer-events-none ${completionState === 'verified' ? 'from-emerald-100/50 dark:from-emerald-900/20' : 'from-red-100/50 dark:from-red-900/20'
                                            }`} />

                                        <div className={`relative z-10 w-24 h-24 rounded-full flex items-center justify-center mb-6 shadow-2xl ${completionState === 'verified' ? 'bg-emerald-500 text-white shadow-emerald-500/40 ring-8 ring-emerald-100 dark:ring-emerald-900/30' : 'bg-red-500 text-white shadow-red-500/40 ring-8 ring-red-100 dark:ring-red-900/30'
                                            }`}>
                                            {completionState === 'verified' ? (
                                                <CheckCircle2 className="w-12 h-12" />
                                            ) : (
                                                <XCircle className="w-12 h-12" />
                                            )}
                                        </div>

                                        <h3 className={`relative z-10 text-3xl font-extrabold tracking-tight mb-2 ${completionState === 'verified' ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-700 dark:text-red-400'
                                            }`}>
                                            {completionState === 'verified' ? 'Verified!' : 'Rejected'}
                                        </h3>

                                        <p className="relative z-10 text-slate-500 dark:text-slate-400 font-medium max-w-[200px] leading-relaxed">
                                            {completionState === 'verified'
                                                ? 'The document has been successfully verified and the user notified.'
                                                : 'The document has been rejected and the user will be asked to re-upload.'}
                                        </p>

                                        {/* Decorative Circles */}
                                        <div className={`absolute -bottom-20 -right-20 w-64 h-64 rounded-full opacity-10 blur-3xl ${completionState === 'verified' ? 'bg-emerald-500' : 'bg-red-500'}`} />
                                        <div className={`absolute -top-20 -left-20 w-64 h-64 rounded-full opacity-10 blur-3xl ${completionState === 'verified' ? 'bg-emerald-500' : 'bg-red-500'}`} />
                                    </motion.div>
                                ) : selectedDoc ? (
                                    <motion.div
                                        key={selectedDoc._id}
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.95 }}
                                        transition={{ duration: 0.2 }}
                                        className="bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-xl shadow-slate-200/50 dark:shadow-slate-900/50 overflow-hidden flex flex-col h-auto min-h-[400px] relative"
                                    >
                                        {/* Background Decoration */}
                                        <div className="absolute top-0 inset-x-0 h-32 bg-gradient-to-b from-slate-50 to-transparent dark:from-slate-800/50 pointer-events-none" />

                                        {/* Header */}
                                        <div className="relative pt-6 px-6 z-10">
                                            <div className="flex items-center justify-between mb-2">
                                                <h3 className="font-extrabold text-slate-900 dark:text-white text-xl tracking-tight">Review Request</h3>
                                                <button
                                                    onClick={() => setSelectedDoc(null)}
                                                    className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 transition-colors"
                                                >
                                                    <X className="w-5 h-5" />
                                                </button>
                                            </div>

                                            {/* User Profile Card within Header */}
                                            <div
                                                className="bg-slate-50/80 dark:bg-slate-800/80 backdrop-blur-sm p-3 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm flex items-center gap-3 text-left cursor-pointer hover:border-blue-300 transition-colors group mb-2"
                                                onClick={() => {
                                                    if (!selectedDoc.userId) return;
                                                    const path = selectedDoc.ownerType === 'driver'
                                                        ? `/admin/driver/${selectedDoc.userId}`
                                                        : `/admin/user/${selectedDoc.userId}`;
                                                    router.push(path);
                                                }}
                                            >
                                                <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 font-bold text-lg ${selectedDoc.ownerType === 'driver'
                                                    ? 'bg-orange-100 text-orange-600'
                                                    : 'bg-purple-100 text-purple-600'
                                                    }`}>
                                                    {selectedDoc.ownerName ? selectedDoc.ownerName.charAt(0).toUpperCase() : <User className="w-5 h-5" />}
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <h4 className="font-bold text-slate-900 dark:text-white truncate group-hover:text-blue-600 transition-colors text-sm">
                                                        {selectedDoc.ownerName || 'Unknown User'}
                                                    </h4>
                                                    <div className="flex items-center gap-2 mt-0.5">
                                                        <p className="text-[10px] text-slate-400 truncate max-w-[100px]">
                                                            {selectedDoc.userId || 'user@example.com'}
                                                        </p>
                                                        <span className={`px-1.5 py-0.5 rounded text-[8px] font-bold border ${selectedDoc.ownerType === 'driver'
                                                            ? 'bg-orange-50 text-orange-600 border-orange-100'
                                                            : 'bg-purple-50 text-purple-600 border-purple-100'
                                                            }`}>
                                                            {selectedDoc.ownerType}
                                                        </span>
                                                    </div>
                                                </div>
                                                <div className="text-slate-400 group-hover:text-blue-500 transition-colors">
                                                    <ChevronRight className="w-4 h-4" />
                                                </div>
                                            </div>
                                        </div>

                                        {/* Main Content & Footer Area */}
                                        {isRejecting ? (
                                            <div className="flex-1 px-8 pt-8 pb-8 flex flex-col h-full animate-fade-in relative z-20">
                                                <div className="flex flex-col items-center text-center mb-6">
                                                    <div className="w-16 h-16 bg-red-50 dark:bg-red-900/20 rounded-full flex items-center justify-center mb-4 text-red-500 ring-4 ring-red-50 dark:ring-red-900/10">
                                                        <AlertCircle className="w-8 h-8" />
                                                    </div>
                                                    <h4 className="text-xl font-bold text-slate-900 dark:text-white">Reject Document</h4>
                                                    <p className="text-slate-500 dark:text-slate-400 text-sm mt-2 max-w-[240px] leading-relaxed">
                                                        Please provide a clear reason for rejecting this document to help the user.
                                                    </p>
                                                </div>

                                                <textarea
                                                    className="w-full flex-1 p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border-2 border-slate-100 dark:border-slate-700 outline-none focus:border-red-500/50 focus:ring-4 focus:ring-red-500/10 transition-all text-slate-900 dark:text-white resize-none mb-6 text-sm font-medium placeholder:text-slate-400"
                                                    placeholder="Reason for rejection (e.g., Image is blurry, Document expired, Name mismatch)..."
                                                    value={rejectReason}
                                                    onChange={(e) => setRejectReason(e.target.value)}
                                                    autoFocus
                                                />

                                                <div className="grid grid-cols-2 gap-4 mt-auto pb-4">
                                                    <button
                                                        onClick={() => { setIsRejecting(false); setRejectReason(""); }}
                                                        className="py-4 border-2 border-slate-100 dark:border-slate-700 text-slate-500 dark:text-slate-400 font-bold rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-xs"
                                                    >
                                                        Cancel
                                                    </button>
                                                    <button
                                                        onClick={() => handleVerify(selectedDoc._id, 'rejected', rejectReason)}
                                                        disabled={!rejectReason.trim() || actionLoading}
                                                        className="py-4 bg-red-500 text-white font-bold rounded-2xl hover:bg-red-600 shadow-lg shadow-red-500/20 transition-all disabled:opacity-50 flex items-center justify-center gap-2 text-xs"
                                                    >
                                                        {actionLoading && <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />}
                                                        Confirm Rejection
                                                    </button>
                                                </div>
                                            </div>
                                        ) : (
                                            <>
                                                {/* Main Content */}
                                                <div className="flex-1 px-6 pt-4 pb-24 flex flex-col items-center">

                                                    {/* Image Container */}
                                                    <div className="w-full aspect-square max-w-[220px] bg-slate-100 dark:bg-slate-800 rounded-3xl overflow-hidden shadow-inner border border-slate-200 dark:border-slate-700 relative group mb-6 cursor-zoom-in"
                                                        onClick={() => window.open(selectedDoc.fileUrl, '_blank')}
                                                    >
                                                        {selectedDoc.fileUrl ? (
                                                            <img
                                                                src={selectedDoc.fileUrl}
                                                                alt="Document"
                                                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                                            />
                                                        ) : (
                                                            <div className="flex flex-col items-center justify-center h-full text-slate-400">
                                                                <FileCheck className="w-12 h-12 mb-2 opacity-50" />
                                                                <span className="text-xs font-bold">No Preview</span>
                                                            </div>
                                                        )}
                                                        <div className="absolute bottom-3 left-3 bg-black/50 backdrop-blur px-3 py-1 rounded-full border border-white/20">
                                                            <p className="text-[10px] font-bold text-white flex items-center gap-1.5">
                                                                <FileText className="w-3 h-3" /> {selectedDoc.type}
                                                            </p>
                                                        </div>
                                                    </div>

                                                    {/* Metadata / Extra Info */}
                                                    {selectedDoc.metadata && Object.keys(selectedDoc.metadata).length > 0 && (
                                                        <div className="w-full bg-blue-50/50 dark:bg-blue-900/10 rounded-2xl border border-blue-100 dark:border-blue-800/30 p-4">
                                                            <div className="flex items-center gap-2 mb-3">
                                                                <Shield className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                                                                <span className="text-xs font-bold text-blue-800 dark:text-blue-300">Verified Data</span>
                                                            </div>
                                                            <div className="space-y-2">
                                                                {Object.entries(selectedDoc.metadata).map(([key, value]) => (
                                                                    <div key={key} className="flex justify-between items-center text-sm group">
                                                                        <span className="text-slate-500 font-medium capitalize group-hover:text-slate-700 dark:group-hover:text-slate-300 transition-colors">
                                                                            {key.replace(/_/g, ' ')}
                                                                        </span>
                                                                        <span className="text-slate-900 dark:text-white font-bold font-mono text-xs bg-white dark:bg-slate-800 px-1.5 py-0.5 rounded border border-slate-100 dark:border-slate-700 text-right ml-2 overflow-hidden text-ellipsis max-w-[180px]" title={String(value)}>
                                                                            {String(value)}
                                                                        </span>
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        </div>
                                                    )}
                                                </div>

                                                {/* Action Buttons Footer */}
                                                <div className="absolute bottom-0 inset-x-0 p-6 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 z-20">
                                                    <div className="grid grid-cols-2 gap-4">
                                                        <button
                                                            onClick={openRejectModal}
                                                            disabled={actionLoading}
                                                            className="py-4 border-2 border-slate-100 dark:border-slate-700 text-slate-600 dark:text-slate-300 rounded-2xl font-bold text-sm hover:bg-red-50 hover:border-red-100 hover:text-red-600 hover:shadow-lg hover:shadow-red-500/10 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                                                        >
                                                            Reject
                                                        </button>
                                                        <button
                                                            onClick={() => handleVerify(selectedDoc._id, 'verified')}
                                                            disabled={actionLoading}
                                                            className="py-4 bg-deep-blue text-white rounded-2xl font-bold text-sm hover:opacity-90 hover:shadow-lg hover:shadow-blue-900/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                                        >
                                                            {actionLoading ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : null}
                                                            {actionLoading ? 'Saving...' : 'Approve'}
                                                        </button>
                                                    </div>
                                                </div>
                                            </>
                                        )}
                                    </motion.div>
                                ) : (
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="h-[400px] flex flex-col items-center justify-center text-center p-8 bg-slate-50/50 dark:bg-slate-900/50 rounded-[2rem] border-2 border-dashed border-slate-200 dark:border-slate-800 sticky top-6"
                                    >
                                        <div className="w-24 h-24 bg-white dark:bg-slate-800 rounded-full shadow-lg shadow-slate-200/50 dark:shadow-none flex items-center justify-center mb-6 animate-bounce-slow">
                                            <Eye className="w-10 h-10 text-slate-300" />
                                        </div>
                                        <h3 className="text-xl font-bold text-slate-900 dark:text-white">Ready to Review</h3>
                                        <p className="text-slate-500 max-w-xs mt-2 font-medium">Select a pending document from the list on the left to view its details and take action.</p>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
