import React, { useState } from 'react';
import { useRouter } from 'next/router';
import { AdminLayout } from '@/components/admin/layout/AdminLayout';
import { ArrowLeft, Star, Phone, Mail, MapPin, Calendar, ShieldCheck, DollarSign, Activity, X } from 'lucide-react';
import { FaCar } from 'react-icons/fa';

const DocumentModal = ({ document, onClose }: { document: any, onClose: () => void }) => {
    if (!document) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-lg m-4 overflow-hidden animate-in zoom-in-95 duration-200 border border-slate-200 dark:border-slate-800">
                <div className="flex items-center justify-between p-4 border-b border-slate-100 dark:border-slate-800">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">{document.name}</h3>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full text-slate-500 dark:text-slate-400 transition-colors"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>
                <div className="p-6 bg-slate-50 dark:bg-slate-950/50 flex items-center justify-center min-h-[300px]">
                    {document.url ? (
                        <img
                            src={document.url}
                            alt={document.name}
                            className="max-w-full max-h-[400px] rounded-lg shadow-sm border border-slate-200 dark:border-slate-700"
                        />
                    ) : (
                        <div className="text-center p-8">
                            <div className="w-20 h-20 bg-slate-200 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
                                <ShieldCheck className="w-10 h-10 text-slate-400 dark:text-slate-500" />
                            </div>
                            <p className="text-slate-500 dark:text-slate-400 font-medium">Document Preview Placeholder</p>
                            <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">Real document would appear here</p>
                        </div>
                    )}
                </div>
                <div className="p-4 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center">
                    <div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wide font-bold">Status</p>
                        <p className="text-sm font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                            <ShieldCheck className="w-3 h-3" /> {document.status}
                        </p>
                    </div>
                    <div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wide font-bold">Verified Date</p>
                        <p className="text-sm font-bold text-slate-700 dark:text-slate-200">{document.date}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

const ActivityModal = ({ trips, onClose }: { trips: any[], onClose: () => void }) => {
    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-2xl m-4 overflow-hidden animate-in zoom-in-95 duration-200 flex flex-col max-h-[80vh] border border-slate-200 dark:border-slate-800">
                <div className="flex items-center justify-between p-6 border-b border-slate-100 dark:border-slate-800">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">All Activity</h3>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full text-slate-500 dark:text-slate-400 transition-colors"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>
                <div className="flex-1 overflow-y-auto p-6">
                    <div className="space-y-4">
                        {trips.map((trip) => (
                            <div key={trip.id} className="flex items-center justify-between p-4 border border-slate-100 dark:border-slate-700 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-blue-600 dark:text-blue-400 font-bold text-xs shrink-0">
                                        Go
                                    </div>
                                    <div>
                                        <div className="flex flex-wrap items-center gap-2">
                                            <p className="font-bold text-slate-900 dark:text-white text-sm">{trip.from} → {trip.to}</p>
                                            <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium ${trip.status === 'Completed' ? 'bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400' :
                                                trip.status === 'Cancelled' ? 'bg-red-100 dark:bg-red-900/20 text-red-700 dark:text-red-400' :
                                                    'bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400'
                                                }`}>{trip.status}</span>
                                        </div>
                                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{trip.date}</p>
                                    </div>
                                </div>
                                <div className="font-bold text-slate-900 dark:text-white">{trip.amount}</div>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="p-4 bg-slate-50 dark:bg-slate-900/50 border-t border-slate-100 dark:border-slate-800 text-center text-xs text-slate-500 dark:text-slate-400">
                    Showing {trips.length} records
                </div>
            </div>
        </div>
    );
};

const DriverProfile = () => {
    const router = useRouter();
    const { id } = router.query;
    const [selectedDocument, setSelectedDocument] = useState<any>(null);
    const [showAllActivity, setShowAllActivity] = useState(false);

    // Mock Data
    const driver = {
        id: id || 'DRV-000',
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
        location: 'Bangalore, Indiranagar',
        about: 'Experienced driver with over 5 years of driving in Bangalore. Known for punctuality and safe driving practices. Fluent in English, Hindi, and Kannada.',
        documents: [
            { name: 'Driving License', status: 'Verified', date: 'Jan 12, 2023', url: 'https://placehold.co/600x400/e2e8f0/64748b?text=Driving+License' },
            { name: 'Vehicle Insurance', status: 'Verified', date: 'Jan 15, 2023', url: 'https://placehold.co/600x400/e2e8f0/64748b?text=Vehicle+Insurance' },
            { name: 'RC Book', status: 'Verified', date: 'Jan 10, 2023', url: 'https://placehold.co/600x400/e2e8f0/64748b?text=RC+Book' },
            { name: 'Aadhar Card', status: 'Verified', date: 'Jan 11, 2023', url: 'https://placehold.co/600x400/e2e8f0/64748b?text=Aadhar+Card' },
        ],
        recentTrips: [
            { id: 'TRP-101', date: 'Today, 10:30 AM', from: 'Indiranagar', to: 'Airport', amount: '₹850', status: 'Completed' },
            { id: 'TRP-102', date: 'Yesterday, 06:15 PM', from: 'Koramangala', to: 'Whitefield', amount: '₹420', status: 'Completed' },
            { id: 'TRP-103', date: 'Yesterday, 02:00 PM', from: 'MG Road', to: 'Jayanagar', amount: '₹180', status: 'Completed' },
        ],
        allTrips: [
            { id: 'TRP-101', date: 'Today, 10:30 AM', from: 'Indiranagar', to: 'Airport', amount: '₹850', status: 'Completed' },
            { id: 'TRP-102', date: 'Yesterday, 06:15 PM', from: 'Koramangala', to: 'Whitefield', amount: '₹420', status: 'Completed' },
            { id: 'TRP-103', date: 'Yesterday, 02:00 PM', from: 'MG Road', to: 'Jayanagar', amount: '₹180', status: 'Completed' },
            { id: 'TRP-104', date: 'Oct 20, 11:00 AM', from: 'HSR Layout', to: 'Bellandur', amount: '₹150', status: 'Completed' },
            { id: 'TRP-105', date: 'Oct 19, 09:30 AM', from: 'JP Nagar', to: 'BTM Layout', amount: '₹120', status: 'Completed' },
            { id: 'TRP-106', date: 'Oct 18, 08:45 PM', from: 'Majestic', to: 'Malleshwaram', amount: '₹200', status: 'Completed' },
            { id: 'TRP-107', date: 'Oct 18, 05:00 PM', from: 'Hebbal', to: 'Yelahanka', amount: '₹350', status: 'Result' },
            { id: 'TRP-108', date: 'Oct 17, 02:15 PM', from: 'Electronic City', to: 'Silk Board', amount: '₹280', status: 'Cancelled' },
            { id: 'TRP-109', date: 'Oct 16, 10:00 AM', from: 'Banashankari', to: 'Basavanagudi', amount: '₹90', status: 'Completed' },
            { id: 'TRP-110', date: 'Oct 15, 07:30 PM', from: 'Rajajinagar', to: 'Yeshwanthpur', amount: '₹110', status: 'Completed' },
        ]
    };

    return (
        <AdminLayout>
            {selectedDocument && (
                <DocumentModal
                    document={selectedDocument}
                    onClose={() => setSelectedDocument(null)}
                />
            )}
            {showAllActivity && (
                <ActivityModal
                    trips={driver.allTrips}
                    onClose={() => setShowAllActivity(false)}
                />
            )}
            <div className="max-w-5xl mx-auto space-y-6 animate-in fade-in duration-500">
                {/* Header Back Button */}
                <button
                    onClick={() => router.back()}
                    className="flex items-center gap-2 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 transition-colors"
                >
                    <ArrowLeft className="w-4 h-4" />
                    <span className="text-sm font-medium">Back to Drivers</span>
                </button>

                {/* Main Profile Header Card */}
                <div className="bg-white dark:bg-slate-900 rounded-2xl p-8 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col items-center text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="relative mb-4">
                        <img
                            src={driver.avatar}
                            alt={driver.name}
                            className="w-32 h-32 rounded-full object-cover shadow-xl ring-4 ring-slate-50 dark:ring-slate-800"
                        />
                        <div className={`absolute bottom-1 right-1 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide border shadow-sm ${driver.status === 'online' ? 'bg-emerald-50 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-400 border-white dark:border-slate-700' : 'bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400 border-white dark:border-slate-700'}`}>
                            {driver.status}
                        </div>
                    </div>

                    <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">{driver.name}</h1>

                    <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-slate-500 dark:text-slate-400 mb-6">
                        <span className="flex items-center gap-1.5 px-3 py-1 bg-slate-50 dark:bg-slate-800 rounded-full border border-slate-100 dark:border-slate-700">
                            <MapPin className="w-4 h-4" />
                            {driver.location}
                        </span>
                        <span className="flex items-center gap-1.5 px-3 py-1 bg-slate-50 dark:bg-slate-800 rounded-full border border-slate-100 dark:border-slate-700">
                            <Calendar className="w-4 h-4" />
                            Joined {driver.joined}
                        </span>
                    </div>

                    <div className="flex gap-4 w-full sm:w-auto">
                        <button onClick={() => window.location.href = `tel:${driver.phone}`} className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-2.5 bg-slate-900 dark:bg-blue-600 hover:bg-slate-800 dark:hover:bg-blue-700 text-white rounded-xl font-medium shadow-md transition-all hover:-translate-y-0.5">
                            <Phone className="w-4 h-4" />
                            Call Driver
                        </button>
                        <button onClick={() => window.location.href = `mailto:${driver.email}`} className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-750 rounded-xl font-medium shadow-sm transition-all hover:border-slate-300 dark:hover:border-slate-600">
                            <Mail className="w-4 h-4" />
                            Send Email
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Left Column: Stats & Info */}
                    <div className="space-y-6">
                        {/* Key Metrics */}
                        {/* Key Metrics - Transformed to Cards */}
                        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm p-5">
                            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-4 border-b border-slate-100 dark:border-slate-800 pb-3">Performance</h3>

                            <div className="grid grid-cols-2 gap-3 mb-4">
                                <div className="p-3 bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 rounded-xl text-center hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                                    <div className="mx-auto w-8 h-8 flex items-center justify-center bg-yellow-100 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-500 rounded-lg mb-2">
                                        <Star className="w-4 h-4 fill-current" />
                                    </div>
                                    <p className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase">Rating</p>
                                    <p className="text-lg font-bold text-slate-900 dark:text-white">{driver.rating}</p>
                                </div>
                                <div className="p-3 bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 rounded-xl text-center hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                                    <div className="mx-auto w-8 h-8 flex items-center justify-center bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-500 rounded-lg mb-2">
                                        <Activity className="w-4 h-4" />
                                    </div>
                                    <p className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase">Trips</p>
                                    <p className="text-lg font-bold text-slate-900 dark:text-white">{driver.trips}</p>
                                </div>
                            </div>

                            <div className="p-4 bg-emerald-50/50 dark:bg-emerald-900/10 border border-emerald-100 dark:border-emerald-900/30 rounded-xl flex items-center justify-between">
                                <div>
                                    <p className="text-xs text-emerald-600 dark:text-emerald-400 font-bold uppercase tracking-wide">Total Earnings</p>
                                    <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{driver.earnings}</p>
                                </div>
                                <div className="w-10 h-10 bg-white dark:bg-slate-800 rounded-full flex items-center justify-center shadow-sm text-emerald-600 dark:text-emerald-400">
                                    <DollarSign className="w-5 h-5" />
                                </div>
                            </div>
                        </div>

                        {/* Vehicle Info - Card Style */}
                        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm p-5">
                            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-4 border-b border-slate-100 dark:border-slate-800 pb-3">Vehicle Details</h3>
                            <div className="flex items-center gap-4 mb-4">
                                <div className="w-12 h-12 bg-slate-100 dark:bg-slate-800 rounded-xl flex items-center justify-center shrink-0">
                                    <FaCar className="w-6 h-6 text-slate-600 dark:text-slate-400" />
                                </div>
                                <div>
                                    <p className="font-bold text-slate-900 dark:text-white text-lg">{driver.vehicle}</p>
                                    <p className="text-sm text-slate-500 dark:text-slate-400 font-medium bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded inline-block mt-1">{driver.plate}</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-2 text-xs text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/20 p-3 rounded-lg border border-emerald-100 dark:border-emerald-800">
                                <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" />
                                <span className="font-medium">Verified vehicle. All safety checks passed.</span>
                            </div>
                        </div>
                    </div>

                    {/* Middle & Right Column: Details & trips */}
                    <div className="md:col-span-2 space-y-6">
                        {/* About Section */}
                        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm p-6">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">About Driver</h3>
                            <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm">{driver.about}</p>
                        </div>

                        {/* Recent Activity */}
                        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm p-6">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Recent Activity</h3>
                            <div className="space-y-4">
                                {driver.recentTrips.map((trip) => (
                                    <div key={trip.id} className="flex items-center justify-between p-3 border border-slate-100 dark:border-slate-800 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-blue-600 dark:text-blue-400 font-bold text-xs">
                                                Go
                                            </div>
                                            <div>
                                                <div className="flex items-center gap-2">
                                                    <p className="font-bold text-slate-900 dark:text-white text-sm">{trip.from} → {trip.to}</p>
                                                    <span className="text-[10px] bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-1.5 py-0.5 rounded-full font-medium">{trip.status}</span>
                                                </div>
                                                <p className="text-xs text-slate-500 dark:text-slate-400">{trip.date}</p>
                                            </div>
                                        </div>
                                        <div className="font-bold text-slate-900 dark:text-white">{trip.amount}</div>
                                    </div>
                                ))}
                            </div>
                            <button
                                onClick={() => setShowAllActivity(true)}
                                className="w-full mt-4 py-2 text-sm text-blue-600 dark:text-blue-400 font-medium hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
                            >
                                View All Activity
                            </button>
                        </div>

                        {/* Documents */}
                        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm p-6">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Documents</h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {driver.documents.map((doc, idx) => (
                                    <div key={idx} className="flex items-center justify-between p-3 border border-slate-100 dark:border-slate-800 rounded-lg">
                                        <div className="flex items-center gap-3">
                                            <div className="p-2 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-lg">
                                                <ShieldCheck className="w-4 h-4" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-medium text-slate-900 dark:text-white">{doc.name}</p>
                                                <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium flex items-center gap-1">
                                                    <ShieldCheck className="w-3 h-3" /> {doc.status}
                                                </p>
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => setSelectedDocument(doc)}
                                            className="text-xs text-blue-600 dark:text-blue-400 font-bold hover:underline"
                                        >
                                            View
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
};

export default DriverProfile;
